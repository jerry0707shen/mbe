export const meta = {
  name: 'audit-civpro',
  description: 'Audit a rewritten subject of the bar notes for gaps and contradictions: official scope, MBE outline, California essays, cross-chapter consistency',
  phases: [
    { title: 'Audit', detail: 'official scope, MBE outline, essay and cross-chapter critics' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "civpro", "subjectName": "民事诉讼法", "caRequired": true, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3"], "title": "联邦事物管辖", "next": ""}, {"name": "A-2", "codes": ["A.4", "A.5", "A.5(a)", "A.6", "A.6(a)", "A.7", "A.8"], "title": "联邦事物管辖", "next": ""}, {"name": "A-3", "codes": ["A.9", "A.10"], "title": "联邦事物管辖", "next": "A.11"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2"], "title": "对人管辖", "next": "B.3"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.2"], "title": "送达与通知", "next": "C.3"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2"], "title": "地区管辖与移转", "next": "D.3"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2"], "title": "联邦法院适用的法律", "next": "E.3"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.2(a)", "F.3", "F.4"], "title": "禁令与临时限制令", "next": "F.5"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.5(a)", "G.5(b)", "G.5(c)"], "title": "诉状", "next": ""}, {"name": "G-2", "codes": ["G.6", "G.7", "G.7(a)", "G.8"], "title": "诉状", "next": "G.9"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3"], "title": "向法院所作的证明与制裁", "next": "H.4"}, {"name": "I-1", "codes": ["I.1", "I.2", "I.3", "I.3(a)", "I.3(b)", "I.4", "I.5"], "title": "当事人与请求的合并", "next": ""}, {"name": "I-2", "codes": ["I.6", "I.7", "I.7(a)", "I.8"], "title": "当事人与请求的合并", "next": "I.9"}, {"name": "J-1", "codes": ["J.1", "J.2", "J.3", "J.3(a)", "J.4"], "title": "发现程序", "next": ""}, {"name": "J-2", "codes": ["J.5", "J.6", "J.6(a)", "J.7", "J.7(a)", "J.8", "J.9"], "title": "发现程序", "next": ""}, {"name": "J-3", "codes": ["J.10", "J.11", "J.11(a)", "J.12"], "title": "发现程序", "next": "J.13"}, {"name": "K-1", "codes": ["K.1", "K.1(a)", "K.1(b)", "K.2", "K.3"], "title": "审前会议与审前令", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)", "L.2", "L.3"], "title": "动议", "next": ""}, {"name": "L-2", "codes": ["L.4", "L.4(a)", "L.5", "L.5(a)"], "title": "动议", "next": ""}, {"name": "L-3", "codes": ["L.6"], "title": "动议", "next": "L.7"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4"], "title": "裁决与判决", "next": "M.5"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "请求排除与争点排除", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.1(a)", "O.1(b)", "O.1(c)", "O.1(d)", "O.1(e)", "O.1(f)", "O.1(g)", "O.1(h)"], "title": "上诉", "next": ""}, {"name": "O-2", "codes": ["O.2"], "title": "上诉", "next": "O.3"}]}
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
