export const meta = {
  name: 'appendix-civpro',
  description: 'Write one subject\'s appendix of time limits and key numbers, review it independently against primary sources and against the chapters, fix, then verify',
  phases: [
    { title: 'Compile', detail: 'one editor gathers every time limit and number of the subject into the appendix' },
    { title: 'Review', detail: 'independent checks: federal or majority rule against primary sources, California column, completeness against each group of chapters, presentation as rendered' },
    { title: 'Fix', detail: 'one editor applies the findings' },
    { title: 'Verify', detail: 'independent row-by-row verification' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "civpro", "subjectName": "民事诉讼法", "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3"], "title": "联邦事物管辖"}, {"name": "A-2", "codes": ["A.4", "A.5", "A.5(a)", "A.6", "A.6(a)", "A.7", "A.8"], "title": "联邦事物管辖"}, {"name": "A-3", "codes": ["A.9", "A.10"], "title": "联邦事物管辖"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2"], "title": "对人管辖"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.2"], "title": "送达与通知"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2"], "title": "地区管辖与移转"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2"], "title": "联邦法院适用的法律"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.2(a)", "F.3", "F.4"], "title": "禁令与临时限制令"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.5(a)", "G.5(b)", "G.5(c)"], "title": "诉状"}, {"name": "G-2", "codes": ["G.6", "G.7", "G.7(a)", "G.8"], "title": "诉状"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3"], "title": "向法院所作的证明与制裁"}, {"name": "I-1", "codes": ["I.1", "I.2", "I.3", "I.3(a)", "I.3(b)", "I.4", "I.5"], "title": "当事人与请求的合并"}, {"name": "I-2", "codes": ["I.6", "I.7", "I.7(a)", "I.8"], "title": "当事人与请求的合并"}, {"name": "J-1", "codes": ["J.1", "J.2", "J.3", "J.3(a)", "J.4"], "title": "发现程序"}, {"name": "J-2", "codes": ["J.5", "J.6", "J.6(a)", "J.7", "J.7(a)", "J.8", "J.9"], "title": "发现程序"}, {"name": "J-3", "codes": ["J.10", "J.11", "J.11(a)", "J.12"], "title": "发现程序"}, {"name": "K-1", "codes": ["K.1", "K.1(a)", "K.1(b)", "K.2", "K.3"], "title": "审前会议与审前令"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)", "L.2", "L.3"], "title": "动议"}, {"name": "L-2", "codes": ["L.4", "L.4(a)", "L.5", "L.5(a)"], "title": "动议"}, {"name": "L-3", "codes": ["L.6"], "title": "动议"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4"], "title": "裁决与判决"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "请求排除与争点排除"}, {"name": "O-1", "codes": ["O.1", "O.1(a)", "O.1(b)", "O.1(c)", "O.1(d)", "O.1(e)", "O.1(f)", "O.1(g)", "O.1(h)"], "title": "上诉"}, {"name": "O-2", "codes": ["O.2"], "title": "上诉"}], "groups": [{"chapters": ["第 A 章", "第 B 章", "第 C 章", "第 D 章", "第 E 章"], "files": ["A-1", "A-2", "A-3", "B-1", "C-1", "D-1", "E-1"]}, {"chapters": ["第 F 章", "第 G 章", "第 H 章", "第 I 章"], "files": ["F-1", "G-1", "G-2", "H-1", "I-1", "I-2"]}, {"chapters": ["第 J 章", "第 K 章"], "files": ["J-1", "J-2", "J-3", "K-1"]}, {"chapters": ["第 L 章", "第 M 章"], "files": ["L-1", "L-2", "L-3", "M-1"]}, {"chapters": ["第 N 章", "第 O 章"], "files": ["N-1", "O-1", "O-2"]}], "big": true, "caColumn": true, "byNumber": true}
const S = cfg.subject
const NAME = cfg.subjectName
const FILE = `content/${S}/T-1.md`
const TMP = `/tmp/claude-0/s/947319725202/scratchpad/appendix/${S}`
const FIGS = `/tmp/claude-0/s/947319725202/scratchpad/figs/${S}/T-1`
const fileList = cfg.files.map((f) => `content/${S}/${f.name}.md（${f.codes.length ? f.codes[0] + (f.codes.length > 1 ? ' 至 ' + f.codes[f.codes.length - 1] : '') : '章首'}，${f.title}）`).join('\n')
const CHECKS = `node tools/check.mjs ${FILE} --english
node tools/numbers.mjs ${S} --check
node tools/figshots.mjs ${S} T-1 --out ${FIGS}`

const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则 /rules/frcp/rule_12 、/rules/frap/rule_4 、/rules/fre/rule_803 、/rules/frcrmp/rule_11 ，法典 /uscode/text/28/1446 ，UCC /ucc/2/2-725 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码）。其他网站在这个环境里都打不开，不要尝试。加州法条（CCP、CEC、Civ. Code、Cal. Rules of Court 等）打不开原文：可以用 WebSearch 检索，它只返回检索结果的摘要，用来核对条文的现行内容和近年的修正（今天是 2027 年 1 月，注意 2025、2026 年通过、2026 年或 2027 年 1 月 1 日生效的修正）。检索摘要只作线索：有两个以上可靠来源（法院、州律师协会、法律出版机构）互相印证的才算核实；只有一个来源、来源之间说法不一或者看不出生效日期的，算没有核实，写进报告的未决问题。`

const common = `工作目录：${ROOT}（下面的路径都相对于它）
这是一本写给中文读者的加州律师考试（California Bar Exam）教材，读者把它当唯一的教材。每科最后有一章附录“期限与数字对照表”，把散在各章的期限和需要记住的数字收到一处，考前集中记忆、做题时查对。现在做的是「${NAME}」一科的附录 ${FILE}。
附录的写法：content/APPENDIX.md。文风、文件格式、图的写法和长度限制：content/AUTHORING.md。英文的要求：content/ENGLISH.md。
本科目各章的源文件：
${fileList}
章节编号总表：content/outline/${S}.txt`

const FINDINGS = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          where: { type: 'string', description: '附录里的位置：哪个小标题下哪张表的哪一行（行名），或者哪张图；遗漏的写“缺”' },
          kind: { type: 'string', enum: ['wrong-number', 'wrong-trigger', 'wrong-cite', 'wrong-ref', 'mismatch-chapter', 'missing', 'should-not-be-here', 'duplicate', 'index', 'unclear', 'layout', 'style', 'english', 'figure'] },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          problem: { type: 'string', description: '问题是什么，依据是什么（条文原文、正文的文件和行号）' },
          fix: { type: 'string', description: '改成什么：给出可以直接替换的行或单元格' },
        },
        required: ['where', 'kind', 'severity', 'problem', 'fix'],
      },
    },
    chapter_problems: {
      type: 'array',
      description: '审查中发现的正文（各章）里的错误、两处不一致或者缺漏。附录的编辑不改正文，这些交给总编。',
      items: { type: 'object', properties: { file: { type: 'string', description: '文件名，如 L-3' }, line: { type: 'number' }, text: { type: 'string', description: '照录有问题的原文' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['file', 'text', 'problem', 'fix'] },
    },
    verified: { type: 'string', description: '你核对了哪些内容、用了哪些原始资料，多少行核对无误' },
    open: { type: 'array', items: { type: 'string' }, description: '无法核实的内容' },
  },
  required: ['findings'],
}
const COMPILE_SCHEMA = {
  type: 'object',
  properties: {
    written: { type: 'boolean', description: '是否写了附录；这一科的期限和数字太少、不值得做附录时为 false' },
    skip_reason: { type: 'string' },
    check_passed: { type: 'boolean' },
    groups: { type: 'array', items: { type: 'string' }, description: '各小标题的名称，按顺序' },
    rows: { type: 'number' }, tables: { type: 'number' }, figures: { type: 'number' },
    left_out: { type: 'array', items: { type: 'string' }, description: '正文里标出而没有收进附录的数字，分类说明理由' },
    unmarked: { type: 'array', items: { type: 'string' }, description: '正文里没有用 ==…== 标出、但收进了附录的期限：文件、节、数字' },
    chapter_problems: FINDINGS.properties.chapter_problems,
    open: { type: 'array', items: { type: 'string' } },
  },
  required: ['written', 'check_passed'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    applied: { type: 'array', items: { type: 'string' } },
    rejected: { type: 'array', items: { type: 'object', properties: { finding: { type: 'string' }, reason: { type: 'string' } }, required: ['finding', 'reason'] } },
    chapter_problems: FINDINGS.properties.chapter_problems,
    open: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'applied', 'rejected'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['ok', 'needs-work'] },
    check_passed: { type: 'boolean' },
    rows_checked: { type: 'number' },
    fixed: { type: 'array', items: { type: 'string' }, description: '你直接改正的地方' },
    remaining: { type: 'array', items: { type: 'string' }, description: '仍然存在、你没有把握改的问题' },
    chapter_problems: FINDINGS.properties.chapter_problems,
    open: { type: 'array', items: { type: 'string' } },
  },
  required: ['verdict', 'check_passed'],
}

const compilePrompt = `${common}

你的任务：写出 ${FILE}。

先读 content/APPENDIX.md 全文，再读 content/AUTHORING.md 里关于文风（第一部分）、文件格式、表格和 timeline 图的部分。然后：

1. 运行 mkdir -p ${TMP} && node tools/numbers.mjs ${S} > ${TMP}/numbers.txt ，把 ${TMP}/numbers.txt 从头到尾读完（文件长就分段读，不要只读开头）。它列出正文里每一处用 ==…== 标出的数字、所在的节和那句话。
2. 只看那一句不够。对每一个有期限的节，回到源文件把讲这个期限的段落、表和加州框读一遍：从什么时候起算，有什么例外，依据哪一条，联邦规则（或多数规则）与加州法有什么不同。${cfg.big ? '这一科期限很多，按章逐个文件做，做完一章再做下一章，最后几章要和前几章一样仔细。' : ''}
3. 正文里没有标记的期限也要找出来：用 Grep 在 content/${S}/ 里检索“天内”“日内”“个月内”“年内”“小时内”“天前”“法院日”“不得迟于”“不少于”“最长”“届满”“时效”等说法，逐条看是不是一个应当收的期限。
4. 按 APPENDIX.md 第三部分决定分组和顺序，写出附录。${cfg.caColumn ? '这一科联邦规则（或多数规则）与加州法各有规定，表用“事项 | 联邦规则（或多数规则） | 加州 | 出处”四栏。' : '这一科以一套规则为主，加州另有规定的地方在“说明”里写明或者单列一组。'}${cfg.byNumber ? '阶段表之后要有“按数字查”一组。' : '数字多到容易混淆时，加“按数字查”一组；不多就不加。'}
5. 期限有先后顺序的地方配 timeline 图（APPENDIX.md 第四部分）。

要求：
- 附录不讲新规则，每个数字都来自正文并注明出处，写法与正文完全一致。附录与正文说法不同的地方，以你核实后的正确说法为准写进附录，同时把正文的问题记下来。
- 你不改正文。写附录的过程中发现的正文问题都写进报告的 chapter_problems：同一个期限在两节里数字不一样；起算点或条文号两处说法不同；正文的数字与条文原文不符；考试会考的期限正文里没有。每条写明文件、行号、原文、问题和建议的改法。这是这项工作的重要副产品，不要漏。
- 拿不准的期限，查原始资料再写。${NET}
- 文风按 AUTHORING.md 第一部分：平实的书面语，不写口号、学习建议和提示语，不用感叹号。章导语一段，说明表的内容、排列顺序和各栏的意思。
- 只修改 ${FILE} 这一个文件。不要运行 tools/build.mjs。
- 这一科如果列不满十行有用的内容，不写附录，回复 written: false 并说明理由。

写完后依次运行：
${CHECKS}
check.mjs 的错误全部改正，提示逐条看。numbers.mjs --check 的第一、二、三类必须清零；第四、五类逐条看，该收的收进去，不收的要有理由。figshots 生成的截图（每张图、每张表各有电脑和手机两张，另有 index.json 列出量出来的问题）用 Read 工具逐张看：表在手机上是否放得下、是否好读，图是否清楚；有问题就改，改完重新截图。

最后把整个附录从头到尾再读一遍，逐行对照正文核对数字、起算点、条文号和出处，然后按要求的结构回复。`

const lawPrompt = (part, parts) => `${common}

你是美国法教授，熟悉联邦规则和加州实务。附录 ${FILE} 刚写好。你的任务是核对其中${cfg.caColumn ? '“联邦规则”（或“多数规则”）一栏' : '联邦规则、多数规则、UCC 和宪法条文'}的每一个期限和数字是否正确。只报告，不要修改任何文件。

先读 content/APPENDIX.md，再读 ${FILE} 全文。${parts > 1 ? `附录按小标题分组；你负责${part === 1 ? '前一半的小标题（小标题总数是单数时，中间那个归你）' : '后一半的小标题（小标题总数是单数时，中间那个不归你）'}下面的全部表和图。“按数字查”一组里属于这些阶段的条目也归你。` : ''}

假定其中有错误。对你负责的每一行：
1. 找到原始资料。联邦规则、联邦法典、UCC、宪法条文都要打开原文看，不要凭印象。${NET}
2. 逐项核对：数字；单位（天、法院日、日历日、月、年）；起算点（送达后、登记后、提交后、判决后、知道后）；是“之内”还是“至少提前”；例外和延长（例如美国政府为当事人、境外送达、放弃送达、邮寄送达加时、法院能不能延长）；条文号是否写对；行名的英文是否是通行的说法。
3. 核对现行有效：联邦规则近年的修订是否反映（例如 2009 年把大部分期限改为 7 的倍数，此后各次修订）。
4. 再对照正文：附录这一行注明的出处（[[…]]）那一节是不是这样说的。附录与正文不一致的，指出哪一边对；正文错了的，写进 chapter_problems。

另外检查图（timeline）：节点的先后、节点上的期限与表是否一致，与条文是否一致。

每条意见写明位置、类型、严重程度（high：数字、单位、起算点错误；medium：例外漏掉、条文号不准、说法不精确；low：表达）、问题和依据（引用你看到的条文原文）、改成什么。核对无误的行不用逐条写，在 verified 里说明你核对了多少行、看了哪些条文。打不开原文、无法核实的，写进 open。`

const caPrompt = `${common}

你是加州执业律师，熟悉加州民事诉讼法典、证据法典、民法典和法院规则，也熟悉它们与联邦规则、多数规则的差别。附录 ${FILE} 刚写好。你的任务是核对其中所有加州法的期限和数字（${cfg.caColumn ? '“加州”一栏，以及' : ''}正文、提示框和图里凡是讲加州的地方）。只报告，不要修改任何文件。

先读 content/APPENDIX.md，再读 ${FILE} 全文。

假定其中有错误。对每一处加州的期限或数字：
1. 对照正文：出处（[[…]]）那一节的加州框或对照表是不是这样说的，数字、起算点、条文号是否一致。不一致的指出来。
2. 对照你掌握的加州法：数字、单位（加州很多期限用法院日 court days，邮寄送达的加时是州内 5 个日历日）、起算点、条文号是否正确；有没有把联邦的数字错填到加州一栏，或者反过来；加州与联邦不同而附录写了“相同”的，或者相同而写成不同的。
3. 核对现行有效，特别是近两年的修正。${NET}
4. 加州考试的论述题会考、正文也讲了、而附录没有收的加州期限，列为遗漏。正文没有讲的加州期限不要建议补进附录，如果它是考试会考的重点，写进 chapter_problems。

每条意见写明位置、类型、严重程度、问题和依据、改成什么。你确认无误的，在 verified 里概括；你凭记忆认为正确、但在这个环境里没有两个可靠来源印证的条文，逐条列在 open 里（条文号和附录里的说法），留待以后对照官方文本复核。`

const completePrompt = (g) => `${common}

你是这本教材的责任编辑，任务是核对附录有没有漏收、错收、引错。只报告，不要修改任何文件。

你负责的是这几章：${g.chapters.join('、')}（文件：${g.files.map((f) => `content/${S}/${f}.md`).join('、')}）。别的章由别人核对。

做法：
1. 读 content/APPENDIX.md，再读 ${FILE} 全文。
2. 运行 node tools/numbers.mjs ${S} ，在输出里找到你负责的各章的部分（按节列出了每一处 ==…== 标记）；再运行 node tools/numbers.mjs ${S} --check 和 node tools/numbers.mjs ${S} --check --all ，看第一到第五类里属于你这几章的条目。
3. 把你负责的每个文件从头到尾读一遍（文件长就分段读完，不要跳）。边读边记下其中出现的每一个期限和要记的数字，不论有没有 ==…== 标记：多长，从何时起算，条文号，是联邦的（或多数规则）还是加州的，在哪一节。
4. 逐个到附录里去找：
   - 附录没有收的：是不是应当收（APPENDIX.md 第一部分）。应当收的列为 missing，给出可以直接加进去的一行（放在哪个小标题下的哪张表里，四栏怎么写）。
   - 附录收了的：数字、单位、起算点、例外、条文号与正文是否完全一致；出处指向的节对不对，是不是讲这个期限最详细的那一节；行名是否准确。
   - 附录里出处指向你这几章、而正文里找不到的内容：列出来（should-not-be-here 或 mismatch-chapter）。
   - “按数字查”一组里属于你这几章的条目：是否与阶段表一致，有没有漏。
5. 读正文时如果发现同一个期限在不同地方说法不一致，或者数字与你确知的规则不符，写进 chapter_problems。

每条意见写明位置、类型、严重程度（high：数字或起算点与正文不一致、重要期限漏收；medium：例外漏掉、出处指错、次要期限漏收；low：行名和表达）、问题和依据（正文的文件和行号）、改成什么。在 verified 里写明你读了哪些文件、共核对了多少个期限。`

const readerPrompt = `${common}

你是这本书的版式编辑，也是一位正在备考的读者。附录 ${FILE} 刚写好。你的任务是从“好不好查、好不好记、排得清不清楚”的角度检查它。只报告，不要修改任何文件。

做法：
1. 读 content/APPENDIX.md 和 content/AUTHORING.md（文风、格式、图表的要求），再读 ${FILE} 全文。
2. 运行 node tools/figshots.mjs ${S} T-1 --out ${FIGS} ，读 ${FIGS}/index.json ，再用 Read 工具逐张看截图：每张表、每张图都有电脑（desk）和手机（phone）两张，一张都不要漏。
3. 运行 node tools/check.mjs ${FILE} --english ，看有没有错误和提示。

检查：
- 分组和顺序：小标题是否按事情发生的先后（或者清楚的主题）排列，名称是否一眼看得懂；一张表是否太长（超过 14 行）或者太碎；同一个期限是否在两张表里重复出现而说法不同。
- 栏：是否不超过四栏；最后一栏是否是“出处”；每一行是否都有出处；加州一栏“相同”“—”的用法是否一致，章导语是否说明了“—”的意思。
- 行名：是否是名词短语、带英文、不超过 20 个字；同类的行写法是否一致。
- 单元格：是否先数字、再起算点、最后条文号；有没有把大段正文搬进来（超过 40 个字的单元格逐个看）；例外是否用 <br> 分行；数字是否都用 ==…== 标出，单位是否齐全。
- 手机截图：四栏的表在 390 宽的屏幕上是否放得下，有没有哪一栏被挤成一两个字一行，有没有横向滚动；行名栏和出处栏是否过宽。需要时建议调整（缩短行名、把两栏并成一栏、拆表）。
- “按数字查”：是否从小到大；每个数字下面的条目是否好读；与前面的阶段表是否一致（抽查十处以上）。
- 图：时间轴是否清楚，节点的文字是否被截断，先后是否正确，与表是否一致；图有没有只是把表重复一遍；还有哪段流程值得画而没有画。
- 文风：有没有口号、学习建议、提示语、感叹号、“注意”“牢记”之类的话；章导语是否平实。
- 英文：每个小标题、每个行名是否有英文，英文是否是考试里通行的说法。
- 作为读者：考前最想查的几个期限（你自己列十个这一科最常考的）是否都能在十秒内找到；有没有找不到或者要翻好几处的。

每条意见写明位置（小标题、表题、行名，或者截图文件名）、类型、严重程度、问题、改成什么。`

const fixPrompt = (reviews, compile) => `${common}

附录 ${FILE} 已经写好，并由几位审稿人分别从法律（联邦规则或多数规则、加州法）、完整性（逐章对照正文）和版式的角度审过。你的任务是落实审稿意见，把附录改到可以定稿。

先读 content/APPENDIX.md，再读 ${FILE} 全文。

初稿编辑的报告：
${JSON.stringify(compile, null, 1)}

审稿意见（按审稿人分组）：
${JSON.stringify(reviews, null, 1)}

做法：
1. 逐条处理。涉及数字、单位、起算点、条文号的意见，先自己核实再改：回到正文看出处那一节，联邦规则和联邦法典打开原文看。${NET}
   审稿人之间意见相反的，以原始资料为准；原始资料查不到的，以正文为准，并写进 open。
2. 意见成立的就改；核实后不成立的不改，在回复的 rejected 里写明理由。遗漏的期限补进相应的表里，同时补进“按数字查”（如果有这一组）。
3. 版式意见：按建议调整分组、栏、行名和单元格；改完运行 figshots 重新截图，用 Read 工具看改动过的表和图在电脑和手机上的样子。
4. 你不改正文。审稿人报告的正文问题（chapter_problems）和你自己发现的，去掉重复之后汇总在回复的 chapter_problems 里；其中涉及附录里的数字的，附录按核实后的正确说法写。
5. 全部改完后运行：
${CHECKS}
   check.mjs 不能有错误；numbers.mjs --check 的第一、二、三类必须清零，第四、五类逐条确认。
6. 最后把附录从头到尾读一遍。“按数字查”的每一条都要能在前面的表里找到，说法一致。

只修改 ${FILE} 这一个文件。不要运行 tools/build.mjs。`

const verifyPrompt = (part, parts, fix) => `${common}

附录 ${FILE} 已经写好、审过、改过。你是最后一道独立核对：逐行确认它可以定稿。发现的小问题直接改正；没有把握的不要改，写进报告。

先读 content/APPENDIX.md，再读 ${FILE} 全文。${parts > 1 ? `你负责${part === 1 ? '前一半的小标题（小标题总数是单数时，中间那个归你）' : '后一半的小标题（小标题总数是单数时，中间那个不归你），以及“按数字查”一组'}；另一半由另一位核对。` : ''}

修订编辑的报告（改了什么、哪些意见没有采纳及理由）：
${JSON.stringify(fix, null, 1)}

对你负责的每一行（不是抽查，是每一行）：
1. 打开它注明的出处那一节（用 Grep 找到“## 编号”或“### 编号”所在的文件和位置，读相关的段落、表和加州框），确认附录的数字、单位、起算点、例外、条文号与正文一致，出处没有指错。
2. 联邦规则、联邦法典、UCC 的期限，打开原文再核对一遍数字、单位和起算点。${NET}
3. 没有采纳的审稿意见，看理由是否成立。
${parts === 1 || part === 2 ? '4. “按数字查”一组（如果有）：每一条都到前面的表里找到对应的行，确认说法一致；从小到大的顺序没有错。\n' : ''}
然后运行：
${CHECKS}
check.mjs 不能有错误；numbers.mjs --check 的第一、二、三类必须是零。用 Read 工具看${parts > 1 ? '你负责的' : ''}表和图的截图（电脑和手机）。

发现的问题：数字、出处、条文号、错字这类确定的小问题直接改（只能改 ${FILE}，改完重新运行检查）；需要取舍的问题不要改，写进 remaining。正文的问题写进 chapter_problems。不要运行 tools/build.mjs。

回复：verdict（ok：可以定稿；needs-work：还有没解决的问题），检查是否通过，核对了多少行，你改了什么，还剩什么问题。`

phase('Compile')
const compile = await agent(compilePrompt, { label: `compile ${S}`, phase: 'Compile', schema: COMPILE_SCHEMA })
if (!compile || !compile.written) return { subject: S, written: false, reason: compile ? compile.skip_reason : 'compile failed', compile }

phase('Review')
const lawParts = cfg.big ? 2 : 1
const reviewers = [
  ...Array.from({ length: lawParts }, (_, k) => ({ key: `law-${k + 1}`, prompt: lawPrompt(k + 1, lawParts) })),
  { key: 'california', prompt: caPrompt },
  ...cfg.groups.map((g, k) => ({ key: `complete-${k + 1}`, prompt: completePrompt(g) })),
  { key: 'reader', prompt: readerPrompt },
]
const reviewed = await parallel(reviewers.map((r) => () => agent(r.prompt, { label: `review ${S}:${r.key}`, phase: 'Review', schema: FINDINGS }).then((res) => ({ reviewer: r.key, ...res }))))
const reviews = reviewed.filter(Boolean)
const lost = reviewers.filter((r) => !reviews.some((x) => x.reviewer === r.key)).map((r) => r.key)
if (lost.length) log(`${S}: 这些审稿人没有返回结果：${lost.join('、')}`)

phase('Fix')
const fix = await agent(fixPrompt(reviews.map((r) => ({ reviewer: r.reviewer, findings: r.findings, chapter_problems: r.chapter_problems || [], open: r.open || [] })), compile), { label: `fix ${S}`, phase: 'Fix', schema: FIX_SCHEMA })

phase('Verify')
const vParts = cfg.big ? 2 : 1
const verified = await parallel(Array.from({ length: vParts }, (_, k) => () => agent(verifyPrompt(k + 1, vParts, fix), { label: `verify ${S}:${k + 1}`, phase: 'Verify', schema: VERIFY_SCHEMA })))

const count = (sev) => reviews.reduce((n, r) => n + (r.findings || []).filter((f) => f.severity === sev).length, 0)
const chapterProblems = [
  ...(compile.chapter_problems || []).map((x) => ({ from: 'compile', ...x })),
  ...reviews.flatMap((r) => (r.chapter_problems || []).map((x) => ({ from: r.reviewer, ...x }))),
  ...((fix && fix.chapter_problems) || []).map((x) => ({ from: 'fix', ...x })),
  ...verified.filter(Boolean).flatMap((v) => (v.chapter_problems || []).map((x) => ({ from: 'verify', ...x }))),
]
return {
  subject: S, written: true,
  compile: { groups: compile.groups, rows: compile.rows, tables: compile.tables, figures: compile.figures, left_out: compile.left_out, unmarked: compile.unmarked, open: compile.open },
  findings: { high: count('high'), medium: count('medium'), low: count('low'), lostReviewers: lost },
  fix: fix ? { check_passed: fix.check_passed, applied: (fix.applied || []).length, rejected: fix.rejected, open: fix.open } : null,
  verify: verified.map((v) => v && { verdict: v.verdict, check_passed: v.check_passed, rows_checked: v.rows_checked, fixed: v.fixed, remaining: v.remaining, open: v.open }),
  chapterProblems,
  open: [...(compile.open || []), ...reviews.flatMap((r) => r.open || []), ...((fix && fix.open) || []), ...verified.filter(Boolean).flatMap((v) => v.open || [])],
}
