export const meta = {
  name: 'design-b-final',
  description: 'Finalise visual system B of the bar notes on the sample page: three independent refinements, a judging panel, one synthesis, independent review, fix and verify',
  phases: [
    { title: 'Draft', detail: 'three designers refine B independently, each from a different angle' },
    { title: 'Judge', detail: 'three judges compare the screenshots of the drafts' },
    { title: 'Synthesise', detail: 'one designer writes the final stylesheet from the best draft and the best ideas of the others' },
    { title: 'Review', detail: 'independent reviewers: desktop, phone, robustness' },
    { title: 'Fix', detail: 'apply the findings' },
    { title: 'Verify', detail: 'independent check of the result against every requirement' },
  ],
}

const REPO = '/home/user/mbe/bar-study-notes'
const O = '/tmp/claude-0/s/947319725202/scratchpad/design/out2'
const FINAL = 'bf'

const COMMON = `你在为一本中文的加州律师考试笔记定稿版式。读者已经选定了方案 B「栏标式」，并提了几条调整意见。

先读任务说明 ${REPO}/design/BRIEF.md（全文：读者的原话、已经定下来的事、要解决的设计问题、页面结构、硬性要求、检查办法），再读现在的 B：${REPO}/design/themes/b.css，以及它覆盖的 ${REPO}/reader.css 里相关的部分。先看一遍 ${O}/b/ 里现在的 B 的截图（desk-7-leads.png、desk-8-topics.png、desk-5-fig.png、phone-7-leads.png、overview-desk.png），知道起点是什么样子。

本机的网页服务已经在 8765 端口运行，不要另开，也不要关掉它。截图环境里中文只有文泉驿正黑一种字重，加粗和倾斜都是合成的，判断时把这一点考虑进去。`

const DRAFTS = [
  { id: 'b1', name: '数字领头', angle: `四级结构主要靠左栏里的数字和字母本身来表达：章号、节号、小节号、知识点序号的大小和字重逐级拉开，像一份排得很讲究的大纲。颜色克制（墨色加一个主色），线尽量少。知识点序号是左栏里一个加粗的数字，比提示框的标签明显重一级。` },
  { id: 'b2', name: '实心标记', angle: `左栏里的结构标记做成实心的“标记块”：知识点序号是一个小的实心方块（或圆角块），里面反白的数字，像读者说的“凸出来的 bullet”；节号、小节号也各有一种底或者框，成一个系列。要醒目，一眼扫下去全是锚点，但整页不能显得笨重，也不能回到“满页彩色框”。` },
  { id: 'b3', name: '线与刻度', angle: `四级结构主要靠线来表达，像尺子上的刻度：章是横贯的粗线，节是中等的线，小节是细线，知识点是左栏与正文之间的一段粗短线（或者一格刻度）配一个数字。提示框的竖线、表格的横线与这些线属于同一个系统，粗细有规律。` },
]

const DRAFT_SCHEMA = {
  type: 'object',
  properties: {
    id: { type: 'string' },
    file: { type: 'string', description: '样式文件的完整路径' },
    deskHeight: { type: 'number', description: 'shots.js 量出的电脑总高（px）' },
    phoneHeight: { type: 'number', description: 'shots.js 量出的手机总高（px）' },
    tno: { type: 'string', description: '知识点序号怎么做的（电脑、手机各一句）' },
    markers: { type: 'string', description: '章、节、小节、知识点四级标记各是什么样子' },
    lead: { type: 'string', description: '行首小标题怎么做的；试过哪些做法，为什么选这个' },
    justify: { type: 'string', description: '行尾对齐怎么处理的，电脑和手机上的效果' },
    captions: { type: 'string', description: '图题、表题行怎么排的' },
    decisions: { type: 'array', items: { type: 'string' }, description: '其余的设计决定，每条一句' },
    weaknesses: { type: 'array', items: { type: 'string' }, description: '自己看出来还不够好的地方' },
    markupWishes: { type: 'array', items: { type: 'string' }, description: '希望构建工具改变输出结构的地方（没有就空）' },
    checks: { type: 'string', description: '跑过哪些检查（阅读模式、配色、别的宽度、特殊情况），结果如何' },
  },
  required: ['id', 'file', 'deskHeight', 'phoneHeight', 'tno', 'markers', 'lead', 'justify', 'captions', 'decisions', 'weaknesses', 'checks'],
}

