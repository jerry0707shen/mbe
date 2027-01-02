// ---- Condensation (whole book from about 3.17 to about 2.0 million characters) ----
const chead = (u) => {
  const file = `content/${u.subject}/${u.name}.md`
  const dir = `${CDIR}/${u.subject}`
  const inv = `${dir}/${u.name}.inv.md`
  const backup = `${dir}/${u.name}.before.md`
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + (CONDENSE_ONLY ? ' --en2' : '')
  const count = `${HANZI} ${file} --target ${u.target}`
  const what = `《${u.subjectName}》第 ${u.code} 章「${u.title}」的第 ${u.part} 部分（共 ${u.parts} 部分），包含编号 ${u.codes.join('、') || '（本章不分节）'}`
  return { file, dir, inv, backup, check, count, what }
}

const CINTRO = `这是一本写给中文读者的加州律师考试（California Bar Exam）教材，共七科，读者把它当唯一的教材，用来备考。全书各章已经写完并经过多轮审校，法律内容是可靠的，但篇幅太大：七科正文约 317 万字。读者要求压到约 200 万字，同时一条规则都不能丢。读者的原话：“规则、例外、数字、图全部保留；删掉同一条规则在正文、图、例题、易错点里反复讲的部分；低频考点的次要例题和背景材料压缩。”他还要求版面紧凑、层级分明，每个知识点一眼能找到。

工作目录：${ROOT}（下面的路径都相对于它）。编写规范：content/AUTHORING.md。`

const invPrompt = (u) => {
  const h = chead(u)
  return `${CINTRO}

你是这本书的责任编辑。${h.file}（${h.what}）即将压缩：现有约 ${u.cur} 字，目标约 ${u.target} 字（${u.lo} 到 ${u.hi} 之间）。字数的口径是正文的汉字数，不含图的 JSON 和英文行，用这个命令数：${h.count}
压缩之前需要一份“必须保留的内容清单”：下一位编辑按它删改，再下一位审稿人按它逐项核对。你的任务是写这份清单。只写清单，不要修改 ${h.file}。

先读：content/AUTHORING.md；${h.file} 全文；这一单元的旧笔记 content/_source/${u.subject}/${u.name}.old.txt 和刷题要点 content/_source/${u.subject}/${u.name}.drills.txt（读者原来的材料，看得出他看重什么、题目考什么；文件不存在就跳过）；官方范围提纲 content/scope/${u.subject}.txt 里与本单元有关的部分。

清单写到 ${h.inv}（先 mkdir -p ${h.dir}），用 Markdown，按文件里 ##、### 的顺序，每一节写下面几部分（章首在最前面单列）：

1. 考试权重：高、中、低，加一句理由。依据是 MBE 各部分的比重、加州论述题里出现的多少、这一节在刷题要点和旧笔记里的分量${u.subject === 'civpro' ? '，以及标题上的 freq 标记（H 高、M 中、L 低）' : ''}。
2. 必须保留的条目。逐条编号（如 ${u.codes[0] || u.code}-01、-02……），一条一行，格式：编号｜类型｜内容｜主讲位置（哪个 #### 小标题下）。
   - 类型：规则、要件、例外、标准、数字或期限、举证责任、效果或救济、判例、加州规定、定义、易错点。
   - 内容用一句话写，要具体到可以拿来核对：数字、条文号、案名，以及“多数州”“除非”“仅在……时”这样的限定，都写出来。不要写成“讲了某某规则”这样的标题。
   - 文件里讲到的每一条规则、要件、例外、判断标准、数字、期限、法条编号、最高法院判例及其结论、加州与联邦规则或多数规则的差别，都要列入，一条不漏。只出现在图或表里、正文没有的内容也要列入（注明在哪张图表里）。
   - 同一条规则在几处重复出现的只列一次，在“主讲位置”后面加注“重复于：……”。
   - 易错点只列真正的陷阱（考生常选的错误选项和它错在哪里）。只是把规则再说一遍的易错点不列，归到第 5 部分。
3. 例题。每个例题一行：标题｜说明哪一条（条目编号）｜评级｜理由。
   - A：应当保留。这条规则不举例就难懂；或者它是刷题要点、旧笔记里的典型题型；或者它演示了容易出错的适用。
   - B：可并可删。与另一个例题说明同一点，或者可以压成正文里的一句话。
   - C：可以删。只是规则的直接套用，删去不影响理解。
   同一条规则有几个例题的，最多一个评 A（确实演示不同适用情形的除外）。
4. 图和表。每张一行：标题｜类型｜表达什么。两张表达同一内容的，注明“与……重复”，并说明哪一张更好。
5. 可以删或压缩的内容，逐项指出位置（小标题加开头几个字）：重复讲解的段落；只复述规则的易错点；沿革、学说争论和背景介绍；罗列的次要判例和案情细节；过长的中国法对照；与本科目其他文件重复的内容（用 Grep 在 content/${u.subject}/ 里核实哪个文件是主讲；别处主讲的，本文件只需要留一句结论加交叉引用 [[编号]]，写明引用哪个编号）。判断“别处主讲”要打开对方文件的现稿来看：对方那一节确实把这条规则讲全了（条件、例外、数字、条文号都在），才算别处主讲；对方只有一句带过，或者对方也只是引用本文件的，本文件就是主讲位置，这一条归入第 2 部分，不能列在这里。另外先看依赖记录：运行 grep -rn -F -e "${h.depkeys.split('、').join('" -e "')}" ${h.deps}/ 2>/dev/null（各文件压缩后登记的、靠别的文件保留的内容；目录不存在或者没有结果就是还没有人依赖本文件）。别的文件已经登记依赖本文件某一节的，那些内容以本文件为主讲位置，必须列入第 2 部分，并在“主讲位置”后面注明“被某某文件依赖”。
6. 小标题的整理建议：哪些 #### 不是独立的知识点（“概述”“小结”“其他问题”，或者下面只有一两句话），应当并入哪一个。

清单的最后是“字数分配”：一张表，列出每一节现有的字数（来自上面的命令）和建议压缩后的字数。各节建议字数之和应当在 ${u.lo} 到 ${u.hi} 之间。权重高的节多留，权重低的节压得多；但每一节的建议字数必须容得下它的全部必须保留条目（每条按 40 到 80 字估算，再加上保留的例题，每个约 150 到 250 字）。如果这样算下来全文最少也要超过 ${u.hi} 字，如实写出你估计的最低字数和原因，不要为了凑目标而少列条目。

清单要写全。文件很长，后半部分要和前半部分一样细。写完后自己核一遍：在文件的前、中、后各挑几个段落，确认其中的规则都在清单里。

按要求的结构回复：条目数；例题 A、B、C 各几个；图、表各几张；每一节的权重、现有字数和建议字数；你估计的全文最低字数；需要提醒下一位编辑的事。`
}

