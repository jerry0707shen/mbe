export const meta = {
  name: 'terms-decide',
  description: 'Decide one Chinese translation per legal term for the whole book: proposal, two independent reviews, final decision written into the glossaries',
  phases: [
    { title: 'Propose', detail: 'terminology editor proposes a decision for every disputed term' },
    { title: 'Review', detail: 'two independent reviewers challenge the proposal' },
    { title: 'Decide', detail: 'final decisions, glossaries updated' },
    { title: 'Check', detail: 'independent check that the glossaries match the decisions' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const REPORT = '/tmp/claude-0/s/947319725202/scratchpad/terms-now.txt'
const SUBJECTS = 'civpro（民事诉讼法）、conlaw（宪法）、contracts（合同法）、criminal（刑法与刑事诉讼法）、evidence（证据法）、property（不动产法）、torts（侵权法）'

const BASE = `这是一本写给中文读者的加州律师考试（California Bar Exam）教材，共七科：${SUBJECTS}。全书用中文讲解，法律术语第一次出现时写成“中文（English）”。七科由不同的编辑分别写成，同一个英文术语在不同科目、不同章节里的中文译名有不一致的地方。现在要为全书定下统一的译名。

工作目录：${ROOT}
材料：
- 七科的术语表：content/glossary/<科目>.tsv（每行“English<TAB>中文”）。
- 一致性检查报告：${REPORT}（由 node tools/terms.mjs 生成）。它分三部分：各科正文里与本科术语表不一致的译法（附文件名和行号）；术语表以外、在正文里译法不一的术语；“各科术语表之间译法不同的术语”（32 个）。
- 需要看上下文时，用 Grep 和 Read 查 content/<科目>/*.md。

此前已经定下、不再讨论的译名：Privilege Against Self-Incrimination 不自证其罪特权；Specific Performance 特定履行；Recklessness 鲁莽；Original Jurisdiction 初审管辖；Voir Dire 陪审员遴选；Bench Trial 法官审理；Apprehension（assault 的要件）预期。

定译名的原则：
1. 准确第一。译名要与这个术语在美国法里的含义相符，采用中文法学界对英美法术语通行的译法（《元照英美法词典》和主要的中文英美法教材、译著的用法）。
2. 一个英文术语在全书只用一个中文译名。同一个英文词在不同科目里确实指不同的东西时（例如 assault 在侵权法里是威吓、在刑法里是攻击罪；acceptance 在合同法里是承诺、在不动产法里是受领交付），可以各用各的译名，但要写明各自的适用范围。
3. 不与中国法里含义不同的固有术语混淆；中国法里有含义相当的术语的，优先用读者熟悉的那个。
4. 两个译名都说得通时，选全书里已经用得多的那个，减少改动。
5. 只处理译名不一致或者译名有误的术语，不要改动没有争议的条目。`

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
const PROPOSAL = { type: 'object', properties: { decisions: { type: 'array', items: DECISION }, keep: { type: 'array', description: '检查报告里列出、但经核实不需要改的条目及理由', items: { type: 'object', properties: { en: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'reason'] } } }, required: ['decisions', 'keep'] }
const OBJECTIONS = { type: 'object', properties: { objections: { type: 'array', items: { type: 'object', properties: { en: { type: 'string' }, proposed: { type: 'string' }, problem: { type: 'string' }, better: { type: 'string', description: '应当采用的译名' }, severity: { type: 'string', enum: ['high', 'medium', 'low'] } }, required: ['en', 'problem', 'better', 'severity'] } }, missed: { type: 'array', description: '提案没有处理、但应当统一的术语', items: { type: 'object', properties: { en: { type: 'string' }, variants: { type: 'string' }, better: { type: 'string' }, reason: { type: 'string' } }, required: ['en', 'better', 'reason'] } } }, required: ['objections', 'missed'] }
const FINAL = { type: 'object', properties: { decisions: { type: 'array', items: DECISION }, glossaryChanges: { type: 'array', items: { type: 'object', properties: { subject: { type: 'string' }, en: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' } }, required: ['subject', 'en', 'after'] } }, notes: { type: 'string' } }, required: ['decisions', 'glossaryChanges'] }
const CHECK = { type: 'object', properties: { ok: { type: 'boolean' }, fixed: { type: 'array', items: { type: 'string' } }, problems: { type: 'array', items: { type: 'string' } } }, required: ['ok', 'fixed', 'problems'] }

phase('Propose')
const proposal = await agent(`你是这本教材的术语主编，熟悉英美法术语的中文翻译。

${BASE}

你的任务：通读检查报告和七科术语表，为每一个译名不一致的术语提出决定。
- “各科术语表之间译法不同的术语”里的 32 个，每一个都要有决定：统一成一个译名，或者说明它们在不同科目里含义不同、各自保留（写进 senses）。
- 各科正文与术语表不一致的地方：判断是正文该改，还是术语表该改，还是两处说的不是同一个东西（例如把“罪”字去掉的罪名、带“的”字的变体，不算不一致，列入 keep）。
- 术语表以外译法不一的术语：确有两种译法的，定一个。
- 另外自己再找：逐科浏览术语表，把你发现的同一概念在不同科目用了不同中文的条目（检查报告只能发现英文完全相同的条目，英文略有不同的发现不了，例如 Res Judicata 与 Claim Preclusion、Issue Preclusion 与 Collateral Estoppel，Motion to Suppress 等）也提出来。
每一项决定都要看过正文里的实际用法再下结论（用 Grep 查），并给出 find 字符串。只报告，不要修改任何文件。`, { label: 'propose', phase: 'Propose', schema: PROPOSAL })
if (!proposal) throw new Error('no proposal')
log(`提案：${proposal.decisions.length} 项决定，${proposal.keep.length} 项保留`)

phase('Review')
const reviews = await parallel([
  () => agent(`你是一位英美法翻译专家，长期从事美国法著作的中文翻译和审校。

${BASE}

术语主编就全书的译名统一提出了下面的提案。请逐项审查，找出译名不准确、不通行或者处理不当的决定。假定其中有错误。重点看：
- 译名是否符合这个术语在美国法里的含义，是否是中文英美法文献里通行的译法；
- 该分含义的是否分了，不该分的是否硬分了；
- deprecated 和 find 是否写全了（用 Grep 在 content/ 下核实还有没有别的写法），find 字符串会不会误伤普通词语；
- 提案漏掉的、应当统一的术语（写进 missed）。
没有问题的决定不要报告。只报告，不要修改任何文件。

提案（JSON）：
${JSON.stringify(proposal, null, 1)}`, { label: 'review:translation', phase: 'Review', schema: OBJECTIONS }),
  () => agent(`你是一位在中国受过法学教育、又在美国读过 J.D. 并通过加州律师考试的律师，现在帮这本教材把关。你代表读者：以中文为母语、熟悉中国法术语的考生。

${BASE}

术语主编就全书的译名统一提出了下面的提案。请逐项审查，假定其中有不妥之处。重点看：
- 读者会不会因为译名与中国法的固有术语相同而误解（例如把美国法的概念套上中国法里含义不同的词），或者反过来，放着读者熟悉、含义相当的中国法术语不用；
- 同一个概念在七科里是否真的统一了：读者从一科读到另一科，会不会以为是两个不同的概念；
- 译名是否简洁、好记、适合在正文里反复出现；
- 定下来的译名与“此前已经定下”的译名和各科术语表里相邻的术语是否协调（例如 自卫 / 保护他人 / 保护财产 是否成套）；
- 提案漏掉的、应当统一的术语（写进 missed）。可以用 Grep 在 content/ 下查实际用法。
没有问题的决定不要报告。只报告，不要修改任何文件。

提案（JSON）：
${JSON.stringify(proposal, null, 1)}`, { label: 'review:reader', phase: 'Review', schema: OBJECTIONS }),
])
const objections = reviews.filter(Boolean)
log(`审查意见：${objections.map((o) => o.objections.length + '+' + o.missed.length).join('、')}`)

phase('Decide')
const final = await agent(`你是这本教材的总编，负责对全书术语译名作最后决定。

${BASE}

术语主编的提案和两位审稿人（一位英美法翻译专家，一位代表读者的中美双重背景律师）的意见如下。请你：
1. 逐项作出最后决定。审稿人有异议的，自己查证后取舍（看正文的实际用法，必要时核对术语的含义），在 reason 里写明；两位审稿人提出的遗漏术语，成立的也纳入。
2. 按最后决定修改七科的术语表 content/glossary/<科目>.tsv：每个术语一行，“English<TAB>中文”；同一英文词在本科里有两种含义的，中文栏写“译名一；译名二”。只改与决定有关的行，不要改动别的行，不要调整顺序，文件开头的注释行保留。需要新增条目的可以新增（按字母顺序插入）。
3. 不要修改 content/ 下的任何正文文件（.md），正文由各章的编辑按你的决定修改。
4. 返回最后的决定清单（每项都要有 find 字符串，用 Grep 核实它们在正文里确实能查到、而且不会误伤普通词语），以及你对术语表所作的每一处修改。

提案（JSON）：
${JSON.stringify(proposal, null, 1)}

审稿意见（JSON）：
${JSON.stringify(objections, null, 1)}`, { label: 'decide', phase: 'Decide', schema: FINAL })
if (!final) throw new Error('no final decision')
log(`最后决定：${final.decisions.length} 项；术语表改动 ${final.glossaryChanges.length} 处`)

phase('Check')
const check = await agent(`你是一位细心的校对。一本中文的加州律师考试教材刚刚统一了全书的术语译名，七科的术语表（${ROOT}/content/glossary/<科目>.tsv，每行“English<TAB>中文”）已经按下面的决定清单修改。请核对：
1. 每一项决定是否都已正确写进相关科目的术语表（译名一致，没有漏改的科目）。
2. 术语表的格式是否完好：每行恰好一个制表符，没有空行、重复的英文条目或者被误删的行（运行 git -C ${ROOT} diff --stat -- content/glossary 和 git -C ${ROOT} diff -- content/glossary 查看全部改动，确认只改了与决定有关的行）。
3. 在 ${ROOT} 下运行 node tools/terms.mjs > /dev/null; echo $? 确认工具能正常读取术语表。
发现问题直接改正术语表（只改术语表，不改正文），并在 fixed 里逐条写明；改不了的写进 problems。

决定清单（JSON）：
${JSON.stringify(final.decisions, null, 1)}`, { label: 'check', phase: 'Check', schema: CHECK })

return { decisions: final.decisions, glossaryChanges: final.glossaryChanges, notes: final.notes || '', kept: proposal.keep, check }
