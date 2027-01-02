export const meta = {
  name: 'terms-r2',
  description: 'Second terminology round of the bar notes: per-subject scouts sort what the chapter editors reported, book-wide decisions with two independent reviews, then every subject glossary is brought up to date, reviewed, fixed and confirmed',
  phases: [
    { title: 'Scout', detail: 'one scout per subject sorts the reported terminology issues' },
    { title: 'Propose', detail: 'terminology editor proposes book-wide decisions for the cross-subject conflicts' },
    { title: 'Review', detail: 'two independent reviewers challenge the proposal' },
    { title: 'Decide', detail: 'final decisions' },
    { title: 'Glossary', detail: 'one editor per subject updates the glossary' },
    { title: 'Check', detail: 'two independent reviewers per glossary, fix, confirm' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const T2 = '/tmp/claude-0/s/947319725202/scratchpad/terms2'
const WF = '/tmp/claude-0/s/947319725202/scratchpad/wf'
const OLD = `${WF}/term-decisions.json`
const SUBJECTS = [
  { key: 'civpro', name: '民事诉讼法' }, { key: 'conlaw', name: '宪法' }, { key: 'contracts', name: '合同法' }, { key: 'criminal', name: '刑法与刑事诉讼法' },
  { key: 'evidence', name: '证据法' }, { key: 'property', name: '不动产法' }, { key: 'torts', name: '侵权法' },
]
const LIST = SUBJECTS.map((s) => `${s.key}（${s.name}）`).join('、')

const BASE = `这是一本写给中文读者的加州律师考试（California Bar Exam）教材，共七科：${LIST}。全书用中文讲解，法律术语第一次出现时写成“**中文**（English）”。每科末尾有一张给读者看的“英汉术语表”，来自 content/glossary/<科目>.tsv（每行“English<TAB>中文”，# 开头的是注释）：构建时按英文字母排序，每一条链接到正文里第一次写成“中文（English）”的地方。检查工具 tools/terms.mjs 也用这张表查正文里的译名是否前后一致。

术语表的写法：
- 英文一栏用 Title Case（冠词、介词、连词小写），不加引号；中文一栏是本书采用的译名。
- 一个英文词在本科有两个含义、各有译名的，分成两条，在英文后面用括号注明含义，例如“Merger (Estates)<TAB>合并”“Merger (Easements)<TAB>混同”；正文里仍然只写“合并（merger）”。
- 同一个含义有两个都可以接受的中文说法的，中文一栏用全角分号隔开，例如“书面放弃；免除”。能只留一个就只留一个。
- 只收法律术语和固定的规则名称、法律文件名称；不收普通词语，不收正文里没有出现的术语，不收只在旧版笔记里用过的缩写（如 SMJ、PJ、SOL）。

工作目录：${ROOT}
全书此前已经作出一批译名决定，存在 ${OLD}（JSON 数组；每项有 en、zh、senses、deprecated、find、subjects、reason）。这些决定不再讨论，新的工作要与它们一致。

定译名的原则：
1. 准确第一。译名要与这个术语在美国法里的含义相符，采用中文法学界对英美法术语通行的译法（《元照英美法词典》和主要的中文英美法教材、译著的用法）。
2. 一个英文术语在全书只用一个中文译名。同一个英文词在不同科目里确实指不同的东西时（例如 assault 在侵权法里是威吓、在刑法里是攻击罪），各用各的译名，并写明各自的适用范围。
3. 不与中国法里含义不同的固有术语混淆；中国法里有含义相当的术语的，优先用读者熟悉的那个。
4. 两个译名都说得通时，选全书里已经用得多的那个，减少改动。
5. 只处理译名不一致、译名有误或者术语表缺漏的情形，不要改动没有争议的条目。

下载的网页、自己写的脚本和临时文件一律放在你自己新建的目录里（mktemp -d -p /tmp/claude-0/s/947319725202/scratchpad），不要往那个目录下已有的子目录里写。不要运行 tools/build.mjs，不要做 git 提交。`

const DECISION = {
  type: 'object',
  properties: {
    en: { type: 'string', description: '英文术语' },
    zh: { type: 'string', description: '全书统一的中文译名；按含义分别翻译的，写主要的一个' },
    senses: { type: 'array', description: '同一英文词按含义分别翻译时，逐项列出；不分的留空', items: { type: 'object', properties: { zh: { type: 'string' }, where: { type: 'string', description: '适用的科目和语境' } }, required: ['zh', 'where'] } },
    deprecated: { type: 'array', description: '应当被替换掉的译法', items: { type: 'string' } },
    find: { type: 'array', description: '用来在正文里查找待替换写法的字符串。要足够具体，不能匹配到作普通词语使用的情形；普通词语（如“放弃”“接受”）要连同括号里的英文一起写，如“放弃（waiver）”', items: { type: 'string' } },
    subjects: { type: 'array', description: '需要修改正文或术语表的科目（英文代号）', items: { type: 'string' } },
    reason: { type: 'string' },
  },
  required: ['en', 'zh', 'deprecated', 'find', 'subjects', 'reason'],
}
const FILENOTE = { type: 'object', properties: { subject: { type: 'string', description: '科目的英文代号' }, unit: { type: 'string', description: '文件名，如 A-1、P1-1、0-1、T-1' }, note: { type: 'string', description: '要改什么：原文的关键词、改成什么、为什么' } }, required: ['subject', 'unit', 'note'] }
const SCOUT = {
  type: 'object',
  properties: {
    conflicts: { type: 'array', description: '需要全书统一决定的术语：与别的科目的译名不同，或者本科之内有两种译法而各章编辑意见不一', items: { type: 'object', properties: {
      en: { type: 'string' }, here: { type: 'string', description: '本科现在的译法（术语表和正文各是什么，主要在哪些文件）' }, elsewhere: { type: 'string', description: '别的科目的术语表或正文的译法' },
      sameConcept: { type: 'boolean', description: '各处指的是不是同一个法律概念' }, suggestion: { type: 'string', description: '你建议的译名（含义不同而各自保留的，写明各自的译名）' }, reason: { type: 'string' } }, required: ['en', 'here', 'elsewhere', 'sameConcept', 'suggestion', 'reason'] } },
    adds: { type: 'array', description: '本科术语表应当增加的条目（没有争议的）', items: { type: 'object', properties: { en: { type: 'string' }, zh: { type: 'string' }, where: { type: 'string', description: '正文里在哪里用到（文件名；大约几处）' } }, required: ['en', 'zh', 'where'] } },
    changes: { type: 'array', description: '本科术语表应当修改的条目（没有争议的）', items: { type: 'object', properties: { en: { type: 'string' }, old: { type: 'string' }, zh: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'old', 'zh', 'reason'] } },
    drops: { type: 'array', description: '本科术语表应当删去的条目', items: { type: 'object', properties: { en: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'reason'] } },
    fileNotes: { type: 'array', description: '正文里应当改的地方（译名用错、英文括注有误等），由各文件的统稿编辑去改', items: FILENOTE },
    style: { type: 'array', description: '不是术语、但各章写法不一而需要全书统一的体例问题（重述的书名写法、法官姓名用中文还是英文、法律名称加不加书名号等）', items: { type: 'object', properties: { issue: { type: 'string' }, variants: { type: 'string' }, suggestion: { type: 'string' } }, required: ['issue', 'variants', 'suggestion'] } },
    summary: { type: 'string' },
  },
  required: ['conflicts', 'adds', 'changes', 'drops', 'fileNotes', 'style', 'summary'],
}
const PROPOSAL = { type: 'object', properties: { decisions: { type: 'array', items: DECISION }, keep: { type: 'array', description: '列入清单、但经核实不需要改的条目及理由', items: { type: 'object', properties: { en: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'reason'] } } }, required: ['decisions', 'keep'] }
const OBJECTIONS = { type: 'object', properties: {
  objections: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, proposed: { type: 'string' }, problem: { type: 'string' }, better: { type: 'string', description: '应当采用的译名或写法' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] } }, required: ['en', 'problem', 'better', 'severity'] } },
  missed: { type: 'array', description: '提案没有处理、但应当统一的术语', items: { type: 'object', properties: { en: { type: 'string' }, variants: { type: 'string' }, better: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'better', 'reason'] } } }, required: ['objections', 'missed'] }
