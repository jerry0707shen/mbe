export const meta = {
  name: 'design-apply',
  description: 'Roll the chosen visual system into the reader for the whole book: fold it into the stylesheet in a sandbox copy, review real pages independently, fix, verify',
  phases: [
    { title: 'Integrate', detail: 'one engineer makes the chosen design the stylesheet of the reader and extends it to every kind of page' },
    { title: 'Review', detail: 'independent reviewers look at real pages: desktop, phone, colour schemes and settings, cover and panels, figures and tables, the code' },
    { title: 'Fix', detail: 'the engineer applies the findings' },
    { title: 'Verify', detail: 'independent check of the fixes, the tests and the measurements' },
  ],
}

const cfg = /*ARGS*/{}
// cfg: { id, name, spec, notes, site, base, out, refShots, oldDesk, oldPhone, refDesk, refPhone, leadUnits }
const REPO = '/home/user/mbe/bar-study-notes'
const SITE = cfg.site
const BASE = cfg.base
const OUT = cfg.out
const X = `${cfg.id.toUpperCase()}「${cfg.name}」`
const ENV = `READER_BASE=${BASE}`

const COMMON = `这本笔记是一个静态网页阅读器：一份 index.html 加 reader.css、reader.js，每科的正文由 tools/build.mjs 从 content/ 下的 Markdown 生成到 subjects/<科目>.html。读者是准备加州律师考试的中文考生，在电脑和手机上都读。

读者对版式提过的要求（原话，按时间先后）：
- “图画的感觉不错，但就是你整个这个版式有点过于松散了，请保持美观并且严格层级的前提下，把整个这个内容更加的紧凑压缩。减少没有必要的那种就是不同颜色的这个框框。”“请你重新设计一套统一、紧凑、清晰的视觉体系。”
- 看过四套候选方案之后：“请使用方案 B 边栏式，但是不需要这个 en 这些内容，删除所有的 en，就是英文的这些单独的段落。它的好处在于我能够首先左右是对齐的，其次我能够一眼能看到哪些就是知识点的这些 bullet，就是我可以很清楚的看到各个章节各个知识点，因为他们在左边都会有一个就是凸出来的 bullet，请保持这样的一个目的，但是呢，如果能够更加清晰一点就更好了。”
- 他随后选定：英文只留每个规则框里的那一句英文规则；左侧标记更大更重，每一节里的知识点在左栏依次标 1、2、3……。
- “像类似截图中这种车主啊、驾照申请人这些小段落里的这个开头的这种就是小标题啊，也稍微突出一下，比方说下划线和那个倾斜，这样的话呢，所有的这些不一样的这些层级啊、文字啊，我其实都可以一目了然的看到，而不是说还要肉眼去区分正文和这个小标题的内容。反正就是整体来说，可以多用一些方式来就是突出重点和标题。只要看上去不要太凌乱就可以。”
- “图片不需要这种突出的标记，没必要。”（图号、表号不放在左栏。）

按这些要求，方案 B 已经在一章样章上定稿，就是 ${X}：design/themes/${cfg.id}.css。定稿时的说明：
${cfg.spec}
${cfg.notes ? `\n补充：\n${cfg.notes}\n` : ''}
design/BRIEF.md 写明了已经定下来的九件事和硬性要求，先读它。其中与页面结构有关的三点，构建工具已经做好：知识点（h4.topic）带序号 <span class="tno">；列表项和段落开头的小标题是 <span class="lead">；规则框以外不再有单独成段的英文句（p.en 只出现在 .box.rule 里）。

**沙盒**：所有工作都在沙盒副本里进行：${SITE}
它是仓库目录 ${REPO} 的完整副本，有自己的 reader.css、reader.js、index.html、tools/、content/、subjects/、design/。沙盒由本机的网页服务提供访问，地址是 ${BASE} 。
全书正文里的行首小标题还在逐章标注当中。为了在真实页面上看得到效果，沙盒的正文里已经用脚本给一部分列表标上了行首小标题（${cfg.leadUnits || '各科都有'}），并重新生成过页面；这些标注只存在于沙盒里。
仓库目录 ${REPO} 里的任何文件都不要修改（别的编辑正在那里改正文，他们的检查工具会读取那里的 reader.css；改了会干扰他们）。不要提交，不要推送。

工具（都在沙盒目录下运行，先 cd ${SITE}）：
- 看真实页面：${ENV.replace('READER_BASE=', '')} 是站点地址，截图用
  node design/pageshots.js --base ${BASE} --hash <编号> --out ${OUT}/<你的目录> [--profile desk|tablet|phone] [--prefs '{"theme":"dark","examples":"core","font":"song","width":"wide","size":17}'] [--screens N] [--sel '<选择器>'] [--panel prefs|toc|search:<词>] [--full] [--name 前缀]
  --hash 的取值：空字符串是封面；<科目>-overview 是科目导读；<科目>-<小写节号去掉点>（如 torts-f3、civpro-a2、evidence-g4、contracts-b3）是某一节；<科目>-ch-<小写章号>（如 torts-ch-c）是某一章的开头；<科目>-ch-t 是“期限与数字对照表”附录（目前只有部分科目有）；<科目>-glossary 是术语表。科目：civpro conlaw contracts criminal evidence property torts。
  截出来的图用 Read 工具看。--full 是整章缩小成一张长图，用来看节奏和层级。
- 样章的量测和截图：${ENV} node design/shots.js current --out ${OUT}/sample
  （沙盒里的 design/sample.html 是用沙盒的真实页面生成的快照：侵权法 F 章的章首和 F.2 到 F.4 三节。改了 reader.css 之后要先用 ${ENV} node design/build-sample.js 重新生成，它会把沙盒当前的 reader.css 内嵌进去；“current”的意思是只用内嵌的样式、不再叠加别的。同一份样章量出来的总高度：改版前的旧版式是电脑 ${cfg.oldDesk}px、手机 ${cfg.oldPhone}px；定稿方案叠加在旧样式上时是电脑 ${cfg.refDesk}px、手机 ${cfg.refPhone}px。）
- 自动测试：${ENV} READER_SHOTS=${OUT}/tests node content/_source/_scripts/test-reader.js （沙盒里没有这个文件时用 ${REPO}/content/_source/_scripts/test-reader.js，环境变量相同）
  全书页面检查（报错、横向溢出、被截断的图中文字、失效链接）：${ENV} node ${REPO}/content/_source/_scripts/qa-pages.js
- 全书图表量测：node design/figcheck.mjs run --root ${SITE} --out ${OUT}/figs-new --jobs 6
  与旧版式比较：node design/figcheck.mjs diff ${OUT}/figs-old/summary.json ${OUT}/figs-new/summary.json
  （旧版式的量测结果已经在 ${OUT}/figs-old/summary.json。）
- 重新生成正文（只有改了 tools/ 才需要）：node tools/build.mjs

截图环境里中文只有一种字重（文泉驿正黑），加粗是合成的；英文衬线体显示为 Liberation Serif。这两点不算问题。`

