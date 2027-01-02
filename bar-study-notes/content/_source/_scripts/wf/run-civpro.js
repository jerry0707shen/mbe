export const meta = {
  name: 'rewrite-civpro',
  description: 'Rewrite the civpro units of the bar notes: write, review law and coverage independently, fix, then verify again and finalize',
  phases: [
    { title: 'Write', detail: 'one writer per unit' },
    { title: 'Review', detail: 'law accuracy and coverage/style reviewers per unit' },
    { title: 'Fix', detail: 'one editor per unit applies verified findings' },
    { title: 'Verify', detail: 'second law check against sources and drill points, plus a copy-editing read' },
    { title: 'Finalize', detail: 'apply second-round findings where any remain' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const units = [{"subject": "civpro", "subjectName": "民事诉讼法", "name": "A-2", "chapter": "A", "code": "A", "title": "联邦事物管辖", "en": "Subject-Matter Jurisdiction", "part": 2, "parts": 3, "codes": ["A.4", "A.5", "A.5(a)", "A.6", "A.6(a)", "A.7", "A.8"], "continues": "", "oldChars": 9999, "drillChars": 12444}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "A-3", "chapter": "A", "code": "A", "title": "联邦事物管辖", "en": "Subject-Matter Jurisdiction", "part": 3, "parts": 3, "codes": ["A.9", "A.10"], "continues": "", "oldChars": 3828, "drillChars": 2377}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "B-1", "chapter": "B", "code": "B", "title": "对人管辖", "en": "Personal Jurisdiction", "part": 1, "parts": 1, "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2"], "continues": "", "oldChars": 9973, "drillChars": 8759}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "C-1", "chapter": "C", "code": "C", "title": "送达与通知", "en": "Service of Process & Notice", "part": 1, "parts": 1, "codes": ["C.1", "C.1(a)", "C.2"], "continues": "", "oldChars": 9897, "drillChars": 8450}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "D-1", "chapter": "D", "code": "D", "title": "地区管辖与移转", "en": "Venue & Transfer", "part": 1, "parts": 1, "codes": ["D.1", "D.1(a)", "D.2"], "continues": "", "oldChars": 7656, "drillChars": 10673}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "E-1", "chapter": "E", "code": "E", "title": "联邦法院适用的法律", "en": "Erie Doctrine", "part": 1, "parts": 1, "codes": ["E.1", "E.1(a)", "E.2"], "continues": "", "oldChars": 7855, "drillChars": 11615}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "F-1", "chapter": "F", "code": "F", "title": "禁令与临时限制令", "en": "Injunctions & TRO", "part": 1, "parts": 1, "codes": ["F.1", "F.2", "F.2(a)", "F.3", "F.4"], "continues": "", "oldChars": 9184, "drillChars": 2408}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "G-1", "chapter": "G", "code": "G", "title": "诉状", "en": "Pleadings", "part": 1, "parts": 2, "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.5(a)", "G.5(b)", "G.5(c)"], "continues": "", "oldChars": 13827, "drillChars": 6598}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "G-2", "chapter": "G", "code": "G", "title": "诉状", "en": "Pleadings", "part": 2, "parts": 2, "codes": ["G.6", "G.7", "G.7(a)", "G.8"], "continues": "", "oldChars": 4404, "drillChars": 4441}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "H-1", "chapter": "H", "code": "H", "title": "向法院所作的证明与制裁", "en": "Rule 11 Sanctions", "part": 1, "parts": 1, "codes": ["H.1", "H.2", "H.3"], "continues": "", "oldChars": 5295, "drillChars": 2797}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "I-1", "chapter": "I", "code": "I", "title": "当事人与请求的合并", "en": "Joinder & Class Actions", "part": 1, "parts": 2, "codes": ["I.1", "I.2", "I.3", "I.3(a)", "I.3(b)", "I.4", "I.5"], "continues": "", "oldChars": 9038, "drillChars": 6780}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "I-2", "chapter": "I", "code": "I", "title": "当事人与请求的合并", "en": "Joinder & Class Actions", "part": 2, "parts": 2, "codes": ["I.6", "I.7", "I.7(a)", "I.8"], "continues": "", "oldChars": 8347, "drillChars": 4180}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "J-1", "chapter": "J", "code": "J", "title": "发现程序", "en": "Discovery", "part": 1, "parts": 3, "codes": ["J.1", "J.2", "J.3", "J.3(a)", "J.4"], "continues": "", "oldChars": 12814, "drillChars": 7953}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "J-2", "chapter": "J", "code": "J", "title": "发现程序", "en": "Discovery", "part": 2, "parts": 3, "codes": ["J.5", "J.6", "J.6(a)", "J.7", "J.7(a)", "J.8", "J.9"], "continues": "", "oldChars": 9925, "drillChars": 7821}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "J-3", "chapter": "J", "code": "J", "title": "发现程序", "en": "Discovery", "part": 3, "parts": 3, "codes": ["J.10", "J.11", "J.11(a)", "J.12"], "continues": "", "oldChars": 8974, "drillChars": 4787}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "K-1", "chapter": "K", "code": "K", "title": "审前会议与审前令", "en": "Pretrial Conferences & Jury Trial", "part": 1, "parts": 1, "codes": ["K.1", "K.1(a)", "K.1(b)", "K.2", "K.3"], "continues": "", "oldChars": 11856, "drillChars": 9334}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "L-1", "chapter": "L", "code": "L", "title": "动议", "en": "Motions", "part": 1, "parts": 3, "codes": ["L.1", "L.1(a)", "L.1(b)", "L.2", "L.3"], "continues": "", "oldChars": 9009, "drillChars": 9834}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "L-2", "chapter": "L", "code": "L", "title": "动议", "en": "Motions", "part": 2, "parts": 3, "codes": ["L.4", "L.4(a)", "L.5", "L.5(a)"], "continues": "", "oldChars": 8221, "drillChars": 10185}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "L-3", "chapter": "L", "code": "L", "title": "动议", "en": "Motions", "part": 3, "parts": 3, "codes": ["L.6"], "continues": "", "oldChars": 4757, "drillChars": 8134}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "M-1", "chapter": "M", "code": "M", "title": "裁决与判决", "en": "Verdicts & Judgments", "part": 1, "parts": 1, "codes": ["M.1", "M.2", "M.3", "M.4"], "continues": "", "oldChars": 10368, "drillChars": 12181}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "N-1", "chapter": "N", "code": "N", "title": "请求排除与争点排除", "en": "Preclusion / Res Judicata & Collateral Estoppel", "part": 1, "parts": 1, "codes": ["N.1", "N.2"], "continues": "", "oldChars": 9225, "drillChars": 8142}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "O-1", "chapter": "O", "code": "O", "title": "上诉", "en": "Appeals", "part": 1, "parts": 2, "codes": ["O.1", "O.1(a)", "O.1(b)", "O.1(c)", "O.1(d)", "O.1(e)", "O.1(f)", "O.1(g)", "O.1(h)"], "continues": "", "oldChars": 8457, "drillChars": 7465}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "O-2", "chapter": "O", "code": "O", "title": "上诉", "en": "Appeals", "part": 2, "parts": 2, "codes": ["O.2"], "continues": "", "oldChars": 3854, "drillChars": 2771}]