const FINAL = { type: 'object', properties: { decisions: { type: 'array', items: DECISION }, written: { type: 'boolean', description: '已把 decisions 写入指定的 JSON 文件' }, notes: { type: 'string' } }, required: ['decisions', 'written'] }
const EDIT = {
  type: 'object',
  properties: {
    added: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, zh: { type: 'string' } }, required: ['en', 'zh'] } },
    changed: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'before', 'after'] } },
    removed: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'reason'] } },
    rejected: { type: 'array', description: '清单里没有采纳的建议', items: { type: 'object', properties: { en: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'reason'] } },
    fileNotes: { type: 'array', items: FILENOTE },
    entries: { type: 'integer', description: '改完以后术语表的条数' },
    checkPassed: { type: 'boolean', description: 'glosscheck.py 的第 1、2 项都是 0' },
    neverAfter: { type: 'array', description: 'glosscheck.py 第 3 项里仍然留着的条目及理由', items: { type: 'string' } },
    open: { type: 'array', items: { type: 'string' } },
  },
  required: ['added', 'changed', 'removed', 'rejected', 'fileNotes', 'entries', 'checkPassed'],
}
const REVIEW = { type: 'object', properties: {
  problems: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, zh: { type: 'string', description: '术语表现在的中文' }, problem: { type: 'string' }, fix: { type: 'string' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] } }, required: ['en', 'problem', 'fix', 'severity'] } },
  summary: { type: 'string' } }, required: ['problems', 'summary'] }
