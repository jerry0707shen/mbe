export const meta = {
  name: 'fig-polish',
  description: 'Fix the defects that many figure reviewers reported in the way figures and tables are rendered (words split across lines, side exits of flow charts on phones, header alignment, squeezed table columns), in a sandbox copy: implement, review from four angles, fix, verify on every figure of the book',
  phases: [
    { title: 'Implement', detail: 'one engineer adds the measurements, then fixes the renderer and the figure styles' },
    { title: 'Review', detail: 'independent reviewers: phone, desktop regression, text handling and code, tables and colours' },
    { title: 'Fix', detail: 'the engineer applies the findings' },
    { title: 'Verify', detail: 'independent check on every figure of the book and on the tests' },
  ],
}

const cfg = /*ARGS*/{}
// cfg: { site, base, out, repo }
const REPO = cfg.repo || '/home/user/mbe/bar-study-notes'
const SITE = cfg.site
const BASE = cfg.base
const OUT = cfg.out

const COMMON = `这本书是写给中文读者的加州律师考试七科笔记，是一个静态网页阅读器：index.html 加 reader.css、reader.js，每科的正文由 tools/build.mjs 从 content/ 下的 Markdown 生成到 subjects/<科目>.html。全书约有 2900 张图和 800 张表。图写在正文的 \`\`\`diagram 代码块里（JSON），由 tools/lib/diagram.mjs 生成 HTML（relation 图是 SVG），样式在 reader.css 的第 5 节 Diagrams；表由 tools/lib/render.mjs 生成，样式在第 4 节。读者在电脑和手机上都读。

读者对图的评价是“图画的感觉不错”，并且要求“图的话都要始终显示，尽可能多一些，清晰一些”。所以图的画法不变：这一轮只修渲染层面的毛病。这些毛病是几十位图表审稿人在逐章审图时各自独立报告的，根源都在渲染器和样式里，不在某一章的内容里：

1. **中文词被拆成两行，英文前留孤字。** 图里的文字、图题、表头用了 text-wrap: balance，浏览器为了让各行等长，会在中文词的中间断开。例：手机上“推 / 论 inferred from intent”“判断要约所邀请的承 / 诺方式”“三种后果及其典型事 / 由”；条文号也会被拆开（“FRE / 804(a)”）。一位审稿人试过的办法：在 diagram.mjs 的 t() 里用 Intl.Segmenter('zh', { granularity: 'word' }) 分词，把 2 到 4 个字的词内部用 U+2060（word joiner）连起来；他的结论是图的高度都不变，拆词恢复正常，但词典里没有的法律术语（要约、返还、有偿）仍会被拆，需要用各科术语表（content/glossary/<科目>.tsv）里的中文术语补。试验文件：/tmp/claude-0/s/947319725202/scratchpad/p2-1-exp/glue-diagram.mjs.experiment（与同目录的 diagram.mjs.orig 对照）。这只是一种办法，你可以用更好的（例如把词包在不换行的 span 里），取舍的标准见下面的要求。
2. **手机上带出口的流程图。** flow 图的一步带旁支出口（side）时，窄屏上出口框排在主线上，下一步的箭头看起来像是从出口框引出的，读者会把流程看错。试验样式：/tmp/claude-0/s/947319725202/scratchpad/p2-1-exp/css2-flow-phone.css（主线沿左边往下走，出口从主线分出去）。
3. **颜色。** relation 图的连线加了 tone 之后，箭头不跟着变色（虚线是红的，箭头还是灰的）；timeline 带颜色的时间标签里，==数字== 的红色与 bad 色调的红色太接近（黄色标签里的红字看起来像“错误”）。深色底上的 ==数字== 看不清：columns 图深色的顶栏里的“15 天”（证据法图 D-27）对比度只有约 2.4:1。
4. **columns 图各栏的栏头不等高。** 标题折行数不同时，各栏的正文起点错位。
5. **四列表在手机上。** 四列以内的表在手机上不横向滚动；某一列没有长词、其余列有不能折行的英文长词时，这一列会被挤到每行三四个字。电脑上也有同类问题：表格行名一栏（tbody th）的 min-width 被 border-box 的内边距吃掉，只剩五个字宽，行名被拆词（证据法表 D-13、D-16、D-17）。表题、图题里的条文号（.cite）用了衬线的等宽字体，与黑体的标题不一致。
6. **量测工具的误报。** tools/figshots.mjs 对 ladder 图把一层的正文和注连在一起量，报“有一处文字过长”。
7. **relation 图的连线标签盖住连线。** 相邻两列之间的横线只露出约 72px，标签超过三四个汉字或者带一个英文词，就盖住线和箭头，甚至压到方框上，实线和虚线也分不清（侵权法图 J-47、证据法图 D-21、合同法图 C-24）。检查脚本量不出这个问题。
8. **elements 图太挤。** 四个要件加一个结果框时，电脑上每格只有约 135px 宽，带英文的标题和说明折成四五行（刑法图 E-13、侵权法 J-2 的几张）。
9. **标出的数字被拆行。** ==数字== 生成的 mark.num 没有禁止折行，图、表和正文里都会断成“20 / 天”“14 / 天”“一 / 年”“100 英 / 里”。数字和它的单位应当留在同一行。
10. **时间线。** 竖排时间线的时间栏按最长的 time 定宽，time 一长，手机上正文栏就被挤窄（民诉图 J-29）；时间线上 tone: accent 与默认颜色相同，等于没有上色。
11. **ladder 图不读 tone。** 某一层写了 tone（muted、accent 等）不起作用（侵权法图 H-42、H-50）。
12. **elements 五项以上。** 每框只有七八个汉字宽，结果框折到第二行，“=”或“+”悬在第一行行尾（侵权法图 H-37、H-43、H-49）。五项以上应当主动分成两行排，运算符跟着下一项走。
13. **表格的列宽。** 手机上“结论”这类只有几个字的短列被挤成两行（“△ 有条 / 件”）；窄列里的条文号在连字符处折行（“§ 9- / 334(d)”“§ 2- / 209(2)”）；三列的加州比较表里，中间的“联邦法院”一列每行只有 4 个字，表高因此超过一千像素（民诉 J-2 第 568、1673、1975 行的表，去掉行名的英文也没有用，要给中间列更大的最小宽度或固定比例）；各科附录（T-1）的表在手机上同样偏长。
14. **两列的 relation 图在电脑上只占图框约四成宽**，连线很短，标签盖住短线的大部分（合同法图 A-1 一类）。
15. **tree 图的根节点在电脑上被挤成很多行**，英文长词被从中间硬断（民诉图 O-10 的 interlocutory 排成 9 行；侵权法图 H-40 根节点的英文被硬断）。
16. **figshots 的“文字过长”** 不只是 ladder：它把一个节点的 text 和 note 加在一起量，与 content/AUTHORING.md 按字段规定的上限不是一回事（合同法图 B-56、B-58，证据法图 D-10、D-14）。

**沙盒**：所有工作都在沙盒副本里进行：${SITE}
它是仓库目录 ${REPO} 的完整副本（新版式已经并入其中的 reader.css）。沙盒由本机的网页服务提供访问，地址是 ${BASE} 。仓库目录 ${REPO} 里的任何文件都不要修改，不要提交，不要推送。你自己的脚本、截图和临时文件放在 ${OUT}/ 下你自己的子目录里。

工具（都在沙盒目录下运行，先 cd ${SITE}）：
- 一个文件里的图表，电脑和手机各截一张并量测：node tools/figshots.mjs <科目> <文件名，如 A-1> [--only 3,7] [--out <目录>] [--no-shots]。截出来的图用 Read 工具看。
- 全书图表量测：node design/figcheck.mjs run --root ${SITE} --out <目录> --jobs 6 ；比较两次量测：node design/figcheck.mjs diff <旧 summary.json> <新 summary.json>
  （改动之前的量测结果：${OUT}/figs-old/summary.json。）
- 真实页面截图：node design/pageshots.js --base ${BASE} --hash <编号，如 torts-f3、contracts-b1、evidence-g4> --out <目录> [--profile desk|tablet|phone] [--prefs '{"theme":"dark"}'] [--sel '<选择器>'] [--screens N]
- 重新生成正文：node tools/build.mjs ；构建工具的测试：node tools/test/format-v2.mjs
- 阅读器的自动测试：READER_BASE=${BASE} READER_SHOTS=${OUT}/tests node ${REPO}/content/_source/_scripts/test-reader.js ；全书页面检查：READER_BASE=${BASE} node ${REPO}/content/_source/_scripts/qa-pages.js

截图环境里中文只有一种字重（文泉驿正黑），加粗是合成的；英文衬线体显示为 Liberation Serif。这两点不算问题。`