const FINDINGS = {
  type: 'object',
  properties: {
    looked: { type: 'string', description: '你看了哪些页面、哪些截图、跑了哪些命令' },
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          severity: { type: 'string', enum: ['high', 'medium', 'low'], description: 'high：错位、重叠、溢出、读不了、功能坏了、与选定方案明显不符；medium：不一致、不协调、层级不清、仍然松或者太挤；low：小瑕疵' },
          where: { type: 'string', description: '哪个页面（--hash 的值、宽度、配色、设置）的什么位置，或者 reader.css 的哪条规则' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '具体怎么改：选择器和数值' },
          shot: { type: 'string', description: '能看到问题的截图的完整路径' },
        },
        required: ['severity', 'where', 'problem', 'fix'],
      },
    },
    good: { type: 'array', items: { type: 'string' }, description: '做得好、不要改动的地方，两三条' },
  },
  required: ['looked', 'findings'],
}
const INTEGRATE = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '已经并入、自查过、自动测试通过' },
    summary: { type: 'string', description: '做了什么，五六句' },
    files: { type: 'array', items: { type: 'string' }, description: '沙盒里改动过的文件（相对路径）' },
    decisions: { type: 'array', items: { type: 'string' }, description: '样章没有覆盖、由你决定的地方，各一句' },
    deskHeight: { type: 'number', description: '并入后样章在电脑上的总高度（px）' },
    phoneHeight: { type: 'number', description: '手机上的总高度（px）' },
    tests: { type: 'string', description: 'test-reader.js 和 qa-pages.js 的结果' },
    figures: { type: 'string', description: 'figcheck diff 的结果：变差几处、各是什么、怎么处理的' },
    rebuilt: { type: 'boolean', description: '是否改了 tools/ 并重新生成了正文' },
    knownIssues: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok', 'summary', 'files'],
}
const FIX = {
  type: 'object',
  properties: {
    ok: { type: 'boolean' },
    fixed: { type: 'array', items: { type: 'string' } },
    declined: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, reason: { type: 'string' } }, required: ['issue', 'reason'] } },
    files: { type: 'array', items: { type: 'string' } },
    deskHeight: { type: 'number' },
    phoneHeight: { type: 'number' },
    tests: { type: 'string' },
    figures: { type: 'string' },
    knownIssues: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok', 'fixed', 'declined'],
}
const VERIFY = {
  type: 'object',
  properties: {
    verdict: { type: 'string', enum: ['ok', 'problems'] },
    checked: { type: 'string' },
    unresolved: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' } }, required: ['where', 'problem'] } },
    fixed: { type: 'array', items: { type: 'string' }, description: '你自己直接改正的小问题' },
  },
  required: ['verdict', 'unresolved'],
}

