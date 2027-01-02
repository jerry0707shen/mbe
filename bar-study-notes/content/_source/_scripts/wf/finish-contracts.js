export const meta = {
  name: 'finish-contracts',
  description: 'Audit the rewritten contracts subject for gaps and contradictions, fill them, and write the subject overview',
  phases: [
    { title: 'Audit', detail: 'official scope, MBE outline, essay and cross-chapter critics' },
    { title: 'Fill', detail: 'one editor per file adds confirmed gaps' },
    { title: 'Recheck', detail: 'independent law check of every changed file' },
    { title: 'Overview', detail: 'write, review and finalize the subject overview' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const args = {"subject": "contracts", "subjectName": "合同法", "caRequired": false, "overview": true, "detail": true, "files": [{"name": "P1-1", "codes": [], "title": "定义", "next": ""}, {"name": "P2-1", "codes": ["序.1", "序.2", "序.3"], "title": "合同基本分类", "next": "序.4"}, {"name": "A-1", "codes": ["A.1", "A.2"], "title": "适用法律", "next": "A.3"}, {"name": "B-1", "codes": ["B.1"], "title": "合同成立", "next": ""}, {"name": "B-2", "codes": ["B.2", "B.2(a)", "B.2(b)", "B.2(c)", "B.2(d)", "B.2(e)", "B.2(f)"], "title": "合同成立", "next": ""}, {"name": "B-3", "codes": ["B.3", "B.4", "B.4(a)", "B.5", "B.6"], "title": "合同成立", "next": ""}, {"name": "B-4", "codes": ["B.7", "B.7(a)", "B.8", "B.9"], "title": "合同成立", "next": "B.10"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.4(a)", "C.4(b)", "C.4(c)"], "title": "成立与强制执行的抗辩", "next": ""}, {"name": "C-2", "codes": ["C.5", "C.5(a)", "C.6", "C.7", "C.8", "C.9"], "title": "成立与强制执行的抗辩", "next": ""}, {"name": "C-3", "codes": ["C.10", "C.10(a)", "C.10(b)", "C.10(c)"], "title": "成立与强制执行的抗辩", "next": "C.11"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2", "D.3", "D.4"], "title": "合同内容与解释", "next": ""}, {"name": "D-2", "codes": ["D.5", "D.5(a)", "D.5(b)", "D.6", "D.7"], "title": "合同内容与解释", "next": "D.8"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2", "E.2(a)", "E.2(b)", "E.3", "E.3(a)", "E.3(b)", "E.4"], "title": "履行、违约与义务解除", "next": ""}, {"name": "E-2", "codes": ["E.5", "E.6", "E.7", "E.8", "E.8(a)", "E.8(b)", "E.8(c)"], "title": "履行、违约与义务解除", "next": ""}, {"name": "E-3", "codes": ["E.9", "E.10", "E.10(a)", "E.11", "E.12", "E.13"], "title": "履行、违约与义务解除", "next": "E.14"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.3", "F.4", "F.5", "F.6"], "title": "货物买卖中的担保", "next": "F.7"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2", "G.3"], "title": "第三人权利", "next": ""}, {"name": "G-2", "codes": ["G.4", "G.4(a)", "G.4(b)", "G.4(c)", "G.4(d)", "G.5", "G.6", "G.7"], "title": "第三人权利", "next": "G.8"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3", "H.4", "H.5", "H.6", "H.7"], "title": "救济", "next": ""}, {"name": "H-2", "codes": ["H.8", "H.9", "H.10", "H.11", "H.12", "H.13", "H.14", "H.15"], "title": "救济", "next": ""}, {"name": "H-3", "codes": ["H.16", "H.17", "H.17(a)", "H.18", "H.19", "H.20"], "title": "救济", "next": "H.21"}]}
const S = args.subject
const NAME = args.subjectName
const files = args.files // [{ name, codes, title }]
const fileList = files.map((f) => `content/${S}/${f.name}.md（${f.codes.length ? f.codes[0] + (f.codes.length > 1 ? ' 至 ' + f.codes[f.codes.length - 1] : '') : '章首'}）`).join('\n')
const NET = '联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。'

const common = `工作目录：${ROOT}
这是一本写给中文读者的加州律师考试（California Bar Exam）教材中的「${NAME}」一科，读者把它当唯一的教材。全科各章的源文件：
${fileList}
全科内容的提要（每个文件的标题、规则框、例题和易错点的标题、图表标题）：content/_source/${S}/digest.txt —— 先读它，再按需要用 Grep 和 Read 查看具体文件。
如果缺的是一个完整的主题，现有各节都放不进去，就把 file 写成相关那一章的最后一个文件（下面“可以新增一节的文件”之一），并在 detail 里说明需要在章末新增一节：
${files.filter((f) => f.next).map((f) => `${f.name}（新节编号 ${f.next}）`).join('、')}
章节编号总表：content/outline/${S}.txt
加州考试官方范围提纲（California Bar Examination Content Map）：content/scope/${S}.txt`