const condPrompt = (u, inv) => {
  const h = chead(u)
  return `${CINTRO}

你是这本书的定稿编辑。任务：把 ${h.file}（${h.what}）从现在的约 ${u.cur} 字压到约 ${u.target} 字（${u.lo} 到 ${u.hi} 之间都可以），一条规则都不丢。字数的口径是正文的汉字数，不含图的 JSON 和英文行，用这个命令数：${h.count}

先做：
1. 读 content/AUTHORING.md 全文（文风和格式都以它为准）。
2. 读“必须保留的内容清单” ${h.inv}。它由另一位编辑刚刚写成，列出了每一节必须保留的条目、每个例题的评级（A 保留、B 可并可删、C 可删）、可以删的内容和各节的字数分配建议。${inv ? `清单的概况：${JSON.stringify(inv)}` : '清单这一步没有返回概况：如果这个文件不存在或者明显不完整，你先自己按同样的办法列出每一节必须保留的规则，再动手。'}
3. 备份：mkdir -p ${h.dir}；如果 ${h.backup} 还不存在，cp ${h.file} ${h.backup}；已经存在就不要覆盖。
4. 通读 ${h.file}。

怎么压。按下面的顺序做，前面的做完还超出上限，再做后面的：
1. 删重复。一条规则只在一处讲清楚，就是清单里的“主讲位置”。规则框下面的正文不再把规则框复述一遍，直接展开要件。图前面只用一句话引出这张图回答什么问题；图后面不再用文字把图重讲一遍。例题的分析不重讲规则，只写这条规则用在这组事实上的结论和关键理由。只复述规则的易错点删去，其中如果有别处没有的信息，并进正文。
2. 例题。评 C 的删去；评 B 的并入相邻的例题或者删去；评 A 的保留并压缩：事实不超过三句，分析先给结论、再用一两句说理由。你对评级有不同判断时按你的判断办，在报告里写明。
3. 背景。沿革、学说争论、判例的案情细节、罗列的下级法院判例，删去或压成一句。最高法院的里程碑判例保留案名和结论。与中国法的对照只在差别容易导致做错题时保留，一两句。
4. 权重低的节：规则框、要件或例外的列表、已有的图表、一个例题，其余从简。
5. 文字。删去预告、过渡和总结的句子（“下面分别说明”“如前所述”“综上”），删去同义反复；并列的内容能用列表或表格说清的，不写成大段文字。

不能动的：
- 清单里必须保留的每一条都要还在。表述可以更短，法律含义不能变：条件、例外、数字、条文号、案名和限定词（“多数州”“通常”“除非”“仅在……时”）一个都不能丢。拿不准删掉一句话会不会丢掉一条规则，就留着。
- 所有 ## 和 ### 标题、编号和先后顺序不变。每个规则框都保留：中文规则，加一行 “> ” 开头的英文规则。英文句要和规则框的中文说的是同一条规则，同样完整：你改了规则框的中文，英文跟着改；英文只说了规则的一部分（另一部分原来写在正文的英文句里，那些句子已经删掉）的，把它补全，仍是一到两句（写法见 content/ENGLISH2.md）。
- 图和表全部保留，这是读者明确要求的。只有两张图表表达完全相同的内容时，才删去较差的一张，并在报告里写明。图里的文字可以改短，不要重画，不要换类型。每张图前面仍然要有一句引出它的话。
- 不添加新的法律内容。不为了省字把几条规则糅成一句含糊的话。保留下来的规则不改变实质。
- 术语的英文：每个 ## 节里术语第一次出现时写成“中文（English）”。原来带英文的那一处被删了，就把英文移到现在第一次出现的地方。加粗只用于术语第一次出现。
- 交叉引用：[[编号]] 指向的内容如果在本文件里被你删了，改掉这个引用。清单建议改为引用其他文件的，引用那个编号。
- 规则框以外不写 “> ” 开头的英文行；见到就删（它带着中文里没有的英文术语时，先把术语写进中文的括号里）。
- 靠别的文件保留的内容。各文件是分头、同时压缩的，最怕两头落空：本文件以为对方讲全了，只留一句；对方压缩时又以为本文件讲全了，也删了。所以：(1) 动手之前运行 grep -rn -F -e "${h.depkeys.split('、').join('" -e "')}" ${h.deps}/ 2>/dev/null，看别的文件有没有登记依赖本文件的某一节；登记了的内容，本文件必须完整保留，不能再转引别处。(2) 清单里“别处主讲”的条目，在本文件只留一句结论加引用之前，先打开对方文件的现稿，确认这条规则在对方那里是完整的（条件、例外、数字、条文号都在）；对方没有讲全的，本文件保留完整的规则。因为“别处有一张更完整的”而删图表的，同样先确认对方那张还在。(3) 压缩完成后，把本文件靠别处保留的内容登记到 ${h.dep}（先 mkdir -p ${h.deps}）：每行三栏，用制表符分隔：对方的节（写成“科目:编号”，如 ${u.subject}:${u.codes[0] || u.code}）、依赖的内容（一句话，具体到规则和数字）、本文件留下的写法（如“一句结论加 [[编号]]”）。没有依赖就建一个空文件。

顺手做两件与版式有关的事。新的版式里，每个 #### 小标题在页面左侧自动编号 1、2、3……，列表项开头的小标题会加下划线突出：
(a) 整理 #### 小标题，让每一个都是一个独立的知识点。“概述”“小结”“其他问题”这类并入相邻的知识点；下面只有一两句话的并入相邻的；标题用名词短语点明这个知识点是什么，不写成句子，不自己加序号。格式是“#### 中文 | English Name”${CONDENSE_ONLY ? '，合并或改名后的标题也要有英文名' : '；原来没有英文名的不用补，下一步会统一补'}。
(b) 列表项或段落以一个名称开头、后面再展开的（例如“车主。任何人经车主许可开车时有过失的……”），把这个名称用一对双下划线标出来：“__车主__。任何人……”。句号或冒号写在下划线外面；名称后面有英文注释的写成“__车主__（owner）。”；名称同时是第一次出现的术语的写成“__**善意买受人**__（bona fide purchaser）。”。名称不超过 20 个字，里面不能有句号。同一个列表里要么每一项都这样写，要么都不写；开头是一个完整的句子而不是名称的，不要标。

做完以后：
1. 运行：${h.check}　把错误全部改正。
2. 运行：${h.count}　看各节和全文的字数。超过 ${u.hi} 就继续按上面的顺序压；低于 ${u.lo} 说明删多了，对照清单和备份，把删掉的例题或说明挑重要的补回来。清单估计的最低字数高于上限时，以不丢条目为准，压到那个最低字数附近即可，并在报告里说明。
3. 对照清单从头到尾核一遍：每一条必须保留的条目在现在的文件里都找得到。
4. 把压缩后的文件通读一遍。读起来应当是一本编辑过的教科书：句子通顺，前后衔接，没有删改留下的断头句，没有指代不明的“上述”“该规则”。

只修改 ${h.file} 这一个文件（以及建立备份）。不要运行 tools/build.mjs，不要提交。

按要求的结构回复：压缩前后的字数；删去的例题（标题）；删去或合并的图表和理由；合并或改名的小标题；你没有把握的删改（位置、原文、现在的写法），供核对的人重点看。`
}