const FIXED = { type: 'object', properties: {
  handled: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, result: { type: 'string', enum: ['采纳', '部分采纳', '不采纳'] }, note: { type: 'string' } }, required: ['en', 'result'] } },
  fileNotes: { type: 'array', items: FILENOTE }, entries: { type: 'integer' }, checkPassed: { type: 'boolean' } }, required: ['handled', 'fileNotes', 'checkPassed'] }
const CONFIRM = { type: 'object', properties: { ok: { type: 'boolean', description: '术语表格式无误、与全书译名决定一致、本轮的每一处改动都正确' }, fixed: { type: 'array', items: { type: 'string' } }, problems: { type: 'array', items: { type: 'string' } }, fileNotes: { type: 'array', items: FILENOTE } }, required: ['ok', 'fixed', 'problems'] }

// ───────────────────────── 1. Scouts
phase('Scout')
const scouts = await parallel(SUBJECTS.map((s) => () => agent(`你是这本教材「${s.name}」一科的术语编辑，熟悉英美法术语的中文翻译。

${BASE}

各章的编辑和审稿人在写作、补写、审校的过程中留下了许多关于术语的意见，散在各处，互相重复，有的已经过时。请你把「${s.name}」一科的这些意见整理成一份可以执行的清单。

材料：
- ${T2}/${s.key}-notes.json：本科各章编辑留下的、涉及译名和术语表的意见（JSON 数组，每项有 unit 文件名、kind 类别、text 原文）。全部读完。
- ${T2}/${s.key}-terms.txt：检查工具对本科的报告（正文里与术语表不一致的译法；术语表以外、正文里译法不一的术语）。
- ${T2}/${s.key}-gloss.txt：术语表自身的检查（格式、重复、英文在正文里没有出现的条目、正文里没有按本条中文括注的条目）。
- content/glossary/${s.key}.tsv：本科术语表。其他六科的术语表在同一目录下。
- ${T2}/book-terms.txt 的末尾列有“各科术语表之间译法不同的术语”。
- 需要看上下文时，用 Grep 和 Read 查 content/<科目>/*.md。意见里的行号可能已经变了，用关键词找。

逐条核实之后分类（同一个术语的多条意见合并成一条）：
1. conflicts：需要全书统一决定的。标准是：同一个英文术语，本科与别的科目的术语表或正文用了不同的中文；或者本科之内有两种译法、各章编辑的意见互相矛盾。先查 ${OLD}：已经有决定的不要再列（正文还没按决定改的，检查工具会另行处理）。每一条都要用 Grep 看过别的科目的实际用法，写清楚各处指的是不是同一个概念。
2. adds：本科术语表应当增加的条目。只收正文里确实写成“中文（English）”的法律术语；中文取正文里用得最多而且准确的那个；别的科目的术语表已经收了同一概念的，译名必须相同（不同就列入 conflicts）。
3. changes：术语表的译名有误，或者正文一致地用了更好的译名，应当改术语表的。
4. drops：应当删去的条目。${s.key}-gloss.txt 第 3 项列出的条目逐条判断：旧版笔记留下的缩写、正文已经不讲的概念，删去；正文里讲了这个概念、只是没有括注英文的，不删，改写一条 fileNotes，请那一章在第一次出现的地方补上英文括注；英文带含义括号的条目（如 Merger (Estates)）只要正文里有“本条中文（merger）”就不算问题。
5. fileNotes：意见成立、但要改的是正文的（某一处译名用错、英文括注有误、同一文件里前后不一）。检查工具已经报告的不一致不用重复写，只写工具查不出来的。
6. style：不属于术语、但各章写法不一而需要全书统一的体例问题，例如重述的书名（《合同法第二次重述》还是《合同法重述（第二次）》）、法官姓名用中文还是英文、法律名称加不加书名号、统一法的名称。写明各种写法各在哪些科目。

不要修改任何文件。意见已经过时（正文和术语表都已经改好）的直接略过。summary 里写：读了多少条意见，各类各多少条，以及你认为最要紧的三五个问题。`, { label: `scout ${s.key}`, phase: 'Scout', schema: SCOUT })))
const scoutOf = {}
SUBJECTS.forEach((s, k) => { scoutOf[s.key] = scouts[k] })
const lostScouts = SUBJECTS.filter((s) => !scoutOf[s.key]).map((s) => s.key)
if (lostScouts.length) log(`没有返回结果的科目整理：${lostScouts.join(' ')}`)
const conflicts = SUBJECTS.flatMap((s) => ((scoutOf[s.key] || {}).conflicts || []).map((c) => ({ subject: s.key, ...c })))
const styles = SUBJECTS.flatMap((s) => ((scoutOf[s.key] || {}).style || []).map((c) => ({ subject: s.key, ...c })))
log(`各科整理完成：待全书决定 ${conflicts.length} 条，体例问题 ${styles.length} 条；增补 ${SUBJECTS.map((s) => ((scoutOf[s.key] || {}).adds || []).length).join('/')}`)