const RULES = `要求：
- 图在电脑上的样子不能变（除了上面列出的毛病被修好）。节点的形状、连线、色调、字号、间距都保持原样。不要改正文里图表的源码（content/ 下的文件都不要改）。
- 不允许任何一张图表因此变差：不能出现新的文字截断、节点重叠、横向滚动；高度明显增加（超过一成）的要逐张看原因。用全书量测的比较来证明。
- 读者复制图里的文字、在页面里查找（Ctrl+F）、站内搜索、术语表链接，都不能受影响。搜索索引（search/<科目>.json）和正文（图以外的部分）生成出来的 HTML 不应当变化。
- 三种配色（浅色、[data-theme="sepia"]、[data-theme="dark"]）都要成立；颜色一律走变量。
- 样式的改动写在 reader.css 第 5 节（图）和第 4 节里表格的规则上，包括窄屏下的规则；不要动与图表无关的规则，不要用 !important，不要在文件末尾叠一层覆盖。
- 代码要干净：改规则本身，配上说明“为什么”的注释（英文，与现有注释的风格一致）；构建仍然不依赖任何第三方包。`

const IMPL = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '六项都处理了，量测比较没有变差的，测试通过' },
    summary: { type: 'string', description: '每一项怎么做的，各两三句' },
    files: { type: 'array', items: { type: 'string' }, description: '沙盒里改动过的文件（相对路径）' },
    before: { type: 'string', description: '改动之前全书的数字：被拆开的词、孤字、其他量测问题各多少（电脑和手机分开）' },
    after: { type: 'string', description: '改动之后的同一组数字' },
    worse: { type: 'array', items: { type: 'string' }, description: '比较中变差的图表和处理结果；没有就空着' },
    tests: { type: 'string', description: 'format-v2.mjs、test-reader.js、qa-pages.js 的结果' },
    htmlDiff: { type: 'string', description: '生成的 HTML 和搜索索引除了预期的变化之外还有没有别的差异' },
    decisions: { type: 'array', items: { type: 'string' }, description: '你做的取舍和没有采用的办法，各一句' },
    knownIssues: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok', 'summary', 'files'],
}
const FINDINGS = {
  type: 'object',
  properties: {
    looked: { type: 'string', description: '你看了哪些图表、哪些截图、跑了哪些命令' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['high', 'medium', 'low'], description: 'high：某张图表变差了（截断、重叠、滚动、读错流程）、功能坏了、电脑上的样子变了；medium：毛病没有修好或者只修好一部分、不一致；low：小瑕疵' },
          where: { type: 'string', description: '哪一科哪个文件的第几张图表（或哪个页面），电脑还是手机，哪种配色；或者哪个文件的哪段代码' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '具体怎么改' },
          shot: { type: 'string', description: '能看到问题的截图的完整路径' },
        },
        required: ['severity', 'where', 'problem', 'fix'],
      },
    },
    good: { type: 'array', items: { type: 'string' }, description: '做得好、不要再动的地方，两三条' },
  },
  required: ['looked', 'findings'],
}
const FIX = {
  type: 'object',
  properties: {
    ok: { type: 'boolean' },
    fixed: { type: 'array', items: { type: 'string' } },
    declined: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, reason: { type: 'string' } }, required: ['issue', 'reason'] } },
    files: { type: 'array', items: { type: 'string' } },
    after: { type: 'string', description: '改完之后全书的数字' },
    worse: { type: 'array', items: { type: 'string' } },
    tests: { type: 'string' },
    knownIssues: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok', 'fixed', 'declined'],
}
const VERIFY = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['ok', 'problems'] },
    checked: { type: 'string' },
    numbers: { type: 'string', description: '你自己量出来的改动前后的数字' },
    unresolved: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['where', 'problem'] } },
    fixed: { type: 'array', items: { type: 'string' }, description: '你自己直接改正的小问题' },
  },
  required: ['verdict', 'unresolved'],
}