const draftPrompt = (d) => `${COMMON}

你的任务：写出方案 B 定稿的一份候选稿，文件是 ${REPO}/design/themes/${d.id}.css（从 b.css 复制过来再改，完整的一份）。另有两位设计师各自独立地写另外两份，角度不同，之后由评审比较。你只管把自己的这一份做到最好。

你的角度「${d.name}」：${d.angle}

角度只决定四级标记和重点的表达手法。任务说明里“已经定下来的事”九条和“硬性要求”每一条都必须做到，这不因角度而变：左栏里只留结构标记和提示框标签；图号、表号回到图题行里；取消“EN”；例题和注与正文同宽；行首小标题一眼可辨；不比现在的 B 松。

做法：
1. 先定一张“层级表”：章、节、小节、知识点、行首小标题、规则句、术语、数字、提示框标签、图题，各用什么手段（大小、字重、颜色、线、位置），写在样式文件开头的注释里（十行以内）。每种手段只表示一个意思。
2. 写样式，截图看，改，再截图。命令：cd ${REPO} && node design/shots.js ${d.id} --out ${O} 。至少看 desk-1-top、desk-2-rule、desk-3-boxes、desk-5-fig、desk-7-leads、desk-8-topics、overview-desk 和对应的 phone-* 各一遍；每次改动之后重看受影响的图。
3. 行首小标题：先按读者建议的“下划线加倾斜”做出来看截图，再至少试一种别的做法（例如下划线加略重的字重、不倾斜），比较之后定一种，在报告里说明理由。
4. 行尾对齐：把两端对齐打开和关掉各截一次图（电脑和手机），比较之后再定。
5. 检查：--mode off、--mode core、--scheme dark、--scheme sepia 各跑一次；自己写脚本看 768px 宽、看字号调到 19px、看两位数的知识点序号、看提示框里的行首小标题、看很长的知识点标题折行。脚本和截图放在 ${O}/${d.id}-extra/ 里。
6. 最后再跑一次 node design/shots.js ${d.id} --out ${O}，把量出来的总高写进报告。电脑不超过 13422px，手机不超过 21967px。

只修改 ${REPO}/design/themes/${d.id}.css。不要提交。`

const JUDGES = [
  { id: 'desk', name: '在电脑上读的考生', lens: `你是用这本书备考的考生，在电脑上读。你最在意的是：顺着左边往下扫，能不能立刻找到每个节、每个小节、每个知识点；四级标记是不是一眼分得出级别；行首小标题是不是一眼分得出；左右两边是不是整齐；读久了累不累。只看 desk-* 和 overview-desk。` },
  { id: 'phone', name: '在手机上读的考生', lens: `你是用这本书备考的考生，在手机上读。你最在意的是：左栏收起之后，知识点从哪里开始还看不看得出；标签和序号嵌在行首会不会乱；一屏能看到多少内容；行首小标题、规则句在窄栏里的效果；两端对齐在窄栏里有没有把字距拉坏。只看 phone-* 和 overview-phone。` },
  { id: 'editor', name: '版式编辑', lens: `你是这本书的版式编辑。你最在意的是：全页的主次是不是清楚，有没有“什么都在强调”的感觉；每一种强调手段是不是只表示一个意思；标记、线、字号是不是成系统；读者的每一句话是不是都落实了（逐条对照任务说明里“已经定下来的事”）；有没有看上去像拼凑的地方。电脑和手机的图都看。` },
]

const JUDGE_SCHEMA = {
  type: 'object',
  properties: {
    ranking: { type: 'array', items: { type: 'string' }, description: '三份候选稿的 id，从好到差' },
    drafts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          id: { type: 'string' },
          score: { type: 'number', description: '0 到 10' },
          strengths: { type: 'array', items: { type: 'string' } },
          defects: { type: 'array', items: { type: 'string' }, description: '具体到哪张图的哪个位置' },
          ideas: { type: 'array', items: { type: 'string' }, description: '这一份里值得定稿采用的具体做法' },
        },
        required: ['id', 'score', 'strengths', 'defects', 'ideas'],
      },
    },
    final: { type: 'array', items: { type: 'string' }, description: '对定稿的具体要求：以哪一份为底，从别的两份取什么，三份都没做好的地方应该怎么做' },
  },
  required: ['ranking', 'drafts', 'final'],
}