const head = (u) => {
  const file = `content/${u.subject}/${u.name}.md`
  const codes = u.codes.length ? u.codes.join(', ') : '（本章不分节）'
  const fm = [`subject: ${u.subject}`, `chapter: ${u.chapter}`, `part: ${u.part}`].concat(u.continues ? [`continues: ${u.continues}`] : []).join(' / ')
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '')
  return { file, codes, fm, check }
}

const writerPrompt = (u) => {
  const h = head(u)
  const opening = u.part === 1
    ? `这是本章的第 1 部分（共 ${u.parts} 部分）。文件以章标题 “# ${u.code} ${u.title} | ${u.en}” 和 :::intro 开头；旧笔记章首的导语、总图和通用分析方法，重写后放在第一个 ## 之前（章首应当有一张概括全章结构的图）。`
    : u.continues
      ? `这是本章的第 ${u.part} 部分（共 ${u.parts} 部分），接着上一个文件继续写 ${u.continues} 节的小节。文件头要有 “continues: ${u.continues}”，正文直接从第一个 ### 小节开始，不写章标题、导语和 ## 标题。`
      : `这是本章的第 ${u.part} 部分（共 ${u.parts} 部分）。正文直接从第一个 ## 开始，不写章标题和导语。`
  return `你要为一份中文的加州律师考试（California Bar Exam）笔记重写一个单元。这份笔记原来写得杂乱、应试腔重，现在要改写成一本行文干净、层级分明、内容完整准确、图表清楚的教材。

工作目录：${ROOT}（下面的路径都相对于它）

动笔之前把这些文件全部读完：
1. content/AUTHORING.md —— 编写规范，必须严格遵守。
2. content/exemplar.md —— 样章。行文、层级、例题、易错点和图表的写法以它为准。
3. content/outline/${u.subject}.txt —— 本科目全部章节的编号和标题。交叉引用只能用其中存在的编号；其他科目的编号见同目录下的其他文件。
4. content/glossary/${u.subject}.tsv —— 术语译名表。
5. content/_source/${u.subject}/${u.name}.old.txt —— 旧笔记里本单元的全部内容，是改写的对象。
6. content/_source/${u.subject}/${u.name}.drills.txt —— 旧笔记附在这些节后面的刷题要点，要并入正文。

本单元：${u.subjectName}，第 ${u.code} 章「${u.title}」（${u.en}）
包含的编号（一个都不能少，顺序不变）：${h.codes}
输出文件：${h.file}
文件头：${h.fm}
${opening}

怎么做：
- 先把旧笔记和刷题要点逐条读懂，列出本单元要讲的全部规则、例外、数字、判例和例题，再按 AUTHORING.md 第三节的顺序重新组织。不要照着旧笔记的句子改字，要用自己的话把规则讲清楚。
- 内容只增不减：旧笔记里的每条规则、例外、期限、因素、判例、加州规定、与中国法的对照和每个例题都要保留；刷题要点里的每个判断点和对比都要在正文、易错点或例题里体现。旧笔记在本单元范围内漏掉的重要规则要补上。旧笔记有错的地方改正。
- 每个 ## 节的 :::rule 要有准确的英文规则表述（black-letter rule）。
- 多画图。每一节都考虑规则的结构能画成哪一种图（要件、判断流程、分类、并列比较、时间线、等级、包含关系、权衡、当事人关系），通常一节两三张；表格用于逐项比较。图里只写短语。
- 对没有十足把握的规则、数字、法条编号和判例，查原始资料核实后再写。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。加州法条查不到原文，按可靠的通说写，并在最后的报告里列为需要复核。
- 写完后在 ${ROOT} 下运行：
  ${h.check}
  把“错误”全部改正，“提示”逐条处理，直到通过。然后从头到尾通读一遍成稿，改掉不通顺、啰嗦、有应试腔或 AI 腔的句子。
- 只写这一个文件，不要修改其他任何文件，不要运行 tools/build.mjs。

最后按要求的结构回复：成稿的字数、图和例题的数量；你改正的旧笔记错误；你补充的旧笔记没有的内容；仍然没有把握、需要复核的法律内容。`
}