const cchkPrompt = (u, inv, cond) => {
  const h = chead(u)
  return `${CINTRO}

你是一位严格的美国法审稿人，负责核对压缩有没有伤到内容。${h.file}（${h.what}）刚由一位编辑从约 ${u.cur} 字压缩到目标 ${u.target} 字左右。压缩前的版本保存在 ${h.backup}；另一位编辑在压缩之前写的“必须保留的内容清单”在 ${h.inv}。假定压缩过程中丢了规则、改变了一些句子的法律含义，你的任务是把它们找出来并直接改正。${cond ? '' : `
注意：压缩这一步没有返回报告，文件可能只压了一部分，也可能还没有备份（没有备份就先 mkdir -p ${h.dir} 再用 git show HEAD:bar-study-notes/${h.file} > ${h.backup} 取得压缩前的版本；如果 git diff 显示这个文件没有改动，说明压缩根本没有做）。没有压完的部分，由你按清单和“读者的原话”压完：删重复讲解、删评 C 的例题、压缩背景，规则一条不丢，图表全部保留；然后再做下面的核对。`}

先读 content/AUTHORING.md、清单、压缩后的文件全文，再用 diff ${h.backup} ${h.file} 逐节对照两个版本。${inv ? '' : '清单这一步可能没有完成：如果清单文件不存在或者明显不完整，就以备份为准，逐段对照。'}

核对：
1. 清单逐条核对。清单里每一条必须保留的条目，在压缩后的文件里原来那一节之内找到它，确认内容完整准确：数字、期限、条文号、案名、条件、例外和限定词都在。缺的、只剩半句的、含义变了的，都改正。
2. 清单之外。清单可能有遗漏。逐节对照备份和现稿的小标题、列表项、表格的行、图的节点：备份里有、现稿里没有的规则性内容（规则、要件、例外、数字、判例结论、加州差别），不管清单有没有列，都要补回。被删的如果只是重复的讲解、例题、背景，不用恢复。
3. 改写过的句子。对每一处不是单纯删除、而是改写或合并过的句子，对照原文确认法律含义没有变：有没有把“可以”压成“必须”，把“多数州”压没了，把两个条件压成一个，把例外并进了规则。
4. 保留的例题：事实是否仍然足以支持结论，分析是否仍然正确，是否还对得上它所说明的规则。
5. 结构：## 和 ### 的标题、编号、顺序与备份相同；每个规则框都在，有中文和一行英文，英文与中文说的是同一条规则、没有只说一半（中文规则里的条件、例外和数字，英文里也要有；缺的补上，仍是一到两句）；图和表的数量与备份相符（编辑报告删去的除外；判断删得对不对，删错的恢复）；每张图前面有引出它的一句话；[[…]] 交叉引用有效；每个 ## 节里术语第一次出现时有英文；规则框以外没有 “> ” 行。
6. 双下划线的小标题（“__名称__。”）用得对不对：只用在列表项或段落开头的名称上；同一个列表里要么都有、要么都没有；没有标在完整的句子上。
7. 核对中觉得可疑的规则表述，查原始资料确认。${NET}
8. 靠别的文件保留的内容（防止两头落空）。读 ${h.dep}（编辑登记的、本文件靠别的文件保留的内容；文件不存在就自己从清单的“别处主讲”条目和 diff 里找）：逐行打开对方文件的现稿，确认那条规则在对方那里是完整的（条件、例外、数字、条文号都在），被删的图表在对方那里确实有一张表达同样内容的。对方没有或者不完整的，在本文件里按备份把规则补全（一两句；图表则恢复），并在报告里写明。再运行 grep -rn -F -e "${h.depkeys.split('、').join('" -e "')}" ${h.deps}/ 2>/dev/null，看别的文件登记的对本文件各节的依赖：被依赖的内容本文件都要完整保留，缺的从备份补回。

发现的问题直接在 ${h.file} 里改正：缺的条目从备份里取回，压到必要的长度，放回原来的位置；含义变了的改回准确的说法。不要借机扩写，也不要改动没有问题的地方。

改完以后：
1. 运行：${h.check}　必须没有错误。
2. 运行：${h.count}　记下最终字数。补回内容后略微超出上限（${u.hi}）没有关系，不要为了字数再删规则；超出一成以上、而文件里还有明显的重复讲解时，可以再删重复。低于下限（${u.lo}）而清单里评 A 的例题被删了的，补回最重要的几个。

只修改 ${h.file} 这一个文件。不要运行 tools/build.mjs，不要提交。

${cond ? `编辑的报告（他没有把握的地方要重点核对）：\n${JSON.stringify(cond, null, 1)}\n\n` : ''}按要求的结构回复：清单条目总数；补回的条目（编号或位置，加内容）；含义被改变而由你改正的句子（位置、压缩后的写法、改正后的写法）；恢复的图表或例题；最终字数；图表在压缩前后的数量；检查是否通过；仍然无法确定的问题；结论（ok：可以进入下一步；needs-work：还有没解决的问题，写明是什么）。`
}