const judgePrompt = (j, drafts) => `${COMMON}

有三位设计师各自写了一份定稿的候选稿：${drafts.map((d) => `${d.id}（${REPO}/design/themes/${d.id}.css，截图在 ${O}/${d.id}/）`).join('，')}。你来评审。

你的身份：${j.name}。${j.lens}

做法：
1. 对每一份，看它的截图（用 Read 工具；同一个位置的图三份对着看），必要时看样式文件。截图不全或者想看别的位置、别的宽度，自己截，放到 ${O}/judge-${j.id}/ 里：cd ${REPO} && node design/shots.js <id> --out ${O}/judge-${j.id} （不要往 ${O}/<id>/ 里写，别的评审正在看那里的图）。
2. 打分时只看结果，不看设计师自己的说明。每一条缺点都要指到具体的图和位置。
3. 不要平均主义。哪一份最好、好在哪里、另外两份里哪个具体做法应该移植过去，说清楚。三份都没做好的地方，直接说定稿应该怎么做。

不要修改任何样式文件。

三位设计师的报告（只供了解各自的意图和已知的弱点）：
${JSON.stringify(drafts.map((d) => ({ id: d.id, tno: d.tno, markers: d.markers, lead: d.lead, justify: d.justify, captions: d.captions, weaknesses: d.weaknesses, deskHeight: d.deskHeight, phoneHeight: d.phoneHeight })), null, 1)}`

const SYNTH_SCHEMA = {
  type: 'object',
  properties: {
    file: { type: 'string' },
    base: { type: 'string', description: '以哪一份候选稿为底' },
    taken: { type: 'array', items: { type: 'string' }, description: '从别的候选稿取了什么' },
    deskHeight: { type: 'number' },
    phoneHeight: { type: 'number' },
    vocabulary: { type: 'array', items: { type: 'string' }, description: '定稿的层级表：每一级标记、每一种强调各用什么手段，每条一句' },
    lead: { type: 'string' },
    justify: { type: 'string' },
    notTaken: { type: 'array', items: { type: 'string' }, description: '评审的要求里没有照做的，以及理由' },
    markupWishes: { type: 'array', items: { type: 'string' } },
    checks: { type: 'string' },
  },
  required: ['file', 'base', 'taken', 'deskHeight', 'phoneHeight', 'vocabulary', 'lead', 'justify', 'notTaken', 'checks'],
}

const synthPrompt = (drafts, judges) => `${COMMON}

三位设计师各写了一份候选稿，三位评审（电脑上读的考生、手机上读的考生、版式编辑）已经比较过。你的任务：写出定稿 ${REPO}/design/themes/${FINAL}.css。

候选稿：${drafts.map((d) => `${d.id}「${d.name}」（${REPO}/design/themes/${d.id}.css，截图在 ${O}/${d.id}/）`).join('，')}。

评审的结论：
${JSON.stringify(judges, null, 1)}

做法：
1. 先自己把三份候选稿的截图对着看一遍，再读评审的结论。以评审认为最好的一份为底（评审意见不一致时，以版式编辑和电脑读者的多数为准，手机上的问题按手机读者的意见单独解决）。把它复制为 ${FINAL}.css，再把另外两份里被点名的做法移植进来，把三份共有的缺点改掉。
2. 定稿是一个整体，不是三份的拼盘。移植进来的做法如果破坏了“每种手段只表示一个意思”，就不要它。文件开头的注释里写定稿的层级表（十行以内），删掉候选稿里与定稿无关的注释。
3. 逐条对照任务说明里“已经定下来的事”九条和“硬性要求”，每一条都看截图确认。
4. 检查：cd ${REPO} && node design/shots.js ${FINAL} --out ${O} ，再跑 --mode off、--mode core、--mode figs、--scheme dark、--scheme sepia；自己写脚本看 600px、768px、1024px、1600px 宽，看字号 19px，看版心宽度 narrow、wide、full，看两位数的序号、提示框里的行首小标题、套着加粗术语的行首小标题、很长的标题折行、没有序号的知识点（附录）。脚本和截图放在 ${O}/${FINAL}-extra/。
5. 电脑总高不超过 13422px，手机不超过 21967px。

只修改 ${REPO}/design/themes/${FINAL}.css。不要提交。`