const lawPrompt = (u) => {
  const h = head(u)
  return `你是一位严格的美国法审稿人，熟悉 MBE 七科和加州法。请审查一份中文的加州律师考试笔记中一个单元的法律内容是否准确。读者把它当唯一的教材，错误会直接导致丢分，所以要逐句核对。

工作目录：${ROOT}
要审查的文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
可以参考：content/outline/${u.subject}.txt（全科章节），content/scope/${u.subject}.txt（加州考试官方范围提纲）。

逐项核对：
- 每个规则框的中文表述和英文表述（black-letter rule）是否准确、完整，两者是否一致。
- 要件、例外、适用范围、效果；数字、期限、金额、票数；法条和规则编号；判例名及其判旨。
- 多数规则与少数规则、普通法与成文法（UCC、FRE、FRCP、Restatement）的归属是否写对；是否反映现行法。
- “加州”框里的加州规则是否准确（法条出处是否正确）。
- 每个例题的结论和理由是否正确；图和表里的内容是否与规则一致。
- 有没有把有条件的规则说成无条件的，或者遗漏了会改变结论的限制条件。

有疑问的地方查原始资料核实。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。查不到时凭可靠的通说判断，并如实标明把握程度。

只报告法律内容的问题：错误、过时、过度概括、有误导性、遗漏关键限制、例题结论或理由错误。不要报告文风和排版问题，不要为了凑数报告无关紧要的措辞差异。没有问题就返回空列表。
另外单独列出：按 MBE 考试大纲和加州考试范围，这几节范围内应当讲而没有讲的重要规则。

不要修改任何文件。`
}