const GAP_SCHEMA = {
  type: 'object',
  properties: {
    gaps: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string', description: '应当补进哪个文件，如 A-2（不带路径和扩展名）' },
          code: { type: 'string', description: '应当补进哪一节，如 A.7' },
          topic: { type: 'string' },
          kind: { type: 'string', enum: ['missing', 'thin', 'wrong', 'contradiction', 'outdated'] },
          detail: { type: 'string', description: '缺什么或错在哪里；应当写进去的规则内容（要件、例外、数字、出处），写到可以直接照此补写的程度' },
          evidence: { type: 'string', description: '你查过哪些地方确认它确实缺失或有误' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['file', 'topic', 'kind', 'detail', 'severity'],
      },
    },
    checked: { type: 'number', description: '逐项核对过的条目数' },
  },
  required: ['gaps'],
}

const critics = [
  {
    key: 'scope',
    prompt: `${common}

你的任务：逐条核对官方范围提纲。提纲里的每一个条目（包括最细的子条目），在教材里找到讲它的位置，判断是否讲到了可以答题的程度：有规则表述，有要件或判断标准，有主要的例外。${args.caRequired ? '本科目官方要求比较联邦规则与加州法，提纲中涉及加州的条目要确认教材写了加州的规则和出处。' : ''}
报告：完全没有讲的条目（missing）；只提了一句、没有展开的条目（thin）；讲错的条目（wrong）。每条指明应当补进哪个文件、哪一节，并写出应当补充的规则内容。教材已经讲清楚的不要报告。`,
  },
  {
    key: 'mbe',
    prompt: `${common}

你的任务：按 NCBE 公布的 MBE Subject Matter Outline 中「${NAME}」部分的全部条目（凭你对该大纲的了解逐项列出，包括各大类下的子项），以及 MBE 真题中反复考查的规则，核对教材有没有遗漏。重点找：大纲条目整项缺失；多数规则与少数规则没有区分；重要的例外、期限、数字缺失；近年的修订或主导判例没有反映（例如联邦规则 2023、2024 年的修订，最高法院近年改变规则的判决）。
每条指明应当补进哪个文件、哪一节，并写出应当补充的规则内容。有把握的才报告；教材已经讲清楚的不要报告。${NET}`,
  },
  {
    key: 'essay',
    prompt: `${common}

你的任务：从加州论述题（California essay）的角度核对。先列出「${NAME}」在加州论述题中常见的争点（按你对历年加州论述题的了解，可以到 https://www.calbar.ca.gov/ 查往年试题，查不到就凭了解），然后逐个检查：教材里有没有一条可以直接写进答卷的规则表述（中文和英文），要件是否列全，分析顺序是否清楚。${args.caRequired ? '加州论述题在本科目要求写出加州法与联邦规则的区别：逐项检查加州的主要区别（例如证据法中的 Proposition 8、加州没有的或多出的传闻例外、特免权的差别；民事诉讼法中的 demurrer、anti-SLAPP、加州的证据开示和送达期限、管辖与审判地规则）是否都有“加州”框，内容是否准确。' : '本科目按一般规则作答，但教材里已有的“加州”框内容要准确。'}
报告缺失、过于单薄或有误的地方，指明应当补进哪个文件、哪一节，并写出应当补充的规则内容。教材已经讲清楚的不要报告。${NET}`,
  },
  {
    key: 'consistency',
    prompt: `${common}
术语译名表：content/glossary/${S}.tsv

你的任务：检查全科各章之间是否一致。用 Grep 在全科文件里交叉核对：
- 同一条规则在不同章节的表述是否矛盾（要件数目、期限、金额、票数、举证责任、多数规则与少数规则的归属）。
- 同一个英文术语是否用了不同的中文译名；是否与术语译名表和章节标题一致。
- 同一个判例、同一个法条在不同地方的说法是否一致。
- 一章里说“见某节”，那一节是否真的讲了这个内容。
- 同一内容在两章里重复展开、且说法不完全一致的地方。
报告每一处矛盾或不一致（kind 用 contradiction 或 wrong），指明要改的文件和节，写出正确的说法以及依据。两个文件都要改的，分成两条分别报告，每条只针对一个文件。只报告确实存在的问题。${NET}`,
  },
]

phase('Audit')
const audits = await parallel(critics.map((c) => () =>
  agent(c.prompt + '\n\n不要修改任何文件。', { label: `audit ${S}:${c.key}`, phase: 'Audit', schema: GAP_SCHEMA })
    .then((r) => (r ? { key: c.key, gaps: r.gaps || [] } : null))))