// ---------- 1. Implement ----------
phase('Implement')
const implemented = await agent(`你是一位资深前端工程师，熟悉中文排版。${COMMON}

你的任务是把上面六项毛病修好。

先读：tools/lib/diagram.mjs 全文；tools/lib/render.mjs 里生成图题、表格的部分；tools/lib/parse.mjs 的 inline() 和 plain()；reader.css 的第 4 节和第 5 节全文，以及第 6 节里与图表有关的规则；tools/figshots.mjs（它在浏览器里量什么、怎么量）；design/figcheck.mjs；content/AUTHORING.md 里讲图的一节（每种图的写法和限制）。

按这个顺序做：

**第一步：先让毛病量得出来。** 扩充 tools/figshots.mjs 的量测（并让 design/figcheck.mjs 的汇总和比较带上这些数字），对每张图表在电脑和手机两种宽度下量出：
- 被拆开的词：一个中文词（按 Intl.Segmenter 的分词，加上各科术语表里的中文术语）的中间出现了换行，记个数和一个例子；
- 孤字：一块文字的最后一行只有一个汉字，或者一行里英文短语前面只剩一个汉字，记个数和一个例子；
- 被拆开的条文号（code.cite 内部换行）；
- 手机上带出口的 flow 图里，“下一步的箭头从出口框下面引出”的情形（按位置关系判断）。
比较（diff）时，这几个数字增加的算“变差”。同时修掉 ladder 图“文字过长”的误报（第 6 项）。然后在做任何修复之前，先跑一遍全书量测，结果放在 ${OUT}/figs-base/ ，记下全书的数字。这是后面证明“修好了、没有变差”的依据。

**第二步：逐项修复。**
1. 拆词和孤字。目标是图里的文字、图题、表题、表头不在中文词的中间换行，条文号不被拆开（手机上表格里的条文号现在会在“§”后面折行，如“28 U.S.C. § / 1391(e)(1)”“CCP § / 392”：原因之一是手机样式里的 .tbl .cite { white-space: normal }；可以在生成条文号时把“§”后面的空格换成不换行空格），==20 天== 这类数字加单位（mark.num）也不从中间断开（现在手机上有“20 / 天”）。办法由你定，先用十来张有代表性的图做试验（每种图各一两张，含手机上最窄的框），比较几种办法再选：词内用 U+2060 连接；把词包进不换行的 span；去掉或改用别的 text-wrap；或者几种并用。注意：连得太长的词在窄框里会溢出，所以要限定长度，并用量测确认没有新的截断和溢出；法律术语按各科术语表补（构建时读 content/glossary/<科目>.tsv，取其中的中文术语）；引号、括号、标点的避头尾不能被破坏；relation 图是 SVG，自己换行（wrapText 已经按词切分），看看它是否有同样的问题。
2. 手机上带出口的 flow 图：窄屏上让主线清楚地连到下一步，出口明显是从主线分出去的。嵌套的流程（fork 里面的 flow）和连续几步都带出口的情形都要成立。电脑上的排法不变。
3. 颜色：relation 连线带 tone 时箭头同色；timeline 带色标签里的 ==数字== 换一种不会被读成“错误”的表示；任何底色上（包括 columns 图深色的顶栏）的 ==数字== 对比度都不低于 4.5:1（三种配色下都看一看）。
4. columns 图各栏栏头等高（同一行的栏头按最高的一个对齐，正文起点齐平），电脑和手机都要看（手机上各栏竖排时不需要）。
5. 四列以内的表在手机上：不让某一列被挤到每行三四个字。办法由你定（给列一个合理的最小宽度、允许英文长词在必要时折行、或者让这种表也可以横向滚动并带提示），原则是读者不用横向滚动就能读的表尽量仍然不用滚动。电脑上行名一栏的最小宽度按内容区计算（不被内边距吃掉），行名不被拆词。表题、图题里的条文号跟随标题的字体和字号。
6. relation 图的连线标签：不盖住连线和箭头，不压到方框上。办法由你定（标签放在线的上方；或者按最长的标签加宽列间距；必要时标签折行），原则是电脑上现有的图不变差，手机上不因此多出横向滚动。给量测工具加一项“标签与连线、方框重叠”的量测，用它证明修好了。
7. elements 图：四个要件加结果框时，电脑上每格的宽度要放得下带英文的标题（例如超过四格时折成两行排，或者结果框单独占一行）；三个要件以内的图不变。

**第三步：证明。** 重新生成正文（node tools/build.mjs），再跑全书量测到 ${OUT}/figs-new/ ，与 ${OUT}/figs-base/ 比较：被拆开的词、孤字、被拆开的条文号、错位的出口应当大幅减少；不允许出现新的截断、重叠、横向滚动，高度明显增加的逐张看截图并处理。与 ${OUT}/figs-old/summary.json（改动之前、用旧量测工具量的）也比较一次，确认原有的各项没有变差。跑 format-v2.mjs、test-reader.js、qa-pages.js，必须全部通过。把生成的 subjects/<科目>.html 和 search/<科目>.json 与仓库里的对照（抽两科 diff），确认除了图表里预期的变化之外没有别的差异。每种图各挑三张、表挑六张，电脑和手机的截图都用 Read 打开看，修复前后各看一遍。

${RULES}

只修改沙盒里的文件。按要求的结构回复。`, { label: 'implement', phase: 'Implement', schema: IMPL })
if (!implemented) return { ok: false, stage: 'implement', error: 'the implementing agent returned nothing' }
log(`实现完成：${(implemented.files || []).join('、')}`)

