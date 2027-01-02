#!/usr/bin/env node
// Tests for format v2: run-in heads (`__…__`), topic numbers, English sentences in the rule boxes only (`--en2`).
//
//   node tools/test/format-v2.mjs                 exit code 0 when every check passes
//   node tools/test/format-v2.mjs --old <dir>     also run the tools of another copy of the book (the tools as
//                                                 they were before format v2) on the same text and compare;
//                                                 with --print, show what they say, in the form OLD holds it
//
// The source under test is tools/test/format-v2.md. What each of its lines must produce is listed here; a line
// is found by a piece of text that occurs on it only.
//
// The pages the tools write rely on the reader's stylesheet and script (reader.css, reader.js). What is missing
// there is listed at the end as a note; it does not change the exit code.

import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, copyFileSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawnSync } from 'node:child_process';
import { parseFile, inline, plain } from '../lib/parse.mjs';
import { lintFile } from '../lib/lint.mjs';
import { renderChapter, renderGlossary, EN_OUTSIDE_RULES } from '../lib/render.mjs';
import { checkFile, loadSkeleton } from '../lib/book.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const TOOLS = join(HERE, '..'), ROOT = join(TOOLS, '..');
const FILE = 'tools/test/format-v2.md';
const src = readFileSync(join(ROOT, FILE), 'utf8');
const lines = src.split('\n');

let passed = 0;
const failed = [], notes = [];
const check = (name, cond, detail = '') => { if (cond) passed++; else failed.push(detail ? `${name}\n      ${detail}` : name); };
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), `得到 ${JSON.stringify(got)}\n      应为 ${JSON.stringify(want)}`);
const group = (title, run) => { const before = passed + failed.length; run(); console.log(`  ${title}：${passed + failed.length - before} 项`); };

// The number of the only line that holds `mark` (plus `offset`).
const at = (mark, offset = 0) => {
  const hits = lines.map((l, k) => (l.includes(mark) ? k + 1 : 0)).filter(Boolean);
  if (hits.length !== 1) throw new Error(`format-v2.md 里应当恰好有一行含有“${mark}”，现在 ${hits.length} 行`);
  return hits[0] + offset;
};
const lint = (text, opts = {}) => lintFile(parseFile(text, FILE), { display: 'A', ...opts });
const isLead = (msg) => /^开头的小标题|^“__”只用来/.test(msg);
const msgs = (list, line) => list.filter((e) => e.line === line).map((e) => e.msg);
const SUBJECT = { key: 'torts', name: '侵权法', en: 'Torts' };
const render = (blocks, over = {}) => {
  const head = blocks.find((b) => b.t === 'h' && b.level === 1);
  return renderChapter({ key: 'A', code: 'A', kind: '', figPrefix: 'A', title: head?.title, en: head?.en, blocks, ...over }, SUBJECT);
};
const numbers = (html) => [...html.matchAll(/<h4 class="topic"[^>]*>(?:<span class="tno">(\d+)<\/span>)?<span class="ttl">(.*?)<\/span>/g)].map((m) => [m[2], m[1] ? Number(m[1]) : null]);

const modes = { plain: lint(src), english: lint(src, { english: true }), en2: lint(src, { en2: true }), both: lint(src, { english: true, en2: true }) };
const page = render(parseFile(src, FILE).blocks);
const records = page.search.map((r) => `${r.k}|${r.t}`);

// ---------------------------------------------------------------- 1. run-in heads that are right
const VALID = ['__用途__：', '__规则__：', '__车主__。', '__驾照申请的签署人__。', '__**善意买受人**__（bona fide purchaser）。', '__`FRE 403` 的权衡__：',
  '__==21 天==的答辩期__：', '__res ipsa loquitur and its elements__：', '__在未成年人的驾照申请上签字的父母或监护人__：', '__第一步__：', '__第二步__（step two）：',
  '__雇员__。', '__独立承揽人__。', '__举证责任__：', '__适用范围__（scope）：', '__多数规则__。', '__少数规则__。', 'snake__case',
  '__`two__marks` 的引注__：', '__**`FRE 404`**__。', '__`FRE 801(d)(2)`__：', '__Rule 12(b)(6)__：', '__间接（旁系）禁反言__：', '__a plaintiff’s case under § 1983__：', '__并段甲__：'];