// ---------- 1. Integrate ----------
phase('Integrate')
const integratePrompt = `你是一位资深前端工程师，也懂版式设计。${COMMON}

定稿的方案现在是一份“叠加在旧样式上的覆盖样式”：design/themes/${cfg.id}.css。它只在一章样章（design/sample.html）上调试过。你的任务是把它变成阅读器自己的样式，并落实到全书的每一种页面。

先读：design/BRIEF.md（目标和硬要求）；design/themes/${cfg.id}.css；reader.css 全文；reader.js、index.html（看封面、目录、搜索、设置面板的结构）；tools/lib/render.mjs（正文的 HTML 是怎么生成的）。再用 Read 看定稿方案在样章上的截图（这是验收标准）：${cfg.refShots} 下的 desk-1-top.png、desk-2-rule.png、desk-3-boxes.png、desk-4-table.png、desk-5-fig.png、desk-6-sub.png、desk-7-leads.png、desk-8-topics.png，phone- 开头的同样八张，以及 overview-desk.png、overview-phone.png。

要做的事：

1. **并入 reader.css**。把新体系写成 reader.css 自己的规则，不是在文件末尾再叠一层：设计变量（字号、行高、间距、颜色）放进第 1 节的 Tokens，旧的变量该改的改、不用的删；正文排版、四级标题和它们在左栏的标记、知识点序号（.tno）、行首小标题（.lead）、五种附属内容（规则、例题、易错点、加州、注）、规则框里的英文规则句、表格、图框和图题（图号、表号在图题行里，不在左栏）、章首、本章各节列表等规则直接改写成新样子，被取代的旧规则删掉。规则框以外的英文段已经不存在，专门为它们写的旧规则（包括“EN”标签）一并删掉；标题里的英文名（.en）仍然有。不要留下“先写旧值、后面再覆盖”的重复规则，不要为了压过旧规则而堆选择器或者用 !important。第 5 节 Diagrams（图的内部）不要改，图的内部样式保持原样；只有图框、图题、图注这些外层可以按方案调整。文件开头的说明注释相应更新。
2. **字号和版心设置仍然有效**。新体系的默认正文字号写在 --font-size 里（html 的字号由它决定，全页用 rem）；设置面板的 A−、A+（reader.js 里是 13 到 24px）、宋体和楷体、窄／标准／宽／铺满四种版心都要照常工作：在新体系下逐个试，字大了、版心宽了或窄了，左栏的标记和序号都不能错位、不能压到正文。
3. **三种配色**（浅色、护眼 sepia、夜间 dark）都要成立：新加的颜色一律走变量，在三种配色下各有取值；细线、标签色、链接色在夜间模式下对比度足够。
4. **阅读方式**（全文、无例题 off、要点 core、图表 figs）照常工作，隐藏一部分内容后不留下多余的空白和孤立的线。
5. **延伸到样章里没有的页面和部件**，做成同一套体系（同样的字号阶梯、间距、线、标签做法、颜色）：封面（七科列表、期限对照表入口、链接）；科目导读（.chapter.overview）和其中的各章列表；章与章之间的“上一章／下一章”链接；术语表；“期限与数字对照表”附录（.chapter.appendix：只有小标题、表格和短注，这里的 h4.topic 没有序号，左栏退回一个不带数字的标记）；左侧目录（电脑上常驻，手机上是抽屉）；顶栏和进度条；搜索对话框和结果列表；设置面板；正文里样章没有出现的情况：两位数的知识点序号（一节里超过九个知识点）、章首直接跟着的知识点、提示框里的行首小标题、段落开头（不在列表里）的行首小标题、行首小标题里套着加粗的术语或条文号、很长的标题折行、有序列表、嵌套列表、六列的宽表、表格里的 ✓ ✗ △ 标记、图注 .fig-note、引注 .cite、交叉引用、ladder／nest／balance／timeline 几种图的外框。打印样式（第 6 节）同步调整，打印时左栏的标记照常显示。essay.html 是另一套旧页面，不在这次范围内，不要动。
6. 如果方案需要调整正文的 HTML 结构（一般不需要；定稿说明里如果提到“希望构建工具输出的结构”，就在这里落实），改 tools/lib/render.mjs 并在沙盒里运行 node tools/build.mjs 重新生成，再运行 node tools/test/format-v2.mjs 确认构建工具的测试仍然通过；生成器的其他输出不要变。不要用运行时脚本去改 DOM。
7. **自查**。并入之后，先重新生成样章并量测：总高度应当与定稿方案叠加时的数字基本一致（电脑 ${cfg.refDesk}px，手机 ${cfg.refPhone}px，相差不超过百分之二），十六张截图应当与参考截图一致。然后用 pageshots.js 看真实页面，至少包括：三个不同科目各两节（电脑和手机）、一章的 --full 长图（电脑和手机）、封面、科目导读、术语表、附录（civpro-ch-t）、手机上的目录抽屉、搜索结果、设置面板、夜间和护眼各两屏、要点和图表两种阅读方式各一屏、字号 13 和 20 各一屏、宋体一屏、宽和窄两种版心各一屏；还要专门找一节知识点超过九个的（两位数序号）和几处带行首小标题的列表（用 --sel 'li > .lead' 或 'p > .lead' 跳过去）。每一张都用 Read 打开看，发现问题就改，再截图确认。
8. **测试和图表**。运行 test-reader.js 和 qa-pages.js，必须全部通过、没有报错和横向溢出。运行全书图表量测并与旧版式比较：不允许出现新的“文字被截断”“节点重叠”“要横向滚动”；“变窄”“明显变高”“框过窄”的逐个看原因，是版式造成的就调整外层样式（不要去改图的内部样式和正文的图表源码）。

只修改沙盒里的文件。完成后按要求的结构回复：做了什么；改动的文件；样章没有覆盖、由你决定的地方；并入后样章的高度比例；测试结果；图表比较的结果；是否重新生成了正文；还没解决的问题。`