// ---------- 2. Review ----------
phase('Review')
const head = (role, dir) => `你是一位严格的${role}。${COMMON}

一位工程师刚在沙盒里修了这六项。他的说明：
${JSON.stringify({ summary: implemented.summary, files: implemented.files, before: implemented.before, after: implemented.after, worse: implemented.worse, decisions: implemented.decisions, knownIssues: implemented.knownIssues }, null, 1)}

你的任务是独立检查，找出问题。只报告，不要修改沙盒和仓库里的任何文件。假定修复不完整，并且弄坏了别的图。修复之前的样子可以在仓库目录里用同样的命令得到（cd ${REPO} && node tools/figshots.mjs <科目> <文件名> --out ${OUT}/${dir}/old-<科目>-<文件名>；只运行这个命令，不要改仓库里的文件），修复之后的在沙盒里得到。截图放在 ${OUT}/${dir}/ 。下面是你负责的范围。

${RULES}
`
const tail = `

每个问题写明：哪张图表（科目、文件、第几张）或哪段代码；电脑还是手机；问题是什么；具体怎么改；能看到问题的截图路径。某张图表变差、功能坏了、电脑上的样子变了记 high；毛病没有修好或只修好一部分记 medium；小瑕疵记 low。没有问题的项目不用写。做得好、不该再动的地方列两三条。`
const REVIEWERS = [
  { key: 'phone', prompt: head('移动端图表评审', 'review-phone') + `**范围：手机（390 宽，另外用 360 宽抽查）上的图。**
从七科里各挑两三个文件（图多的；要包括 contracts/P2-1、contracts/B-1、evidence/G-4 这三个审稿人报告过问题的文件），每种图（flow、tree、columns、timeline、elements、ladder、nest、balance、relation）至少看六张，修复前后对照着看。检查：
- 拆词和孤字：还有没有中文词被拆在两行、英文短语前留一个孤字、条文号被拆开；术语表里的法律术语（要约、承诺、对价、返还、传闻、过失……）有没有被拆；为了不拆词有没有造成新的问题（文字溢出框外、框被撑宽、出现很短的一行、行与行长短悬殊、标点落在行首）。
- 带出口的 flow 图：主线是否一眼看得清，出口是否明显从主线分出去；连续几步都带出口、最后一步带出口、fork 里面的流程带出口、出口文字很长这几种情形各找一张。
- 其他各种图在手机上有没有因为这次改动而变样。
360 宽的截图自己写一个 Playwright 小脚本（require('playwright')，chromium.launch() 不用参数），打开 ${BASE}#<编号> 截图。` + tail },
  { key: 'desk', prompt: head('图表评审', 'review-desk') + `**范围：电脑上的图不能变样；全书量测的比较。**
1. 自己重新跑一遍全书量测（放在 ${OUT}/review-desk/figs/），与 ${OUT}/figs-base/summary.json 和 ${OUT}/figs-old/summary.json 各比较一次。逐条看变差的、高度变化超过一成的、宽度变了的图表：截图出来看，判断原因。
2. 每种图各抽八张、表抽十二张（七科都要抽到），电脑上修复前后的截图并排对照：节点的形状、连线、色调、字号、间距是否原样；换行的位置变了的，是变好了还是变差了；有没有文字溢出、框被撑宽。
3. relation 图（SVG）：连线带 tone 的箭头是否同色；没有 tone 的是否原样；节点里的文字换行是否原样。
4. columns 图：栏头是否等高、正文起点是否齐平；栏数为 2、3、4 和栏头长短悬殊的各看两张；有没有因为等高而出现大片空白。
5. timeline 图：带色标签里的数字现在怎么表示，是否清楚，是否与正文里的 ==数字== 仍然是同一种含义。` + tail },
  { key: 'text', prompt: head('前端代码评审', 'review-text') + `**范围：文字处理的副作用和代码质量。**
1. 读 diff（diff -ru ${REPO}/tools ${SITE}/tools；diff -u ${REPO}/reader.css ${SITE}/reader.css；其他改动过的文件同样对照）。逻辑是否正确、是否简洁；分词和术语表的处理在边界情况下对不对（中英混排、数字、标点、书名号和引号、加粗和高亮标记内部、条文号、交叉引用的链接文字、很长的术语、术语互相包含）；有没有可能把 HTML 标签或实体切坏。
2. 副作用，逐项实测（写 Playwright 脚本）：在页面里选中并复制一张图里的文字，得到的字符串是否干净（有没有多出看不见的字符；如果有，粘贴到别处再搜索会不会搜不到）；window.find() 或 Ctrl+F 查找图里的一个词（含被处理过的词）能否找到；站内搜索（搜索对话框）搜图题里的词能否找到并跳到位置；search/<科目>.json 与仓库里的是否逐字节相同；术语表页面和正文里的术语链接是否原样；tools/terms.mjs、tools/numbers.mjs 的输出与仓库里运行的结果是否相同；读屏时的文字（textContent）是否受影响。
3. 构建：node tools/build.mjs 的时间增加了多少；Intl.Segmenter 不可用时是否平稳退回；构建是否仍然不依赖第三方包；node tools/test/format-v2.mjs 是否通过，新逻辑有没有配上测试。
4. 生成的 HTML：抽三科，与仓库的 subjects/<科目>.html 做 diff，差异是否都在图、图题、表题、表头里，正文有没有被波及；页面体积增加了多少。
5. reader.css：改动是否都在图表的规则上；有没有 !important、重复规则、写死的颜色；三种配色是否都有取值；注释是否说明了“为什么”。
6. figshots.mjs 和 figcheck.mjs 新加的量测：判断“被拆开的词”“孤字”“错位的出口”的办法对不对，会不会漏报或误报（挑十张图人工数一遍，与工具的数字对照）。` + tail },
  { key: 'tables', prompt: head('图表评审', 'review-tables') + `**范围：表格，以及三种配色。**
1. 表：七科里各挑三四个表多的文件，手机上逐张看四列以内的表（修复前后对照）：还有没有某一列被挤到每行三四个字；表头有没有被拆词；为了修这个问题，原来不用滚动的表现在是不是要横向滚动了（要滚动的是否带提示）；五列、六列的宽表是否原样；提示框里的表、单元格里有换行和列表的表、带 ✓ ✗ △ 的表是否原样。电脑上抽十张表，确认没有变样。
2. 配色：夜间（--prefs '{"theme":"dark"}'）和护眼（'{"theme":"sepia"}'）下，用 pageshots.js 各看十来张图（每种图都要有，含带 tone 的 relation 连线、带色标签的 timeline、带出口的 flow）和五六张表：这次改动涉及的颜色在三种配色下是否都清楚、协调；有没有只适合浅色底的颜色。
3. 图题和表题：在电脑、平板（820）和手机上各看二十条，长的图题折行是否得当，有没有拆词和孤字。` + tail },
]
const reviews = await parallel(REVIEWERS.map((r) => () => agent(r.prompt, { label: `review ${r.key}`, phase: 'Review', schema: FINDINGS }).then((x) => (x ? { key: r.key, ...x } : null))))
const lost = REVIEWERS.filter((r, k) => !reviews[k]).map((r) => r.key)
const findings = reviews.filter(Boolean).flatMap((r) => r.findings.map((f) => ({ reviewer: r.key, ...f })))
const keep = reviews.filter(Boolean).flatMap((r) => (r.good || []).map((g) => `${r.key}：${g}`))
const count = (s) => findings.filter((f) => f.severity === s).length
log(`评审：high ${count('high')}，medium ${count('medium')}，low ${count('low')}` + (lost.length ? `；没有返回的评审：${lost.join('、')}` : ''))