group('小标题的正确写法', () => {
  for (const mark of VALID) {
    const n = at(mark);
    same(`“${mark}” 这一行没有错误和提示`, [...msgs(modes.plain.errors, n), ...msgs(modes.plain.warnings, n)], []);
  }
  const has = (name, piece) => check(`渲染：${name}`, page.html.includes(piece), `页面里没有 ${piece}`);
  has('列表项', '<li><span class="lead">车主</span>。任何人经车主明示或默示的许可开车时有过失的，车主负责。</li>');
  has('整个加粗加括号注释', '<li><span class="lead"><strong>善意买受人</strong></span>（bona fide purchaser）。支付了对价、又不知道在先权益的买受人。</li>');
  has('引注', '<li><span class="lead"><span class="cite">FRE 403</span> 的权衡</span>：证明价值');
  has('数字', '<li><span class="lead"><mark class="num">21 天</mark>的答辩期</span>：从送达');
  has('纯英文', '<li><span class="lead">res ipsa loquitur and its elements</span>：');
  has('引注里有一对下划线：小标题到引注后面的那一对为止', '<li><span class="lead"><span class="cite">two__marks</span> 的引注</span>：引注里的下划线不算标记，');
  has('整个加粗的小标题里只有一个引注', '<li><span class="lead"><strong><span class="cite">FRE 404</span></strong></span>。整个加粗的小标题里可以只有一个引注。</li>');
  has('引注以括号结尾', '<li><span class="lead"><span class="cite">FRE 801(d)(2)</span></span>：引注以括号结尾，不算括号注释。</li>');
  has('条文号末尾的括号', '<li><span class="lead">Rule 12(b)(6)</span>：条文号末尾的括号不是括号注释。</li>');
  has('括号在小标题中间', '<li><span class="lead">间接（旁系）禁反言</span>：括号在小标题的中间，不在末尾。</li>');
  has('带撇号和分节号的纯英文', '<li><span class="lead">a plaintiff’s case under § 1983</span>：');
  has('段落', '<p><span class="lead">举证责任</span>：由主张适用例外的一方承担。</p>');
  has('有序列表和子列表', '<ol><li><span class="lead">第一步</span>：先看行为人本人是否构成侵权。</li><li><span class="lead">第二步</span>（step two）：再看行为人与被告的关系。'
    + '<ul><li><span class="lead">雇员</span>。看行为是否在受雇范围内。</li><li><span class="lead">独立承揽人</span>。看是否落入例外。</li></ul></li></ol>');
  has('提示框里的段落和列表项', '<div class="box-body"><p><span class="lead">适用范围</span>（scope）：提示框里的段落和列表项也可以用小标题开头。</p>'
    + '<ul><li><span class="lead">多数规则</span>。多数州这样处理。</li><li><span class="lead">少数规则</span>。少数州的做法相反。</li></ul></div>');
  has('规则框里的段落', '<div class="box-body"><p><span class="lead">规则</span>：一对双下划线');
  has('章导语里的段落', '<div class="ch-intro"><p><span class="lead">用途</span>：这份文件');
  has('引注里的下划线原样保留', '<span class="cite">snake__case</span>');
  const index = (name, rec) => check(`搜索索引只留文字：${name}`, records.includes(rec), `索引里没有 ${rec}`);
  index('列表项', '|车主。任何人经车主明示或默示的许可开车时有过失的，车主负责。');
  index('加粗加括号注释', '|善意买受人（bona fide purchaser）。支付了对价、又不知道在先权益的买受人。');
  index('引注', '|FRE 403 的权衡：证明价值被不公平偏见的危险明显超过时，法院可以排除证据。');
  index('数字', '|21 天的答辩期：从送达传票和起诉状之日起算。');
  index('提示框里的段落', '注|适用范围（scope）：提示框里的段落和列表项也可以用小标题开头。');
  index('引注里有一对下划线', '|two__marks 的引注：引注里的下划线不算标记，小标题到引注后面的那一对下划线为止。');
  index('整个加粗的引注', '|FRE 404。整个加粗的小标题里可以只有一个引注。');
  same('plain() 只留文字', plain('__**善意买受人**__（bona fide purchaser）。支付了对价。'), '善意买受人（bona fide purchaser）。支付了对价。');
  same('inline() 只在段落和列表项里认小标题', [inline('__车主__。负责。', { lead: true }), inline('__车主__。负责。')], ['<span class="lead">车主</span>。负责。', '__车主__。负责。']);
});

// ---------------------------------------------------------------- 2. run-in heads that are wrong
const ELSEWHERE = /^“__”只用来标出列表项或段落开头的小标题，不能出现在别的位置/;
const UNPAIRED = /^开头的小标题少了配对的“__”/;
const FOLLOWER = /^开头的小标题后面要紧跟句号“。”或冒号“：”/;
const EMPTY = /^开头的小标题是空的/;
const EXTRA = /^开头的小标题的标记是两个下划线“__”，这里多写了下划线/;
const NO_GLOSS = /^开头的小标题后面的括号注释是空的/;
const SPACES = /^开头的小标题两端不能有空格，“__”要紧贴文字/;
const GLOSS_INSIDE = /^开头的小标题里不写括号注释，括号要放在“__”的外面/;
const GLUED = /^开头的小标题（__…__）要另起一段：这一行接在上一段的后面/;
const INVALID = [
  // in another position
  ['任何人经__车主甲__', 0, ELSEWHERE, '段落中间'],
  ['签字的是__监护人甲__', 0, ELSEWHERE, '列表项中间'],
  ['分析：__结论甲__', 0, ELSEWHERE, '例题的“分析：”后面'],
  [':::note __框标题甲__', 0, ELSEWHERE, '提示框的标题'],
  ['| __单元格甲__。', -2, ELSEWHERE, '表格的单元格（报在表格的第一行）'],
  ['表：__表题甲__', 2, ELSEWHERE, '表题（报在表格的第一行）'],
  ['带__图题甲__的图', -1, ELSEWHERE, '图表（报在 ```diagram 那一行）'],
  ['#### __标题甲__', 0, ELSEWHERE, '标题'],
  ['Mark in the __English__ Name', 0, ELSEWHERE, '标题的英文名'],
  ['with __marks__ in it', 0, ELSEWHERE, '英文句'],
  // not a pair
  ['__车主乙。', 0, UNPAIRED, '只有开头的一对'],
  ['__签署人乙_。', 0, UNPAIRED, '结尾少一个下划线'],
  ['- ____。', 0, EMPTY, '两对之间是空的（不说成“少了配对”）'],
  ['___车主壬___', 0, EXTRA, '两边各多一个下划线'],
  ['___车主癸__', 0, EXTRA, '开头多一个下划线'],
  ['__车主子___', 0, EXTRA, '结尾多一个下划线'],
  // not followed by 。 or ：
  ['__车主丙__，', 0, FOLLOWER, '后面是逗号'],
  ['__车主丁__后面', 0, FOLLOWER, '后面没有标点'],
  ['__善意买受人丙__（bona fide purchaser）是指', 0, FOLLOWER, '括号注释后面不是句号或冒号'],
  ['__车主戊__ 。', 0, FOLLOWER, '中间有空格'],
  ['__车主己__:', 0, FOLLOWER, '半角冒号'],
  ['__车主庚__（owner）（bailor）：', 0, FOLLOWER, '两个括号注释'],
  ['__车主辛__(owner)。', 0, FOLLOWER, '半角括号'],
  ['__车主寅__（）。', 0, NO_GLOSS, '括号注释是空的'],
  ['__车主卯__（', 0, NO_GLOSS, '括号注释里只有空格'],
  // what the head holds
  ['__车主。签署人__：', 0, /^开头的小标题里不能有句号和分号/, '句号'],
  ['__车主；签署人__：', 0, /^开头的小标题里不能有句号和分号/, '分号'],
  ['__见 [[A.1]] 的车主__：', 0, /^开头的小标题里不能有交叉引用/, '交叉引用'],
  ['__**善意**买受人丁__：', 0, /^开头的小标题里只能有普通文字、整个加粗/, '只加粗一部分'],
  ['__*Erie* 规则__：', 0, /^开头的小标题里只能有普通文字、整个加粗/, '斜体'],
  ['父母或者监护人__：', 0, /^开头的小标题太长（21 个字符/, '有中文的超过 20 个字符'],
  ['__the doctrine of res ipsa', 0, /^开头的小标题太长（50 个字符/, '纯英文的超过 40 个字符'],
  ['- __ __：', 0, EMPTY, '只有空格'],
  ['__ 车主辰 __：', 0, SPACES, '两端有空格'],
  ['__ 举证责任丙__：', 0, SPACES, '开头有空格'],
  ['__车主巳 __：', 0, SPACES, '结尾有空格'],
  ['__** 车主午 **__：', 0, SPACES, '加粗里面的两端有空格'],
  ['__车主（owner）__。', 0, GLOSS_INSIDE, '括号注释写在标记里面'],
  ['__善意买受人（BFP）__：', 0, GLOSS_INSIDE, '缩写的括号注释写在标记里面'],
  ['__车主(lessor)__。', 0, GLOSS_INSIDE, '半角括号的注释写在标记里面'],
  ['__**车主（bailor）**__。', 0, GLOSS_INSIDE, '加粗里面的括号注释'],
  ['ＸＹＺ__：', 0, /^开头的小标题太长（26 个字符/, '全角字母不算英文'],
  ['なにぬねの__：', 0, /^开头的小标题太长（25 个字符/, '假名不算英文'],
  ['- __跨行的', 0, /^开头的小标题（__…__）要写在同一行里/, '列表项的小标题里换行'],
  ['段落小标题__：', -1, /^开头的小标题（__…__）要写在同一行里/, '段落的小标题里换行'],
  ['__并段乙__：', 0, GLUED, '两个以小标题开头的段落之间没有空行（报在第二行）'],
];
group('小标题的错误写法', () => {
  for (const [mark, offset, re, name] of INVALID) {
    const n = at(mark, offset), got = msgs(modes.plain.errors, n).filter(isLead);
    check(`${name}：${FILE}:${n} 报一处错`, got.length === 1 && re.test(got[0]), `得到 ${JSON.stringify(got)}`);
  }
  const want = INVALID.map(([mark, offset]) => at(mark, offset)).sort((a, b) => a - b);
  for (const [mode, r] of Object.entries(modes)) {
    same(`小标题的错误就是上面这些，不多不少，不分模式（${mode}）`, r.errors.filter((e) => isLead(e.msg)).map((e) => e.line).sort((a, b) => a - b), want);
  }
  const literal = (name, piece) => check(`写错的不渲染成小标题：${name}`, page.html.includes(piece), `页面里没有 ${piece}`);
  literal('段落中间', '<p>任何人经__车主甲__许可开车时有过失的，车主负责。</p>');
  literal('“分析：”后面', '<p class="ana"><b class="ana-tag">分析</b>__结论甲__：车主负责。</p>');
  literal('单元格', '<th scope="row">__单元格甲__。</th>');
  literal('后面是逗号', '<p>__车主丙__，后面是逗号。</p>');
  literal('没有配对', '<p>__车主乙。只有开头的一对下划线。</p>');
  literal('括号注释是空的', '<li>__车主寅__（）。括号注释是空的。</li>');
  literal('两边各多一个下划线', '<li>___车主壬___。两边各多了一个下划线。</li>');
  check('接在上一段后面的那一行另成一段，两段各有小标题', page.html.includes('<p><span class="lead">并段甲</span>：这一段的后面没有空行。</p><p><span class="lead">并段乙</span>：这一行以小标题开头，却接在上一段的后面。</p>'));
  // The 23 right ones of A.1. In A.2, 并段甲, which is right, and 28 that have both marks and the right follower:
  // 18 that break a rule on their content, the two broken across lines, the six in the lists on mixing, the one
  // with an underscore too many at its start, and the one that follows a paragraph without an empty line.
  same('页面里 .lead 的个数', page.html.split('<span class="lead">').length - 1, 52);
});