const INV_SCHEMA = {
  type: 'object',
  properties: {
    items: { type: 'number' },
    examples: { type: 'object', properties: { a: { type: 'number' }, b: { type: 'number' }, c: { type: 'number' } } },
    figures: { type: 'number' },
    tables: { type: 'number' },
    sections: { type: 'array', items: { type: 'object', properties: { code: { type: 'string' }, weight: { type: 'string' }, now: { type: 'number' }, target: { type: 'number' } }, required: ['code', 'weight'] } },
    minimum: { type: 'number' },
    notes: { type: 'array', items: { type: 'string' } },
  },
  required: ['items', 'sections'],
}
const COND_SCHEMA = {
  type: 'object',
  properties: {
    before: { type: 'number' },
    after: { type: 'number' },
    checkPassed: { type: 'boolean' },
    removedExamples: { type: 'array', items: { type: 'string' } },
    removedFigures: { type: 'array', items: { type: 'string' } },
    topicChanges: { type: 'array', items: { type: 'string' } },
    unsure: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' } }, required: ['where'] } },
    notes: { type: 'array', items: { type: 'string' } },
  },
  required: ['before', 'after', 'checkPassed'],
}
const CCHK_SCHEMA = {
  type: 'object',
  properties: {
    items: { type: 'number' },
    restored: { type: 'array', items: { type: 'string' } },
    altered: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, was: { type: 'string' }, now: { type: 'string' } }, required: ['where'] } },
    restoredFigures: { type: 'array', items: { type: 'string' } },
    after: { type: 'number' },
    figuresBefore: { type: 'number' },
    figuresAfter: { type: 'number' },
    checkPassed: { type: 'boolean' },
    open: { type: 'array', items: { type: 'string' } },
    verdict: { type: 'string', enum: ['ok', 'needs-work'] },
  },
  required: ['restored', 'altered', 'after', 'checkPassed', 'verdict'],
}

