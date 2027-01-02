export const meta = {
  name: 'accept-chapters',
  description: 'Final acceptance reading of one subject of the bar notes, chapter by chapter: a bar candidate and a copy editor each read the whole chapter, one editor per file applies what they found, and every change is checked independently against the last commit',
  phases: [
    { title: 'Read', detail: 'two independent readers per chapter: a bar candidate and a copy editor' },
    { title: 'Fix', detail: 'one editor per file applies the findings that hold' },
    { title: 'Check', detail: 'independent check of every change against the last commit' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = /*ARGS*/{}
const chapters = /*CHAPTERS*/[]
const S = cfg.subject
const DIFF = (name) => (cfg.base ? `diff -u ${cfg.base}/${name}.md content/${S}/${name}.md` : `git diff -- content/${S}/${name}.md`)
const DIFFNOTE = cfg.base ? '前一个文件是这一步开始之前的版本；不要用 git diff，检查点提交会使它看不到改动' : '相对于上一次提交'
const NAME = cfg.subjectName
const FIGS = '/tmp/claude-0/s/947319725202/scratchpad/figs'
const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则及咨询委员会注释 /rules/fre/rule_803 、/rules/frcp/rule_12 、/rules/frcrmp/rule_11 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。下载的网页、自己写的脚本和临时文件一律放在你自己新建的目录里（mktemp -d -p /tmp/claude-0/s/947319725202/scratchpad），不要往那个目录下已有的子目录（lii、dl、scripts、bin、work 等）里写，也不要改动里面的文件：别的编辑正在用。`

const FINDINGS = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          file: { type: 'string', description: '文件名，如 A-2' },
          line: { type: 'integer' },
          kind: { type: 'string', description: '问题的类别，用下面清单里的名称' },
          quote: { type: 'string', description: '有问题的原文，照抄一小段，便于定位' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '可以直接采用的改法；删并重复的，写明删哪一处、留哪一处' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['file', 'quote', 'problem', 'fix', 'severity'],
      },
    },
    impression: { type: 'string', description: '两三句话：这一章读下来的总体印象，最主要的毛病是什么' },
    ready: { type: 'boolean', description: '不作修改就可以交给读者用' },
  },
  required: ['findings', 'impression', 'ready'],
}
const FIX = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    handled: { type: 'array', items: { type: 'object', properties: { n: { type: 'integer', description: '意见的序号' }, result: { type: 'string', enum: ['采纳', '部分采纳', '不采纳'] }, note: { type: 'string', description: '怎么改的，或者不采纳的理由' } }, required: ['n', 'result'] } },
    other_files: { type: 'array', items: { type: 'object', properties: { file: { type: 'string' }, what: { type: 'string' } }, required: ['file', 'what'] }, description: '需要在别的文件里改的地方（你不要去改）' },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'handled'],
}
const CHECK = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '检查通过，每一处改动都正确，没有丢内容' },
    fixed: { type: 'array', items: { type: 'string' }, description: '你改正的问题' },
    problems: { type: 'array', items: { type: 'string' }, description: '你没能解决的问题' },
  },
  required: ['ok', 'fixed', 'problems'],
}

const fileOf = (name) => `content/${S}/${name}.md`
const cmds = (f) => ({
  check: `node tools/check.mjs ${fileOf(f.name)}` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '') + ' --en2',
  figs: `node tools/figshots.mjs ${S} ${f.name} --out ${FIGS}/${S}/${f.name}`,
})
const fileList = (c) => c.files.map((f, k) => `${k + 1}. ${fileOf(f.name)}${f.codes.length ? '（' + f.codes[0] + (f.codes.length > 1 ? ' 至 ' + f.codes[f.codes.length - 1] : '') + '）' : ''}`).join('\n')
const what = (c) => c.key === '0' ? `「科目导读」` : c.kind === 'appendix' ? `附录「${c.title}」` : `第 ${c.code} 章「${c.title}」`
const HOWTO = `每个问题写明：文件名（如 A-2）、行号、原文（照抄一小段）、问题是什么、建议怎么改。改法要具体到可以直接采用；删并重复的，写明删哪一处、留哪一处。严重程度：high 是会让读者学错、答错题的；medium 是读者会卡住、要反复读才明白，或者明显不像教科书的；low 是小毛病。不要为了凑数报告问题，也不要因为稿子已经改过多轮就放过问题。
只读不改：不要修改任何文件，不要运行 tools/build.mjs。`

const studentPrompt = (c) => `你是一位准备加州律师考试（California Bar Exam）的中文考生：在中国受过法学训练，英文能读法条和判例，没有系统学过美国法的这一科。有人给你一本中文教材「${NAME}」，说只用这一本书就够了，不需要别的资料。请把${what(c)}当作第一次学，从头到尾认真读完，然后如实指出：它哪里还不能让你只靠这一本书学会这部分内容。

工作目录：${ROOT}
这部分由下面 ${c.files.length} 个文件按顺序组成，请按顺序通读，不要跳读：
${fileList(c)}
先读 content/AUTHORING.md 的第一节和第二节，了解这本书的体例（规则框、例题、易错点、加州框、图表各是做什么用的）。全科的章节编号和标题在 content/outline/${S}.txt；读到“见某节”的引用而需要确认那一节讲了什么，可以打开相应文件查看。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。

要找的问题（kind 用引号里的名称）：
1. “读不懂”：术语没有解释就用了，或者解释在后面才出现；推理跳了步；一句话有两种读法；代词或“前者”“后者”指谁不清楚；例题的事实不足以推出它的结论。
2. “不一致”：同一条规则在规则框、正文、图、表、例题、易错点里说法不一样（要件的个数、期限和数字、谁负证明责任、是多数规则还是少数规则）；不同的节或不同的文件互相矛盾；例题的结论与前面讲的规则对不上；图表里的内容与正文对不上。
3. “顺序”：内容放错了节或小标题；先用后讲；同一个问题拆在两处讲而互不指引；小标题下面的内容与标题不符；一节之内的顺序影响理解。
4. “重复”：同一条规则、同一个例子在这部分讲了两遍以上而没有增加新内容，跨文件的重复尤其要找。
5. “不会用”：读完某一节仍然不知道遇到题目从哪一步开始分析；列了要件却没有说每个要件怎么判断；只有结论没有理由；重要的规则没有例题；加州规则与联邦规则（或多数规则）的差别没有讲清楚到底差在哪里、论述题里该怎么写。
6. “英文”：规则框里的英文规则句与它上面的中文不是一个意思，只说了规则的一半（中文里的条件、例外、数字，英文里没有），或者读起来不像法律英语；答题要用的英文术语没有给出。
8. “缺规则框”：这本书只在规则框里给英文规则句。一项独立的诉因、罪名、抗辩、制度或检验标准（论述题里会单独成为一个争点的）如果只是某一节里的一个小标题，没有自己的规则框，考生就没有可以背的英文规则。把这样的地方指出来，写明建议的小节标题和规则框的内容。只报真正独立、值得单独背一条英文规则的，不要把每个小标题都报上来。
7. “存疑”：你认为某条规则讲错了。要写明你依据什么认为它错；能在 www.law.cornell.edu 核对的先核对。${NET}

不要找的问题：格式、标点和排版；这一科的考试大纲里有而本书没有覆盖的考点（另有人对照大纲查过）。

${HOWTO}`

const editorPrompt = (c) => `你是一家法律出版社的资深文字编辑，负责中文的加州律师考试教材「${NAME}」付印之前的最后一遍通读。这本书的前身被读者批评为“太乱，AI 味太重，层级不清”；现在的稿子经过了多轮改写和审校。请把${what(c)}从头到尾读完，找出仍然不像一本编辑过的法学教科书的地方。

工作目录：${ROOT}
这部分由下面 ${c.files.length} 个文件按顺序组成，请按顺序通读，不要跳读：
${fileList(c)}
先读 content/AUTHORING.md 全文和 content/ENGLISH2.md（编写规范），再读各文件。术语表是 content/glossary/${S}.tsv。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。

要找的问题（kind 用引号里的名称）：
1. “机器腔”：套话和过渡语；“不是……而是……”“不仅……更……”一类为了显得有力而设的句式；硬凑成三项的排比；段落结尾加一句总结或升华；空泛的形容（“至关重要”“核心在于”“关键是”）；对读者喊话；口号式的小标题；同一个意思换着说法再说一遍。
2. “重复”：同一条规则先在规则框，再在正文、图注、例题分析、易错点里各说一遍。指出哪几处可以删或并，留哪一处。易错点只是把正文的规则再抄一遍，没有指出“错在哪里、为什么错”的，指出来。
3. “框太多”：提示框（补充、易错点、加州）里的内容其实是正文的一部分，放进框里反而打断阅读；连着几个框挨在一起，中间没有正文；同一个要点举了三四个几乎一样的例题。给出处理办法：并入正文、合并或者删去其中哪一个。
4. “病句”：语序是英文的；一句话套了四五层修饰；主语不明；搭配不当；同一个概念用了两个译名。
5. “层级”：小标题不是名词短语；小标题下只有一两句话；层级跳跃；列表各项长短悬殊或者不平行；表格的单元格里塞了整段话；两个以上的对象在几个维度上的比较写成了长段落而没有用表格。
6. “英文”：规则框里的英文规则句有语法错误、不地道、夹了中文标点，或者与中文不对应；同一个术语的英文前后不一致。
7. “规范”：编写规范第一节列出的其他问题（禁用的说法、用箭头和符号代替句子、加粗过多、“我们”“你”、提到“旧笔记”“本题”）。

不要找的问题：法律内容是否准确、是否完整（另有人负责）。不要建议删减规则、例外、数字、判例和加州规则；你可以建议把重复的内容并到一处，但并后不能少信息。

${HOWTO}`

const fixPrompt = (c, f, list) => {
  const k = cmds(f)
  return `你是中文的加州律师考试教材「${NAME}」的责任编辑。${what(c)}付印前由两位读者各通读了一遍：一位是准备考试的考生，一位是文字编辑。下面是他们就文件 ${fileOf(f.name)} 提出的 ${list.length} 条意见，请逐条处理。

工作目录：${ROOT}
先读 content/AUTHORING.md 和 content/ENGLISH2.md（编写规范），再通读 ${fileOf(f.name)}。${c.files.length > 1 ? `这一章还有别的文件（${c.files.filter((x) => x.name !== f.name).map((x) => fileOf(x.name)).join('、')}），意见涉及跨文件的重复或矛盾时打开对照，但只修改 ${fileOf(f.name)}。` : ''}术语表是 content/glossary/${S}.tsv。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。

处理规则：
- 每一条先核实：到原文的位置看一看，意见说的情况是否属实。两位读者的意见可能重复，也可能互相冲突；冲突时以“读者学得会、学得准”为先。
- 成立的就改。涉及法律内容的（“不一致”“存疑”），先判断哪一种说法正确，能核对的核对原文，再把规则框的中英文、正文、例题、易错点、图和表里相应的地方改一致。${NET}
- 删并重复时，保留讲得最完整的一处，并确认被删的那一处里的每一点信息（要件、例外、数字、判例、加州规则）在保留的地方都有；没有的先补进去再删。不得因为“重复”删掉例题里不同的事实情形。
- 把提示框并入正文时，内容一句不少，只去掉框。
- 改动限于意见涉及的地方。不重写没有被提到的段落，不调整全章结构，不删减法律内容，不改动节和小节的编号。
- 唯一的例外是“缺规则框”一类的意见：成立的，把那一部分改成所在节之下的一个带编号的小节（格式与本文件现有的小节相同，如“### A.3(a) 恶意控告 | Malicious Prosecution”；本节还没有小节的从 (a) 编起，已有的接着往后编），标题下面紧跟一个 :::rule 规则框（中文规则，加一行 “> ” 开头的英文规则，一到两句，写法见 content/ENGLISH2.md），原有的内容移到这个小节里，别的节和小节的编号不动。运行检查时把新编号加进 --codes；检查提示“新增了原大纲没有的编号”是预期的。在报告的 other_files 里写一条“outline：新增小节 X”，统稿时同步大纲。
- 意见不成立、改了反而更差，或者超出一个文件的范围的，不改，写明理由。需要在别的文件里改的，写进 other_files。
- 改完通读一遍改过的地方，确认前后衔接自然。
- 运行：${k.check}
  必须没有错误。
- 改过图或表的，运行：${k.figs}
  然后用 Read 打开改过的图表的截图（NN-desk.png、NN-phone.png），确认文字没有被截断、挤在一起。
- 只修改这一个文件，不要修改术语表，不要运行 tools/build.mjs。

两位读者的意见（JSON，n 是序号，by 是提出人：student 考生，editor 文字编辑）：
${JSON.stringify(list, null, 1)}`
}

const checkPrompt = (c, f, list, fix) => {
  const k = cmds(f)
  return `你是一位严格的审稿人。中文的加州律师考试教材「${NAME}」的文件 ${fileOf(f.name)} 在付印前的最后一遍通读之后，刚由责任编辑按两位读者的意见作了修改。请逐处核对这些改动，发现问题直接改正。

工作目录：${ROOT}
先读 content/AUTHORING.md 和 content/ENGLISH2.md。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。
1. 运行 ${DIFF(f.name)} 查看全部改动（${DIFFNOTE}）。
2. 逐处判断：
   - 有没有丢内容：被删掉的每一句，里面的要件、例外、数字、期限、判例、加州规则、例题的事实情形，是否在本文件别处（或者同一章的另一个文件里，编辑的说明中应当写明）仍然有。丢了的，按 git 里的原文恢复或者补回去。
   - 改得对不对：法律上是否正确（涉及规则内容的改动，能核对的自己核对原文，不要只看编辑的说明）；改后的中文是否通顺、是否更清楚；对应的英文是否仍与中文说同一件事；同一规则在规则框、正文、图表、例题里是否仍然一致。
   - 有没有超出意见范围的改动（重写了没有被提到的段落，改了编号，动了结构）。超出而且没有必要的，恢复原文。
   - 编辑“不采纳”的条目，理由是否成立；不成立而且问题属实的，由你来改。标为 high 的意见要逐条确认已经解决。
3. 运行：${k.check}
   必须没有错误。
4. 改动涉及图或表的，运行：${k.figs}
   用 Read 打开相应的截图确认显示正常。
只修改这一个文件，不要修改术语表，不要运行 tools/build.mjs。${NET}

两位读者的意见（JSON）：
${JSON.stringify(list, null, 1)}

编辑的处理报告（JSON）：
${JSON.stringify(fix, null, 1)}`
}

log(`${chapters.length} 章：${chapters.map((c) => c.code + '(' + c.files.length + ')').join(' ')}`)

const results = await pipeline(
  chapters,
  async (c) => {
    const [st, ed] = await parallel([
      () => agent(studentPrompt(c), { label: `student ${S}/${c.code}`, phase: 'Read', schema: FINDINGS }),
      () => agent(editorPrompt(c), { label: `editor ${S}/${c.code}`, phase: 'Read', schema: FINDINGS }),
    ])
    if (!st && !ed) throw new Error(`no reader finished: ${c.code}`)
    const lost = [!st && '考生', !ed && '文字编辑'].filter(Boolean)
    if (lost.length) log(`${S}/${c.code}：${lost.join('、')}的通读没有返回结果`)
    const names = c.files.map((f) => f.name)
    const norm = (x) => { const m = String(x || '').match(/([A-Z0-9]+-\d+)/); return m && names.includes(m[1]) ? m[1] : names.length === 1 ? names[0] : null }
    const all = [...(st ? st.findings.map((x) => ({ ...x, by: 'student' })) : []), ...(ed ? ed.findings.map((x) => ({ ...x, by: 'editor' })) : [])]
    const stray = all.filter((x) => !norm(x.file))
    return { student: st, editor: ed, lost, all: all.filter((x) => norm(x.file)).map((x) => ({ ...x, file: norm(x.file) })), stray }
  },
  async (read, c) => {
    const perFile = await parallel(c.files.map((f) => async () => {
      const list = read.all.filter((x) => x.file === f.name).map((x, k) => ({ n: k + 1, by: x.by, line: x.line, kind: x.kind, severity: x.severity, quote: x.quote, problem: x.problem, fix: x.fix }))
      if (!list.length) return { file: f.name, findings: 0, fix: null, check: 'no findings' }
      const fix = await agent(fixPrompt(c, f, list), { label: `fix ${S}/${f.name}`, phase: 'Fix', schema: FIX })
      if (!fix) { log(`${S}/${f.name}：按通读意见修改的一步没有完成，${list.length} 条意见没有处理`); return { file: f.name, findings: list.length, high: list.filter((x) => x.severity === 'high').length, fix: null, check: null, list } }
      const check = await agent(checkPrompt(c, f, list, fix), { label: `check ${S}/${f.name}`, phase: 'Check', schema: CHECK })
      if (!check) log(`${S}/${f.name}：改动的核对没有返回结果`)
      return { file: f.name, findings: list.length, high: list.filter((x) => x.severity === 'high').length, fix, check }
    }))
    return {
      chapter: c.code, files: perFile.filter(Boolean),
      lost: read.lost, stray: read.stray,
      ready: { student: read.student ? read.student.ready : null, editor: read.editor ? read.editor.ready : null },
      impression: { student: read.student ? read.student.impression : '', editor: read.editor ? read.editor.impression : '' },
      counts: { high: read.all.filter((x) => x.severity === 'high').length, medium: read.all.filter((x) => x.severity === 'medium').length, low: read.all.filter((x) => x.severity === 'low').length },
    }
  },
)
const done = results.filter(Boolean)
const failed = chapters.filter((c, k) => !results[k]).map((c) => c.code)
if (failed.length) log(`没有完成：${failed.join(' ')}`)
const files = done.flatMap((r) => r.files)
return {
  subject: S, chapters: chapters.length, completed: done.length, failed,
  readersLost: done.filter((r) => r.lost.length).map((r) => `${r.chapter}:${r.lost.join('+')}`),
  findings: done.reduce((a, r) => ({ high: a.high + r.counts.high, medium: a.medium + r.counts.medium, low: a.low + r.counts.low }), { high: 0, medium: 0, low: 0 }),
  unfixed: files.filter((f) => f.findings && !f.fix).map((f) => f.file),
  unchecked: files.filter((f) => f.fix && !f.check).map((f) => f.file),
  notOk: files.filter((f) => f.check && f.check !== 'no findings' && !f.check.ok).map((f) => f.file),
  other_files: files.flatMap((f) => ((f.fix && f.fix.other_files) || []).map((o) => ({ from: f.file, file: o.file, what: o.what }))),
  stray: done.flatMap((r) => r.stray.map((x) => ({ chapter: r.chapter, ...x }))),
  results: done,
}