const FINDINGS = {
  type: 'object',
  properties: {
    looked: { type: 'string', description: '看了哪些截图、跑了哪些命令、试了哪些情况' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['high', 'medium', 'low'], description: 'high：错位、重叠、溢出、读不了、与读者的要求明显不符；medium：不一致、层级不清、不整齐、某种情况下变形；low：小瑕疵' },
          where: { type: 'string', description: '哪张图、哪个位置、哪种宽度或设置' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '具体怎么改（选择器和属性）' },
        },
        required: ['severity', 'where', 'problem', 'fix'],
      },
    },
    met: { type: 'array', items: { type: 'string' }, description: '任务说明里“已经定下来的事”九条，逐条写：做到了 / 没做到（原因）' },
    verdict: { type: 'string', description: '两三句话的总体判断' },
  },
  required: ['looked', 'findings', 'met', 'verdict'],
}

const REVIEWERS = [
  { id: 'desk', task: `电脑和平板。看 1280px 宽的八张图和整页图；再自己截 1024px、1600px、820px（平板）三种宽度下 F.3 一节的开头、行首小标题的列表、一张图、一张表、一处小节。重点：四级标记的层级是不是一眼分得出，顺着左缘能不能立刻找到每个知识点；提示框标签是不是比知识点序号轻；行首小标题；左右两缘是不是都在一条线上（逐类量一下：正文段落、列表、规则框、例题、易错点、注、表、图的左缘和右缘的像素位置，列成一张表）；两端对齐有没有拉坏字距；图题行；整页的主次。` },
  { id: 'phone', task: `手机。看 390px 宽的八张图和整页图；再自己截 360px 和 430px 宽。重点：左栏收起之后四级标记还分不分得出，知识点从哪里开始看不看得出；标签、序号嵌在行首时的间距和对齐；行首小标题在窄栏里的效果；两端对齐在窄栏里的字距；规则框里的英文句；表格和图在窄栏里的样子；有没有横向溢出；与现在的 B（${O}/b/phone-*.png）相比有没有变松。` },
  { id: 'robust', task: `各种设置和特殊情况，以及样式文件本身。阅读模式 off、core、figs；配色 dark、sepia（每种配色下标记、线、行首小标题、要记的数字的对比度够不够，有没有写死的色值）；字号 15 和 19px；版心宽度 narrow、wide、full；打印（page.emulateMedia({ media: 'print' }) 之后截图，左栏的标记要在）。特殊情况自己在页面里临时造：两位数的知识点序号（10、12）、没有 .tno 的知识点、提示框里的行首小标题、套着 <strong> 的行首小标题、后面跟括号注释的行首小标题、嵌套列表里的行首小标题、很长的节标题和知识点标题折行、连续两个知识点标题之间没有正文、规则框里没有英文句、图紧跟在知识点标题后面。再通读 ${FINAL}.css：有没有重复或互相打架的规则、没用上的变量、不必要的 !important、没走变量的颜色、px 写死的字号；注释是不是说明了每一段管什么。` },
]

const reviewPrompt = (r, synth) => `${COMMON}

方案 B 的定稿已经写出来了：${REPO}/design/themes/${FINAL}.css，截图在 ${O}/${FINAL}/（以及 ${O}/${FINAL}-off、-core、-figs、-dark、-sepia）。请你独立审查。你没有参与设计，不要替它辩护；它的设计师说做到了的事，你要自己看图确认。

你负责的方面：${r.task}

做法：
- 自己重新截图，放到 ${O}/review-${r.id}/ 里：cd ${REPO} && node design/shots.js ${FINAL} --out ${O}/review-${r.id} [--only phone] [--mode …] [--scheme …]。别的宽度和特殊情况自己写 Playwright 脚本，也放在这个目录里。
- 每一条意见都要有截图为证，指到具体位置，并给出具体的改法（选择器和属性）。没有问题的方面不用凑意见。
- 最后逐条对照任务说明里“已经定下来的事”九条，写明做到了还是没做到。

不要修改任何样式文件，不要提交。

设计师的说明（供对照，不要轻信）：
${JSON.stringify({ vocabulary: synth.vocabulary, lead: synth.lead, justify: synth.justify, notTaken: synth.notTaken, deskHeight: synth.deskHeight, phoneHeight: synth.phoneHeight }, null, 1)}`

