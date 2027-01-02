export const meta = {
  name: 'design-systems',
  description: 'Design four candidate visual systems for the bar notes reader (compact, strict hierarchy, few coloured boxes): one designer per system, an independent critique, then a refinement pass',
  phases: [
    { title: 'Design', detail: 'one designer per visual system writes the theme and iterates on screenshots' },
    { title: 'Critique', detail: 'an independent reviewer measures and inspects each system' },
    { title: 'Refine', detail: 'the findings are applied and the system is measured again' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const OUT = '/tmp/claude-0/s/947319725202/scratchpad/design/out'

const THEMES = [
  {
    id: 'a', name: '大纲式', en: 'Outline',
    spec: `**方案 A「大纲式」**：像一本排得很密的法律大纲（outline）。整页没有框，靠编号、字重和细线建立层级；颜色最少，接近黑白。

- 配色：墨色为主。主色就是墨色或很深的藏青（用于编号、链接），全页只有“要记的数字”是醒目的红色；易错点、加州的标签可以各用一个很克制的语义色，也可以都用墨色，只靠文字区分。
- 标题：节标题上方一条贯通版心的墨色粗线（1.5 到 2px）作为节的分界，节号加粗在标题左侧；小节标题上方一条细线；小标题是加粗的一行，左边一个小标记。章首压成紧凑的一两行：章号和章名在一行，不要大色块。
- 五种附属内容都不要底色、不要圆角。标签（规则、例 3、易错点、加州、注）用小号加粗的字嵌在第一行行首（run-in），后面接标题和正文；左侧用一条竖线表示“这一段是附属内容”：规则用 2px 的墨色线，其余用 1px 的细线。规则的中文字重略重。例题、注的字号略小、颜色略浅。“分析”二字加粗嵌在行首，不要色块。
- 英文：衬线体，略小，紧跟在中文下面，左侧一条细线或缩进，不要底色。
- 表格：三线表的做法（上下两条粗线，表头下一条细线，行间细线，不要竖线，不要底色）。
- 图：保留图框，边框用细线，底色去掉或接近页面底色，图题缩小放在图的上方。
- 本章各节列表：不要框，上下各一条细线，多栏紧排。`,
  },
  {
    id: 'b', name: '栏标式', en: 'Gutter labels',
    spec: `**方案 B「栏标式」**：像排版严谨的教科书。版心左边留一条窄栏，节号、小节号、各种标签（规则、例 3、易错、加州、注、EN）、图号表号都放在这条栏里，右对齐；正文、标题的文字沿同一条竖线左对齐。眼睛顺着左栏往下扫，就能找到一节里所有的规则、所有的易错点。

- 配色：墨色加一个朱红色的主色（建议 #b23a2a 一类，保证对比度）。主色用于节号、“规则”标签和要记的数字；其余标签用墨色或灰色，易错点和加州的标签可以各用一个克制的语义色。
- 左栏：电脑上约 3.5 到 4.5rem。手机上由你权衡：保留一条窄栏（约 2.4rem，标签缩成两个字：规则、例3、易错、加州、注、EN），或者收起左栏、把标签嵌到行首；以手机上的紧凑度达标、读起来顺为准，但两种宽度下要看得出是同一套体系。
- 标题：节号在左栏里，字号大、用主色；节与节之间一条横贯左栏和正文的细线。小节号同样在左栏。小标题在正文栏里加粗，左栏里可以放一个小标记或留空。章首同样把章号放进左栏。
- 五种附属内容都不要底色。标签在左栏，正文在正文栏；规则的正文字重略重，可以在左栏和正文之间加一条主色的竖线；例题、注字号略小。例题的“分析”嵌在行首。
- 英文：左栏里一个小小的 EN，正文栏里衬线体的英文，略小。
- 表和图：图号、表号放左栏，图题在正文栏；图框占满正文栏的宽度。图和表可用的宽度不能比现在窄太多：版心可以适当加宽（调 --content-w），保证电脑上正文栏不窄于 46rem。
- 表格：细线，表头下一条粗线，不要底色。
- 实现上，标签进左栏可以纯用 CSS 做（.box 相对定位，.box-head 或 .box-tag 绝对定位到左栏；.enl::before 生成 EN）。`,
  },
  {
    id: 'c', name: '素卡式', en: 'Quiet cards',
    spec: `**方案 C「素卡式」**：保留“卡片”，因为卡片便于定位；但只留一种中性的浅灰底色，去掉彩色，把间距压紧。它最接近现在的样子，改动最温和，读者换过来不用重新适应。

- 配色：沿用现在的蓝色主色（#1c4f93）。整套方案只有一种中性浅底色（例如 #f5f6f8 一类），用于易错点、加州、注这三种卡片和表头；规则不铺底，用一条 3px 的主色竖线加略重的字重突出；例题不用卡片，缩进加一条细竖线。
- 卡片的左边线一律用中性色（不再是橙、紫、灰各一色），类型只靠标签区分：标签是小号加粗的字，易错点和加州的标签可以各用一个语义色，其余用灰色或主色。标签和标题在同一行，紧接正文。
- 卡片内边距压到上下 .4rem、左右 .7rem 左右，卡片之间、卡片与正文之间的距离压到 .5rem 左右，圆角缩小到 4 到 6px。
- 标题：沿用现在的样子但整体缩小、收紧：章首的色块缩小；节标题下一条线；小节、小标题的上下空白大幅减少。
- 英文：衬线体，略小，左侧细线，间距收紧。
- 表格：保留外框和小圆角，行距收紧，表头用那一种中性底色。
- 图：图框不变，只收紧上下的空白和内边距，图题缩小。`,
  },
  {
    id: 'd', name: '对照式', en: 'Bilingual columns',
    spec: `**方案 D「对照式」**：宽屏上分两栏，中文正文在左，英文规则句在右，和它对应的中文并排，像中英对照的法条。英文不再占正文的行，页面最短，英文也最成体系：读者可以只看左栏读中文，也可以只扫右栏背英文规则。窄屏（手机、竖放的平板）上自动回到单栏，英文缩进排在对应的中文下面。

- 配色：墨色加一个青绿色的主色（建议 #0f6a5c 一类，保证对比度），用于编号、标签和链接；要记的数字保留红色。易错点、加州的标签可以各用一个克制的语义色。
- 版心：宽屏时加宽（--content-w 调到 66 到 70rem），左栏中文约占 60%，右栏英文约占 36%，中间留 1.2 到 1.6rem；右栏的英文用衬线体、略小（13.5 到 14px）、颜色略浅，顶端与它对应的中文段落（或列表）的第一行对齐。版心够不够宽用容器查询判断（给 .book 设 container-type: inline-size，宽度不小于约 54rem 时分栏），不要只看视口宽度，因为左侧目录可以收起。
- 配对：正文里每个 p.en.enl 与它前面紧邻的那一块中文（p、ul 或 ol）是一对。需要写 design/themes/d.js 把这两块包进一个 div.pair（宽屏时是两列的 grid，窄屏时是普通的上下排列）。框里的英文（.box-body 里的 p.en）可以纯用 CSS 放到右栏（.box-body 做成两列 grid，p.en 放第二列并跨所有行）。
- 注意英文比对应的中文高的情况：那一行的高度由英文决定，中文下面会空出一块。要量一量这种情况有多少、空多大；必要时调整两栏的比例和英文的字号，使大多数配对里英文不比中文高。
- 五种附属内容都不要底色。标签用小号加粗的字嵌在第一行行首；规则左侧一条 2px 的主色竖线，中文字重略重；其余用 1px 细线或只缩进。例题、注字号略小。
- 标题、表格的做法与“紧凑、细线、无底色”的总体要求一致：节标题上方一条墨色线，小节一条细线，小标题加粗一行。
- 图和表横跨两栏，但图框的最大宽度不要超过 56rem（图是按不超过 52rem 的版心设计的，拉得太宽会变形），靠左对齐；表格可以占满。
- 窄屏单栏时：英文紧跟在中文下面，缩进，左侧一条细线，前面可以有一个小小的 EN 标记。手机上的紧凑度同样要达标。`,
  },
]

const others = (t) => THEMES.filter((x) => x.id !== t.id).map((x) => `${x.id.toUpperCase()}「${x.name}」`).join('、')

const DESIGN_SCHEMA = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '方案是否完成并通过了自己的检查' },
    summary: { type: 'string', description: '给读者看的方案说明，四到六句：这套体系的样子、层级怎么表现、五种附属内容怎么处理、英文怎么处理、颜色怎么用' },
    tokens: { type: 'string', description: '关键的设计数值：默认字号和行高、各级标题字号、间距、颜色' },
    deskRatio: { type: 'number', description: '电脑上样章总高度是现在的百分之几（例如 64）' },
    phoneRatio: { type: 'number', description: '手机上样章总高度是现在的百分之几' },
    fills: { type: 'string', description: 'shots.js 报告的“仍有底色的块”' },
    textColors: { type: 'number', description: '正文里用到的文字颜色有几种' },
    hook: { type: 'boolean', description: '是否用了 <id>.js 调整 DOM' },
    knownIssues: { type: 'array', items: { type: 'string' }, description: '还没有解决或者需要读者知道的问题' },
  },
  required: ['ok', 'summary', 'deskRatio', 'phoneRatio'],
}
const CRIT_SCHEMA = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['pass', 'fix'] },
    metricsOk: { type: 'boolean' },
    measured: { type: 'string', description: '你自己重新量出来的数字：两种宽度下的高度比例、字号、底色块、文字颜色数、溢出' },
    mustFix: { type: 'array', items: { type: 'object', properties: { where: { type: 'string', description: '哪张截图的什么位置，或者哪条规则' }, problem: { type: 'string' }, fix: { type: 'string', description: '具体怎么改' } }, required: ['where', 'problem', 'fix'] } },
    shouldFix: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['where', 'problem', 'fix'] } },
    strengths: { type: 'array', items: { type: 'string' } },
  },
  required: ['verdict', 'mustFix', 'shouldFix'],
}
const REFINE_SCHEMA = {
  type: 'object',
  properties: {
    ...DESIGN_SCHEMA.properties,
    fixed: { type: 'array', items: { type: 'string' } },
    declined: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, reason: { type: 'string' } }, required: ['issue', 'reason'] } },
  },
  required: ['ok', 'summary', 'deskRatio', 'phoneRatio', 'fixed'],
}