const integrated = await agent(integratePrompt, { label: `integrate ${cfg.id}`, phase: 'Integrate', schema: INTEGRATE })
if (!integrated) return { ok: false, stage: 'integrate', error: 'the integration agent returned nothing' }
log(`并入完成：${(integrated.files || []).join('、')}；样章 电脑 ${integrated.deskHeight}px 手机 ${integrated.phoneHeight}px`)

// ---------- 2. Review ----------
phase('Review')
const reviewHead = (role) => `你是一位严格的${role}。${COMMON}

一位工程师刚把选定的方案并入了沙盒里的阅读器（reader.css 等），并延伸到了全书的各种页面。他的说明：
${JSON.stringify({ summary: integrated.summary, files: integrated.files, decisions: integrated.decisions, knownIssues: integrated.knownIssues }, null, 1)}

你的任务是独立检查，找出问题。只报告，不要修改任何文件。先读 design/BRIEF.md（目标和硬要求），用 Read 看定稿方案在样章上的参考截图（验收标准）：${cfg.refShots} 下的 desk-2-rule.png、desk-3-boxes.png、desk-5-fig.png、desk-7-leads.png、desk-8-topics.png、phone-2-rule.png、phone-3-boxes.png、phone-8-topics.png、overview-desk.png。假定并入后的版式有问题，下面是你负责的范围。截图放在 ${OUT}/`

const reviewTail = `

每个问题写明：哪个页面（--hash、宽度、配色、设置）的什么位置；问题是什么；具体怎么改（选择器和数值）；能看到问题的截图路径。错位、重叠、溢出、读不了、功能坏了、与选定方案明显不符的记 high；不一致、不协调、层级不清、仍然松或者太挤的记 medium；小瑕疵记 low。没有问题的项目不用写。做得好、不该再动的地方列两三条。`