// ───────────────────────── 2–4. Book-wide decisions
let decisions = []
let proposal = null
let reviews = []
if (conflicts.length || styles.length) {
  phase('Propose')
  proposal = await agent(`你是这本教材的术语主编，熟悉英美法术语的中文翻译。

${BASE}

七科的术语编辑各自整理了本科的术语问题，下面是其中需要全书统一决定的两份清单：conflicts（同一术语在不同科目或不同章节里译名不一）和 style（体例写法不一）。请为每一条提出决定。

做法：
- 同一个英文术语被几个科目分别列出的，合并成一个决定。
- 每一条都要自己核实：用 Grep 查 content/<科目>/*.md 里的实际用法和数量，读上下文判断是不是同一个法律概念；查七科术语表。不要只凭清单里的描述。
- 先读 ${OLD}。已有决定覆盖的术语，不再作新的决定；新决定不得与已有决定抵触。
- 再读 ${T2}/book-terms.txt 末尾的“各科术语表之间译法不同的术语”：其中已有决定（按含义分别翻译）的略过，没有决定的补上。
- 决定的内容：统一成一个译名，或者说明各科含义不同、各自保留（写进 senses，写明适用的科目和语境）。
- find 要能在正文里准确地找到待替换的写法：写旧译名连同紧跟的括号英文（如“强制令（mandamus）”），或者旧译名所在的固定搭配；不要写会匹配到普通用法的短词。旧译名本身足够独特、不会有别的意思时，可以直接写旧译名。
- 体例问题也写成决定：en 写这类写法的英文说明（如 Restatement titles），zh 写统一后的写法（如《合同法第二次重述》），deprecated 和 find 写要替换掉的写法（如“重述（第二次）”），reason 里说明规则。
- 经核实不需要改的（其实不是同一概念、只是带不带“罪”“的”字的差别等），列入 keep 并写理由。

conflicts（JSON）：
${JSON.stringify(conflicts, null, 1)}

style（JSON）：
${JSON.stringify(styles, null, 1)}`, { label: 'propose', phase: 'Propose', schema: PROPOSAL })
  if (proposal) {
    phase('Review')
    const lens = [
      { key: 'accuracy', text: '你的侧重点是译名本身对不对：每一个提议的译名是否准确对应这个术语在美国法里的含义，是不是中文法学界通行的译法，会不会与中国法的固有术语混淆；按含义分别翻译的，界线是否划得对。对每一条都要独立判断，不要因为提案写了理由就接受。' },
      { key: 'usage', text: '你的侧重点是与正文的实际用法是否相符、能不能执行：用 Grep 核对每一条在各科正文里的实际用法和数量，提案有没有选了用得少的那个而没有充分理由；find 字符串会不会误伤普通用法，会不会漏掉常见的旧写法；决定之间、决定与已有决定（' + OLD + '）之间有没有抵触；清单里有没有被漏掉的条目。' },
    ]
    reviews = (await parallel(lens.map((l) => () => agent(`你是一位独立的审稿人，熟悉英美法术语的中文翻译。请审查术语主编的提案，找出其中的问题。

${BASE}

${l.text}

提案之外你发现的、应当全书统一而没有处理的术语，写进 missed。没有问题的条目不用写。

原始清单 conflicts（JSON）：
${JSON.stringify(conflicts, null, 1)}

原始清单 style（JSON）：
${JSON.stringify(styles, null, 1)}

术语主编的提案（JSON）：
${JSON.stringify(proposal, null, 1)}`, { label: `review ${l.key}`, phase: 'Review', schema: OBJECTIONS })))).filter(Boolean)
    phase('Decide')
    const fin = await agent(`你是这本教材的总编。术语主编就一批译名和体例问题提出了决定，两位独立的审稿人提了意见。请作出最后决定。

${BASE}

做法：
- 提案里没有人反对的条目，你也要过一遍，有明显问题的照样改。
- 审稿人反对的条目，逐条判断谁对：必要时自己用 Grep 查正文、查术语表。两位审稿人意见相反的，你来定。
- 审稿人在 missed 里提出的条目，成立的补成决定。
- 最后的 decisions 要完整（包括没有改动的提案条目），格式与提案相同；不得与 ${OLD} 里的已有决定抵触，也不要重复已有决定。
- 把最后的 decisions（JSON 数组）用 Write 工具写入 ${T2}/decisions-new.json，然后用 python3 -c "import json;print(len(json.load(open('${T2}/decisions-new.json'))))" 确认文件能解析、条数与你返回的一致。除这个文件以外不要修改任何文件（术语表由各科编辑随后修改）。

提案（JSON）：
${JSON.stringify(proposal, null, 1)}

审稿意见（JSON，两位审稿人）：
${JSON.stringify(reviews, null, 1)}`, { label: 'decide', phase: 'Decide', schema: FINAL })
    if (fin) {
      decisions = fin.decisions || []
      if (!fin.written) log('总编没有确认写入 decisions-new.json，以返回的结果为准')
    } else {
      log('总编没有返回结果，沿用术语主编的提案')
      decisions = proposal.decisions || []
    }
  } else {
    log('术语主编没有返回提案：本轮不作新的全书决定')
  }
}
log(`新的全书决定 ${decisions.length} 条`)