const FIX_SCHEMA = {
  type: 'object',
  properties: {
    fixed: { type: 'array', items: { type: 'string' }, description: '改了的意见，每条一句（改了什么）' },
    declined: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, reason: { type: 'string' } }, required: ['issue', 'reason'] } },
    deskHeight: { type: 'number' },
    phoneHeight: { type: 'number' },
    checks: { type: 'string' },
  },
  required: ['fixed', 'declined', 'deskHeight', 'phoneHeight', 'checks'],
}

const fixPrompt = (findings, round) => `${COMMON}

方案 B 的定稿是 ${REPO}/design/themes/${FINAL}.css。${round > 1 ? '上一轮修改之后，复核的人又列出了下面这些没有解决的问题。' : '三位审查的人（电脑和平板、手机、各种设置和特殊情况）独立看过，列出了下面的意见。'}请你修改定稿。

${JSON.stringify(findings, null, 1)}

做法：
1. 先自己看一遍定稿现在的截图（${O}/${FINAL}/），再逐条处理意见。high 和 medium 的每一条都要解决；意见之间冲突的，按读者的原话判断哪个对；你认为不该改的，写明理由。
2. 改一处，截图看一处。改动不能破坏已经做好的地方：改完之后重新跑 cd ${REPO} && node design/shots.js ${FINAL} --out ${O} 以及 --mode off、--mode core、--mode figs、--scheme dark、--scheme sepia，手机和电脑的图都重看一遍。
3. 电脑总高不超过 13422px，手机不超过 21967px。
4. 样式文件保持整洁：同一个选择器的规则合在一处，注释说明每一段管什么，不写修改经过。

只修改 ${REPO}/design/themes/${FINAL}.css。不要提交。`

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          what: { type: 'string', description: '检查的是哪一条要求或哪一条意见' },
          ok: { type: 'boolean' },
          evidence: { type: 'string', description: '看的哪张图、量的什么数' },
          fix: { type: 'string', description: '没通过时，具体怎么改' },
        },
        required: ['what', 'ok', 'evidence'],
      },
    },
    deskHeight: { type: 'number' },
    phoneHeight: { type: 'number' },
    verdict: { type: 'string', enum: ['ok', 'needs-work'] },
    summary: { type: 'string' },
  },
  required: ['items', 'deskHeight', 'phoneHeight', 'verdict', 'summary'],
}

const verifyPrompt = (findings, fix) => `${COMMON}

方案 B 的定稿 ${REPO}/design/themes/${FINAL}.css 经过了审查和修改。请你做最后的复核。你没有参与前面的工作。

要逐项确认的：
(一) 任务说明里“已经定下来的事”九条，每条单独一项。
(二) “硬性要求”每条单独一项（字号下限用 shots.js 打印的数字和你自己量的数字；三种配色；阅读模式 off、core、figs；字号 15 和 19px；版心宽度 narrow、wide、full；600、768、1024px 宽不横向溢出；打印时左栏标记在）。
(三) 审查意见里 high 和 medium 的每一条是否真的解决了（下面是意见和修改的人的说明；说“已改”的要看图确认，说“不改”的要判断理由成不成立）。
(四) 总高：电脑不超过 13422px，手机不超过 21967px。

做法：自己重新截图，放到 ${O}/verify/ 里（cd ${REPO} && node design/shots.js ${FINAL} --out ${O}/verify …；别的情况自己写脚本）。每一项都写明看的是哪张图或量的什么数。有一项没通过，verdict 就是 needs-work，并写明具体怎么改。

不要修改任何样式文件，不要提交。

审查意见：
${JSON.stringify(findings, null, 1)}

修改的人的说明：
${JSON.stringify(fix, null, 1)}`

// ---- run ----
phase('Draft')
const drafted = await parallel(DRAFTS.map((d) => () => agent(draftPrompt(d), { label: `draft:${d.id}`, phase: 'Draft', schema: DRAFT_SCHEMA }).then((r) => (r ? { ...r, id: d.id, name: d.name } : null))))
const drafts = drafted.filter(Boolean)
if (!drafts.length) throw new Error('no draft was produced')
log(`drafts: ${drafts.map((d) => `${d.id} ${d.deskHeight}/${d.phoneHeight}`).join(', ')}`)