const REVIEWERS = [
  {
    key: 'desk',
    prompt: reviewHead('版式与可读性评审') + `review-desk/ 。

**范围：电脑上的正文页（1280 宽，浅色）。**
挑三个科目、每科两章（要包括 civpro、evidence 或 contracts 里内容最密的章，各科的章节内容不同：有的表多，有的图多，有的例题多），每章看开头两屏和中间两处（用 --sel 跳到 '.box.trap'、'.box.ca'、'figure.tbl'、'.sub'、'ol' 等），再各截一张 --full 的整章长图。逐项检查：
- 与参考截图是不是同一套体系：字号阶梯、行距、块间距、线的粗细、标签的做法、颜色。
- 层级：看长图，顺着版心左缘往下扫，能不能一眼找到每一节、每一小节、每个知识点（读者最看重这一点）；章、节、小节、知识点四级标记逐级减弱但都从左边凸出来；提示框的标签比任何一级结构标记都轻；规则是一节里仅次于节标题的重点；例题和注最轻。
- 知识点序号：每一节、每一小节里从 1 重新开始；两位数的序号（找一节超过九个知识点的）不溢出、不压正文；章首直接跟着的知识点、附录里没有序号的知识点各看一处。
- 行首小标题（.lead）：在列表、段落、提示框里都一眼分得出小标题和后面的正文，又不和加粗的术语、知识点标题混在一起；套着加粗术语或条文号的、后面紧跟括号英文的各看一处（用 --sel 'li > .lead'、'.box li > .lead'、'p > .lead' 去找）。
- 左右对齐：正文、列表、所有提示框（包括例题和注）、表、图的左缘在同一条竖线上，右缘也在同一条竖线上；行尾整齐而字距没有被拉得忽松忽紧。
- 图号、表号在图题、表题那一行里，左栏里没有图表的标记；规则框里的英文句不带“EN”标签，规则框以外没有单独成段的英文。
- 统一：五种附属内容是同一套结构；标签的位置、大小、基线一致；同类间距处处相同。
- 紧凑而不拥挤：哪里仍然松（标题上下、图表上下、列表、章首、章末）；哪里挤得难读（块与块粘在一起、标签压着正文、中英文分不开）。
- 样章里没有的元素：有序列表、嵌套列表、宽表、表里的 ✓ ✗ △、图注、引注、交叉引用、ladder／nest／balance／timeline 图的外框、很长的规则框、连续几个例题、框里的表格和列表。
- 每行的中文字数（电脑上不超过 52 个左右）。` + reviewTail,
  },
  {
    key: 'phone',
    prompt: reviewHead('移动端版式评审') + `review-phone/ 。

**范围：手机（390 宽）和竖放的平板（820 宽）上的正文页，浅色。**
挑三个科目、每科两章（要包括表格多的章和图多的章），手机上每章看开头两屏和中间三处（用 --sel 跳到 '.box.rule'、'.box.trap'、'.box.ca'、'figure.tbl'、'figure.fig'、'.sub'、'ol'），再截 --full 的整章长图；平板上每科看一章的两三屏。逐项检查：
- 与参考截图是不是同一套体系。
- 手机上有没有文字被截断、重叠、贴边，有没有横向溢出（pageshots 会打印）；标签、编号在窄屏上是否得当；左右留白是否一致。
- 手机上左栏收起以后：四级标题是否仍然逐级分明，知识点的序号放在哪里、是否仍然一眼看得出“这里开始一个知识点”（两位数的也看一处）；提示框的标签是否比它们轻。
- 行首小标题（.lead）在窄栏里是否清楚（列表、段落、提示框里各看一处）；两端对齐（如果用了）在窄栏的中英文混排里有没有把字距拉开。
- 表格和图：宽表是否仍然可以左右滑动并有提示；图框、图题是否协调；图和表上下的距离。
- 层级在窄屏上是否清楚；长标题折行后是否难看；节号与标题的关系。
- 紧凑而不拥挤：行距、段距在手机上是否合适；哪里还有成片的空白。
- 平板（820）是介于两者之间的宽度：版式在这个宽度是否成立（尤其是左栏、分栏一类随宽度变化的做法）。` + reviewTail,
  },
  {
    key: 'settings',
    prompt: reviewHead('界面评审') + `review-settings/ 。

**范围：配色、阅读方式和阅读设置。** 用 pageshots.js 的 --prefs 逐项试，电脑和手机都要看：
- 夜间（"theme":"dark"）和护眼（"theme":"sepia"）：正文、四级标题和左栏标记、知识点序号、行首小标题的下划线或其他标记、五种附属内容、规则框里的英文、表格、图、标签色、链接、细线、数字标记的对比度和协调性；有没有哪种颜色在深色底上看不清，或者还残留着只适合浅色底的颜色。每种配色至少看四屏（含规则、易错点、加州、表、图）。
- 阅读方式："examples":"off"（无例题）、"core"（要点）、"figs"（图表）：隐藏的内容确实隐藏，留下的内容之间没有多余的空白、孤立的线、空的框；标题层级仍然清楚。每种至少看两章各两屏和一张 --full。
- 字号：{"size":13}、{"size":18}、{"size":22}：左栏的标记、知识点序号（含两位数）、标签、线、表格、图是否跟着缩放，有没有错位、压到正文和溢出。
- 字体：{"font":"song"}、{"font":"kai"}（截图环境里可能没有这些字体，主要看有没有错位）。
- 版心：{"width":"narrow"}、{"width":"wide"}、{"width":"full"}：各看两屏，电脑上；宽的时候每行不要长得没法读（图和表是否合理利用宽度），窄的时候有没有挤坏；左栏在各档版心、以及 1000 到 1280 之间的窗口宽度（--profile tablet 是 820）下是否成立。
- 打印：用 Playwright 的 page.emulateMedia({ media: 'print' }) 截两屏（自己写一个小脚本放在自己的截图目录里），左栏的标记应当照常显示，没有被截掉。
- 这些设置组合起来（例如夜间 + 要点 + 大字号 + 手机）看两三种。` + reviewTail,
  },
  {
    key: 'chrome',
    prompt: reviewHead('界面评审') + `review-chrome/ 。

**范围：正文以外的页面和部件，电脑和手机都要看：**
- 封面（--hash ""）：七科列表、期限对照表入口、其他链接。
- 科目导读（<科目>-overview，看两三科）和其中的各章列表。
- 章首（<科目>-ch-<章>）和本章各节列表；章末的“上一章／下一章”。
- 术语表（<科目>-glossary）。
- “期限与数字对照表”附录（civpro-ch-t；其他科目有的也看一科）：这里的知识点没有序号，标记是否得当；大量表格连排时是否清楚。
- 左侧目录：电脑上常驻的样子（当前节高亮、展开的章）；手机上的抽屉（--panel toc）。
- 顶栏：面包屑、按钮、进度条。
- 搜索（--panel search:替代责任、search:hearsay）：对话框、结果列表、高亮。
- 设置面板（--panel prefs）。
检查：这些地方是不是和正文同一套体系（字号阶梯、间距、线、颜色、标签做法），有没有还停留在旧样式的（旧的蓝色色块、大圆角卡片、彩色底、过大的留白）；紧凑程度与正文是否相称；点击区域在手机上是否够大（不小于 40px）；夜间模式下各看一屏。` + reviewTail,
  },
  {
    key: 'figures',
    prompt: reviewHead('图表评审') + `review-figures/ 。

**范围：全书的图和表在新版式下的样子。** 读者明确说过图是好的，图的内部不应当改变；新版式只调整图框、图题和表格的外观。
1. 运行全书图表量测并与旧版式比较（命令见上）。逐条看“变差”“明显变高”“变窄”的项目：用 node tools/figshots.mjs <科目> <文件名> --only <序号> --out ${OUT}/review-figures/<科目>-<文件名> 截出那张图（电脑和手机），用 Read 看，判断是不是真的变差、原因是什么（版心变窄、字号变化、图框内边距、表格样式）。
2. 每种图（flow、tree、columns、timeline、elements、ladder、nest、balance、relation）各抽三张，表格抽十张（含六列的宽表、带 ✓ ✗ △ 的表、单元格里有换行的表、框里的表），用 figshots.mjs 截图，与旧版式下的同一张图对照（旧版式的截图可以在仓库目录运行同样的命令得到：cd ${REPO} && node tools/figshots.mjs … --out ${OUT}/review-figures/old-…；只运行这个命令，不要改仓库里的文件）。检查：图的内部是否原样；图框、图题、图注与正文是否协调；表格是否清楚、紧凑而不挤；表头、行线、对齐；手机上宽表的滑动提示。
3. 图表与上下文的关系：用 pageshots.js 看五六处图表密集的地方，图表上下的距离是否一致、是否与标题和正文拉得开。` + reviewTail,
  },
  {
    key: 'code',
    prompt: reviewHead('前端代码评审') + `review-code/ 。

**范围：代码质量。** 读沙盒里的 reader.css 全文，并与仓库里的旧版 ${REPO}/reader.css 对照（diff -u ${REPO}/reader.css ${SITE}/reader.css）；同样对照 reader.js、index.html、tools/ 下改动过的文件。检查：
- 是不是真的并入了：有没有“先写旧值、后面再覆盖”的重复规则，有没有为了压过旧规则而堆的选择器和 !important，有没有文件末尾整段叠加的覆盖层。
- 死规则：选择器在生成出来的页面里已经不存在（到 subjects/*.html、index.html 和 reader.js 里核对类名）；没有用到的变量；旧版式遗留下来、新体系已经不需要的规则（例如规则框以外的英文段、“EN”标签、图号在左栏的写法）。
- 新结构是否处理完整：.tno（含没有 .tno 的 h4.topic）、.lead（里面套 strong、code.cite、mark.num 的情况）、只在 .box.rule 里出现的 p.en。
- 三种配色：新加的颜色是不是都走变量，[data-theme="sepia"] 和 [data-theme="dark"] 有没有漏配。
- 设置：--font-size、[data-font]、[data-width]、[data-examples] 相关规则是否完整；用 px 写死、不跟字号缩放的尺寸有没有不该写死的。
- 第 5 节 Diagrams（图的内部样式）是否原样未动（除非有充分理由）。
- 打印样式、小屏断点是否同步更新；断点和容器查询是否一致。
- 文件结构和注释：分节是否清楚，注释是否说明“为什么”，有没有过时的注释。
- 如果改了 tools/ 下的文件：生成的 HTML 变了什么（与仓库的 subjects/ 抽一科 diff）；运行 node tools/build.mjs 和 node tools/test/format-v2.mjs 是否通过；reader.js 里依赖旧结构的地方（搜索定位、阅读位置、目录高亮）有没有受影响。
- 运行自动测试（命令见上），把失败的项目报上来。` + reviewTail,
  },
]

