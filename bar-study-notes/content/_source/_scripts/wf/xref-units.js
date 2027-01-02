export const meta = {
  name: 'xref-units',
  description: 'After condensation of one subject of the bar notes: trace every rule that now relies on another section, confirm the other section still states it in full, restore what fell through, then confirm the restorations independently',
  phases: [
    { title: 'Trace', detail: 'one editor per file opens every section the file now relies on and restores what fell through' },
    { title: 'Confirm', detail: 'independent check of each restoration against the version before condensation' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const CDIR = '/tmp/claude-0/s/947319725202/scratchpad/condense'
const DEPS = `${CDIR}/deps`
const cfg = /*ARGS*/{}
const units = /*UNITS*/[]
const S = cfg.subject
const DIFF = (name) => (cfg.base ? `diff -u ${cfg.base}/${name}.md content/${S}/${name}.md` : `git diff -- content/${S}/${name}.md`)
const DIFFNOTE = cfg.base ? '前一个文件是这一步开始之前的版本；不要用 git diff，检查点提交会使它看不到改动' : '相对于上一次提交'
const NAME = cfg.subjectName
const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）。其他网站在这个环境里都打不开，不要尝试。自己写的脚本和临时文件一律放在你自己新建的目录里（mktemp -d -p /tmp/claude-0/s/947319725202/scratchpad），不要往那个目录下已有的子目录里写，也不要改动里面的文件：别的编辑正在用。`

const TRACE = {
  type: 'object',
  properties: {
    deferrals: { type: 'number', description: '本文件依赖别处的内容共几处' },
    complete: { type: 'number', description: '其中对方讲全了、不用动的几处' },
    restored: { type: 'array', items: { type: 'object', properties: { where: { type: 'string', description: '本文件里的位置：节号、小标题' }, target: { type: 'string', description: '原来指望的对方的节，如 contracts:B.4' }, what: { type: 'string', description: '补回的内容' } }, required: ['where', 'target', 'what'] } },
    fixedRefs: { type: 'array', items: { type: 'string' }, description: '改正的交叉引用：原来的写法 → 现在的写法，加理由' },
    targetNotes: { type: 'array', items: { type: 'object', properties: { file: { type: 'string', description: '对方文件，如 B-4 或 criminal/C-1' }, note: { type: 'string' } }, required: ['file', 'note'] }, description: '需要对方文件的编辑处理的事（对方那一节有错、两处说法矛盾等）；本文件里已经补回的不用写' },
    open: { type: 'array', items: { type: 'string' } },
    checkPassed: { type: 'boolean' },
  },
  required: ['deferrals', 'complete', 'restored', 'checkPassed'],
}
const CONFIRM = {
  type: 'object',
  properties: {
    ok: { type: 'boolean', description: '检查通过，且每一处补回都正确、必要、没有多写' },
    fixed: { type: 'array', items: { type: 'string' } },
    problems: { type: 'array', items: { type: 'string' } },
  },
  required: ['ok', 'fixed', 'problems'],
}

const head = (u) => {
  const file = `content/${S}/${u.name}.md`
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + ' --en2'
  const backup = `${CDIR}/${S}/${u.name}.before.md`
  const full = `${CDIR}/${S}/${u.name}.full.md`
  const inv = `${CDIR}/${S}/${u.name}.inv.md`
  const dep = `${DEPS}/${S}__${u.name}.tsv`
  const keys = (u.codes.length ? u.codes : [u.code]).map((c) => `${S}:${c}`)
  const grep = `grep -rn -F ${keys.map((k) => `-e "${k}"`).join(' ')} ${DEPS}/ 2>/dev/null`
  return { file, check, backup, full, inv, dep, grep }
}
const INTRO = `这是一本写给中文读者的加州律师考试（California Bar Exam）教材，共七科，读者把它当唯一的教材。全书刚做完一轮精简：约 317 万字压到约 200 万字，要求是一条规则都不丢。精简的办法之一：同一条规则在几个文件里都讲的，只在一处（主讲位置）讲全，别处留一句结论加交叉引用 [[编号]]；别处已有一张更完整的图表的，删去这里的一张。各文件是分头、同时压缩的，所以可能两头落空：甲文件以为乙文件讲全了，只留了一句；乙文件压缩时又以为甲文件讲全了，也删了。

工作目录：${ROOT}（下面的路径都相对于它）。编写规范：content/AUTHORING.md。全书的格式：英文句只写在规则框里（每个规则框一句，以 > 开头），正文里没有单独成段的英文；列表项或段落开头的小标题写成 __名称__。（双下划线只包住名称）。`

log(`${S}: ${units.length} 个文件`)
const results = await pipeline(
  units,
  async (u) => {
    const h = head(u)
    const r = await agent(`${INTRO}

你是「${NAME}」的统稿编辑。任务：在 ${h.file} 里把“两头落空”的内容找出来，补上。

材料：
- 现稿：${h.file}
- 压缩前的版本：${h.backup}（${u.condensed ? '存在' : '这个文件没有压缩过，没有备份：只做下面的第 3、4 步'}）。更早、带英文讲解的长版本在 ${h.full}（不一定有）。
- 压缩前写的“必须保留的内容清单”：${h.inv}（其中注明“别处主讲”、只需留一句加引用的条目，以及第 5 部分里“与其他文件重复的内容”）。
- 依赖记录：${h.dep}（不一定有：压缩这个文件的编辑登记的、靠别的文件保留的内容，每行是“对方的节、依赖的内容、本文件留下的写法”）。别的文件登记的对本文件的依赖用这个命令查：${h.grep}

步骤：
1. 列出本文件现在依赖别处的每一处内容：(a) 清单里注明别处主讲的条目；(b) 用 diff ${h.backup} ${h.file} 对照：压缩前在本文件讲全、现稿只剩一句结论或一个 [[编号]] 的规则；(c) 因为“别处有一张更完整的”而删去的图和表（diff 里整块删掉的 \`\`\`diagram 和表格）；(d) 依赖记录里的各行。
2. 逐处打开对方那一节的现稿，判断这条规则在对方那里是否讲全：条件、例外、数字、期限、条文号、案名、限定词都在；被删的图表在对方那里确实有一张表达同样内容的。同科的节在 content/${S}/ 下，用 Grep 找标题行（“## 编号 ”或“### 编号 ”开头）确定在哪个文件；写作 [[科目:编号]] 的在 content/<科目>/ 下。只读对方文件，不要改。
3. 检查现稿里的每一个 [[编号]]：编号存在（能找到以这个编号开头的 # 、## 或 ### 标题；章的编号如 [[B]] 对应 “# B ”）；引用它的那句话说对方讲了什么，对方确实讲了（例如“细节见 [[B.2(f)]]”，B.2(f) 里要有这些细节）。
4. 查别的文件对本文件的依赖（上面的 grep 命令）：每一行说的内容，本文件都要完整保留着；缺的按压缩前的版本补回。
5. 处理：
   - 对方讲全了：不用动。
   - 对方没有，或者不完整：在本文件里按压缩前的版本把这条规则补全，放回原来的位置，保留指向对方的引用。写到必要的长度，通常一两句；是图表的，把删去的图表恢复（连同图前引出它的一句话）。不补例题和背景，不借机扩写，不改动没有问题的地方。
   - 引用的编号不存在或者指错了地方：改成正确的编号；没有合适的目标，就去掉引用，把必要的内容写在本文件。
   - 对方那一节有错，或者两处的说法矛盾：不要改对方的文件，写进报告的 targetNotes。判断哪一种说法正确时可以查原始资料。${NET}
6. 运行：${h.check}　必须没有错误。

只修改 ${h.file} 这一个文件。不要运行 tools/build.mjs，不要提交。

按要求的结构回复：依赖别处的内容共几处；对方讲全了的几处；补回的（本文件的位置、原来指望的对方的节、补回的内容）；改正的引用；需要对方文件的编辑处理的事；没能解决的问题；检查是否通过。`, { label: `trace ${S}/${u.name}`, phase: 'Trace', schema: TRACE })
    if (!r) throw new Error(`trace failed: ${u.name}`)
    return r
  },
  async (prev, u) => {
    const h = head(u)
    const n = (prev.restored || []).length + (prev.fixedRefs || []).length
    if (!n) return { unit: `${S}/${u.name}`, trace: prev, confirm: 'nothing changed' }
    const c = await agent(`${INTRO}

你是一位严格的审稿人。「${NAME}」的文件 ${h.file} 刚由一位编辑查过“两头落空”的内容，补回了几处规则、改了几处交叉引用。请逐处核对他的改动，发现问题直接改正。

1. 运行 ${DIFF(u.name)} 查看全部改动（${DIFFNOTE}）。压缩前的版本在 ${h.backup}${u.condensed ? '' : '（这个文件没有压缩过，没有备份）'}。
2. 逐处判断：
   - 补回的内容是否与压缩前的版本一致，法律上是否正确（条件、例外、数字、条文号）；拿不准的查原始资料。${NET}
   - 是否确有必要：打开编辑所说的对方那一节，确认那里确实没有讲全。对方已经讲全的，这处补回是多余的，按 git 里的原文恢复。
   - 是否写多了：补回的是规则本身，不是例题、背景或重复的讲解；多出来的删去。
   - 位置是否合适，前后是否通顺，指向对方的引用是否还在。
   - 改过的交叉引用：新的编号存在，而且对方确实讲了这句话所说的内容。
   - 有没有超出这项任务的改动（重写段落、删内容）。有就按 git 里的原文恢复。
3. 运行：${h.check}　必须没有错误。
只修改 ${h.file} 这一个文件。不要运行 tools/build.mjs，不要提交。

编辑的报告（JSON）：
${JSON.stringify(prev, null, 1)}`, { label: `confirm ${S}/${u.name}`, phase: 'Confirm', schema: CONFIRM })
    if (!c) log(`${S}/${u.name}：补回内容的核对没有返回结果`)
    return { unit: `${S}/${u.name}`, trace: prev, confirm: c }
  },
)
const done = results.filter(Boolean)
const failed = units.filter((u, k) => !results[k]).map((u) => u.name)
if (failed.length) log(`没有完成：${failed.join(' ')}`)
const restored = done.reduce((a, r) => a + (r.trace.restored || []).length, 0)
log(`${S}: 依赖别处 ${done.reduce((a, r) => a + (r.trace.deferrals || 0), 0)} 处，补回 ${restored} 处`)
return {
  subject: S, files: units.length, completed: done.length, failed, restored,
  notOk: done.filter((r) => r.confirm !== 'nothing changed' && (!r.confirm || !r.confirm.ok)).map((r) => r.unit),
  targetNotes: done.flatMap((r) => (r.trace.targetNotes || []).map((t) => ({ from: r.unit, file: t.file, note: t.note }))),
  results: done,
}