// ───────────────────────── 5–6. Glossaries
const glossaries = await pipeline(
  SUBJECTS,
  async (s) => {
    const sc = scoutOf[s.key] || { adds: [], changes: [], drops: [] }
    const mine = decisions.filter((d) => (d.subjects || []).includes(s.key) || (d.senses || []).some((x) => String(x.where || '').includes(s.key) || String(x.where || '').includes(s.name)))
    const r = await agent(`你是这本教材「${s.name}」一科的术语编辑。请把本科的术语表 content/glossary/${s.key}.tsv 整理到可以定稿的状态。

${BASE}

要做的事：
1. 全书译名决定。${OLD} 里的已有决定和下面的新决定，凡是涉及本科的，术语表必须与之一致：该术语的条目用决定的译名；被废弃的译名不再出现；按含义分别翻译的，按上面的写法分条。
2. 本科术语整理清单（下面的 adds、changes、drops）。逐条核实后执行：用 Grep 查 content/${s.key}/*.md，确认正文确实这样用；与新决定抵触的以决定为准；不成立的不做，写进 rejected。
3. 运行 python3 ${WF}/glosscheck.py ${s.key} 。第 1、2 项（格式、重复）必须是 0。第 3 项（英文在正文里没有出现）逐条处理：旧版笔记的缩写和正文不再讲的概念删去；正文讲了而没有括注英文的，保留条目并写一条 fileNotes 请那一章补括注。第 4 项逐条看：多半是正文用了别的中文，判断是术语表该改还是正文该改（正文该改的不用写 fileNotes，检查工具会报告给各章编辑；工具查不出的才写）。
4. 运行 node tools/terms.mjs ${s.key} ，看“术语表以外、正文里译法不一”的术语：其中确属本科核心术语的，定一个译名收进术语表（这样检查工具就会把另一种译法报告给各章编辑）。
5. 通读整张术语表，顺手改正你看到的明显错误（错别字、英文拼写、大小写、把两个含义混在一条里）。

修改术语表时保持文件格式：第一行的注释保留；每行“English<TAB>中文”，中间是一个制表符；按英文字母顺序插入；文件以换行结尾。只修改 content/glossary/${s.key}.tsv 这一个文件，正文由各章的统稿编辑去改。改完再运行一次 glosscheck.py，把结果如实填进报告。

涉及本科的新决定（JSON）：
${JSON.stringify(mine, null, 1)}

本科术语整理清单（JSON）：
${JSON.stringify({ adds: sc.adds || [], changes: sc.changes || [], drops: sc.drops || [] }, null, 1)}`, { label: `glossary ${s.key}`, phase: 'Glossary', schema: EDIT })
    if (!r) throw new Error(`glossary edit failed: ${s.key}`)
    return r
  },
  async (edit, s) => {
    const lens = [
      { key: 'accuracy', text: `你的侧重点是译名的准确性。把 content/glossary/${s.key}.tsv 从头到尾逐条读一遍（不只是这一轮改动的条目）：每个中文译名是否准确对应英文术语在美国法里的含义，是不是中文法学界通行的译法，有没有错别字、英文拼写和大小写错误，有没有把两个含义混在一条里，有没有同一概念收了两条。拿不准含义的，用 Grep 到 content/${s.key}/*.md 看正文怎么讲。` },
      { key: 'consistency', text: `你的侧重点是一致性。(1) 与全书译名决定：${OLD} 和下面的新决定里涉及本科的，术语表是否逐条照办。(2) 与其他六科的术语表：用脚本或 Grep 找出本科术语表与其他科术语表英文相同而中文不同的条目，逐条判断是含义不同（应当在决定里有 senses，或者含义明显不同）还是遗漏的不一致。(3) 与正文：运行 python3 ${WF}/glosscheck.py ${s.key} 和 node tools/terms.mjs ${s.key} ，看这一轮新增、修改的条目是否与正文的主要用法相符，有没有删掉正文仍在使用的术语，有没有新增正文里并不存在的术语。(4) 运行 diff ${T2}/before/${s.key}.tsv content/glossary/${s.key}.tsv 看这一轮的全部改动（before 目录里是这一轮开始之前的术语表），每一处是否有依据。` },
    ]
    const mine = decisions.filter((d) => (d.subjects || []).includes(s.key))
    const found = (await parallel(lens.map((l) => () => agent(`你是一位独立的审稿人，熟悉英美法术语的中文翻译。「${s.name}」一科的术语编辑刚整理完术语表 content/glossary/${s.key}.tsv，请你审查，只报告问题，不要修改任何文件。

${BASE}

${l.text}

每个问题写明英文术语、现在的中文、问题所在和应当怎样改。没有问题就返回空数组。

涉及本科的新决定（JSON）：
${JSON.stringify(mine, null, 1)}

术语编辑的报告（JSON）：
${JSON.stringify(edit, null, 1)}`, { label: `check-${l.key} ${s.key}`, phase: 'Check', schema: REVIEW })))).filter(Boolean)
    const problems = found.flatMap((f) => f.problems || [])
    let fixed = null
    if (problems.length) {
      fixed = await agent(`你是这本教材「${s.name}」一科的术语编辑。两位独立的审稿人审查了你整理的术语表 content/glossary/${s.key}.tsv，提出了下面的问题。请逐条处理。

${BASE}

- 每一条先核实（Grep 查正文、查其他科的术语表、查 ${OLD}）。成立的改术语表；不成立的不改，写明理由。审稿意见与全书译名决定抵触的，以决定为准。
- 问题出在正文而不是术语表的，写一条 fileNotes（科目、文件名、要改什么），不要自己去改正文。
- 只修改 content/glossary/${s.key}.tsv。改完运行 python3 ${WF}/glosscheck.py ${s.key} ，第 1、2 项必须是 0。

审稿意见（JSON）：
${JSON.stringify(problems, null, 1)}`, { label: `fix ${s.key}`, phase: 'Check', schema: FIXED })
    }
    const confirm = await agent(`你是一位严格的审稿人。「${s.name}」一科的术语表 content/glossary/${s.key}.tsv 在这一轮作了修改（增补条目、按全书译名决定改译名、删去正文不用的条目），并已经过一次审稿和修改。请作最后的确认，发现问题直接改正术语表。

${BASE}

1. 运行 diff ${T2}/before/${s.key}.tsv content/glossary/${s.key}.tsv 查看这一轮的全部改动（before 目录里是这一轮开始之前的术语表；不要用 git diff，检查点提交会使它看不到改动），逐处判断是否正确、有没有依据。被删去的条目，用 Grep 确认正文确实不再使用那个英文术语（仍在使用的恢复）。
2. 运行 python3 ${WF}/glosscheck.py ${s.key} ：第 1、2 项必须是 0；第 3 项留下的每一条都应当有“请某一章补括注”的安排，否则删去或写进 problems。
3. 对照 ${OLD} 和下面的新决定，抽查涉及本科的决定是否都已反映在术语表里。
4. 审稿意见里被编辑“不采纳”的条目，理由是否成立；不成立的由你来改。
只修改 content/glossary/${s.key}.tsv。正文里需要改的地方写进 fileNotes。

涉及本科的新决定（JSON）：
${JSON.stringify(mine, null, 1)}

术语编辑的报告（JSON）：
${JSON.stringify(edit, null, 1)}

审稿意见（JSON）：
${JSON.stringify(problems, null, 1)}

编辑对审稿意见的处理（JSON）：
${JSON.stringify(fixed, null, 1)}`, { label: `confirm ${s.key}`, phase: 'Check', schema: CONFIRM })
    if (!confirm) log(`${s.key}：术语表的最后确认没有返回结果`)
    return { subject: s.key, edit, reviews: found.length, problems: problems.length, fixed, confirm }
  },
)