const designPrompt = (t) => `你是一位做过法律教材和阅读类产品的版式设计师，也能直接写 CSS。任务：为一本中文的加州律师考试笔记设计一套新的视觉体系，并把它实现出来。

工作目录：${ROOT}
先读 design/BRIEF.md（任务说明、读者的原话、每套方案都必须满足的要求、做法和检查命令），再读 reader.css 和 design/sample.html，然后用 Read 工具看现有版式的截图 ${OUT}/current/ 下的 desk-3-boxes.png、phone-3-boxes.png、desk-2-rule.png、overview-desk.png，弄清读者说的“松散”和“彩色框太多”指的是什么。

这一轮同时有四位设计师各做一套方案，供读者四选一。你负责的是：

${t.spec}

其他三套是 ${others(t)}。四套要各有各的样子，你只按上面给你的方向做，不要做成别的方向；方向里没有说死的地方由你决定，以“统一、紧凑、清晰、好看”为准。

做法：
1. 写 design/themes/${t.id}.css${t.id === 'd' ? ' 和 design/themes/d.js' : '（确有必要时才写 design/themes/' + t.id + '.js）'}。
2. 运行 node design/shots.js ${t.id}，看它打印的数字，用 Read 工具看截图（电脑和手机各六张，加两张缩小的整页图）。对照 BRIEF 的每一条要求和你的方向逐项检查：高度比例是否达标，字号是否守住下限，还有没有多余的底色，层级远看是否清楚，标签和正文是否对齐，英文是否清楚而不抢眼，表和图是否完好，手机上有没有溢出或挤压。
3. 改，再截图，再看。至少做三轮，直到你自己挑不出毛病。版式设计的质量在细节：对齐、间距的一致、线的粗细、标签与正文的基线、标题与它管的内容之间的距离（标题离下面近、离上面远）。
4. 再检查：node design/shots.js ${t.id} --mode core、--mode off、--mode figs（阅读模式仍然有效），--scheme dark 和 --scheme sepia（夜间、护眼两种配色下颜色成立，各看一两张截图）。

只修改 design/themes/${t.id}.css${t.id === 'd' ? ' 和 design/themes/d.js' : ' 和（如需要）design/themes/' + t.id + '.js'}。不要改其他任何文件，不要运行 tools/build.mjs，不要提交。别的设计师也在同时运行截图脚本，输出目录各不相同，互不影响；如果脚本偶尔因为机器忙而超时，重跑即可。

最后按要求的结构回复：方案说明（写给读者看，平实地说清楚这套体系的样子，不要宣传口吻），关键数值，两种宽度下的高度比例（最后一次 shots.js 的结果），仍有底色的块，文字颜色数，是否用了 js，以及尚未解决的问题。`

