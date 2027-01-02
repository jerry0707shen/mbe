export const meta = {
  name: 'audit-conlaw',
  description: 'Audit a rewritten subject of the bar notes for gaps and contradictions: official scope, MBE outline, California essays, cross-chapter consistency',
  phases: [
    { title: 'Audit', detail: 'official scope, MBE outline, essay and cross-chapter critics' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "conlaw", "subjectName": "宪法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4"], "title": "联邦法院管辖权的宪法限制", "next": "A.5"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.2(a)", "B.3"], "title": "可诉性", "next": "B.4"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "国会的权力", "next": "C.7"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.3", "D.4"], "title": "总统的权力", "next": "D.5"}, {"name": "E-1", "codes": ["E.1", "E.2", "E.3", "E.4"], "title": "联邦各分支之间的关系", "next": "E.5"}, {"name": "F-1", "codes": ["F.1", "F.2"], "title": "政府间豁免", "next": "F.3"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2"], "title": "联邦制对州权力的限制", "next": ""}, {"name": "G-2", "codes": ["G.3", "G.4"], "title": "联邦制对州权力的限制", "next": "G.5"}, {"name": "H-1", "codes": ["H.1"], "title": "纳入原则", "next": "H.2"}, {"name": "I-1", "codes": ["I.1"], "title": "州行为要件", "next": "I.2"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.2", "J.3"], "title": "正当程序（第五与第十四修正案）", "next": "J.4"}, {"name": "K-1", "codes": ["K.1", "K.2", "K.3"], "title": "平等保护（第五与第十四修正案）", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)"], "title": "征收（第五修正案）", "next": "L.2"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4", "M.4(a)", "M.4(b)", "M.5", "M.6"], "title": "其他保护", "next": "M.7"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "宗教自由（第一修正案）", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.2", "O.3", "O.4", "O.4(a)", "O.4(b)"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-2", "codes": ["O.5", "O.6", "O.7", "O.8", "O.9", "O.10", "O.11", "O.12"], "title": "言论自由（第一修正案）", "next": ""}, {"name": "O-3", "codes": ["O.13", "O.14", "O.14(a)", "O.15"], "title": "言论自由（第一修正案）", "next": "O.16"}, {"name": "P-1", "codes": ["P.1", "P.1(a)", "P.2", "P.3"], "title": "新闻自由（第一修正案）", "next": "P.4"}, {"name": "Q-1", "codes": ["Q.1", "Q.2"], "title": "结社自由（第一修正案）", "next": "Q.3"}]}
const S = cfg.subject
const NAME = cfg.subjectName
const files = cfg.files // [{ name, codes, title }]
const fileList = files.map((f) => `content/${S}/${f.name}.md（${f.codes.length ? f.codes[0] + (f.codes.length > 1 ? ' 至 ' + f.codes[f.codes.length - 1] : '') : '章首'}）`).join('\n')
const NET = '联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。'

const common = `工作目录：${ROOT}
这是一本写给中文读者的加州律师考试（California Bar Exam）教材中的「${NAME}」一科，读者把它当唯一的教材。全科各章的源文件：
${fileList}
全科内容的提要（每个文件的标题、规则框、例题和易错点的标题、图表标题）：content/_source/${S}/digest.txt —— 先读它，再按需要用 Grep 和 Read 查看具体文件。
如果缺的是一个完整的主题，现有各节都放不进去，就把 file 写成相关那一章的最后一个文件（下面“可以新增一节的文件”之一），并在 detail 里说明需要在章末新增一节：
${files.filter((f) => f.next).map((f) => `${f.name}（新节编号 ${f.next}）`).join('、')}
各章文件此刻还在由别的编辑逐章审校，内容以你读到的为准；提要是稍早生成的，下结论之前用 Grep 在文件里再确认一次。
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

你的任务：逐条核对官方范围提纲。提纲里的每一个条目（包括最细的子条目），在教材里找到讲它的位置，判断是否讲到了可以答题的程度：有规则表述，有要件或判断标准，有主要的例外。${cfg.caRequired ? '本科目官方要求比较联邦规则与加州法，提纲中涉及加州的条目要确认教材写了加州的规则和出处。' : ''}
报告：完全没有讲的条目（missing）；只提了一句、没有展开的条目（thin）；讲错的条目（wrong）。每条指明应当补进哪个文件、哪一节，并写出应当补充的规则内容。教材已经讲清楚的不要报告。`,
  },
  {
    key: 'mbe',
    prompt: `${common}

你的任务：按 NCBE 公布的 MBE Subject Matter Outline 中「${NAME}」部分的全部条目（凭你对该大纲的了解逐项列出，包括各大类下的子项），以及 MBE 真题中反复考查的规则，核对教材有没有遗漏。重点找：大纲条目整项缺失；多数规则与少数规则没有区分；重要的例外、期限、数字缺失；近年的修订或主导判例没有反映（联邦证据规则、民事诉讼规则和刑事诉讼规则近几年每年 12 月 1 日生效的修订，直到 2026 年 12 月 1 日生效的这一批；最高法院近年改变规则的判决）。涉及规则现行条文的，先到 Cornell LII 查看条文和修订说明再下结论，不要凭印象。
每条指明应当补进哪个文件、哪一节，并写出应当补充的规则内容。有把握的才报告；教材已经讲清楚的不要报告。${NET}`,
  },
  {
    key: 'essay',
    prompt: `${common}

你的任务：从加州论述题（California essay）的角度核对。先列出「${NAME}」在加州论述题中常见的争点（按你对历年加州论述题的了解，可以到 https://www.calbar.ca.gov/ 查往年试题，查不到就凭了解），然后逐个检查：教材里有没有一条可以直接写进答卷的规则表述（中文和英文），要件是否列全，分析顺序是否清楚。${cfg.caRequired ? '加州论述题在本科目要求写出加州法与联邦规则的区别：逐项检查加州的主要区别（例如证据法中的 Proposition 8、加州没有的或多出的传闻例外、特免权的差别；民事诉讼法中的 demurrer、anti-SLAPP、加州的证据开示和送达期限、管辖与审判地规则）是否都有“加州”框，内容是否准确。' : '本科目按一般规则作答，但教材里已有的“加州”框内容要准确。'}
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


return {
  subject: S,
  audits: audits.map((a, k) => ({ lens: critics[k].key, done: !!a, gaps: a ? a.gaps.length : null })),
  opinions: all.length,
  orphan,
  byFile: Object.fromEntries(byFile),
}