const reviews = await parallel(REVIEWERS.map((r) => () => agent(r.prompt, { label: `review ${r.key}`, phase: 'Review', schema: FINDINGS }).then((x) => (x ? { key: r.key, ...x } : null))))
const lost = REVIEWERS.filter((r, k) => !reviews[k]).map((r) => r.key)
const findings = reviews.filter(Boolean).flatMap((r) => r.findings.map((f) => ({ reviewer: r.key, ...f })))
const keep = reviews.filter(Boolean).flatMap((r) => (r.good || []).map((g) => `${r.key}：${g}`))
const count = (s) => findings.filter((f) => f.severity === s).length
log(`评审：high ${count('high')}，medium ${count('medium')}，low ${count('low')}` + (lost.length ? `；没有返回的评审：${lost.join('、')}` : ''))

// ---------- 3. Fix ----------
phase('Fix')
let fix = null
if (findings.length) {
  fix = await agent(`你是一位资深前端工程师，也懂版式设计。${COMMON}

选定的方案已经并入沙盒里的阅读器，六位独立的评审（电脑正文、手机正文、配色与设置、封面与面板、图表、代码）刚检查过。你的任务是落实他们的意见。

先读 design/BRIEF.md 和沙盒里的 reader.css，用 Read 看参考截图（${cfg.refShots} 下的 desk-2-rule.png、desk-3-boxes.png、desk-7-leads.png、desk-8-topics.png、phone-3-boxes.png、phone-8-topics.png）。然后逐条处理下面的意见：
- 先核实：用评审给的截图路径，或者自己用 pageshots.js 重新截图，确认问题存在。
- 成立的就改，并且从根上改（改规则本身，不要再叠一条覆盖）；同一个问题在别的页面、别的配色、别的宽度下一并改好。
- 意见之间有冲突的（一位嫌松、一位嫌挤），以参考截图和 BRIEF 的要求为准。
- 你核实后认为不成立，或者改了会偏离选定方案、会更差的，不改，在回复里写明理由。
- 不要改第 5 节 Diagrams（图的内部样式），不要改正文的图表源码。
- 每改一批都重新截图来看。
全部改完后：重新生成样章并量测（总高度应当仍在电脑 ${cfg.refDesk}px、手机 ${cfg.refPhone}px 上下百分之二以内）；运行 test-reader.js 和 qa-pages.js（必须全部通过）；运行全书图表量测并与旧版式比较（不允许有新的截断、重叠、横向滚动）。

评审认为做得好、不要改动的地方：
${JSON.stringify(keep, null, 1)}

评审意见（JSON）：
${JSON.stringify(findings, null, 1)}

只修改沙盒里的文件。按要求的结构回复：改了哪些；哪些没改及理由；改动的文件；样章高度比例；测试结果；图表比较结果；还没解决的问题。`, { label: `fix ${cfg.id}`, phase: 'Fix', schema: FIX })
}