// ---------- 3. Fix, 4. Verify (up to three rounds) ----------
const fixes = []
const fixPrompt = (items, round) => `你是一位资深前端工程师，熟悉中文排版。${COMMON}

六项毛病已经在沙盒里修过一遍${round > 1 ? '，并按评审意见改过；验收人又指出了下面这些还没有解决的问题' : '，四位独立的评审（手机上的图、电脑上的图和全书量测、文字处理和代码、表格和配色）刚检查过'}。你的任务是落实这些意见。

先读沙盒里改动过的文件（与仓库对照：diff -ru ${REPO}/tools ${SITE}/tools；diff -u ${REPO}/reader.css ${SITE}/reader.css）。然后逐条处理：
- 先核实：用意见里给的截图路径，或者自己重新截图，确认问题存在。
- 成立的从根上改（改规则和逻辑本身，不要再叠一条补丁）；同一个问题在别的图、别的宽度、别的配色下一并改好。
- 你核实后认为不成立，或者改了会让图在电脑上变样、会更差的，不改，写明理由。
全部改完后：node tools/build.mjs 重新生成；全书量测到 ${OUT}/figs-fix${round}/ 并与 ${OUT}/figs-base/summary.json、${OUT}/figs-old/summary.json 比较（不允许有变差的）；跑 format-v2.mjs、test-reader.js、qa-pages.js（必须全部通过）。

${RULES}
${round === 1 ? `
评审认为做得好、不要改动的地方：
${JSON.stringify(keep, null, 1)}
` : ''}
${round === 1 ? '评审意见' : '还没有解决的问题'}（JSON）：
${JSON.stringify(items, null, 1)}

只修改沙盒里的文件。按要求的结构回复：改了哪些；哪些没改及理由；改动的文件；改完之后全书的数字；变差的图表；测试结果；还没解决的问题。`
const verifyPrompt = (scope, round, pending) => `你是一位严格的验收人。${COMMON}

六项毛病已经在沙盒里修好，经过四位评审检查，工程师按意见改完${round > 1 ? `（现在是第 ${round} 轮验收）` : ''}。你的任务是独立验收。一两行的小问题可以直接在沙盒里改正并说明（改完要重新生成并重跑相关检查）；大问题只报告。你的截图和临时文件放在 ${OUT}/verify-${scope.key}-r${round}/ 。

${scope.text}
${pending && pending.length ? `
上一轮验收认为还没有解决的问题（逐条确认现在是否已经解决）：
${JSON.stringify(pending, null, 1)}
` : ''}
${RULES}

评审意见和处理结果：
${JSON.stringify({ findings: findings.map((f) => ({ reviewer: f.reviewer, severity: f.severity, where: f.where, problem: f.problem })), fixed: fixes.flatMap((f) => f.fixed || []), declined: fixes.flatMap((f) => f.declined || []), knownIssues: fixes.length ? fixes[fixes.length - 1].knownIssues : implemented.knownIssues }, null, 1)}

回复：verdict（ok 或 problems）；你检查了什么；你量出来的数字；仍然存在的问题（位置、问题、怎么改）；你直接改正的小问题。只有某张图表变差、毛病没有修好、功能受影响才算 problems。`
const SCOPES = [
  { key: 'figures', text: `**范围：全书的图表。** (1) 自己跑一遍全书量测，与 ${OUT}/figs-base/summary.json 和 ${OUT}/figs-old/summary.json 各比较一次：报告改动前后被拆开的词、孤字、被拆开的条文号、错位的出口各多少；变差的、高度变化超过一成的逐张截图来看。(2) 随机抽查：七科各抽三个文件，每个文件看四张图和两张表，电脑和手机都看，与修复之前（在仓库目录里运行 figshots.mjs 得到，只运行这个命令）对照：电脑上是否原样，手机上六项毛病是否修好，有没有新的问题。(3) 对 high 和 medium 的每一条评审意见，重新截图确认已经解决，或者确认“不改”的理由成立。(4) 夜间和护眼配色各抽八张图看。` },
  { key: 'checks', text: `**范围：测试、构建和副作用。** (1) node tools/build.mjs、node tools/test/format-v2.mjs、test-reader.js、qa-pages.js 的结果；有失败的，查明是这次改动造成的还是原来就有。(2) 三科的 subjects/<科目>.html 与仓库的做 diff：差异是否都在图、图题、表题、表头里；search/<科目>.json 是否逐字节相同。(3) 实测：复制图里的文字、页内查找图里的词、站内搜索图题里的词、术语链接，是否都正常。(4) diff -u ${REPO}/reader.css ${SITE}/reader.css 和 diff -ru ${REPO}/tools ${SITE}/tools 通读一遍：改动是否都在图表相关的规则和代码上，有没有 !important、重复规则、写死的颜色、没有用到的代码；注释是否说明“为什么”。(5) 新加的量测是否可靠：挑十张图人工数被拆开的词和孤字，与工具的数字对照。` },
]
const runVerify = (round, pending) => parallel(SCOPES.map((s) => () => agent(verifyPrompt(s, round, pending), { label: `verify ${s.key} r${round}`, phase: 'Verify', schema: VERIFY }).then((x) => (x ? { scope: s.key, ...x } : { scope: s.key, verdict: 'lost', unresolved: [] }))))