// A few more, each on a text of its own under a section heading: the first line of `text` is line 1 here.
const under = (text) => `## A.1 测试 | Test\n\n${text}`;
const headErrors = (text) => lint(under(text)).errors.filter((e) => isLead(e.msg)).map((e) => [e.line - 2, e.msg]);
group('小标题：测试文件以外的几种写法', () => {
  const one = (name, text, re, line = 1) => { const got = headErrors(text); check(`${name}：报一处错`, got.length === 1 && got[0][0] === line && re.test(got[0][1]), `得到 ${JSON.stringify(got)}`); };
  const none = (name, text) => same(`${name}：没有错误`, headErrors(text), []);
  const shows = (name, text, piece) => check(`渲染：${name}`, render(parseFile(under(text), FILE).blocks).html.includes(piece), `页面里没有 ${piece}`);
  one('普通段落的下一行以小标题开头（报在第二行）', '前一段的第一行。\n__乙__：这一行以小标题开头。\n', GLUED, 2);
  shows('这一行另成一段', '前一段的第一行。\n__乙__：这一行以小标题开头。\n', '<p>前一段的第一行。</p><p><span class="lead">乙</span>：这一行以小标题开头。</p>');
  none('以小标题开头的段落接着写第二行', '__甲__：第一行。\n第二行接着写。\n');
  shows('两行还是同一段', '__甲__：第一行。\n第二行接着写。\n', '<p><span class="lead">甲</span>：第一行。第二行接着写。</p>');
  same('连着三行都以小标题开头：第二、第三行各报一处', headErrors('__甲__：一。\n__乙__：二。\n__丙__：三。\n').map(([n, m]) => [n, GLUED.test(m)]), [[2, true], [3, true]]);
  one('提示框里的段落也一样', ':::note 标题\n__甲__：一。\n__乙__：二。\n:::\n', GLUED, 3);
  one('列表项的续行以小标题开头：算“别的位置”', '- __甲__：第一行。\n  __乙__：续行。\n', ELSEWHERE);
  one('韩文不算英文', '- __가나다라마바사아자차카타파하가나다라마바사아자차카타__：韩文。\n', /^开头的小标题太长（26 个字符/);
  one('开头是全角空格', '- __\u3000车主__：全角空格。\n', SPACES);
  none('整个加粗的条文引注', '- __**`Rule 12(b)(6)`**__：整个加粗的引注。\n');
  one('加粗里面是空的', '- __****__：空的加粗。\n', EMPTY);
  one('分成两段的加粗', '- __**甲****乙**__：两段加粗。\n', /^开头的小标题里只能有普通文字、整个加粗/);
  one('五个下划线', '- _____。五个下划线。\n', EMPTY);
  one('结尾多写了两个下划线（只报多写，不再报“别的位置”）', '- __车主____。结尾是四个下划线。\n', EXTRA);
  one('开头写了四个下划线（不说成“是空的”）', '- ____车主__。开头是四个下划线。\n', EXTRA);
  one('开头三个下划线，结尾没有标记', '- ___车主。结尾没有标记。\n', EXTRA);
  one('只有下划线，后面是括号注释', '- ____（owner）。两对下划线之间是空的。\n', EMPTY);
  one('中文的括号注释写在标记里面', '- __间接禁反言（旁系）__：括号注释在末尾。\n', GLOSS_INSIDE);
  one('英文后面的半角括号注释', '- __owner(lessor)__：半角括号的注释。\n', GLOSS_INSIDE);
  one('中文后面的半角括号缩写', '- __善意买受人(BFP)__：半角括号的缩写。\n', GLOSS_INSIDE);
  none('条文号末尾的括号：§ 2-207(1)', '- __§ 2-207(1)__：条文号。\n');
  none('条文号末尾的括号：FRE 803(18)', '- __FRE 803(18)__：条文号。\n');
  none('纯英文刚好 40 个字符', '- __the doctrine of res ipsa loquitur in use__：40 个字符。\n');
  one('纯英文 41 个字符', '- __the doctrine of res ipsa loquitur in uses__：41 个字符。\n', /^开头的小标题太长（41 个字符/);
  none('带重音字母、分节号和弯引号的仍算纯英文', '- __voir dire é and naïve § 1983 “quoted”__：37 个字符。\n');
});