const coverPrompt = (u) => {
  const h = head(u)
  return `你是一份中文法学教材的责任编辑。一位作者刚把旧笔记的一个单元重写成新稿，请你对照旧稿检查新稿有没有丢内容，并检查文风和图表。

工作目录：${ROOT}
新稿：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
旧稿：content/_source/${u.subject}/${u.name}.old.txt
旧的刷题要点：content/_source/${u.subject}/${u.name}.drills.txt
规范：content/AUTHORING.md（先读完）；样章：content/exemplar.md

检查四件事：
1. 覆盖。逐段对照旧稿，找出新稿里缺失或被弱化的内容：规则、例外、数字、期限、考虑因素、判例、加州规定、与中国法的对照、例题。逐条对照刷题要点，找出其中的“判断点”和“对比”在新稿任何地方都没有体现的。旧稿中表述有误而新稿已改正的不算缺失。
2. 文风。通读新稿，找出违反规范第一节的句子：问句或口号式标题、应试腔、套话、空洞的总结句、堆砌的排比、滥用“不是……而是……”、没有信息量的过渡句、滥用加粗、读起来像机器写的句子。每处给出改写。
3. 图表。指出：只是把段落装进框里、没有表达结构的图；与正文矛盾的图；用错类型的图；文字过长的节点；该有图而没有图的地方（说明建议用哪种类型、画什么）。
4. 结构。层级是否清楚，小标题是否恰当，例题是否紧跟它说明的规则，易错点是否具体。

只报告确实存在的问题，每条都要具体到可以直接照改。不要修改任何文件。`
}

const fixPrompt = (u, r) => {
  const h = head(u)
  return `你是一份中文的加州律师考试笔记的定稿编辑。文件 ${h.file}（工作目录 ${ROOT}；${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）刚由作者写完，两位审稿人分别从法律准确性和“覆盖、文风、图表”两方面提了意见。请你逐条处理并定稿。

先读 content/AUTHORING.md 和 content/exemplar.md，再读这个文件，然后处理下面的意见。

法律审稿人的意见（JSON）：
${JSON.stringify(r.law ?? { findings: [], missing: [] })}

覆盖与文风审稿人的意见（JSON）：
${JSON.stringify(r.cover ?? { missing: [], style: [], diagrams: [], structure: [] })}

作者自己标出的没有把握的内容：
${JSON.stringify(r.write?.unverified ?? [])}

处理规则：
- 法律问题：每一条先自己核实，审稿人说得对就改正，说错了就不改，并在报告里写明理由。作者标出没有把握的内容同样要核实。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。
- 审稿人指出应当补充的规则和旧稿中丢失的内容：核实后补进合适的位置（旧稿原文在 content/_source/${u.subject}/${u.name}.old.txt 和 ${u.name}.drills.txt）。
- 文风、图表、结构方面的意见：合理的都采纳。
- 不要删减已有的正确内容，不要引入新的错误。
- 改完后在 ${ROOT} 下运行：
  ${h.check}
  直到没有错误。最后把全文从头到尾再读一遍，确认通顺、前后一致。
- 只修改这一个文件，不要运行 tools/build.mjs。

最后按要求的结构回复。`
}

