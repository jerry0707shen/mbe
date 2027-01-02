export const meta = {
  name: 'unify-units',
  description: 'Final pass over finished units of the bar notes: apply cross-file corrections and the unified terminology, then confirm every change',
  phases: [
    { title: 'Apply', detail: 'one editor per file applies the listed corrections' },
    { title: 'Confirm', detail: 'independent check of every change against the last commit' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = /*ARGS*/{}
const units = /*UNITS*/[]
const S = cfg.subject
const DIFF = (name) => (cfg.base ? `diff -u ${cfg.base}/${name}.md content/${S}/${name}.md` : `git diff -- content/${S}/${name}.md`)
const DIFFNOTE = cfg.base ? '前一个文件是这一步开始之前的版本；不要用 git diff，检查点提交会使它看不到改动' : '相对于上一次提交'
const NAME = cfg.subjectName
const FIGS = '/tmp/claude-0/s/947319725202/scratchpad/figs'
const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 、/rules/frcrmp/rule_11 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。下载的网页、自己写的脚本和临时文件一律放在你自己新建的目录里（mktemp -d -p /tmp/claude-0/s/947319725202/scratchpad），不要往那个目录下已有的子目录（lii、dl、scripts、bin、work 等）里写，也不要改动里面的文件：别的编辑正在用。`

const APPLY = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    applied: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, what: { type: 'string', description: '改了哪里：行号、原文、改后' } }, required: ['item', 'what'] } },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'applied', 'rejected'],
}
const CONFIRM = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '检查通过，且每一处改动都正确' },
    fixed: { type: 'array', items: { type: 'string' }, description: '你改正的问题' },
    problems: { type: 'array', items: { type: 'string' }, description: '你没能解决的问题' },
  },
  required: ['ok', 'fixed', 'problems'],
}

const head = (u) => {
  const file = `content/${S}/${u.name}.md`
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + ' --en2'
  const figs = `node tools/figshots.mjs ${S} ${u.name} --out ${FIGS}/${S}/${u.name}`
  return { file, check, figs }
}
log(`${units.length} 个文件：${units.map((u) => u.name + '(' + u.items.length + ')').join(' ')}`)

const results = await pipeline(
  units,
  async (u) => {
    const h = head(u)
    const r = await agent(`你是一本中文的加州律师考试教材「${NAME}」的统稿编辑。文件 ${h.file} 已经定稿：中文经过多轮审校，英文已经补全并审过。全书统稿时发现它还需要下面这些小的修改，请逐条处理。

工作目录：${ROOT}
先读 content/AUTHORING.md 和 content/ENGLISH2.md（编写规范），再通读 ${h.file}。术语表是 content/glossary/${S}.tsv。

这本书按读者的要求改过两件事，修改和提意见时都要守住。第一，英文句只写在规则框里（每个规则框一句，以 > 开头）；正文、例题、易错点、加州框、注里都没有单独成段的英文，术语的英文写在中文后面的括号里；不要在规则框以外添加以 > 开头的行，也不要把“正文里没有英文句”当作缺点。第二，全书刚做过一轮精简，删掉了重复和次要的内容；不要把内容加回来，不要扩写：更正用替换，确实缺了规则才补，一两句写完。另外，列表项或段落开头的小标题写成 __车主__。任何人经车主许可……（双下划线只包住小标题，句号或冒号在外面），同一个列表要么每项都有，要么都没有；改到这类句子时保持这种写法。

修改清单分四类：
- other：别的章节的编辑在修改自己那一章时指出，本文件有一处应当相应修改（两章的说法矛盾、交叉引用指错了地方、同一规则的数字不一致等）。
- decision：全书术语译名统一的决定。本文件里还在用旧译名的地方要改成统一的译名。
- term：检查工具发现的“中文（English）”与术语表不一致的地方。
- note：统稿人另外指出的问题。

处理规则：
- 清单里的行号和引用的原句出自精简之前的版本：行号多半已经变了，用原句里的关键词在文件里找。那句话如果在精简时已经删掉、文件里不再讲这件事，这一条就不用处理，在报告的不采纳里写“原句已删”；规则还在、只是措辞变了的，按意思改。
- other 一类的意见是各章编辑各自提的，提的时候全书的译名决定可能还没有作出。两者抵触的（例如有人建议把刑事案件的“证据开示”改成“发现”，而译名决定是民事用“发现程序”、刑事用“证据开示”），以 decision 一类的译名决定为准；清单里没有对应的 decision 的，查 content/glossary/ 下本科的术语表。
- 每一条先核实。涉及法律对错的，判断哪一种说法正确，必要时核对原始资料，不要照单全收。${NET} 涉及术语的，看上下文是不是同一个法律概念：是，就改成统一的译名；是作普通词语使用，或者有意换一种说法解释这个术语，就不改。
- 成立的就改，并且改全：同一处涉及的规则框中英文、正文、例题、易错点、图表、表格一起改，前后一致。术语第一次出现处仍写成“**译名**（English）”。
- 改动要小。只改与清单有关的句子，不重写段落，不调整结构，不删减任何法律内容，不改动与清单无关的地方。
- 不成立的不改，在报告里写明理由。拿不准的法律问题写进 open_questions，不要猜。
- 改完运行：${h.check}
  必须没有错误。
- 改过图或表的，运行：${h.figs}
  然后用 Read 打开改过的图表的截图（NN-desk.png、NN-phone.png），确认文字没有被截断、挤成一团或者变得更难读。
- 只修改这一个文件，不要修改术语表，不要运行 tools/build.mjs。

修改清单（JSON）：
${JSON.stringify(u.items, null, 1)}`, { label: `apply ${S}/${u.name}`, phase: 'Apply', schema: APPLY })
    if (!r) throw new Error(`apply failed: ${u.name}`)
    return r
  },
  async (prev, u) => {
    const h = head(u)
    if (!prev.applied.length) return { unit: `${S}/${u.name}`, apply: prev, confirm: 'nothing changed' }
    const c = await agent(`你是一位严格的审稿人。中文的加州律师考试教材「${NAME}」的文件 ${h.file} 在统稿阶段刚作了一批小的修改（术语译名统一、与别的章节对齐的更正）。请逐处核对这些改动，发现问题直接改正。

工作目录：${ROOT}
1. 运行 ${DIFF(u.name)} 查看全部改动（${DIFFNOTE}）。
2. 逐处判断：
   - 这处改动是否对应下面处理报告里的某一条，有没有超出清单的改动（删掉了内容、重写了段落）。超出的按 git 里的原文恢复。
   - 改得对不对：法律上是否正确（必要时核对原始资料）；术语是否确实是同一概念、有没有把普通词语当作术语替换；改后的中文句子是否通顺；对应的英文是否仍与中文说同一件事；同一规则在规则框、正文、图表里是否仍然一致。
   - 处理报告里“不采纳”的条目，理由是否成立；不成立的由你来改。
3. 运行：${h.check}
   必须没有错误。
4. 改动涉及图或表的，运行：${h.figs}
   用 Read 打开相应的截图确认显示正常。
只修改这一个文件，不要修改术语表，不要运行 tools/build.mjs。${NET}

修改清单（JSON）：
${JSON.stringify(u.items, null, 1)}

编辑的处理报告（JSON）：
${JSON.stringify(prev, null, 1)}`, { label: `confirm ${S}/${u.name}`, phase: 'Confirm', schema: CONFIRM })
    if (!c) log(`${S}/${u.name}：统稿改动的核对没有返回结果`)
    return { unit: `${S}/${u.name}`, apply: prev, confirm: c }
  },
)
const done = results.filter(Boolean)
const failed = units.filter((u, k) => !results[k]).map((u) => u.name)
if (failed.length) log(`没有完成：${failed.join(' ')}`)
return {
  subject: S, files: units.length, completed: done.length, failed,
  notOk: done.filter((r) => r.confirm !== 'nothing changed' && (!r.confirm || !r.confirm.ok)).map((r) => r.unit),
  results: done,
}