const critPrompt = (t) => `你是一位严格的版式与可读性评审。一位设计师刚为一本中文的加州律师考试笔记做了一套新的视觉体系，方案 ${t.id.toUpperCase()}「${t.name}」。你的任务是独立检查它，找出问题。只报告，不要修改任何文件。

工作目录：${ROOT}
先读 design/BRIEF.md（读者的原话和每套方案都必须满足的要求），再读这套方案的方向：

${t.spec}

然后：
1. 读 design/themes/${t.id}.css（以及 design/themes/${t.id}.js，如果有）。
2. 自己重新运行 node design/shots.js ${t.id}，记下它打印的数字；再运行 --mode core、--mode off、--mode figs、--scheme dark、--scheme sepia（后五个可以加 --only phone 或 --only desk 各看一种）。
3. 用 Read 工具逐张看 ${OUT}/${t.id}/ 下的十二张截图和两张缩小的整页图，并对照看现有版式的同名截图 ${OUT}/current/ 。模式和配色的截图在 ${OUT}/${t.id}-core/ 等目录里，各看两三张。

假定这套方案有问题，逐项检查：
- 硬指标（BRIEF“每套方案都必须满足的要求”）：高度比例；各类文字的字号下限；正文区域的底色块；文字颜色数比现在少；没有横向溢出；阅读模式有效；三种配色成立。
- 层级：看缩小的整页图，能不能一眼找到每一节、每一小节、每个小标题的开头；四级标题相邻两级是否分得开；有没有别的东西长得像标题；规则是不是一节里仅次于节标题的重点；例题和注是不是最轻。
- 统一：五种附属内容是不是同一套结构；标签的位置、大小、与正文的基线是否一致；同类间距是否处处相同。
- 紧凑而不拥挤：有没有哪里仍然松（标题上下、图表上下、列表、章首）；有没有哪里挤得难读（行高太小、块与块粘在一起、标签压着正文、中英文之间分不开）。
- 英文：英文规则句是否一眼认得出、又不抢中文的分量；规则框里的中英文关系是否清楚。
- 图和表：图的内部是否保持原样；图题、图框与整体是否协调；表格是否清楚；手机上表和图有没有比现在更差。
- 手机：标签、编号在窄屏上是否得当；有没有文字被截断、重叠、贴边。
- 与方向是否一致：做出来的是不是上面描述的这个方向，特点是否鲜明。
- 美观：线的粗细、颜色的深浅、留白的节奏是否协调；有没有粗糙、突兀的地方。截图环境里中文只有一种字重（文泉驿正黑），加粗是合成的，这一点不算方案的问题。

每个问题写明：在哪张截图的什么位置（或者哪条 CSS 规则）；问题是什么；具体怎么改（给出选择器和数值）。必须改的（不达标、错位、溢出、难读、与方向不符）列入 mustFix，值得改的列入 shouldFix。没有问题的项目不用写。做得好的地方列两三条在 strengths 里。`