let round = 1
if (findings.length) {
  phase('Fix')
  const f = await agent(fixPrompt(findings, 1), { label: 'fix r1', phase: 'Fix', schema: FIX })
  if (f) fixes.push(f)
}
phase('Verify')
let verify = await runVerify(round, null)
while (round < 3 && verify.some((v) => v && v.verdict === 'problems' && (v.unresolved || []).length)) {
  const pending = verify.flatMap((v) => (v.unresolved || []).map((u) => ({ scope: v.scope, ...u })))
  round++
  log(`第 ${round - 1} 轮验收还有 ${pending.length} 个问题，再改一轮`)
  const f = await agent(fixPrompt(pending, round), { label: `fix r${round}`, phase: 'Fix', schema: FIX })
  if (f) fixes.push(f)
  verify = await runVerify(round, pending)
}
if (verify.some((v) => v && v.verdict !== 'ok')) log(`验收结束时仍有未通过的项目：${verify.filter((v) => v.verdict !== 'ok').map((v) => `${v.scope}（${v.verdict}，${(v.unresolved || []).length} 个问题）`).join('、')}`)

return {
  ok: verify.every((v) => v && v.verdict === 'ok'),
  implemented,
  review: { high: count('high'), medium: count('medium'), low: count('low'), lost, findings },
  fixes,
  rounds: round,
  verify,
}