const doneG = glossaries.filter(Boolean)
const failedG = SUBJECTS.filter((s, k) => !glossaries[k]).map((s) => s.key)
if (failedG.length) log(`术语表没有整理完的科目：${failedG.join(' ')}`)
const fileNotes = [
  ...SUBJECTS.flatMap((s) => ((scoutOf[s.key] || {}).fileNotes || []).map((n) => ({ from: `scout ${s.key}`, ...n }))),
  ...doneG.flatMap((g) => [
    ...((g.edit && g.edit.fileNotes) || []).map((n) => ({ from: `glossary ${g.subject}`, ...n })),
    ...((g.fixed && g.fixed.fileNotes) || []).map((n) => ({ from: `fix ${g.subject}`, ...n })),
    ...((g.confirm && g.confirm.fileNotes) || []).map((n) => ({ from: `confirm ${g.subject}`, ...n })),
  ]),
]
return {
  scoutsLost: lostScouts,
  conflicts: conflicts.length, styles: styles.length,
  decisions,
  proposalKeep: proposal ? proposal.keep : [],
  reviewers: reviews.length,
  glossaries: doneG.map((g) => ({ subject: g.subject, added: g.edit.added.length, changed: g.edit.changed.length, removed: g.edit.removed.length, rejected: g.edit.rejected.length, entries: (g.fixed && g.fixed.entries) || g.edit.entries, problems: g.problems, reviews: g.reviews, ok: !!(g.confirm && g.confirm.ok), confirmProblems: (g.confirm && g.confirm.problems) || ['没有确认结果'], open: g.edit.open || [] })),
  failed: failedG,
  notOk: doneG.filter((g) => !(g.confirm && g.confirm.ok)).map((g) => g.subject),
  fileNotes,
  scoutSummaries: SUBJECTS.map((s) => ({ subject: s.key, summary: (scoutOf[s.key] || {}).summary || '' })),
}