const verifyPrompt = (u, r) => {
  const h = head(u)
  return `你是一位严格的美国法审稿人，熟悉 MBE 七科和加州法。一份中文的加州律师考试笔记中有一个单元已经过一轮审稿和修订，现在由你做定稿前的第二轮法律核对。读者把它当唯一的教材，任何一处错误都会直接导致丢分。

工作目录：${ROOT}
要核对的文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
刷题要点：content/_source/${u.subject}/${u.name}.drills.txt（来自真题的解析，每条有“判断点”和“对比”）
可以参考：content/outline/${u.subject}.txt，content/scope/${u.subject}.txt

做三件事：
1. 不看别人的意见，先自己把全文从头到尾核对一遍：每个规则框的中英文表述，要件、例外、数字、期限、法条编号、判例名和判旨，多数规则与少数规则的归属，加州规则及其出处，每个例题的结论和理由，每张图和每张表的内容。特别留意修订时新加进去的段落，它们没有被审过。
2. 逐条对照刷题要点：笔记里的说法是否与每条“判断点”“对比”一致。不一致时判断哪一边正确（刷题要点也可能有错），把笔记错的地方报告出来。
3. 对照下面第一轮的意见和修订报告，确认每条确实已经正确处理，修订没有引入新的错误，被驳回的意见驳回得有道理。

第一轮法律意见（JSON）：
${JSON.stringify(r.law ?? { findings: [], missing: [] })}

修订报告中驳回的意见和存疑的问题（JSON）：
${JSON.stringify({ rejected: r.fix?.rejected ?? [], open_questions: r.fix?.open_questions ?? [] })}

有疑问就查原始资料。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。存疑的问题要给出结论；加州法条查不到原文的，凭可靠的通说判断并标明。

只报告仍然存在的法律问题：错误、过时、过度概括、有误导性、遗漏关键限制、中英文不一致、例题或图表与规则矛盾。不报告文风问题，不凑数。没有问题就返回空列表。不要修改任何文件。`
}

const polishPrompt = (u) => {
  const h = head(u)
  return `你是一位挑剔的中文法学图书编辑。下面这个文件是一本加州律师考试教材的一个单元，已经修订过一轮。请你像读者一样把它从头到尾读一遍，找出读起来不像一本编辑过的教科书的地方。

工作目录：${ROOT}
文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
规范：content/AUTHORING.md（先读完，尤其是第一节“文风”和第四节“图表”）；样章：content/exemplar.md

要找的问题：
- 机器腔和应试腔：空洞的总结句、没有信息量的过渡句、堆砌的排比、滥用“不是……而是……”、口号式的判断、对读者喊话、反复出现的同一种句式。
- 啰嗦和重复：同一条规则在相邻段落里说了两遍；例题的分析只是把事实重复一遍；图和正文、表和正文逐字重复。
- 不清楚：一句话里塞了三层意思；指代不明；术语前后译名不一致；先用了术语后面才解释；生硬的直译。
- 层级：小标题不是名词短语；小标题之下只有一句话；例题没有紧跟它说明的规则；易错点只是把规则再说一遍，没有说明错在哪里。
- 图表：节点是句子而不是短语；一张图想表达两个结构；颜色没有含义；图与正文矛盾；还有哪一节的规则结构明显可以画出来却没有图（说明用哪种类型、画什么）。

每个问题都要引用原文，并给出可以直接替换的改写。不改变法律内容。只报告值得改的地方，不凑数。不要修改任何文件。`
}