const MIXED = '同一个列表里，有的项有开头的小标题、有的没有：要么每项都写，要么都不写';
group('同一个列表里有的有、有的没有', () => {
  same('只提示这两个列表（只有一项的、各项都有的、各项都没有的不提示）', modes.plain.warnings.filter((w) => w.msg === MIXED).map((w) => w.line), [at('__混用甲__'), at('__内层丙__')]);
  check('是提示，不是错误', !modes.plain.errors.some((e) => e.msg === MIXED));
});

// ---------------------------------------------------------------- 3. topic numbers
const OVERVIEW = `---\nsubject: torts\nchapter: 0\npart: 1\n---\n\n# 导 科目导读 | Overview\n\n:::intro\n科目导读不分节。\n:::\n
#### 考试中的位置 | Place in the Exam\n\n正文。\n\n#### 章节结构 | Structure\n\n正文。\n\n#### 分析顺序 | Order of Analysis\n\n正文。\n`;
const APPENDIX = `---\nsubject: torts\nchapter: T\npart: 1\n---\n\n# 附 期限与数字对照表 | Time Limits and Key Numbers\n\n:::intro\n附录只有小标题和表。\n:::\n
#### 第一组 | Group One\n\n表：第一组的期限\n\n| 事项 | 期限 | 出处 |\n|---|---|---|\n| 答辩 | ==21 天== | 甲节 |\n
#### 第二组 | Group Two\n\n表：第二组的期限\n\n| 事项 | 期限 | 出处 |\n|---|---|---|\n| 上诉 | ==30 天== | 乙节 |\n`;
// A file that is right in every respect under --en2; under --english it lacks English in four ways.
const CLEAN = `---\nsubject: torts\nchapter: A\npart: 1\n---\n\n# A 故意侵权 | Intentional Torts\n\n:::intro\n__范围__：本章只有一节，讲殴击的构成要件。\n:::\n
## A.1 殴击 | Battery\n\n:::rule\n被告故意造成对原告身体的有害或冒犯性接触，即构成殴击（battery）。\n
> A defendant commits battery when he intentionally causes a harmful or offensive contact with the plaintiff's person.\n:::\n
\`\`\`diagram\n{ "type": "elements", "title": "殴击的要件 elements of battery", "op": "+",\n  "items": [ { "text": "故意 intent" }, { "text": "接触 contact" } ] }\n\`\`\`\n
#### 故意 | Intent\n\n- __目的__。被告以造成接触为目的。\n- __明知__（knowledge）：被告明知接触实质上确定会发生。\n
__举证责任__：由原告承担。原告须证明被告在行为当时具有上述两种心理状态之一；仅仅证明被告本应预见到接触，至多说明被告有过失，不足以成立殴击。被告的动机不影响故意的成立，出于玩笑、善意或者无意伤害而实施行为的，只要以接触为目的或者明知接触实质上确定发生，仍然具有故意。未成年人和精神障碍者同样可以具有这种故意，他们的年龄和精神状况只在判断是否确有这种心理状态时才有意义。转移故意的规则也适用于殴击：被告意图接触甲却接触了乙，或者意图实施威吓却造成了接触的，都视为对实际受害人具有故意。\n
:::trap 过失不够\n被告只是本应知道原告在场的，不构成故意。术语的英文写在中文后面的括号里，例如过失（negligence）。\n:::\n
:::ca 加州的规定\n加州的规定与多数规则相同，这里不写单独成段的英文句。\n:::\n`;
const PART2 = `---\nsubject: torts\nchapter: A\npart: 2\n---\n\n#### 接触 | Contact\n\n接触包括与身体紧密相连的物品。\n
## A.2 威吓 | Assault\n\n:::rule\n被告故意使原告合理地预期即将受到有害或冒犯性接触，即构成威吓。\n
> A defendant commits assault when he intentionally causes the plaintiff reasonably to apprehend an imminent harmful or offensive contact.\n:::\n
#### 预期 | Apprehension\n\n原告须在当时察觉。\n`;
group('知识点编号', () => {
  same('章首自成一组；每个 ## 和 ### 之下重新从 1 开始', numbers(page.html), [
    ['章首的第一个知识点', 1], ['章首的第二个知识点', 2],
    ['列表项', 1], ['段落和提示框', 2], ['不算标记的下划线', 3],
    ['小节的第一个知识点', 1], ['小节的第二个知识点', 2],
    ['又是第一个', 1],
    ['位置不对', 1], ['__标题甲__里的标记', 2], ['英文名里的标记', 3], ['没有配对', 4], ['后面的标点不对', 5], ['内容不合规定', 6], ['换行', 7], ['同一个列表里有的有、有的没有', 8],
    ['没有英文名的小标题', 1], ['紧跟标题的英文句', 2]]);
  check('只输出数字，放在标题文字前面；id 规则不变（正文的小标题没有 id）',
    page.html.includes('<h4 class="topic"><span class="tno">1</span><span class="ttl">列表项</span><span class="en" lang="en">List Items</span></h4>'));
  check('没有英文名的小标题也编号', page.html.includes('<h4 class="topic"><span class="tno">1</span><span class="ttl">没有英文名的小标题</span></h4>'));
  check('搜索索引里小标题的文字不带序号', records.includes('小标题|列表项 List Items') && records.includes('小标题|又是第一个 First Again'));
  const overview = render(parseFile(OVERVIEW, 'overview.md').blocks, { key: '0', code: '导' });
  same('科目导读没有 ##，整章一组', numbers(overview.html), [['考试中的位置', 1], ['章节结构', 2], ['分析顺序', 3]]);
  const appendix = render(parseFile(APPENDIX, 'appendix.md').blocks, { key: 'T', code: '附', kind: 'appendix', figPrefix: '附' });
  same('附录里不编号', numbers(appendix.html), [['第一组', null], ['第二组', null]]);
  check('附录里不输出 tno，小标题的 id 照旧', !appendix.html.includes('tno')
    && appendix.html.includes('<h4 class="topic" id="torts-ch-t-g1"><span class="ttl">第一组</span><span class="en" lang="en">Group One</span></h4>'));
  const parts = render([...parseFile(CLEAN, 'A-1.md').blocks, ...parseFile(PART2, 'A-2.md').blocks]);
  same('一章分成几个文件时，同一节里的编号接着往下编', numbers(parts.html), [['故意', 1], ['接触', 2], ['预期', 1]]);
});

