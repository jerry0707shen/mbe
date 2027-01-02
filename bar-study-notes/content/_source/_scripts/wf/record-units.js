export const meta = {
  name: 'record-units',
  description: 'Go through every open question the editors left on the finished units of one subject: check what can be checked against primary sources, correct or soften the text where needed, confirm every change, and return the items that remain unverified',
  phases: [
    { title: 'Triage', detail: 'one checker per file goes through its open questions' },
    { title: 'Confirm', detail: 'independent check of every change and of every remaining item' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = /*ARGS*/{}
const units = /*UNITS*/[]
const S = cfg.subject
const DIFF = (name) => (cfg.base ? `diff -u ${cfg.base}/${name}.md content/${S}/${name}.md` : `git diff -- content/${S}/${name}.md`)
const DIFFNOTE = cfg.base ? '前一个文件是这一步开始之前的版本；不要用 git diff，检查点提交会使它看不到改动' : '相对于上一次提交'
const NAME = cfg.subjectName
const FIGS = '/tmp/claude-0/s/947319725202/scratchpad/figs'
const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则及咨询委员会注释 /rules/fre/rule_803 、/rules/frcp/rule_12 、/rules/frcrmp/rule_11 、/rules/frap/rule_4 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。加州法典、加州判例、各州判例、Restatement 条文在这个环境里都查不到原文：不要尝试打开别的网站，也不要用搜索结果的摘要当作原文。下载的网页、自己写的脚本和临时文件一律放在你自己新建的目录里（mktemp -d -p /tmp/claude-0/s/947319725202/scratchpad），不要往那个目录下已有的子目录（lii、dl、scripts、bin、work 等）里写，也不要改动里面的文件：别的编辑正在用。`

const KINDS = ['ca-statute', 'ca-case', 'ca-instruction', 'ca-rule', 'state-law', 'lower-federal', 'restatement', 'exam', 'foreign', 'other']
const TRIAGE = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean', description: '检查命令没有错误' },
    items: {
      type: 'array',
      description: '清单里的每一条各对应一项，顺序相同',
      items: {
        type: 'object',
        properties: {
          n: { type: 'integer', description: '清单里的序号，从 1 起' },
          status: { type: 'string', enum: ['stale', 'verified', 'corrected', 'unverified', 'decided'] },
          what: { type: 'string', description: '一两句话：核对了什么网址、改了哪里（原文→改后）、怎么决定的，或者为什么已不适用' },
        },
        required: ['n', 'status', 'what'],
      },
    },
    record: {
      type: 'array',
      description: '处理完之后，正文里仍然没有核对到原文的内容。每一处一项；同一处被几条问题提到的只写一项',
      items: {
        type: 'object',
        properties: {
          code: { type: 'string', description: '所在的节或小节编号，如 H.6 或 H.6(a)；章导语和科目导读写章的编号' },
          claim: { type: 'string', description: '正文怎么说的，一句中文，不超过 60 个字，写出具体的数字、期限或结论' },
          cite: { type: 'string', description: '正文给出的依据，照正文写：法条号、判例名和年份、指示编号等；正文没有给依据的写“通说”' },
          kind: { type: 'string', enum: KINDS },
          key: { type: 'boolean', description: '答题时会直接用到的数字、期限、要件或加州与联邦的差别，填 true；背景性的说明填 false' },
          note: { type: 'string', description: '有什么间接的印证，或者你对它的把握，不超过 40 个字；没有就留空' },
        },
        required: ['code', 'claim', 'cite', 'kind', 'key'],
      },
    },
    other_files: {
      type: 'array',
      description: '需要在别的文件里改的地方（你不要去改）',
      items: { type: 'object', properties: { file: { type: 'string' }, what: { type: 'string' } }, required: ['file', 'what'] },
    },
  },
  required: ['check_passed', 'items', 'record'],
}
const CONFIRM = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '检查通过，每一处改动都正确，核对记录与正文一致' },
    fixed: { type: 'array', items: { type: 'string' }, description: '你改正的问题' },
    problems: { type: 'array', items: { type: 'string' }, description: '你没能解决的问题' },
    record: TRIAGE.properties.record,
  },
  required: ['ok', 'fixed', 'problems', 'record'],
}

const head = (u) => {
  const file = `content/${S}/${u.name}.md`
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + ' --en2'
  const figs = `node tools/figshots.mjs ${S} ${u.name} --out ${FIGS}/${S}/${u.name}`
  return { file, check, figs }
}
const numbered = (qs) => qs.map((q, k) => `${k + 1}. ${q}`).join('\n')

const POLICY = `正文的写法要与把握程度相称：
- 最高法院判决、联邦规则、联邦法典、UCC：都能核对，核对后照原文写准；核对过的卷号页码保留。
- 加州判例、各州判例和联邦下级法院判例：查不到原文。你确信案名、年份和要旨都无误的，保留案名和年份；卷号页码一律删去（例如 *Li v. Yellow Cab Co.* (1975) 13 Cal.3d 804 改为 *Li v. Yellow Cab Co.* (1975)），因为没有核对过的卷号页码对读者没有用，记错了反而有害。对案名、年份或要旨没有把握的，删去案名，改成不指名的说法（“加州最高法院认为……”“多数法院认为……”），规则本身保留。
- 加州法典、法院规则和陪审团指示（CACI、CALCRIM）：条文号和其中的数字（期限、金额、比例、人数）保留，记入核对记录，以后对照官方文本。你认为条文号或数字很可能有误的，在 note 里写明你认为正确的是什么，不要凭猜测改正文；正文里两处互相矛盾的，取你更有把握的一种并把两处改一致。
- Restatement 条文号：规则是通说的，保留条文号并记入核对记录；规则本身你没有把握的，按下一条处理。
- 各法域做法不一、没有定论，或者只是应试经验的说法：正文要写明“多数法域”“少数法域”“各州不一”“一般认为”，不能写成确定的规则。写得过于肯定的，改准确。
- 加引号的英文原文必须一字不差；没有核对过原文的引文，去掉引号改成转述。
- 不要因为核对不了就删掉规则、例外、例题、数字或加州框。只改表述的确定程度和引用的写法。`

log(`${units.length} 个文件：${units.map((u) => u.name + '(' + u.open.length + ')').join(' ')}`)

const results = await pipeline(
  units,
  async (u) => {
    const h = head(u)
    const r = await agent(`你是一本中文的加州律师考试教材「${NAME}」的核对人。文件 ${h.file} 已经定稿。历次编辑和审稿人在这个文件上留下了 ${u.open.length} 条“未决问题”：没能核对原文的引用，拿不准的规则，留给统稿人决定的事项。请逐条处理：能解决的解决掉，解决不了的整理成简短的核对记录。读者把这本书当作唯一的教材，所以哪些内容没有核对过原文，要如实、准确地列出来。

工作目录：${ROOT}
先读 content/AUTHORING.md 和 content/ENGLISH2.md（编写规范），再通读 ${h.file}。术语表是 content/glossary/${S}.tsv。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。

逐条处理：
1. 在现在的文件里找到这一条所说的内容。这些问题写下之后文件又改过多轮。内容已经删掉、已经改得不再有这个问题，或者这一条只是工作流程上的说明（如“本章还没有补英文”“术语表里缺某个词条”“篇幅超出范围”），归为 stale。
2. 能核对的现在就核对。${NET}
   正文无误的归为 verified，写明核对的网址。正文有误的改正：规则框的中英文、正文、例题、易错点、图和表里涉及同一处的一并改，归为 corrected。
3. 核对不了的归为 unverified，并按下面的规则检查正文的写法，需要改的就改。
4. 留给统稿人决定的编辑问题（某句话留还是删，两种说法取哪一种，译名用哪一个）：按编写规范直接决定并处理，归为 decided。需要改别的文件的写进 other_files，不要动别的文件。

${POLICY}

核对记录（record）：处理完之后，把正文里仍然没有核对到原文的内容逐处列出。只列具体的内容（某个法条号、某个期限或金额、某个判例的要旨、某条按通说写的规则），不列工作说明。除了清单提到的，通读时发现的同类内容（尤其是加州框里的法条号、数字和判例）也要列入：凡是加州法典、加州法院规则、CACI、CALCRIM、加州判例，都属于没有核对过原文的内容，除非你这次核对到了。同一条法条在本文件出现多次的只列一项，code 写最主要的那一处。

改动要小：只改与清单有关的句子和引用的写法，不重写段落，不调整结构，不删减法律内容。
改完运行：${h.check}
必须没有错误。改过图或表的，运行：${h.figs}
然后用 Read 打开改过的图表的截图（NN-desk.png、NN-phone.png），确认显示正常。
只修改这一个文件，不要修改术语表，不要运行 tools/build.mjs。

未决问题清单：
${numbered(u.open)}`, { label: `triage ${S}/${u.name}`, phase: 'Triage', schema: TRIAGE })
    if (!r) throw new Error(`triage failed: ${u.name}`)
    return r
  },
  async (prev, u) => {
    const h = head(u)
    const c = await agent(`你是一位严格的审稿人。中文的加州律师考试教材「${NAME}」的文件 ${h.file} 刚由核对人处理了一批遗留的未决问题：有的核对了原文，有的改正了正文，有的调整了引用的写法，剩下没有核对到原文的内容列成了核对记录。请独立复核，发现问题直接改正。

工作目录：${ROOT}
先读 content/AUTHORING.md 和 content/ENGLISH2.md，再通读 ${h.file}。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。

1. 运行 ${DIFF(u.name)} 查看这个文件的全部改动（${DIFFNOTE}）。逐处判断：
   - 改动是否对应核对人报告里的某一条；有没有超出范围的改动（删掉了规则、例题、数字或加州框，重写了段落）。超出的按 git 里的原文恢复。
   - 标为 corrected 的：改得对不对。自己到 www.law.cornell.edu 核对原文，不要只看核对人的说明。
   - 标为 verified 的：抽查至少一半，打开核对人写的网址确认原文确实如此。
   - 改后的中文是否通顺，对应的英文是否仍与中文说同一件事，同一规则在规则框、正文、图表里是否仍然一致。
2. 复核引用的写法是否符合下面的规则，不符合的由你改：
${POLICY}
3. 复核核对记录：
   - 每一项在正文里确有其文，code 指向的节确实包含这项内容，claim 如实概括了正文（数字、期限、结论都与正文一致），cite 与正文的引用一致。不一致的改记录。
   - 有没有遗漏：通读全文，加州框和正文里的加州法条号、加州法院规则、CACI/CALCRIM 编号、加州判例，各州判例和联邦下级法院判例，Restatement 条文号，只要没有核对到原文，都应当在记录里。缺的补上。
   - 有没有多余：能在 www.law.cornell.edu 核对的（联邦规则、联邦法典、UCC、最高法院判决）不应当留在记录里；你核对后把它从记录里去掉，正文有误的改正。
   - key 是否恰当：答题时直接用到的数字、期限、要件、加州与联邦的差别是 true。
4. 运行：${h.check}
   必须没有错误。改动涉及图或表的，运行：${h.figs}
   用 Read 打开相应的截图确认显示正常。
只修改这一个文件，不要修改术语表，不要运行 tools/build.mjs。${NET}

在 record 里返回复核之后完整的核对记录（不是只返回改动的部分）。

核对人的报告（JSON）：
${JSON.stringify(prev, null, 1)}

未决问题清单：
${numbered(u.open)}`, { label: `countercheck ${S}/${u.name}`, phase: 'Confirm', schema: CONFIRM })
    if (!c) log(`${S}/${u.name}：复核没有返回结果，核对记录按核对人的版本`)
    return { unit: `${S}/${u.name}`, name: u.name, triage: prev, confirm: c, record: c ? c.record : prev.record, confirmed: !!c }
  },
)
const done = results.filter(Boolean)
const failed = units.filter((u, k) => !results[k]).map((u) => u.name)
if (failed.length) log(`没有完成：${failed.join(' ')}`)
const count = (st) => done.reduce((n, r) => n + r.triage.items.filter((x) => x.status === st).length, 0)
return {
  subject: S, files: units.length, completed: done.length, failed,
  unconfirmed: done.filter((r) => !r.confirmed).map((r) => r.unit),
  notOk: done.filter((r) => r.confirm && !r.confirm.ok).map((r) => r.unit),
  counts: { stale: count('stale'), verified: count('verified'), corrected: count('corrected'), unverified: count('unverified'), decided: count('decided') },
  recordItems: done.reduce((n, r) => n + r.record.length, 0),
  other_files: done.flatMap((r) => (r.triage.other_files || []).map((o) => ({ from: r.unit, file: o.file, what: o.what }))),
  results: done,
}