const finalPrompt = (u, v) => {
  const h = head(u)
  return `你是一份中文的加州律师考试笔记的定稿编辑。文件 ${h.file}（工作目录 ${ROOT}；${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）已经修订过一轮，第二轮审稿又提了下面的意见。请逐条处理并定稿。

先读 content/AUTHORING.md，再读这个文件。

第二轮法律核对的意见（JSON）：
${JSON.stringify(v.law2?.findings ?? [])}

文字编辑的意见（JSON）：
${JSON.stringify(v.polish?.issues ?? [])}

处理规则：
- 法律问题：每一条先自己核实，意见正确就改正，不正确就不改并写明理由。改规则时，规则框的中英文表述、相关的例题、图和表要一起改，保持一致。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。
- 文字和图表方面的意见：合理的都采纳，改写时不改变法律内容。
- 不要删减已有的正确内容，不要引入新的错误。
- 改完后在 ${ROOT} 下运行：
  ${h.check}
  直到没有错误。
- 只修改这一个文件，不要运行 tools/build.mjs。

最后按要求的结构回复。`
}

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    chars: { type: 'number' },
    diagrams: { type: 'number' },
    examples: { type: 'number' },
    check_passed: { type: 'boolean' },
    corrections: { type: 'array', items: { type: 'string' }, description: '改正的旧笔记错误' },
    additions: { type: 'array', items: { type: 'string' }, description: '补充的旧笔记没有的内容' },
    unverified: { type: 'array', items: { type: 'string' }, description: '没有把握、需要复核的法律内容' },
  },
  required: ['chars', 'diagrams', 'check_passed', 'corrections', 'additions', 'unverified'],
}
const LAW_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          quote: { type: 'string', description: '有问题的原文片段' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '应当改成什么' },
          basis: { type: 'string', description: '依据：法条、判例或通说，是否查证过' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          confidence: { type: 'string', enum: ['certain', 'likely', 'unsure'] },
        },
        required: ['quote', 'problem', 'fix', 'severity', 'confidence'],
      },
    },
    missing: {
      type: 'array',
      items: {
        type: 'object',
        properties: { topic: { type: 'string' }, rule: { type: 'string', description: '应当补充的规则内容' }, where: { type: 'string', description: '建议放在哪一节' } },
        required: ['topic', 'rule'],
      },
    },
  },
  required: ['findings', 'missing'],
}
const COVER_SCHEMA = {
  type: 'object',
  properties: {
    missing: {
      type: 'array',
      items: {
        type: 'object',
        properties: { source: { type: 'string', enum: ['old', 'drills'] }, item: { type: 'string', description: '缺失或被弱化的内容' }, where: { type: 'string', description: '建议补在哪里' } },
        required: ['source', 'item'],
      },
    },
    style: {
      type: 'array',
      items: { type: 'object', properties: { quote: { type: 'string' }, problem: { type: 'string' }, rewrite: { type: 'string' } }, required: ['quote', 'problem'] },
    },
    diagrams: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, suggestion: { type: 'string' } }, required: ['issue'] } },
    structure: { type: 'array', items: { type: 'string' } },
  },
  required: ['missing', 'style', 'diagrams', 'structure'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    law_fixed: { type: 'number' },
    content_restored: { type: 'number' },
    style_fixed: { type: 'number' },
    diagrams_changed: { type: 'number' },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' }, description: '仍然存疑、需要人工复核的法律问题' },
    final_stats: { type: 'string', description: '检查脚本输出的统计行' },
  },
  required: ['check_passed', 'rejected', 'open_questions', 'final_stats'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          quote: { type: 'string', description: '有问题的原文片段' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '应当改成什么' },
          basis: { type: 'string', description: '依据：法条、判例或通说，是否查证过' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          source: { type: 'string', enum: ['own_review', 'drills', 'round1_unresolved', 'introduced_by_revision'] },
        },
        required: ['quote', 'problem', 'fix', 'severity'],
      },
    },
    drills_checked: { type: 'number', description: '核对过的刷题要点条数' },
    resolved_open_questions: { type: 'array', items: { type: 'string' }, description: '对存疑问题的结论' },
  },
  required: ['findings'],
}
const POLISH_SCHEMA = {
  type: 'object',
  properties: {
    issues: {
      type: 'array',
      items: {
        type: 'object',
        properties: { quote: { type: 'string' }, problem: { type: 'string' }, rewrite: { type: 'string' }, kind: { type: 'string', enum: ['style', 'repetition', 'clarity', 'structure', 'diagram'] } },
        required: ['quote', 'problem'],
      },
    },
    overall: { type: 'string', description: '一两句话的总体评价' },
  },
  required: ['issues'],
}
const FINAL_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    law_fixed: { type: 'number' },
    style_fixed: { type: 'number' },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' }, description: '仍然存疑、需要人工复核的法律问题' },
    final_stats: { type: 'string', description: '检查脚本输出的统计行' },
  },
  required: ['check_passed', 'rejected', 'open_questions', 'final_stats'],
}