// ---------- 4. Verify (and further rounds of fixing while problems remain) ----------
phase('Verify')
const verifyPrompt = (scope, round, pending) => `你是一位严格的验收人。${COMMON}

定稿的方案已经并入沙盒里的阅读器，经过六位评审检查，工程师刚按意见改完${round > 1 ? `；上一轮验收又提出了一些问题，工程师又改了一轮（现在是第 ${round} 轮验收）` : ''}。你的任务是独立验收。小问题（一两条规则的数值）可以直接在沙盒的 reader.css 里改正并说明；大问题只报告。

先读 design/BRIEF.md，用 Read 看参考截图（${cfg.refShots} 下的 desk-2-rule.png、desk-3-boxes.png、desk-5-fig.png、desk-7-leads.png、desk-8-topics.png、phone-2-rule.png、phone-3-boxes.png、phone-8-topics.png、overview-desk.png、overview-phone.png）。截图放在 ${OUT}/verify-${scope.key}-r${round}/ 。

${scope.text}
${pending && pending.length ? `
上一轮验收认为还没有解决的问题（逐条确认现在是否已经解决）：
${JSON.stringify(pending, null, 1)}
` : ''}
评审意见和处理结果：
${JSON.stringify({ findings: findings.map((f) => ({ reviewer: f.reviewer, severity: f.severity, where: f.where, problem: f.problem })), fixed: fixes.flatMap((f) => f.fixed || []), declined: fixes.flatMap((f) => f.declined || []), knownIssues: fixes.length ? fixes[fixes.length - 1].knownIssues : integrated.knownIssues }, null, 1)}

回复：verdict（ok 或 problems）；你检查了什么；仍然存在的问题（位置、问题、怎么改）；你直接改正的小问题。只有确实影响阅读或者与 BRIEF 不符的问题才算 problems；纯属个人偏好的不算。`
const SCOPES = [
  { key: 'pages', text: `**范围：逐条复核 + 随机抽查页面。** (1) 对 high 和 medium 的每一条意见，重新截图确认已经解决，或者确认“不改”的理由成立。(2) 随机抽查评审没有看过的页面：每科抽两节，电脑和手机各看两屏；再看封面、一科的导读、术语表、附录、搜索、设置面板、手机目录各一张；夜间和护眼各抽四屏；要点、图表两种阅读方式各抽两屏。与参考截图对照：是不是同一套体系，有没有错位、重叠、溢出、残留的旧样式。(3) 站在读者的角度，把上面他的每一句原话对一遍：是否紧凑、统一、层级分明；左右是否对齐；顺着左缘能否一眼找到每一章、每一节、每个知识点，知识点是否有序号；行首小标题是否一眼分得出；规则框以外是否还有单独的英文段或“EN”标签；图表在左栏里是否已经没有标记；整页是否有主次而不乱。` },
  { key: 'checks', text: `**范围：测试和量测。** (1) 重新生成样章并量测（命令见上），报告电脑和手机的总高度以及与定稿方案叠加时的数字（电脑 ${cfg.refDesk}px，手机 ${cfg.refPhone}px）相差多少，并用 Read 看 ${OUT}/sample 下的十六张截图和两张缩小的整页图，与参考截图逐张对照。(2) 运行 test-reader.js 和 qa-pages.js，报告结果；有失败的，查明是版式造成的还是原来就有。(3) 运行全书图表量测并与旧版式比较，逐条看“变差”“明显变高”“变窄”的项目（用 node tools/figshots.mjs <科目> <文件名> --only <序号> --out … 截图来看），判断是否可以接受。(4) diff -u ${REPO}/reader.css ${SITE}/reader.css 通读一遍：第 5 节 Diagrams 是否未动；有没有 !important、重复规则、遗留的覆盖层；三种配色的变量是否齐全。(5) 如果 tools/ 有改动：node tools/build.mjs 和 node tools/test/format-v2.mjs 是否通过，生成的 HTML 除了预期的结构变化之外有没有别的差异（与仓库的 subjects/ 抽一科 diff）。` },
]
const runVerify = (round, pending) => parallel(SCOPES.map((s) => () => agent(verifyPrompt(s, round, pending), { label: `verify ${s.key} r${round}`, phase: 'Verify', schema: VERIFY }).then((x) => (x ? { scope: s.key, ...x } : { scope: s.key, verdict: 'lost', unresolved: [] }))))