// ---------------------------------------------------------------- 4. English sentences in the rule boxes only
const OUTSIDE = ['with __marks__ in it', 'An English sentence in the text', 'An English sentence in a trap box', 'An English sentence in a California box', 'An English sentence in a note',
  'An English sentence in an example', 'may not follow a heading directly', 'may not follow each other either'];
const EN2_ERROR = '英文句只写在规则框里：删除这一行；术语的英文写在中文后面的括号里';
group('渲染：英文句只留在规则框里', () => {
  same('开关 EN_OUTSIDE_RULES 是关着的', EN_OUTSIDE_RULES, false);
  same('页面里的英文段只有规则框里的 7 句', page.html.split('<p class="en" lang="en">').length - 1, 7);
  check('规则框里的英文句照常输出', page.html.includes('<p class="en" lang="en">English sentences stay in the rule boxes and nowhere else.</p></div></div>'));
  check('规则框里的英文句照常进搜索索引', records.includes('规则|English sentences stay in the rule boxes and nowhere else.'));
  check('正文里的英文段（.enl）不输出', !page.html.includes('enl'));
  for (const mark of OUTSIDE) {
    const piece = mark.replace(/__/g, '');
    check(`框外的英文句不输出、不进索引：${piece}…`, !page.html.includes(piece) && !records.some((r) => r.includes(piece)));
  }
  check('索引里没有“英文”这一类条目', !page.search.some((r) => r.k === '英文'));
  check('去掉英文句以后提示框的其余内容还在', page.html.includes('<div class="box-body"><p>易错点里也不留单独成段的英文句。</p></div>')
    && page.html.includes('<p>例题里也不留。</p><p class="ana"><b class="ana-tag">分析</b>删除这一行。</p>'));
});

group('检查：--en2', () => {
  const errors = (mark, offset, re, name) => { const n = at(mark, offset), got = msgs(modes.en2.errors, n).filter((m) => !isLead(m)); check(`${name}：${FILE}:${n} 报一处错`, got.length === 1 && re.test(got[0]), `得到 ${JSON.stringify(got)}`); };
  for (const mark of OUTSIDE) errors(mark, 0, new RegExp('^' + EN2_ERROR + '$'), `框外的英文句（${mark.replace(/__/g, '')}…）`);
  errors('#### 没有英文名的小标题', 0, /^小标题要带英文名/, '#### 没有英文名');
  errors('### A.3(a)', 0, /^A\.3\(a\) 小节标题后面第一项要有 :::rule 规则框/, '### 后面没有规则框');
  errors('规则框里只有中文。', -1, /^A\.3\(b\) 的规则框里要有一行 “> 英文规则表述”/, '### 的规则框里没有英文句');
  errors('> Too short.', 0, /^英文规则句要是一个完整的句子/, '规则框里的英文句太短');
  errors('in English，without', 0, /^英文规则句里不夹中文和中文标点/, '规则框里的英文句夹中文标点');
  same('--en2 的错误就是这些加上小标题的错误',
    modes.en2.errors.filter((e) => !isLead(e.msg)).map((e) => e.line).sort((a, b) => a - b),
    [...OUTSIDE.map((m) => at(m)), at('#### 没有英文名的小标题'), at('### A.3(a)'), at('规则框里只有中文。', -1), at('> Too short.'), at('in English，without')].sort((a, b) => a - b));
  same('表和图里没有英文：提示', modes.en2.warnings.filter((w) => /^这张(表|图)里没有英文/.test(w.msg)).map((w) => w.line), [at('表：没有英文的表', 2), at('"title": "没有英文的图"', -1)]);
  const dropped = /:::ca 里要有一行|这个易错点里没有英文|英文规则句不足|这些小标题下面没有英文规则句|英文偏少|紧跟在它对应的中文段落/;
  check('不再要求：正文里英文句的数量和位置，易错点、加州框里的英文句', ![...modes.en2.errors, ...modes.en2.warnings].some((e) => dropped.test(e.msg)));
  same('两个选项同时给，以 --en2 为准', [modes.both.errors, modes.both.warnings], [modes.en2.errors, modes.en2.warnings]);
  check('不带选项时不报框外的英文句', !modes.plain.errors.some((e) => e.msg === EN2_ERROR));
  check('--english 时不报框外的英文句', !modes.english.errors.some((e) => e.msg === EN2_ERROR));
  same('统计不随选项变', [modes.en2.stats, modes.both.stats, modes.english.stats], [modes.plain.stats, modes.plain.stats, modes.plain.stats]);
  same('框外英文的句数', [modes.en2.stats.enRules, modes.en2.stats.enLines], [7, OUTSIDE.length]);

  const clean = { en2: lint(CLEAN, { en2: true }), english: lint(CLEAN, { english: true }), plain: lint(CLEAN) };
  same('合乎新规范的文件在 --en2 下没有错误和提示', [clean.en2.errors, clean.en2.warnings], [[], []]);
  same('同一个文件不带选项也没有错误', clean.plain.errors, []);
  for (const re of [/^:::ca 里要有一行/, /^英文规则句不足/, /^英文偏少/]) check(`旧选项对同一个文件仍然报：${re.source}`, clean.english.errors.some((e) => re.test(e.msg)));
  for (const re of [/^这个易错点里没有英文/, /^这些小标题下面没有英文规则句/]) check(`旧选项对同一个文件仍然提示：${re.source}`, clean.english.warnings.some((e) => re.test(e.msg)));

  const appendix = (opts) => lintFile(parseFile(APPENDIX, 'appendix.md'), { display: '附', appendix: true, ...opts });
  check('附录里英文字母的比例：--en2 保留', appendix({ en2: true }).errors.some((e) => /^附录里英文偏少/.test(e.msg)));
  check('附录里英文字母的比例：--english 照旧', appendix({ english: true }).errors.some((e) => /^附录里英文偏少/.test(e.msg)));
  check('附录里英文字母的比例：不带选项不查', !appendix({}).errors.some((e) => /英文偏少/.test(e.msg)));
});