const id = (u) => `${u.subject}/${u.name}`
const results = await pipeline(
  units,
  async (u) => {
    const w = await agent(writerPrompt(u), { label: `write ${id(u)}`, phase: 'Write', schema: WRITE_SCHEMA })
    if (!w) throw new Error(`writer failed: ${id(u)}`)
    return w
  },
  async (w, u) => {
    const [law, cover] = await parallel([
      () => agent(lawPrompt(u), { label: `law ${id(u)}`, phase: 'Review', schema: LAW_SCHEMA }),
      () => agent(coverPrompt(u), { label: `cover ${id(u)}`, phase: 'Review', schema: COVER_SCHEMA }),
    ])
    return { write: w, law, cover }
  },
  async (r, u) => {
    const fix = await agent(fixPrompt(u, r), { label: `fix ${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
    return { ...r, fix }
  },
  async (r, u) => {
    const [law2, polish] = await parallel([
      () => agent(verifyPrompt(u, r), { label: `verify ${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA }),
      () => agent(polishPrompt(u), { label: `polish ${id(u)}`, phase: 'Verify', schema: POLISH_SCHEMA }),
    ])
    return { ...r, law2, polish }
  },
  async (r, u) => {
    const n2 = (r.law2?.findings?.length ?? 0) + (r.polish?.issues?.length ?? 0)
    const fin = n2 ? await agent(finalPrompt(u, r), { label: `final ${id(u)}`, phase: 'Finalize', schema: FINAL_SCHEMA }) : null
    const law = r.law?.findings ?? []
    const law2 = r.law2?.findings ?? []
    return {
      unit: id(u),
      writer: { chars: r.write.chars, diagrams: r.write.diagrams, corrections: r.write.corrections, additions: r.write.additions },
      review: {
        law: law.length, high: law.filter((f) => f.severity === 'high').length, lawMissing: r.law?.missing?.length ?? null,
        coverMissing: r.cover?.missing?.length ?? null, style: r.cover?.style?.length ?? null, diagrams: r.cover?.diagrams?.length ?? null,
        lawReviewed: !!r.law, coverReviewed: !!r.cover,
      },
      fix: r.fix ?? null,
      verify: {
        lawReviewed: !!r.law2, law: law2.length, high: law2.filter((f) => f.severity === 'high').length,
        medium: law2.filter((f) => f.severity === 'medium').length,
        polishReviewed: !!r.polish, polish: r.polish?.issues?.length ?? null, overall: r.polish?.overall,
      },
      final: n2 ? fin : 'not needed',
      stats: fin?.final_stats || r.fix?.final_stats || null,
      open: (fin ? fin.open_questions : r.fix?.open_questions) ?? [],
      detail: false ? { law: r.law, cover: r.cover, law2: r.law2, polish: r.polish } : undefined,
    }
  },
)
const done = results.filter(Boolean)
log(`${done.length}/${units.length} units finished`)
return { finished: done.length, total: units.length, failed: units.filter((u, k) => !results[k]).map(id), units: done }