const condenseStage = async (prev, u) => {
  if (cfg.fillOnly || !CONDENSE || u.overview) return prev
  const inv = await agent(invPrompt(u), { label: `inventory:${id(u)}`, phase: 'Inventory', schema: INV_SCHEMA })
  if (!inv) log(`${id(u)}：清单没有返回结果，压缩时由编辑自己列`)
  const cond = await agent(condPrompt(u, inv), { label: `condense:${id(u)}`, phase: 'Condense', schema: COND_SCHEMA })
  if (!cond) log(`${id(u)}：压缩没有返回结果，由核对的人接手`)
  const cchk = await agent(cchkPrompt(u, inv, cond), { label: `ccheck:${id(u)}`, phase: 'Check', schema: CCHK_SCHEMA })
  if (!cchk) log(`${id(u)}：压缩后的核对没有返回结果`)
  if (!cond && !cchk) throw new Error(`condense failed: ${id(u)}`)
  return {
    ...prev,
    condense: {
      target: u.target, before: cond?.before ?? u.cur, after: cchk?.after ?? cond?.after ?? null, items: cchk?.items ?? inv?.items ?? null,
      restored: cchk?.restored || [], altered: cchk?.altered || [], removedExamples: (cond?.removedExamples || []).length, removedFigures: cond?.removedFigures || [], restoredFigures: cchk?.restoredFigures || [],
      figs: cchk ? [cchk.figuresBefore ?? null, cchk.figuresAfter ?? null] : null, checkPassed: cchk?.checkPassed ?? cond?.checkPassed ?? false,
      verdict: cchk?.verdict || 'unchecked', open: cchk?.open || [], minimum: inv?.minimum ?? null, steps: { inventory: !!inv, condense: !!cond, check: !!cchk },
    },
  }
}