const all = audits.filter(Boolean).flatMap((a) => a.gaps.map((g) => ({ ...g, lens: a.key })))
const names = new Set(files.map((f) => f.name))
const norm = (f) => String(f || '').replace(/^.*\//, '').replace(/\.md$/, '')
const byFile = new Map()
const orphan = []
for (const g of all) {
  const f = norm(g.file)
  if (!names.has(f)) { orphan.push(g); continue }
  if (!byFile.has(f)) byFile.set(f, [])
  byFile.get(f).push(g)
}
log(`${S}: ${all.length} 条意见，涉及 ${byFile.size} 个文件${orphan.length ? `；${orphan.length} 条没有对应到文件` : ''}；未完成的审查：${critics.filter((c, k) => !audits[k]).map((c) => c.key).join('、') || '无'}`)

const FILL_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    applied: { type: 'array', items: { type: 'object', properties: { topic: { type: 'string' }, what: { type: 'string' } }, required: ['topic', 'what'] } },
    rejected: { type: 'array', items: { type: 'object', properties: { topic: { type: 'string' }, reason: { type: 'string' } }, required: ['topic', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'applied', 'rejected'],
}
const RECHECK_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    problems_fixed: { type: 'array', items: { type: 'string' } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'problems_fixed'],
}

const targets = files.filter((f) => byFile.has(f.name))
const filled = await pipeline(
  targets,
  async (f) => {
    const check = `node tools/check.mjs content/${S}/${f.name}.md` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '')
    const r = await agent(`你是一本中文的加州律师考试教材「${NAME}」的定稿编辑。全科审查对文件 content/${S}/${f.name}.md 提出了下面的意见（来自四位审稿人：官方范围、MBE 大纲、加州论述题、全科一致性）。请逐条处理。

工作目录：${ROOT}
先读 content/AUTHORING.md（编写规范）和这个文件；全科提要在 content/_source/${S}/digest.txt，章节编号在 content/outline/${S}.txt，术语译名在 content/glossary/${S}.tsv。

意见（JSON）：
${JSON.stringify(byFile.get(f.name))}

处理规则：
- 每一条先核实：这项内容是否确实缺失或有误（先在本文件里找，再用 Grep 在 content/${S}/ 全科里找；如果别的章节已经讲清楚，本文件只需加一句交叉引用 [[编号]]，不要重复展开）；审稿人给出的规则是否正确。${NET}
- 确实缺失的：按规范的写法补进最合适的位置（正文、列表、表格、易错点、加州框或例题；规则结构适合画图的加一张图）。补写的内容要完整准确：规则、要件、主要例外，必要时配一个例题。
${f.next ? `- 缺的是一个完整的主题、现有各节都放不进去时，可以在本文件末尾新增一节，编号用 ${f.next}（再有就顺延），标题写成 “## ${f.next} 中文标题 | English Title”，按规范第三节的写法写完整：规则框（中英文）、图、要件讲解、例题、易错点。检查脚本会提示“新增了原大纲没有的编号”，这是正常的。` : '- 不要新增带编号的节（## 或 ###），内容并入现有的节。'}
- 有误或矛盾的：改成正确的说法，同一处涉及的规则框中英文、例题、图表一起改。矛盾涉及别的文件时，只改本文件，并在报告里说明别的文件应当怎么改。
- 意见不成立的不改，写明理由。
- 不要删减已有的正确内容，不要改动与这些意见无关的段落。
- 改完后在 ${ROOT} 下运行：${check}
  直到没有错误。
- 只修改这一个文件，不要运行 tools/build.mjs。`, { label: `fill ${S}/${f.name}`, phase: 'Fill', schema: FILL_SCHEMA })
    if (!r) throw new Error(`fill failed: ${f.name}`)
    return r
  },
  async (r, f) => {
    if (!r.applied.length) return { file: f.name, fill: r, recheck: 'not needed' }
    const check = `node tools/check.mjs content/${S}/${f.name}.md` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '')
    const rc = await agent(`你是一位严格的美国法审稿人。中文的加州律师考试教材「${NAME}」的文件 content/${S}/${f.name}.md 刚刚补写和修改了一些内容，请你核对这些改动并直接改正其中的问题。

工作目录：${ROOT}
先运行 git diff -- content/${S}/${f.name}.md 查看改动（如果没有输出，说明改动已经提交，就按下面的清单在文件里找到对应的段落），再读 content/AUTHORING.md 和整个文件。

改动清单（JSON）：
${JSON.stringify(r.applied)}

逐项核对新增和修改的内容：规则、要件、例外、数字、法条编号、判例是否准确；是否与本文件其余部分一致；例题的结论和理由是否正确；行文是否符合规范（陈述句、不写套话、术语译名一致）。${NET}
发现问题直接在文件里改正。改完后运行：${check}
直到没有错误。只修改这一个文件，不要运行 tools/build.mjs。`, { label: `recheck ${S}/${f.name}`, phase: 'Recheck', schema: RECHECK_SCHEMA })
    return { file: f.name, fill: r, recheck: rc }
  },
)

// --- Subject overview ---
phase('Overview')
const ovFile = `content/${S}/0-1.md`
const ovCheck = `node tools/check.mjs ${ovFile}`
const OV_SCHEMA = { type: 'object', properties: { chars: { type: 'number' }, diagrams: { type: 'number' }, check_passed: { type: 'boolean' }, notes: { type: 'array', items: { type: 'string' } } }, required: ['check_passed'] }
const OVR_SCHEMA = {
  type: 'object',
  properties: { issues: { type: 'array', items: { type: 'object', properties: { quote: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' }, kind: { type: 'string', enum: ['law', 'coverage', 'style', 'diagram'] } }, required: ['problem', 'fix'] } } },
  required: ['issues'],
}
let overview = null
if (args.overview) {
  const w = await agent(`你要为一本中文的加州律师考试教材写「${NAME}」一科的科目导读。全科各章已经写完，导读放在全科最前面，帮读者在读各章之前看清全科的结构。

${common}
旧笔记的科目导读（改写的对象，其中的内容都要保留）：content/_source/${S}/0-1.old.txt
编写规范：content/AUTHORING.md（全部读完，尤其是第一节“文风”、第四节“图表”和第五节“科目导读”）；行文样例：content/exemplar.md

输出文件：${ovFile}
文件头：subject: ${S} / chapter: 0 / part: 1
标题：# 导 科目导读 | Overview，后面是 :::intro，正文只用 #### 小标题，不分节，不写 ## 和 ###。

内容：
- 本科目在考试中的位置：MBE 的题量和各部分的比重，加州论述题怎么考这一科，是否要求加州法（见官方范围提纲）。
- 全科的章节结构：一张概括全科结构的图，再用几段话说明各章讲什么、彼此是什么关系、按什么顺序读。提到各章时用 [[A]] 这样的交叉引用。
- 通用的分析顺序：遇到这一科的题目，先判断什么、再判断什么（画成流程图）。
- 贯穿全科的基本概念、审查标准或区分（适合比较的画成图或表）。
- 旧导读里的其他内容（例如学习方法、与中国法的总体对照）保留并改写。
图要多，至少四张。写完后在 ${ROOT} 下运行：${ovCheck}
把错误全部改正，再通读一遍。只写这一个文件，不要运行 tools/build.mjs。${NET}`, { label: `overview ${S}`, phase: 'Overview', schema: OV_SCHEMA })
  if (w) {
    const rv = await agent(`你是一本中文的加州律师考试教材的审稿人。请审查「${NAME}」的科目导读 ${ovFile}。

${common}
旧导读：content/_source/${S}/0-1.old.txt；规范：content/AUTHORING.md；样例：content/exemplar.md

检查：法律内容是否准确（MBE 题量和比重、审查标准、基本概念）；对各章的概括是否与各章实际内容一致；旧导读的内容有没有丢；文风是否符合规范第一节；图是否清楚、有没有该画而没画的。每个问题引用原文并给出改法。不要修改任何文件。${NET}`, { label: `overview-review ${S}`, phase: 'Overview', schema: OVR_SCHEMA })
    let fx = null
    if (rv?.issues?.length) {
      fx = await agent(`你是一本中文的加州律师考试教材的定稿编辑。请按下面的审稿意见修改「${NAME}」的科目导读 ${ovFile}（工作目录 ${ROOT}）。先读 content/AUTHORING.md 和这个文件。

意见（JSON）：
${JSON.stringify(rv.issues)}

法律问题先核实再改，意见不成立的不改；文风和图表的意见合理的都采纳。改完后运行：${ovCheck}
直到没有错误。只修改这一个文件，不要运行 tools/build.mjs。${NET}`, { label: `overview-fix ${S}`, phase: 'Overview', schema: OV_SCHEMA })
    }
    overview = { write: w, issues: rv?.issues?.length ?? null, fix: fx }
  }
}

return {
  subject: S,
  audits: audits.map((a, k) => ({ lens: critics[k].key, done: !!a, gaps: a ? a.gaps.length : null })),
  opinions: all.length,
  orphan,
  files: filled.map((x, k) => x || { file: targets[k].name, failed: true }),
  overview,
  detail: args.detail ? all : undefined,
}