// ---------------------------------------------------------------- 5. the glossary
// The glossary links a term to the place in the pages where its English stands. A term whose English stood only in an
// English sentence outside the rule boxes has no link now; `build.mjs --terms` lists such terms (`unlinked`).
const TERMS = [{ en: 'bona fide purchaser', zh: '善意买受人' }, { en: 'step two', zh: '第二步' }, { en: 'nowhere else', zh: '别无他处' }, { en: 'trap box', zh: '易错点框' }, { en: 'California box', zh: '加州框' }];
const ONLY_OUTSIDE = ['California box 加州框', 'trap box 易错点框'];
group('术语表的链接', () => {
  const g = renderGlossary(SUBJECT, TERMS, page.search);
  const entry = (en, zh, ref) => `<dt lang="en">${en}</dt><dd>${zh}${ref ? `<a class="gl-ref" href="#torts-${ref.toLowerCase().replace('.', '')}">${ref}</a>` : ''}</dd>`;
  check('小标题后面括号里的英文：链接到那一节', g.html.includes(entry('bona fide purchaser', '善意买受人', 'A.1')) && g.html.includes(entry('step two', '第二步', 'A.1')));
  check('规则框的英文句里的英文：链接到那一节', g.html.includes(entry('nowhere else', '别无他处', 'A.3')));
  for (const word of ['trap box', 'California box']) {
    const found = lines.filter((l) => l.toLowerCase().includes(word.toLowerCase()));
    check(`“${word}” 在源文件里只出现在框外的英文句里`, found.length > 0 && found.every((l) => l.startsWith('> ')) && !page.html.includes(word));
  }
  check('英文只在框外英文句里的术语：没有链接', g.html.includes(entry('California box', '加州框')) && g.html.includes(entry('trap box', '易错点框')));
  same('这样的术语列在 unlinked 里（build.mjs --terms 打印的就是它）', [g.linked, g.unlinked], [3, ONLY_OUTSIDE]);
});