const fixes = fix ? [fix] : []
let round = 1
let verify = await runVerify(round, null)
const MAX_ROUNDS = 3
while (round < MAX_ROUNDS && verify.some((v) => v && v.verdict === 'problems' && (v.unresolved || []).length)) {
  const pending = verify.flatMap((v) => (v.unresolved || []).map((u) => ({ scope: v.scope, ...u })))
  round++
  log(`第 ${round - 1} 轮验收还有 ${pending.length} 个问题，再改一轮`)
  const again = await agent(`你是一位资深前端工程师，也懂版式设计。${COMMON}

定稿的方案已经并入沙盒里的阅读器，经过评审和一轮修改。验收人又指出了下面这些还没有解决的问题。逐条核实（重新截图来看），成立的从根上改好，同一个问题在别的页面、别的配色、别的宽度下一并改好；你核实后认为不成立的不改，写明理由。不要改第 5 节 Diagrams（图的内部样式），不要改正文的图表源码。

改完后：重新生成样章并量测（总高度应当仍在电脑 ${cfg.refDesk}px、手机 ${cfg.refPhone}px 上下百分之二以内）；运行 test-reader.js 和 qa-pages.js（必须全部通过）；运行全书图表量测并与旧版式比较（不允许有新的截断、重叠、横向滚动）。

还没有解决的问题（JSON）：
${JSON.stringify(pending, null, 1)}

只修改沙盒里的文件。按要求的结构回复：改了哪些；哪些没改及理由；改动的文件；样章高度；测试结果；图表比较结果；还没解决的问题。`, { label: `fix ${cfg.id} r${round}`, phase: 'Fix', schema: FIX })
  if (again) fixes.push(again)
  verify = await runVerify(round, pending)
}
if (verify.some((v) => v && v.verdict !== 'ok')) log(`验收结束时仍有未通过的项目：${verify.filter((v) => v.verdict !== 'ok').map((v) => `${v.scope}（${v.verdict}，${(v.unresolved || []).length} 个问题）`).join('、')}`)

return {
  ok: verify.every((v) => v && v.verdict === 'ok'),
  theme: cfg.id,
  integrated,
  review: { high: count('high'), medium: count('medium'), low: count('low'), lost, findings },
  fixes,
  rounds: round,
  verify,
}