phase('Judge')
let judges = []
if (drafts.length > 1) {
  const judged = await parallel(JUDGES.map((j) => () => agent(judgePrompt(j, drafts), { label: `judge:${j.id}`, phase: 'Judge', schema: JUDGE_SCHEMA }).then((r) => (r ? { judge: j.name, ...r } : null))))
  judges = judged.filter(Boolean)
  log(`judges: ${judges.map((j) => `${j.judge} → ${j.ranking.join('>')}`).join('; ')}${judges.length < JUDGES.length ? ` (${JUDGES.length - judges.length} judge(s) lost)` : ''}`)
} else log('only one draft survived: no judging')

phase('Synthesise')
const synth = await agent(synthPrompt(drafts, judges), { label: 'synthesise', phase: 'Synthesise', schema: SYNTH_SCHEMA })
if (!synth) throw new Error('the synthesis was lost')
log(`final: base ${synth.base}, ${synth.deskHeight}/${synth.phoneHeight}`)

phase('Review')
const reviewed = await parallel(REVIEWERS.map((r) => () => agent(reviewPrompt(r, synth), { label: `review:${r.id}`, phase: 'Review', schema: FINDINGS }).then((x) => (x ? { reviewer: r.id, ...x } : null))))
const reviews = reviewed.filter(Boolean)
const lostReviews = REVIEWERS.filter((r, k) => !reviewed[k]).map((r) => r.id)
if (lostReviews.length) log(`reviews lost: ${lostReviews.join(', ')}`)
let findings = reviews.flatMap((r) => r.findings.map((f) => ({ reviewer: r.reviewer, ...f })))
log(`findings: ${findings.length} (high ${findings.filter((f) => f.severity === 'high').length}, medium ${findings.filter((f) => f.severity === 'medium').length})`)

let fix = null
let verify = null
const rounds = []
for (let round = 1; round <= 3; round++) {
  if (!findings.length) break
  phase('Fix')
  fix = await agent(fixPrompt(findings, round), { label: `fix:${round}`, phase: 'Fix', schema: FIX_SCHEMA })
  phase('Verify')
  verify = await agent(verifyPrompt(findings, fix || { note: 'the fixer returned nothing: check the file as it is' }), { label: `verify:${round}`, phase: 'Verify', schema: VERIFY_SCHEMA })
  rounds.push({ round, fixed: fix ? fix.fixed.length : null, declined: fix ? fix.declined : null, verdict: verify ? verify.verdict : 'unverified', failed: verify ? verify.items.filter((i) => !i.ok) : null })
  if (!verify || verify.verdict === 'ok') break
  findings = verify.items.filter((i) => !i.ok).map((i) => ({ reviewer: 'verify', severity: 'high', where: i.evidence, problem: i.what, fix: i.fix || '' }))
  log(`round ${round}: ${findings.length} item(s) still open`)
}
if (!rounds.length) {
  phase('Verify')
  verify = await agent(verifyPrompt([], { note: 'the reviewers had no findings' }), { label: 'verify:0', phase: 'Verify', schema: VERIFY_SCHEMA })
  rounds.push({ round: 0, verdict: verify ? verify.verdict : 'unverified', failed: verify ? verify.items.filter((i) => !i.ok) : null })
}

return {
  file: `${REPO}/design/themes/${FINAL}.css`,
  drafts: drafts.map((d) => ({ id: d.id, name: d.name, deskHeight: d.deskHeight, phoneHeight: d.phoneHeight, lead: d.lead, tno: d.tno, markupWishes: d.markupWishes || [] })),
  draftsLost: DRAFTS.filter((d, k) => !drafted[k]).map((d) => d.id),
  judges: judges.map((j) => ({ judge: j.judge, ranking: j.ranking, final: j.final })),
  synth,
  reviews: reviews.map((r) => ({ reviewer: r.reviewer, verdict: r.verdict, met: r.met, findings: r.findings.length })),
  lostReviews,
  rounds,
  verify: verify ? { verdict: verify.verdict, summary: verify.summary, deskHeight: verify.deskHeight, phoneHeight: verify.phoneHeight, failed: verify.items.filter((i) => !i.ok) } : null,
}