// ---------------------------------------------------------------- 6. the old options say what they said before
// The same text without the marks is a file in the old format. OLD holds what the tools said about it before
// format v2 (recorded with `--old <that copy>`): `--english`, and no option.
const stripped = src.replaceAll('__', '');
const report = (r) => [...r.errors.map((e) => `E ${e.line} ${e.msg}`), ...r.warnings.map((w) => `W ${w.line} ${w.msg}`), `S ${JSON.stringify(r.stats)}`];
const OLD = {
  english: [
    'E 160 正文里的英文规则句紧跟在它对应的中文段落或列表后面，一处只写一条',
    'E 247 小标题要带英文名，写成 “#### 没有英文名的小标题 | English Name”',
    'E 263 :::ca 里要有一行 “> ” 开头的英文，写出加州规则的英文表述（没有英文句的加州框）',
    'E 289 正文里的英文规则句紧跟在它对应的中文段落或列表后面，一处只写一条',
    'E 291 正文里的英文规则句紧跟在它对应的中文段落或列表后面，一处只写一条',
    'E 304 A.3(a) 小节标题后面第一项要有 :::rule 规则框（中文规则加一行英文）',
    'E 310 A.3(b) 的规则框里要有一行 “> 英文规则表述”',
    'E 319 英文规则句要是一个完整的句子：“Too short.”',
    'E 327 英文规则句里不夹中文和中文标点：“The English rule must be written in Englis…”',
    'E 1 英文规则句不足：本文件有 18 个小标题，规则框之外至少需要 18 条 “> ” 开头的英文规则句（现在 8 条）',
    'W 259 这个易错点里没有英文：写出选择题里常见的英文说法或相关术语的英文（没有英文的易错点）',
    'W 295 这张表里没有英文：给表头或行名里的法律概念补上英文术语（“没有英文的表”）',
    'W 299 这张图里没有英文：给表示法律概念的节点补上英文术语（“没有英文的图”）',
    'W 1 这些小标题下面没有英文规则句，确认是否应当补上：13 行“章首的第一个知识点”、17 行“章首的第二个知识点”、34 行“列表项”、58 行“段落和提示框”、75 行“不算标记的下划线”、92 行“小节的第一个知识点”、96 行“小节的第二个知识点”、113 行“又是第一个”、125 行“位置不对”、156 行“标题甲里的标记”、162 行“没有配对”、172 行“后面的标点不对”、185 行“内容不合规定”、209 行“换行”、220 行“同一个列表里有的有、有的没有”',
    'S {"chars":2574,"bold":31,"sections":3,"subs":6,"topics":18,"diagrams":5,"tables":2,"examples":3,"traps":2,"ca":2,"notes":3,"kinds":{"elements":5},"enRules":7,"enLines":8,"latin":1166,"cjk":1939,"enShare":0.376,"boldRatio":0.012}',
  ],
  plain: [
    'S {"chars":2574,"bold":31,"sections":3,"subs":6,"topics":18,"diagrams":5,"tables":2,"examples":3,"traps":2,"ca":2,"notes":3,"kinds":{"elements":5},"enRules":7,"enLines":8,"latin":1166,"cjk":1939,"enShare":0.376,"boldRatio":0.012}',
  ],
};
const oldAt = process.argv.indexOf('--old');
group('旧选项的输出不变（同一份文字，改动前后）', () => {
  const now = { english: report(lint(stripped, { english: true })), plain: report(lint(stripped)) };
  same('--english：与改动前记录下来的输出相同', now.english, OLD.english);
  same('不带选项：与改动前记录下来的输出相同', now.plain, OLD.plain);
  check('去掉标记以后没有小标题的错误', !now.plain.some((l) => isLead(l.replace(/^E \d+ /, ''))));
  // With the marks in place the old options add what is wrong with the heads, and change nothing else.
  const rest = (r) => [...r.errors.filter((e) => !isLead(e.msg)).map((e) => `E ${e.line} ${e.msg}`), ...r.warnings.filter((w) => w.msg !== MIXED).map((w) => `W ${w.line} ${w.msg}`)].map((l) => l.replaceAll('__', ''));
  same('带着标记时，--english 除了小标题的错误和提示，其余与改动前相同', rest(modes.english), OLD.english.slice(0, -1));
  same('带着标记时，不带选项除了小标题的错误和提示，其余与改动前相同', rest(modes.plain), OLD.plain.slice(0, -1));
});
if (oldAt > 0) {
  const lib = join(process.argv[oldAt + 1], 'tools', 'lib');
  const old = { parse: await import(pathToFileURL(join(lib, 'parse.mjs'))), lint: await import(pathToFileURL(join(lib, 'lint.mjs'))) };
  const then = (opts) => report(old.lint.lintFile(old.parse.parseFile(stripped, FILE), { display: 'A', ...opts }));
  if (process.argv.includes('--print')) {
    const literal = (l) => (/['\\]/.test(l) ? JSON.stringify(l) : `'${l}'`);
    for (const [name, opts] of [['english', { english: true }], ['plain', {}]]) console.log(`${name}:\n${then(opts).map((l) => `    ${literal(l)},`).join('\n')}`);
  }
  group(`旧选项的输出不变（现场运行 ${lib} 里的工具）`, () => {
    same('--english：两份工具的输出相同', report(lint(stripped, { english: true })), then({ english: true }));
    same('不带选项：两份工具的输出相同', report(lint(stripped)), then({}));
    same('记录下来的 --english 输出确实出自那份工具', OLD.english, then({ english: true }));
    same('记录下来的不带选项的输出确实出自那份工具', OLD.plain, then({}));
  });
  // Tools that still print the English sentences outside the rule boxes find the two terms there.
  const render0 = await import(pathToFileURL(join(lib, 'render.mjs')));
  if (render0.EN_OUTSIDE_RULES === undefined) {
    group('术语表的链接（那份工具还输出框外的英文句）', () => {
      const blocks = old.parse.parseFile(stripped, FILE).blocks, head = blocks.find((b) => b.t === 'h' && b.level === 1);
      const before = render0.renderChapter({ key: 'A', code: 'A', kind: '', figPrefix: 'A', title: head?.title, en: head?.en, blocks }, SUBJECT);
      same('改动前这两条术语有链接，改动后没有', render0.renderGlossary(SUBJECT, TERMS, before.search).unlinked, []);
    });
  }
}

// ---------------------------------------------------------------- 7. the command line and the other scripts
const TMP = mkdtempSync(join(tmpdir(), 'format-v2-'));
try {
  const node = (script, ...args) => spawnSync(process.execPath, [script, ...args], { cwd: ROOT, encoding: 'utf8' });
  group('命令行：check.mjs', () => {
    const plainRun = node('tools/check.mjs', FILE), en2 = node('tools/check.mjs', FILE, '--en2'), english = node('tools/check.mjs', FILE, '--english'), both = node('tools/check.mjs', FILE, '--en2', '--english');
    const stat = (out) => out.stdout.split('\n').find((l) => l.includes('英文：')) || '';
    same('不带选项：统计行照旧', stat(plainRun), '  英文：规则框 7 句 · 正文和提示框 8 句（小标题 18 个）· 英文字母占 38%');
    same('--english：统计行照旧', stat(english), stat(plainRun));
    same('--en2：统计行写明框外英文的句数', stat(en2), '  英文：规则框 7 句 · 框外英文 8 句（小标题 18 个）· 英文字母占 38%');
    same('有错误时退出码是 1', [plainRun.status, en2.status, english.status], [1, 1, 1]);
    same('--en2 报的错误条数与库函数一致', (/错误 (\d+) 处/.exec(en2.stdout) || [])[1], String(modes.en2.errors.length));
    check('--en2 的输出里有新的错误', en2.stdout.includes(`${FILE}:${at('An English sentence in the text')}  ${EN2_ERROR}`));
    same('两个选项同时给，输出与 --en2 相同', both.stdout, en2.stdout);
    const file = join(TMP, 'clean.md');
    writeFileSync(file, CLEAN);
    const clean = node('tools/check.mjs', file, '--en2');
    check('没有框外英文时统计行不写这一项', /^  英文：规则框 1 句（小标题 1 个）· 英文字母占 \d+%$/.test(stat(clean)), stat(clean));
    check('合乎新规范的文件通过，退出码是 0', clean.status === 0 && clean.stdout.includes('  通过') && !clean.stdout.includes('错误') && !clean.stdout.includes('提示'), clean.stdout);
    const viaBook = checkFile(join(ROOT, FILE), loadSkeleton(), null, { en2: true });
    same('book.mjs 的 checkFile 把 en2 传给检查', viaBook.errors.map((e) => e.msg), modes.en2.errors.map((e) => e.msg));
  });

  // terms.mjs and numbers.mjs read the sources with regular expressions; they run here on a small book of their own.
  group('terms.mjs 和 numbers.mjs 读得懂小标题', () => {
    mkdirSync(join(TMP, 'tools'));
    mkdirSync(join(TMP, 'content', 'torts'), { recursive: true });
    mkdirSync(join(TMP, 'content', 'glossary'));
    for (const f of ['terms.mjs', 'numbers.mjs']) copyFileSync(join(TOOLS, f), join(TMP, 'tools', f));
    writeFileSync(join(TMP, 'content', 'skeleton.json'), JSON.stringify({ subjects: [{ key: 'torts' }] }));
    // The glossary disagrees with the text on purpose: a term turns up in the findings only if its gloss was read.
    writeFileSync(join(TMP, 'content', 'glossary', 'torts.tsv'), 'bona fide purchaser\t善意购买人\nowner\t所有人\nbailee\t保管人\n');
    writeFileSync(join(TMP, 'content', 'torts', 'A-1.md'), ['## A.1 测试 | Test', '',
      '- __**善意买受人**__（bona fide purchaser）。支付了对价、又不知道在先权益的买受人。',
      '- __车主__（owner）：经其许可开车的人有过失的，车主负责。',
      '- __责任的范围__。受寄人（bailee）不在此列。',
      '- __上诉期限__：须在 ==30 天==内提出。', ''].join('\n'));
    const out = join(TMP, 'terms.json');
    const terms = spawnSync(process.execPath, [join(TMP, 'tools', 'terms.mjs'), 'torts', '--json', out], { encoding: 'utf8' });
    const found = terms.status === 0 ? Object.fromEntries((JSON.parse(readFileSync(out, 'utf8')).byFile.torts?.['A-1'] || []).map((x) => [x.en, x.found])) : {};
    same('terms.mjs：__**善意买受人**__（bona fide purchaser）认成 善意买受人 = bona fide purchaser', found['bona fide purchaser'], '善意买受人');
    same('terms.mjs：__车主__（owner）认成 车主 = owner', found.owner, '车主');
    same('terms.mjs：小标题后面正文里的术语注释照常认', found.bailee, '受寄人');
    const nums = spawnSync(process.execPath, [join(TMP, 'tools', 'numbers.mjs'), 'torts', '--json', join(TMP, 'numbers.json')], { encoding: 'utf8' });
    const items = nums.status === 0 ? JSON.parse(readFileSync(join(TMP, 'numbers.json'), 'utf8')) : [];
    same('numbers.mjs：小标题所在的句子里不带标记', items.map((x) => [x.mark, x.text]), [['30 天', '- 上诉期限：须在 30 天内提出。']]);
  });
} finally {
  rmSync(TMP, { recursive: true, force: true });
}

// ---------------------------------------------------------------- 8. names in lint.mjs
// A helper of lintFile and a variable of one of its blocks with the same name: inside that block the helper is out
// of reach, and a call to it there fails only when the line runs.
group('lint.mjs：辅助函数不和别的声明重名', () => {
  const code = readFileSync(join(TOOLS, 'lib', 'lint.mjs'), 'utf8');
  const helpers = [...code.matchAll(/\b(?:const|let)\s+([A-Za-z_]\w*)\s*=\s*(?:\([^)]*\)|[A-Za-z_]\w*)\s*=>|\bfunction\s+([A-Za-z_]\w*)/g)].map((m) => m[1] || m[2]);
  const declared = (name) => (code.match(new RegExp(`\\b(?:const|let|var|function)\\s+${name}\\b`, 'g')) || []).length;
  check('找得到辅助函数', helpers.includes('err') && helpers.includes('leadFault'), helpers.join(' '));
  same('声明了不止一次的名字', [...new Set(helpers)].filter((name) => declared(name) > 1), []);
});

// ---------------------------------------------------------------- 9. the reader's side
// reader.css and reader.js are not the tools', but the pages the tools write count on them. These are notes.
{
  const read = (name) => { try { return readFileSync(join(ROOT, name), 'utf8'); } catch { return null; } };
  const css = read('reader.css'), js = read('reader.js'), page = read('index.html');
  if (css !== null) {
    const rules = [...css.replace(/\/\*[^]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]]);
    const has = (selector, body = /\S/) => rules.some(([sel, decl]) => selector.test(sel) && body.test(decl));
    if (!has(/\.lead(?![\w-])/, /text-decoration|font-weight|font-style|background|color/)) notes.push('reader.css 里没有 .lead 的样式：开头的小标题会显示成普通文字');
    if (!has(/\.tno(?![\w-])/)) notes.push('reader.css 里没有 .tno 的样式：知识点的序号会和标题一样大、一样黑');
    if (!has(/\.tno\s*\+\s*\.ttl/, /max-width/)) notes.push('reader.css 里没有找到 “.tno + .ttl” 的 max-width 规则：序号和标题并排时，比一行长的标题（手机宽度）会整个掉到下一行，序号单独留在上面');
    else if (!has(/\.ttl(?![\w-])/, /text-wrap\s*:\s*(?:balance|pretty)/)) notes.push('reader.css 里知识点的标题（.ttl）没有 text-wrap: balance：折成两行的标题（手机宽度），第二行可能只剩一个字');
  }
  if (js !== null) {
    const flash = /function flash\([^]*?\n  \}\n/.exec(js);
    if (flash && !/\.tno/.test(flash[0])) notes.push('reader.js 的 flash() 没有跳过 .tno：搜索词是数字时（如“3 年”），点搜索结果后闪烁的可能是知识点的序号所在的标题，而不是命中的那一段');
    if (/class: 'enl'/.test(js)) notes.push('reader.js 首页“体例”里还有正文英文句（.enl）的示例；页面里已经不输出这种段落');
  }
  // “要点” hides the paragraphs and the lists of a topic. The English sentences used to stay; now nothing does.
  if (page !== null && !EN_OUTSIDE_RULES && /英文规则句/.test(page)) notes.push('index.html 的提示语还说“要点”留下“英文规则句”；规则框以外已经没有英文句，只有段落和列表的知识点在“要点”里只剩标题');
}

console.log(failed.length ? `\n未通过 ${failed.length} 项（通过 ${passed} 项）：\n${failed.map((f) => '  - ' + f).join('\n')}` : `\n全部通过（${passed} 项）。`);
if (notes.length) console.log(`\n阅读器那一边有 ${notes.length} 处要留意（不算未通过）：\n${notes.map((n) => '  - ' + n).join('\n')}`);
process.exit(failed.length ? 1 : 0);