const refinePrompt = (t, design, crit) => `你是一位做过法律教材和阅读类产品的版式设计师，也能直接写 CSS。方案 ${t.id.toUpperCase()}「${t.name}」是为一本中文的加州律师考试笔记设计的新视觉体系，初稿已经完成，一位独立的评审刚检查过。你的任务是落实评审意见，把这套方案做到可以拿给读者选的水平。

工作目录：${ROOT}
先读 design/BRIEF.md，再读 design/themes/${t.id}.css${t.id === 'd' ? ' 和 design/themes/d.js' : '（以及 design/themes/' + t.id + '.js，如果有）'}。这套方案的方向：

${t.spec}

初稿设计师的说明：
${JSON.stringify(design, null, 1)}

评审意见：
${JSON.stringify(crit, null, 1)}

做法：
1. 运行 node design/shots.js ${t.id}，用 Read 工具看截图（${OUT}/${t.id}/），先自己确认每条意见指的是什么。
2. 逐条处理 mustFix 和 shouldFix。意见成立的就改；你核实后认为不成立、或者改了会更差的，不改，在回复里说明理由。评审没有提到、你自己看出来的问题也一并改掉。
3. 每改一轮都重新截图来看，直到十二张截图和两张整页图都没有毛病。再跑一遍 --mode core、--mode off、--mode figs、--scheme dark、--scheme sepia 确认没有改坏。
4. 最后检查硬指标：高度比例（电脑不超过现在的 68%，手机不超过 72%）、字号下限、底色块、文字颜色数、横向溢出。

只修改 design/themes/${t.id}.css${t.id === 'd' ? ' 和 design/themes/d.js' : ' 和（如需要）design/themes/' + t.id + '.js'}。不要改其他任何文件，不要运行 tools/build.mjs，不要提交。

最后按要求的结构回复：更新后的方案说明（写给读者看，平实，四到六句），关键数值，两种宽度下的高度比例（最后一次 shots.js 的结果），仍有底色的块，文字颜色数，是否用了 js，改了哪些、哪些没有改及理由，尚未解决的问题。`

const results = await pipeline(
  THEMES,
  (t) => agent(designPrompt(t), { label: `design ${t.id} ${t.name}`, phase: 'Design', schema: DESIGN_SCHEMA }),
  (design, t) => {
    if (!design) throw new Error(`design ${t.id} failed`)
    return agent(critPrompt(t), { label: `critique ${t.id} ${t.name}`, phase: 'Critique', schema: CRIT_SCHEMA })
      .then((crit) => ({ design, crit }), () => ({ design, crit: null }))
  },
  (prev, t) => {
    if (!prev.crit || (!prev.crit.mustFix.length && !prev.crit.shouldFix.length)) return { id: t.id, name: t.name, design: prev.design, crit: prev.crit, final: prev.design }
    return agent(refinePrompt(t, prev.design, prev.crit), { label: `refine ${t.id} ${t.name}`, phase: 'Refine', schema: REFINE_SCHEMA })
      .then((final) => ({ id: t.id, name: t.name, design: prev.design, crit: prev.crit, final: final || prev.design }))
  },
)

return { themes: THEMES.map((t, k) => results[k] || { id: t.id, name: t.name, failed: true }) }
