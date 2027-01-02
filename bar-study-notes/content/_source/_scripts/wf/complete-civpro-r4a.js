export const meta = {
  name: 'complete-civpro-r4a',
  description: 'Finish units of the bar notes: fill the gaps found by the subject audit, recheck, then add English with independent review and verification',
  phases: [
    { title: 'Fill', detail: 'one editor per file adds confirmed gaps' },
    { title: 'Recheck', detail: 'independent law check of every changed file' },
    { title: 'Overview', detail: 'write, review and finalize the subject overview' },
    { title: 'Enrich', detail: 'one editor per unit adds English rule sentences, glosses and labels' },
    { title: 'Review', detail: 'independent checks: accuracy of the English; nothing lost and coverage; every figure as rendered' },
    { title: 'Fix', detail: 'one editor per unit applies the findings' },
    { title: 'Verify', detail: 'final independent read of every English sentence' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "civpro", "subjectName": "民事诉讼法", "caRequired": true, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3"], "title": "联邦事物管辖", "next": ""}, {"name": "A-2", "codes": ["A.4", "A.5", "A.5(a)", "A.6", "A.6(a)", "A.7", "A.8"], "title": "联邦事物管辖", "next": ""}, {"name": "A-3", "codes": ["A.9", "A.10"], "title": "联邦事物管辖", "next": "A.11"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2"], "title": "对人管辖", "next": "B.3"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.2"], "title": "送达与通知", "next": "C.3"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2"], "title": "地区管辖与移转", "next": "D.3"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2"], "title": "联邦法院适用的法律", "next": "E.3"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.2(a)", "F.3", "F.4"], "title": "禁令与临时限制令", "next": "F.5"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.5(a)", "G.5(b)", "G.5(c)"], "title": "诉状", "next": ""}, {"name": "G-2", "codes": ["G.6", "G.7", "G.7(a)", "G.8"], "title": "诉状", "next": "G.9"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3"], "title": "向法院所作的证明与制裁", "next": "H.4"}, {"name": "I-1", "codes": ["I.1", "I.2", "I.3", "I.3(a)", "I.3(b)", "I.4", "I.5"], "title": "当事人与请求的合并", "next": ""}, {"name": "I-2", "codes": ["I.6", "I.7", "I.7(a)", "I.8"], "title": "当事人与请求的合并", "next": "I.9"}, {"name": "J-1", "codes": ["J.1", "J.2", "J.3", "J.3(a)", "J.4"], "title": "发现程序", "next": ""}, {"name": "J-2", "codes": ["J.5", "J.6", "J.6(a)", "J.7", "J.7(a)", "J.8", "J.9"], "title": "发现程序", "next": ""}, {"name": "J-3", "codes": ["J.10", "J.11", "J.11(a)", "J.12"], "title": "发现程序", "next": "J.13"}, {"name": "K-1", "codes": ["K.1", "K.1(a)", "K.1(b)", "K.2", "K.3"], "title": "审前会议与审前令", "next": "K.4"}, {"name": "L-1", "codes": ["L.1", "L.1(a)", "L.1(b)", "L.2", "L.3"], "title": "动议", "next": ""}, {"name": "L-2", "codes": ["L.4", "L.4(a)", "L.5", "L.5(a)"], "title": "动议", "next": ""}, {"name": "L-3", "codes": ["L.6"], "title": "动议", "next": "L.7"}, {"name": "M-1", "codes": ["M.1", "M.2", "M.3", "M.4"], "title": "裁决与判决", "next": "M.5"}, {"name": "N-1", "codes": ["N.1", "N.2"], "title": "请求排除与争点排除", "next": "N.3"}, {"name": "O-1", "codes": ["O.1", "O.1(a)", "O.1(b)", "O.1(c)", "O.1(d)", "O.1(e)", "O.1(f)", "O.1(g)", "O.1(h)"], "title": "上诉", "next": ""}, {"name": "O-2", "codes": ["O.2"], "title": "上诉", "next": "O.3"}]}
const units = [{"subject": "civpro", "subjectName": "民事诉讼法", "name": "J-1", "chapter": "J", "code": "J", "title": "发现程序", "en": "Discovery", "part": 1, "parts": 3, "codes": ["J.1", "J.2", "J.3", "J.3(a)", "J.4"], "next": "", "overview": false}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "A-2", "chapter": "A", "code": "A", "title": "联邦事物管辖", "en": "Subject-Matter Jurisdiction", "part": 2, "parts": 3, "codes": ["A.4", "A.5", "A.5(a)", "A.6", "A.6(a)", "A.7", "A.8"], "next": "", "overview": false}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "O-2", "chapter": "O", "code": "O", "title": "上诉", "en": "Appeals", "part": 2, "parts": 2, "codes": ["O.2"], "next": "O.3", "overview": false}]
const GAPS = {"J-1": [{"file": "J-1", "code": "J.2", "topic": "`CCP § 2016.090` 的日落条款（J.2 加州框中的同一句话）", "kind": "outdated", "severity": "low", "detail": "J.2 加州框“加州：发现的开始与截止”第三段写“这一修正附有日落条款，原定 2027 年 1 月 1 日失效，失效后恢复为当事人约定并经法院命令才适用；立法机关是否延长，须查对现行条文”。与 J.9 同步改为：该条原附 2027 年 1 月 1 日失效的日落条款，2025 年的 SB 66（Stats. 2025, ch. 50）已将其删除，经要求的初始披露是常设制度（见 [[J.9]]）。", "evidence": "J-1.md:655；依据同 J.9 一条。", "lens": "scope"}, {"file": "J-1", "code": "J.1", "topic": "加州框缺英文规则行（5 个框）：发现范围与隐私、发现的开始与截止、证言录取、录取中的异议、各手段的数量限制", "kind": "missing", "severity": "high", "detail": "5 个加州框都没有英文。建议补：\n(1) J.1「加州：发现范围、隐私与证据的毁弃」\n> In California, a party may obtain discovery of any nonprivileged matter that is relevant to the subject matter of the pending action, if the matter is itself admissible or appears reasonably calculated to lead to the discovery of admissible evidence (`CCP § 2017.010`). Proportionality is not part of the definition of scope, and discovery that intrudes on the state constitutional right of privacy requires the court to balance the seriousness of the intrusion against the need for the information.\n(2) J.2「加州：发现的开始与截止」\n> California has no discovery conference requirement: a defendant may begin discovery at once, while a plaintiff must wait 10 days (written discovery) or 20 days (deposition notices) after service of the summons or the defendant's appearance. Discovery must be completed 30 days, and discovery motions heard 15 days, before the initial trial date (`CCP § 2024.020`).\n(3) J.3「加州：证言录取」\n> In a California unlimited civil case the number of depositions is not limited, but a natural person may be deposed only once, and the examination is limited to 7 hours of total testimony, subject to statutory exceptions (`CCP §§ 2025.290, 2025.610`). A deposition requires at least 10 days' notice and must be taken within 75 miles of the deponent's residence, or within the county where the action is pending and 150 miles of the residence (`CCP §§ 2025.250, 2025.270`).\n(4) J.3(a)「加州：录取中的异议」\n> Under `CCP § 2025.460`, objections based on privilege or work product, and objections to curable defects such as the form of a question, are waived unless made at the deposition; objections to competency, relevancy, materiality, or admissibility are preserved without being made. A motion to compel an answer must be made within 60 days after completion of the deposition record (`CCP § 2025.480`).\n(5) J.4「加州：各种发现手段的数量与期限」\n> In a California unlimited civil case, a party may propound 35 specially prepared interrogatories and 35 requests for admission that do not relate to the genuineness of documents, and more only with a supporting declaration; inspection demands are unlimited. Unlike Rule 36, unanswered requests are not automatically admitted: the requesting party must move for an order that they be deemed admitted (`CCP § 2033.280`).", "evidence": "J-1.md 的 5 个加州框（第 372、644、923、1128、1519 行）均无 `> ` 行。中文数字（10/20 天等待期、30/15 与 15/10 天截止、7 小时、75/150 英里、35 项、45 天、60 天）已核对无误。", "lens": "essay"}, {"file": "J-1", "code": "J.4", "topic": "加州的身体、精神检查：法院许可的标准、精神检查的特别限制和律师到场规则没有写", "kind": "thin", "severity": "low", "detail": "J.4 加州框（J-1 第 1527、1534 行）只写了“人身伤害案件的被告可以凭书面要求对原告作 1 次身体检查；其他身体检查和一切精神检查须经法院许可”，没有写法院凭什么标准许可。“Physical and mental exams” 是官方范围 VII.B.4 单列的一项，原告主张精神损害、被告申请精神检查是现成的论述题事实。建议在该框“身体或精神检查”一项补上：\n(1) 前提。有关的身体或精神状况必须处于争议中（in controversy，`CCP § 2032.020(a)`）。\n(2) 凭要求进行的检查。要求须写明时间（送达要求后至少 30 天）、地点、方式、条件、范围、性质和检查医生的身份与专科，原告在 20 天内答复（`CCP §§ 2032.220, 2032.230`）。\n(3) 须经许可的检查。其他身体检查和一切精神检查须经动议取得法院许可；动议写明检查的时间、地点、方式、条件、范围、性质和检查人的身份与专科，并附善意协商的声明（`CCP § 2032.310`）；法院只在有正当理由（good cause）时准许（`CCP § 2032.320(a)`）。\n(4) 精神检查的特别限制。原告约定不主张超出所称身体伤害通常伴随的程度的精神和情绪痛苦，并且不在庭审中就这种通常的痛苦提出专家证言的，除非有特殊情形（exceptional circumstances），法院不得命令精神检查（`CCP § 2032.320(b)–(c)`）。原告主张持续的严重精神痛苦的，其精神状况即处于争议中（*Vinson v. Superior Court*）。精神检查须由执业医师，或者有心理学博士学位并有至少 5 年诊断经验的临床心理学家进行（`CCP § 2032.020(c)`）。\n(5) 到场与记录。受检人的律师或其代表可以到场旁观身体检查并录音或速记（`CCP § 2032.510`，框内已有）；精神检查时律师没有到场的权利，检查人和受检人都可以录音（`CCP § 2032.530`；*Vinson*）。\n英文（放在这一项后面）：\n> In California, a defendant in a personal injury case may demand one physical examination of the plaintiff without leave of court; any other physical examination and every mental examination requires a court order on a showing of good cause, and the condition must be in controversy (`CCP §§ 2032.020, 2032.220, 2032.310, 2032.320`). Absent exceptional circumstances, the court may not order a mental examination if the plaintiff stipulates that no claim is made for mental and emotional distress beyond that usually associated with the physical injuries claimed and that no expert testimony on that distress will be offered.\n条文细节按我对 CCP 第 2032 章的记忆写出，本环境查不到加州法典原文，写入前请核对款号。", "evidence": "J-1.md 第 1519–1537 行加州框全文已读；grep “2032”“精神检查”“正当理由” 在 J-1 中涉及加州的只有第 1527、1534 行，good cause 和 in controversy 的标准只出现在联邦 Rule 35 部分（第 1141、1172、1289–1313 行）。", "lens": "essay"}, {"file": "J-1", "code": "J.3", "topic": "J.2 至 J.4 中强制发现令、移转、听证三个术语的写法与本章其他节和术语表不一致", "kind": "contradiction", "severity": "low", "detail": "(1) J.3「法院不必先作出强制令，可以直接制裁」「法院可以直接制裁，不必先有强制令」、J.4「请求方可以不经强制令直接申请制裁」共 3 处：这里说的是强制发现的命令，J.8 和 H.3 写「强制发现令」，术语表 Motion to Compel 译「强制发现动议」，应改为「强制发现令」。(2) J.3「有关动议移送之后，签发法院也可以」、J.4「该法院可以在受传唤人同意或有特殊情况时移送给签发法院」：Rule 45(f) 是 transfer，术语表 Transfer 译「移转」，「移送」是 removal 的专用译名（A.8、A.9），应改为「移转」。(3) hearing 写作「听审」6 处：J.2 三处（「起诉之前保存证言的听审通知」「听审之日」）、J.3 两处（「申请书和听审通知至迟在听审日之前 21 天送达」）、J.4 一处（「除非对方在听审之前送达了实质上合规的答复」）；同一文件 J.3、J.3(a) 写「在庭审或听证中使用」，全科其余章节写「听证」，应统一为「听证」。", "evidence": "06:53 UTC Grep：J-1「强制令」J.3×2、J.4×1；「移送」J.3×1、J.4×1；「听审」J.2×3、J.3×2、J.4×1；「听证」J.3×1、J.3(a)×1。术语表第 346、580、479 行。J-1 此刻正被其他编辑修改，J.2 的三处是刚写入的。", "lens": "consistency"}, {"file": "J-1", "code": "J.5", "topic": "2027 年 1 月 1 日之后加州初始披露规则（CCP § 2016.090）的表述", "kind": "outdated", "severity": "medium", "detail": "J-1.md 和 J-2.md 的加州框都写：CCP § 2016.090 经 2023 年立法修正后，一方提出要求即须在 60 天内初始披露，该修正附日落条款，原定 2027 年 1 月 1 日失效，“是否延长，须查对现行条文”。读者使用本书时已在 2027 年。请把这句话写得对读者更有用：先写清两种可能的规则各是什么（要求即披露的 2024–2026 年规则；当事人约定并经法院命令才披露的旧规则），再写明日落条款定在 2027 年 1 月 1 日、立法机关如已延长则继续适用前一种，并提示答题时点明所依据的版本。本环境无法核对加州法典原文，不要断言已经延长或没有延长。", "lens": "manual"}, {"file": "J-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 762 行：“…主持人员（Officer）”，术语表作“高级职员”。原文：接受录取的人称为**被录取人**（deponent），可以是当事人，也可以是非当事人，下文统称证人。录取在**主持人员**（officer）面前进行。主持人员是依法有权主持宣誓的人"}], "O-2": [{"file": "O-2", "code": "O.2", "topic": "加州框缺英文规则行（1 个框）：实质证据标准与有害错误", "kind": "missing", "severity": "low", "detail": "O.2 加州框「加州的事实审查与有害错误」末段已经提示论述题要写明联邦的明显错误标准和加州的实质证据标准，但没有英文。建议补：\n> A California appellate court reviews findings of fact, whether made by a judge or a jury, for substantial evidence, viewing the record in the light most favorable to the prevailing party. A judgment is reversed only for an error that resulted in a miscarriage of justice, that is, when it is reasonably probable that the appellant would have obtained a more favorable result without the error (`Cal. Const. art. VI, § 13`).", "evidence": "O-2.md 唯一的加州框（第 529 行）无 `> ` 行。中文内容（实质证据标准、§ 632、加州宪法第 6 条第 13 款、§ 475、§ 647、§ 662.5）已核对无误。", "lens": "essay"}, {"file": "O-2", "code": "O.2", "topic": "material fact、affidavit、exception 三处用词与术语表、L.3、K.3 不一致", "kind": "contradiction", "severity": "low", "detail": "(1) O.2 两处「重要事实的真实争议」（审查简易判决的段落和例题）：改为「重大事实的真实争议」，与术语表和 L.3 一致。(2) O.2 两处「宣誓陈述书」（「不能在上诉状后面附上初审中没有提交的宣誓陈述书或文件」和例题「附上一份新的宣誓陈述书」）：术语表 Affidavit 译「宣誓书」，应改为「宣誓书」，例题中「这份陈述书」相应改为「这份宣誓书」。(3) O.2「正式的“保留异议”（exception）已经废除」：K.3 讲同一条 Rule 46 时写「已经取消了正式的例外声明（exception）」；O.2 同段又用「保留」指保留异议以备上诉，再把 exception 译作「保留异议」容易混淆，应改为「正式的例外声明（exception）已经废除」。", "evidence": "Grep：O-2 O.2「重要事实」×2、「宣誓陈述书」×2、「“保留异议”（exception）」×1；K-1 K.3「例外声明（exception）」；术语表第 237、18 行。", "lens": "consistency"}], "A-2": [{"file": "A-2", "code": "A.8", "topic": "wrongful death、attachment 的译名，Murphy Bros. 的案名写法，联邦机关", "kind": "contradiction", "severity": "low", "detail": "(1) A.8 加州部分「加州的人身伤害和不当致死起诉状不得写明请求的数额」：改为「不法致死」，依据同 G.1、M.2 和侵权法术语表。(2) A.8「州法院在移送前作出的禁令（injunction）、扣押（attachment）等命令继续有效」：术语表 Attachment 译「财产扣押」，B.2 和 F.2 的加粗定义都是「**财产扣押**（attachment）」，应改为「财产扣押（attachment）」。(3) A.8 把同一判例写作「Murphy Bros., Inc. v. Michetti Pipe Stringing, Inc.」和简称「Murphy Bros.」，A.9 和 C.1 写作「Murphy Brothers, Inc. v. Michetti Pipe Stringing, Inc.」。全书应当只用一种写法，建议 A.8 两处改为「Murphy Brothers」，与另两处一致。(4) A.8「美国政府、联邦机关、联邦官员」：全科约 30 处写「联邦机构」，建议统一。", "evidence": "06:53 UTC Grep：案名「Murphy Bros.」A-2 A.8×2，「Murphy Brothers」A-3 A.9×1、C-1 C.1×1；「（attachment」A-2 A.8 为「扣押」，B-1 B.2、F-1 F.2 为「财产扣押」；术语表第 46 行 Attachment 财产扣押；「不当致死」A-2 A.8×1。", "lens": "consistency"}, {"file": "A-2", "code": "A.8", "topic": "improper joinder 译作「不当合并」，与 misjoinder 的译名相撞", "kind": "contradiction", "severity": "low", "detail": "A.8 写「欺诈性合并也称不当合并（improper joinder）」，并在图和例题中写「地区法院以不当合并为由驳回同州被告」「上诉中被推翻的不当合并认定」「主张超市是不当合并进来的（improperly joined）」。术语表把「不当合并」定给 Misjoinder，I.1 专门讲「**不当合并**（misjoinder）」，并强调「不当合并不是驳回诉讼的理由」（Rule 21）。两处同名而后果相反，读者会混淆。A.8 应全文只用「欺诈性合并」（A.3、A.9、I.1 引这一规则时都用这个名称）；需要提别名的，写成「也称 improper joinder」，不再译作「不当合并」；图和例题里的三处相应改为「欺诈性合并」。", "evidence": "Grep：A-2 A.8「不当合并」4 处；I-1 I.1 的「不当合并」都指 misjoinder；「欺诈性合并」见 A-1 A.3×2、A-2 A.8×5、A-3 A.9×2、I-1 I.1×1；术语表第 335 行 Misjoinder 不当合并。", "lens": "consistency"}, {"file": "A-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 376 行：“…附上一份书面约定（Stipulation）”，术语表作“当事人约定”。原文：具名代表人有时在起诉状里附上一份书面约定（stipulation），承诺集团请求的赔偿总额不超过 500 万美元，以此阻止被告移送。这种约定不起作用。集团认证之前，具名代表人无权处\n- 第 1054 行：“…种驳回不妨碍再诉（Dismissal Without Prejudice）”，术语表作“不妨碍再诉的驳回”。原文：拒绝的方式因案件的来源而不同。直接在联邦法院起诉的案件，法院驳回州法请求，这种驳回不妨碍再诉（dismissal without prejudice），原告可以到州法院另行起诉。移\n- 第 1454 行：“…使是联邦反垄断法（Antitrust）”，术语表作“反垄断”。原文：联邦问题管辖（federal question jurisdiction）看起诉状本身有没有依联邦法产生的请求（见 [[A.2]]）。被告的联邦法抗辩不算，联邦法优先适用（pree\n- 第 1554 行：“…请求依联邦专利法（Patent）”，术语表作“专利”。原文：特别规定可能把移送权交给被告以外的人。最主要的一处是 `28 U.S.C. § 1454`：案件中任何一方提出的请求依联邦专利法（patent）、植物品种保护法（plant var\n- 第 1554 行：“…或版权法（Copyright）”，术语表作“版权”。原文：特别规定可能把移送权交给被告以外的人。最主要的一处是 `28 U.S.C. § 1454`：案件中任何一方提出的请求依联邦专利法（patent）、植物品种保护法（plant var\n- Doe defendants：全科有几种译法（…时以假名起诉 / …无名氏被告），本文件第 1971 行作“…姓名时以假名起诉”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
const ADDING = [] // every gap of the subject being filled in this round: [{ file, code, topic }]
const detail = false
const S = cfg.subject
const NAME = cfg.subjectName
const files = cfg.files
const fileList = files.map((f) => `content/${S}/${f.name}.md（${f.codes.length ? f.codes[0] + (f.codes.length > 1 ? ' 至 ' + f.codes[f.codes.length - 1] : '') : '章首'}）`).join('\n')
const ovFile = `content/${S}/0-1.md`
const ovCheck = `node tools/check.mjs ${ovFile}`
const common = `工作目录：${ROOT}
这是一本写给中文读者的加州律师考试（California Bar Exam）教材中的「${NAME}」一科，读者把它当唯一的教材。全科各章的源文件：
${fileList}
全科内容的提要（每个文件的标题、规则框、例题和易错点的标题、图表标题）：content/_source/${S}/digest.txt —— 先读它，再按需要用 Grep 和 Read 查看具体文件。
章节编号总表：content/outline/${S}.txt
加州考试官方范围提纲（California Bar Examination Content Map）：content/scope/${S}.txt`


const FILL_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    applied: { type: 'array', items: { type: 'object', properties: { topic: { type: 'string' }, what: { type: 'string' } }, required: ['topic', 'what'] } },
    rejected: { type: 'array', items: { type: 'object', properties: { topic: { type: 'string' }, reason: { type: 'string' } }, required: ['topic', 'reason'] } },
    other_files: { type: 'array', description: '别的文件应当相应修改的地方', items: { type: 'object', properties: { file: { type: 'string', description: '文件名，如 C-2' }, change: { type: 'string', description: '应当怎么改，写明位置、原文和改后的说法' } }, required: ['file', 'change'] } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'applied', 'rejected'],
}
const RECHECK_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    problems_fixed: { type: 'array', items: { type: 'string' } },
    open_questions: { type: 'array', items: { type: 'string' } },
  },
  required: ['check_passed', 'problems_fixed'],
}

const OV_SCHEMA = { type: 'object', properties: { chars: { type: 'number' }, diagrams: { type: 'number' }, check_passed: { type: 'boolean' }, notes: { type: 'array', items: { type: 'string' } } }, required: ['check_passed'] }
const OVR_SCHEMA = {
  type: 'object',
  properties: { issues: { type: 'array', items: { type: 'object', properties: { quote: { type: 'string' }, problem: { type: 'string' }, fix: { type: 'string' }, kind: { type: 'string', enum: ['law', 'coverage', 'style', 'diagram'] } }, required: ['problem', 'fix'] } } },
  required: ['issues'],
}

const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 、/rules/frcrmp/rule_11 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。加州法条（CCP、CEC、Civ. Code 等）打不开原文：可以用 WebSearch 检索，它只返回检索结果的摘要，用来核对条文的现行内容和近年的修正（今天是 2027 年 1 月，注意 2025、2026 年通过、2026 年或 2027 年 1 月 1 日生效的修正）。检索摘要只作线索：有两个以上可靠来源（法院、州律师协会、法律出版机构）互相印证的才据以修改正文；只有一个来源、来源之间说法不一或者看不出生效日期的，正文按可靠的通说写，并把疑点写进报告的未决问题。`

const FIGS = '/tmp/claude-0/s/947319725202/scratchpad/figs'
const head = (u) => {
  const file = u.file || `content/${u.subject}/${u.name}.md`
  const backup = u.backup || `content/_source/${u.subject}/${u.name}.pre-en.md`
  const overview = !u.codes.length && u.chapter === '0'
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + ' --english'
  const diff = `node content/_source/_scripts/zhdiff.mjs ${backup} ${file}`
  const figs = `node tools/figshots.mjs ${u.subject} ${u.name} --out ${FIGS}/${u.subject}/${u.name}`
  const what = overview ? `《${u.subjectName}》的科目导读` : `《${u.subjectName}》第 ${u.code} 章「${u.title}」（${u.en}）的第 ${u.part} 部分（共 ${u.parts} 部分），包含编号 ${u.codes.join('、') || '（本章不分节）'}`
  return { file, backup, overview, check, diff, what, figs }
}

const INTRO = `这是一本中文的加州律师考试（California Bar Exam）七科笔记，读者是以中文为母语的考生。笔记用中文讲解，但考试用英文出题、用英文作答，所以每一条规则都要在讲解它的地方同时给出英文：读者要认得选择题里的英文术语和说法，论述题里要能直接写出英文的规则表述。

工作目录：${ROOT}（下面的路径都相对于它）
英文写在哪里、写多少、怎么写，由 content/ENGLISH.md 规定；样章是 content/exemplar-en.md（对照 content/exemplar.md 可以看出加了什么）。文件格式见 content/AUTHORING.md，其中与 ENGLISH.md 不一致的地方以 ENGLISH.md 为准。`

const enrichPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你的任务：给 ${h.file} 补上英文。这个文件是${h.what}。中文内容已经过多轮审校，是定稿；你只加英文，不改写中文。

先做这几件事：
1. 通读 content/ENGLISH.md 和 content/exemplar-en.md，再看 content/AUTHORING.md 里关于文件格式和图表长度限制的部分。
2. 备份：如果 ${h.backup} 还不存在，运行 mkdir -p 建好目录后 cp ${h.file} ${h.backup}；已经存在就不要覆盖。
3. 通读 ${h.file} 全文和术语表 content/glossary/${u.subject}.tsv。

然后按 ENGLISH.md 第一部分，从文件开头到结尾，把七个位置的英文全部补上：
(1) 每个 #### 小标题加英文名（“#### 中文 | English Name”）。
(2) 每个 ## 和 ### 标题后面的 :::rule：已有的，逐条核对英文是否准确、要件是否齐全，不够好的重写；### 后面还没有规则框的，补一个（用一两句中文概括这个小节的规则，再写英文规则）。${h.overview ? '科目导读不分节，没有规则框，这一项跳过。' : ''}
(3) 正文：每讲完一个要件、定义、判断标准、例外、限制、举证责任、法律效果或救济，在那段中文或那个列表后面加一行 “> ” 开头的英文规则句。这是最主要的工作，平均每个 #### 小标题下面一到三条，以样章的密度为准，不要只做到检查脚本的最低数量。
(4) 术语：每个 ## 节里第一次出现的术语、判断标准、证明标准、法条用语，都写成“中文（English）”。${h.overview ? '科目导读按每个 #### 小标题为单位处理。' : ''}
(5) 图：表示法律概念的节点补英文术语，注意长度限制。
(6) 表格：表头、行名和单元格里的法律概念补英文。
(7) 提示框：每个 :::trap 写出错误选项常见的英文说法，并以一行 “> ” 正确规则结尾；每个 :::ca 以一行 “> ” 加州规则结尾；:::example 的关键事实和术语按 ENGLISH.md 的要求标英文（例题里不写 “> ” 行）。

要求：
- 只加不减。中文里的每一条规则、例外、数字、判例、例题、易错点、加州规定、图和表都原样保留，不要删改、合并、缩写或改写中文句子，也不要调整内容的顺序。允许的改动只有：在中文里插入“（English）”；为了给图表腾出地方而精简图表里的说明文字；改正你确认的错误（中英文一起改，并在报告里逐条列出）。
- 英文必须准确，并且是英美法里通行的说法，达到可以直接写进论述题答卷的水平（见 ENGLISH.md 第二部分）。每句英文都要和它对应的中文说同一件事，条件和例外一个不多、一个不少。不要按中文语序硬译。
- 拿不准的规则表述、法条用语和数字，先核对再写。${NET} 加引号的条文必须与原文一字不差；没有核对过的，用自己的话转述，不加引号。
- 文件很长，按 ## 节（科目导读按 #### 小标题）一节一节地做，做完一节再做下一节，直到文件末尾。最后几节要和前几节一样仔细，不能越到后面越稀。
- 只修改 ${h.file} 这一个文件（以及建立备份）。不要运行 tools/build.mjs。

全部做完后：
1. 运行：${h.check}
   把“错误”全部改正；“提示”逐条看，应当补英文的都补上。
2. 运行：${h.diff}
   它会列出改之前的中文里现在找不到原样文字的地方。逐条确认：除了图表说明的精简和你改正的错误，其他都按备份恢复原文。
3. 把文件里所有的英文从头到尾再读一遍，对照上下文的中文，改掉不准确、不自然或者与中文不一致的句子。

最后按要求的结构回复：加了多少条英文规则句、补了几个规则框；你改正的中文错误（逐条写明原文、改后和理由）；精简过说明文字的图表；仍然没有把握、需要复核的英文表述。`
}

const lawPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是英美法教授，也做过 bar exam 的阅卷人。${h.file}（${h.what}）刚由一位编辑补上了英文。你的任务是审查这个文件里的全部英文，找出错误。只报告，不要修改任何文件。

先读 content/ENGLISH.md，再通读 ${h.file}。

假定其中有错误，逐句审查文件里的每一处英文：规则框里的 “> ” 行，正文里的 “> ” 行，易错点、加州框和注里的 “> ” 行，#### 小标题的英文名，括号里的英文术语和短语，图和表里的英文。对每一句问：
1. 法律上对不对。要件是否齐全；说的是多数规则还是少数规则，是否点明；是不是现行法（联邦规则近年的修订）；数字、期限、票数、金额、主体、举证责任的分配是否正确；规则的范围有没有说得过宽或过窄。
2. 与它对应的中文是不是说同一件事。英文多出了条件、漏掉了条件或例外、把“可以”写成了“必须”，都算错。
3. 术语是不是通行的 term of art，与 content/glossary/${u.subject}.tsv 是否一致；同一概念在文件里的英文前后是否一致。
4. 加引号的条文和判例用语是否与原文一字不差。
5. 英文本身是否正确、自然，可以直接写进答卷：语法、冠词、时态、搭配；有没有按中文语序硬译的句子。

拿不准的一律核对原始资料，不要凭印象判断。${NET}

另外报告这两类问题：
- 审查中发现的中文法律错误（kind 写 zh-error）。
- 明显应当有英文规则句而没有的地方：一个要件、例外或判断标准用中文讲完了，后面没有 “> ” 行（kind 写 missing）。

每条意见写明：行号；kind（wrong-law 法律错误 / mismatch 与中文不一致 / term 术语 / quote 引文 / language 英文表达 / missing 缺英文 / zh-error 中文错误）；原文（照录有问题的那句英文或中文）；问题是什么，依据是什么；改成什么（给出可以直接替换的完整句子）；严重程度（high：法律错误或与中文矛盾；medium：不完整、不精确、术语不当；low：表达可以更好）。
没有问题的句子不要报告，不要为了凑数而提意见；但真有问题的一条都不要放过，文件后半部分要和前半部分审得一样细。`
}

const integrityPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是这本书的责任编辑。${h.file}（${h.what}）刚由一位编辑补上了英文，改之前的版本保存在 ${h.backup}。你的任务有两项：确认原有的中文内容没有被删改；确认英文按 ENGLISH.md 规定的位置和分量补全了。只报告，不要修改任何文件。

步骤：
1. 读 content/ENGLISH.md 和 content/exemplar-en.md。
2. 运行：${h.diff}
   对它列出的每一处，打开两个版本对照，作出判断：为了放英文而精简了图表说明、或者改正了错误，属于可以接受（但要看改得对不对）；规则、例外、数字、例题的事实或分析、易错点、加州规定被删掉、缩写或改变了意思，属于内容丢失（kind 写 lost 或 altered，fix 里给出应当恢复的原文）。数量变化（图、表、例题、提示框的个数）也要逐项解释。
3. 运行：${h.check}
   错误逐条报告（kind 写 check）；提示逐条判断，有道理的也报告。
4. 通读改之后的文件，按 ENGLISH.md 第一部分的七个位置逐项检查有没有遗漏（kind 写 missing-english），具体到行号和应当补什么：
   - #### 小标题的英文名是否是通行的叫法；
   - 每个 ## 和 ### 是否有带英文的规则框；
   - 每个要件、定义、判断标准、例外、限制、举证责任、效果或救济的中文讲解后面，是否有一行英文规则句；
   - 每个 ## 节里术语、判断标准、证明标准、法条用语第一次出现时是否有英文；
   - 图里表示法律概念的节点、表格的表头和行名是否有英文；
   - 每个易错点是否有英文说法和 “> ” 行，每个加州框是否有 “> ” 行，例题的关键事实是否标了英文。
5. 版式（kind 写 placement 或 figure）：英文行是否紧跟它对应的中文、放在例题之前；有没有连着两条英文行、直接放在标题下面的英文行、与规则框完全重复的英文行、没有内容的空话；图加了英文之后节点是否仍然是短语而不是句子；表格是否因为加英文而过宽；全文加粗是否超过一成。
6. 分量：与样章相比是否明显偏少，文件后半部分是否比前半部分稀。偏少的节逐一点名。

每条意见写明：行号；kind；原文（照录相关的文字）；问题；怎么改（给出可以直接采用的文字）；严重程度（high：内容丢失、检查报错；medium：应有的英文没有；low：版式和措辞）。没有问题就返回空的列表，不要凑数。`
}

const figurePrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是这本书的图表编辑，负责“看图”。${h.file}（${h.what}）的图和表已经定稿并补上了英文，但此前的审稿人看的都是源文件里的 JSON，没有人看过它们在页面上实际的样子。读者对这本书的要求是图多、图清楚。你的任务是把这个文件的每一张图、每一张表在电脑和手机上的实际效果都看一遍，找出看不清、看不懂、不好看的地方。只报告，不要修改任何文件。

步骤：
1. 读 content/AUTHORING.md 第四节“图表”（九种图各自的用途、节点文字的长度限制、颜色的含义），以及 content/ENGLISH.md 里关于图和表的部分。通读 ${h.file}，了解每张图在讲什么。
2. 运行：${h.figs}
   它把这个文件的每一张图表按读者看到的样子截图（NN-desk.png 是电脑上的样子，NN-phone.png 是手机上的样子，NN 是这张图表在文件里的先后次序），并列出量得出来的问题（⚠ 行）。
3. 用 Read 逐张打开截图。图：电脑和手机两张都要看，一张都不要跳过。表格：电脑版都看，手机版看有 ⚠ 的。每看一张，对照源文件里这张图的 JSON 和它前后的正文。
4. 每张图回答这几个问题：
   - 看得清吗。有没有文字被截断、伸出框外、互相重叠；有没有一个框里挤了太多字、折成四五行，或者框太窄、一行只放得下两三个字；中英文挤在一起是否难读；⚠ 行指出的问题是否属实。
   - 一眼看得出结构吗。读者不读正文，能不能在几秒钟内看出这张图要说的关系（先后、并列、层级、对比、因果、权衡）；箭头和连线的方向、标签的位置对不对；读的顺序是否自然。
   - 图的类型合适吗。例如并列的比较画成了流程，先后的步骤画成了并列的栏，其实是一张表的内容画成了图。
   - 颜色有没有含义。颜色的用法以 AUTHORING.md 为准；同一张图里同一种颜色只表示一种意思，没有含义的颜色去掉。
   - 比例是否难看。大片空白；一列特别长而别的很短；图太高（电脑上超过一屏半）；节点数太多，应当拆成两张。
   - 手机上好不好用。除人物关系图（relation，设计上允许左右滑动）以外，是否需要横向滚动；各栏竖排之后顺序是否还说得通；是否高得要翻好几屏。
   - 与正文和规则框是否一致：数字、要件的个数和顺序、结论、英文术语。
   - 标题是否说清了这张图讲的是什么。
5. 表格：各列的宽度是否失衡，有没有一列被挤成每行两三个字；手机上是否需要横向滚动（四列以上才可以接受）；表头是否过长。
6. 全部看完以后再想一遍：有没有哪一节（##）的规则结构明显适合画图、现在却只有文字或者只有一张表；有没有两张图说的是同一件事；有没有一张图塞进了两个结构、应当拆开。需要新增的图也作为一条意见报告，fix 里写明放在哪里、用哪种类型、画什么。

每条意见写明：line（这张图的 \`\`\`diagram 或这张表在源文件里的行号）；kind 写 figure；text（图号和标题，例如“图 C-4 Palsgraf 案的三方”）；problem（看到了什么问题，是电脑上还是手机上）；fix（具体怎么改：哪个节点的文字改成什么，换成哪种图、JSON 怎么写，拆成哪两张）；severity（high：读不懂、文字被截断或重叠、与正文矛盾；medium：结构不清、太挤、手机上不好用；low：可以更好看）。
改法必须遵守“只加不减”：不能为了好看删掉图里的法律内容，放不下的内容改写得更短，或者移到图注和正文。没有问题的图不要报告，不要为了凑数而提意见；summary 里写明一共看了几张图、几张表。`
}

const fixPrompt = (u, findings, enrich) => {
  const h = head(u)
  return `${INTRO}

${h.file}（${h.what}）补完英文以后，由三位审稿人分别作了独立审查：一位审英文的法律准确性（from 为 law），一位核对原有内容有没有丢失、英文有没有补全（from 为 integrity），一位图表编辑看了每张图表在电脑和手机上的截图（from 为 figure）。改之前的版本保存在 ${h.backup}。你的任务是逐条处理他们的意见，直接修改 ${h.file}。

先读 content/ENGLISH.md，再通读 ${h.file}，然后处理下面的每一条意见：
- 先核实意见本身对不对。涉及法律对错的，自己判断并在必要时核对原始资料，不要照单全收。${NET}
- 意见成立的，按它的建议改；你有更准确、更自然的改法就用你的。意见不成立的不改，在报告里写明理由。
- lost / altered：对照备份把原文恢复回来（保留已经加上的英文）。
- missing / missing-english：按 ENGLISH.md 补上英文，质量要求与别处相同。
- zh-error：确认之后中英文一起改。
- 同一个问题在文件里别处也存在的，一并改掉。
- figure：按意见修改图的 JSON 或表格（格式和长度限制见 content/AUTHORING.md 第四节）。图里的法律内容不能因此减少：放不下的改写得更短，或者移到图注和正文。改完一批以后运行：${h.figs}
  然后用 Read 打开改过的图的截图（NN-desk.png 和 NN-phone.png，NN 是这张图表在文件里的先后次序），确认问题已经解决、没有引出新的问题；不满意就再改。
- term：术语表（content/glossary/${u.subject}.tsv）里的英文本身不通行或者有误的，正文改用通行的说法，全文统一，并把应当修改的术语表条目写进报告的 glossary 一栏。不要自己修改术语表文件，它由统稿人统一修改。
- 只加不减的原则不变：不要删改其他中文内容。只修改 ${h.file} 这一个文件，不要运行 tools/build.mjs。

改完以后：
1. 运行：${h.check}　直到没有错误。
2. 运行：${h.diff}　确认列出的每一处都是有意的改动。

补英文的编辑自己报告的疑点（供参考，也一并核实处理）：
${JSON.stringify({ unsure: enrich?.unsure || [], corrections: enrich?.corrections || [] }, null, 1)}

审稿意见：
${JSON.stringify(findings, null, 1)}

最后按要求的结构回复：每条意见的处理结果（采纳 / 部分采纳 / 不采纳及理由）；另外改正的问题；应当修改的术语表条目；仍然拿不准的地方。`
}

const verifyPrompt = (u, findings, fix, reviewMissing) => {
  const h = head(u)
  const high = findings.filter((f) => f.severity !== 'low')
  return `${INTRO}

你负责 ${h.file}（${h.what}）补英文之后的最后一道检查。这个文件已经由一位编辑补上英文，经三位审稿人审查（英文的法律准确性、内容完整性、图表的实际显示效果），并由另一位编辑按审稿意见修改。改之前的版本保存在 ${h.backup}。发现问题直接改正。${reviewMissing ? `\n注意：${reviewMissing}，所以这一道检查要格外仔细，把缺掉的那一部分审查也补上。` : ''}

1. 先读 content/ENGLISH.md，再通读 ${h.file}。
2. 独立地把文件里的每一句英文再审一遍，不要因为前面有人审过就放松：规则框里的英文、正文和提示框里的 “> ” 行、#### 英文名、括号里的术语、图表里的英文。对照中文逐句看：法律上是否准确（要件、例外、数字、主体、多数规则与少数规则）；是否与中文说同一件事；术语是否通行、前后一致；引文是否与原文一致；英文是否自然。假定还有错误没有被发现。拿不准的核对原始资料。${NET}
3. 确认下面这些审稿意见确实已经在文件里落实；修改者不采纳的，判断他的理由是否成立，不成立就由你来改。
4. 运行：${h.check}　必须没有错误。
5. 运行：${h.diff}　列出的每一处都必须是图表说明的精简或者对错误的改正；其他的按备份恢复原文。
6. 你发现的问题直接在 ${h.file} 里改正（只改这一个文件，不运行 tools/build.mjs）。中文内容只加不减。确实无法判断的法律问题，列入未决问题，不要猜。
7. 图表。运行：${h.figs}
   它给每张图表截图并列出量得出来的问题（⚠ 行）。除了人物关系图（relation）在手机上需要左右滑动、章首的结构图较高以外，⚠ 行指出的问题都应当已经解决；仍然存在的，用 Read 打开截图判断，属实就改。下面 from 为 figure 的意见涉及的每一张图，以及 check 提示过的图，都用 Read 打开电脑和手机两张截图看一遍：文字有没有被截断、重叠或挤成一团，结构是否一目了然，是否与正文一致。改过图以后重新运行上面的命令再看。
8. 正文的英文术语与术语表（content/glossary/${u.subject}.tsv）不一致的：术语表对，就把正文改成术语表的说法；术语表的英文不通行或者有误，正文保留通行的说法，并把应当修改的术语表条目写进报告的 glossary 一栏。不要自己修改术语表文件。

此前的审稿意见（high 和 medium）：
${JSON.stringify(high, null, 1)}

修改者的处理报告：
${JSON.stringify(fix || { note: '审稿人没有提出意见，文件未经修改' }, null, 1)}

最后按要求的结构回复：你改正的问题（逐条写明行号、原文、改后、理由）；应当修改的术语表条目；未决问题；两个检查命令的最终结果；结论（ok：可以定稿；needs-work：还有你没能解决的问题，写明是什么）。`
}

const ENRICH_SCHEMA = {
  type: 'object',
  properties: {
    enLines: { type: 'number', description: '规则框之外的英文规则句条数（检查脚本报告的“正文和提示框”数字）' },
    ruleBoxesAdded: { type: 'number' },
    enShare: { type: 'string', description: '检查脚本报告的英文字母占比' },
    checkPassed: { type: 'boolean', description: '带 --english 的检查是否没有错误' },
    corrections: { type: 'array', items: { type: 'object', properties: { where: { type: 'string' }, before: { type: 'string' }, after: { type: 'string' }, reason: { type: 'string' } }, required: ['where', 'before', 'after', 'reason'] } },
    trimmed: { type: 'array', items: { type: 'string' }, description: '为放英文而精简过说明文字的图表' },
    unsure: { type: 'array', items: { type: 'string' }, description: '没有把握、需要复核的英文表述' },
    notes: { type: 'string' },
  },
  required: ['enLines', 'checkPassed', 'corrections', 'unsure'],
}
const FINDINGS_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          line: { type: 'number' },
          kind: { type: 'string' },
          text: { type: 'string', description: '有问题的原文' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '可以直接采用的改法' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
        },
        required: ['line', 'kind', 'text', 'problem', 'fix', 'severity'],
      },
    },
    summary: { type: 'string' },
  },
  required: ['findings', 'summary'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    handled: { type: 'array', items: { type: 'object', properties: { line: { type: 'number' }, result: { type: 'string', enum: ['采纳', '部分采纳', '不采纳'] }, note: { type: 'string' } }, required: ['line', 'result'] } },
    extra: { type: 'array', items: { type: 'string' }, description: '另外改正的问题' },
    unsure: { type: 'array', items: { type: 'string' } },
    glossary: { type: 'array', description: '应当修改的术语表条目', items: { type: 'object', properties: { zh: { type: 'string', description: '术语表里的中文' }, old: { type: 'string', description: '术语表现在的英文' }, en: { type: 'string', description: '应当改成的英文' }, reason: { type: 'string' } }, required: ['zh', 'en', 'reason'] } },
    checkPassed: { type: 'boolean' },
  },
  required: ['handled', 'checkPassed'],
}
const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    fixed: { type: 'array', items: { type: 'object', properties: { line: { type: 'number' }, before: { type: 'string' }, after: { type: 'string' }, reason: { type: 'string' } }, required: ['before', 'after', 'reason'] } },
    openQuestions: { type: 'array', items: { type: 'string' } },
    glossary: { type: 'array', description: '应当修改的术语表条目', items: { type: 'object', properties: { zh: { type: 'string', description: '术语表里的中文' }, old: { type: 'string', description: '术语表现在的英文' }, en: { type: 'string', description: '应当改成的英文' }, reason: { type: 'string' } }, required: ['zh', 'en', 'reason'] } },
    checkPassed: { type: 'boolean' },
    diffClean: { type: 'boolean', description: 'zhdiff 列出的每一处是否都是有意的改动' },
    verdict: { type: 'string', enum: ['ok', 'needs-work'] },
    notes: { type: 'string' },
  },
  required: ['fixed', 'openQuestions', 'checkPassed', 'verdict'],
}

const id = (u) => `${u.subject}/${u.name}`
log(`${units.length} 个单元：${units.map(id).join(' ')}`)

const results = await pipeline(
  units,
  // 1. Fill the gaps found by the subject audit (or write the subject overview).
  async (f) => {
    if (f.overview) {
      const w = await agent(`你要为一本中文的加州律师考试教材写「${NAME}」一科的科目导读。全科各章已经写完，导读放在全科最前面，帮读者在读各章之前看清全科的结构。

${common}
旧笔记的科目导读（改写的对象，其中的内容都要保留）：content/_source/${S}/0-1.old.txt
编写规范：content/AUTHORING.md（全部读完，尤其是第一节“文风”、第四节“图表”和第五节“科目导读”）；行文样例：content/exemplar.md

输出文件：${ovFile}
文件头：subject: ${S} / chapter: 0 / part: 1
标题：# 导 科目导读 | Overview，后面是 :::intro，正文只用 #### 小标题，不分节，不写 ## 和 ###。

内容：
- 本科目在考试中的位置：MBE 的题量和各部分的比重，加州论述题怎么考这一科，是否要求加州法（见官方范围提纲）。
- 全科的章节结构：一张概括全科结构的图，再用几段话说明各章讲什么、彼此是什么关系、按什么顺序读。提到各章时用 [[A]] 这样的交叉引用。
- 通用的分析顺序：遇到这一科的题目，先判断什么、再判断什么（画成流程图）。
- 贯穿全科的基本概念、审查标准或区分（适合比较的画成图或表）。
- 旧导读里的其他内容（例如学习方法、与中国法的总体对照）保留并改写。
${ADDING.length ? `另外几位编辑此刻正在往各章补写下面这些内容，写导读时当作各章已经有了（涉及全科结构的要提到）：\n${ADDING.map((g) => `- ${g.file}${g.code ? '（' + g.code + '）' : ''}：${g.topic}`).join('\n')}\n` : ''}图要多，至少四张。写完后在 ${ROOT} 下运行：${ovCheck}
把错误全部改正，再通读一遍。只写这一个文件，不要运行 tools/build.mjs。${NET}`, { label: `overview ${S}`, phase: 'Overview', schema: OV_SCHEMA })
      if (!w) throw new Error(`overview failed: ${S}`)
      return { overview: { write: w } }
    }
    if (!GAPS[f.name]?.length) return { fill: null }
    const byFile = new Map(Object.entries(GAPS))
    const check = `node tools/check.mjs content/${S}/${f.name}.md` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '')
    const r = await agent(`你是一本中文的加州律师考试教材「${NAME}」的定稿编辑。全科审查对文件 content/${S}/${f.name}.md 提出了下面的意见（来自四位审稿人：官方范围、MBE 大纲、加州论述题、全科一致性）。请逐条处理。

工作目录：${ROOT}
先读 content/AUTHORING.md（编写规范）和这个文件；全科提要在 content/_source/${S}/digest.txt，章节编号在 content/outline/${S}.txt，术语译名在 content/glossary/${S}.tsv。

意见（JSON）：
${JSON.stringify(byFile.get(f.name))}

处理规则：
- 每一条先核实：这项内容是否确实缺失或有误（先在本文件里找，再用 Grep 在 content/${S}/ 全科里找；如果别的章节已经讲清楚，本文件只需加一句交叉引用 [[编号]]，不要重复展开）；审稿人给出的规则是否正确。${NET}
- 确实缺失的：按规范的写法补进最合适的位置（正文、列表、表格、易错点、加州框或例题；规则结构适合画图的加一张图）。补写的内容要完整准确：规则、要件、主要例外，必要时配一个例题。
${f.next ? `- 缺的是一个完整的主题、现有各节都放不进去时，可以在本文件末尾新增一节，编号用 ${f.next}（再有就顺延），标题写成 “## ${f.next} 中文标题 | English Title”，按规范第三节的写法写完整：规则框（中英文）、图、要件讲解、例题、易错点。检查脚本会提示“新增了原大纲没有的编号”，这是正常的。` : '- 不要新增带编号的节（## 或 ###），内容并入现有的节。'}
- 有误或矛盾的：改成正确的说法，同一处涉及的规则框中英文、例题、图表一起改。矛盾涉及别的文件时，只改本文件，并在报告的 other_files 一栏写明别的文件应当怎么改（文件名、位置、原文、改后的说法）。
- 意见不成立的不改，写明理由。
- 不要删减已有的正确内容，不要改动与这些意见无关的段落。
- 改完后在 ${ROOT} 下运行：${check}
  直到没有错误。
- 只修改这一个文件，不要运行 tools/build.mjs。`, { label: `fill ${S}/${f.name}`, phase: 'Fill', schema: FILL_SCHEMA })
    if (!r) throw new Error(`fill failed: ${f.name}`)
    return { fill: r }
  },
  // 2. Independent check of what was added.
  async (prev, f) => {
    if (f.overview) {
      const w = prev.overview.write
      const rv = await agent(`你是一本中文的加州律师考试教材的审稿人。请审查「${NAME}」的科目导读 ${ovFile}。

${common}
旧导读：content/_source/${S}/0-1.old.txt；规范：content/AUTHORING.md；样例：content/exemplar.md

检查：法律内容是否准确（MBE 题量和比重、审查标准、基本概念）；对各章的概括是否与各章实际内容一致；旧导读的内容有没有丢；文风是否符合规范第一节；图是否清楚、有没有该画而没画的。每个问题引用原文并给出改法。不要修改任何文件。${NET}`, { label: `overview-review ${S}`, phase: 'Overview', schema: OVR_SCHEMA })
      let fx = null
      if (rv?.issues?.length) {
        fx = await agent(`你是一本中文的加州律师考试教材的定稿编辑。请按下面的审稿意见修改「${NAME}」的科目导读 ${ovFile}（工作目录 ${ROOT}）。先读 content/AUTHORING.md 和这个文件。

意见（JSON）：
${JSON.stringify(rv.issues)}

法律问题先核实再改，意见不成立的不改；文风和图表的意见合理的都采纳。改完后运行：${ovCheck}
直到没有错误。只修改这一个文件，不要运行 tools/build.mjs。${NET}`, { label: `overview-fix ${S}`, phase: 'Overview', schema: OV_SCHEMA })
      }
      return { overview: { write: w, issues: rv?.issues?.length ?? null, fix: fx } }
    }
    const r = prev.fill
    if (!r || !r.applied.length) return { fill: r, recheck: 'not needed' }
    const check = `node tools/check.mjs content/${S}/${f.name}.md` + (f.codes.length ? ` --codes "${f.codes.join(',')}"` : '')
    const rc = await agent(`你是一位严格的美国法审稿人。中文的加州律师考试教材「${NAME}」的文件 content/${S}/${f.name}.md 刚刚补写和修改了一些内容，请你核对这些改动并直接改正其中的问题。

工作目录：${ROOT}
先运行 git diff -- content/${S}/${f.name}.md 查看改动（如果没有输出，说明改动已经提交，就按下面的清单在文件里找到对应的段落），再读 content/AUTHORING.md 和整个文件。

改动清单（JSON）：
${JSON.stringify(r.applied)}

逐项核对新增和修改的内容：规则、要件、例外、数字、法条编号、判例是否准确；是否与本文件其余部分一致；例题的结论和理由是否正确；行文是否符合规范（陈述句、不写套话、术语译名一致）。${NET}
发现问题直接在文件里改正。改完后运行：${check}
直到没有错误。只修改这一个文件，不要运行 tools/build.mjs。`, { label: `recheck ${S}/${f.name}`, phase: 'Recheck', schema: RECHECK_SCHEMA })
    if (!rc) log(`${S}/${f.name}：补写内容的复核没有返回结果`)
    return { fill: r, recheck: rc }
  },
  // 3. Add English.
  async (prev, u) => {
    const enrich = await agent(enrichPrompt(u), { label: `enrich:${id(u)}`, phase: 'Enrich', schema: ENRICH_SCHEMA })
    if (!enrich) throw new Error(`enrich failed: ${id(u)}`)
    return { ...prev, enrich }
  },
  async (prev, u) => {
    const [law, integrity, figure] = await parallel([
      () => agent(lawPrompt(u), { label: `law:${id(u)}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
      () => agent(integrityPrompt(u), { label: `integrity:${id(u)}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
      () => agent(figurePrompt(u), { label: `figure:${id(u)}`, phase: 'Review', schema: FINDINGS_SCHEMA }),
    ])
    const missing = [!law && '英文法律审查', !integrity && '内容完整性审查', !figure && '图表的看图审查'].filter(Boolean)
    if (missing.length) log(`${id(u)}：${missing.join('和')}没有返回结果，由最后一道检查补做`)
    const findings = [
      ...(law?.findings || []).map((f) => ({ from: 'law', ...f })),
      ...(integrity?.findings || []).map((f) => ({ from: 'integrity', ...f })),
      ...(figure?.findings || []).map((f) => ({ from: 'figure', ...f, kind: 'figure' })),
    ]
    return { ...prev, findings, reviewMissing: missing.length ? `前面的${missing.join('、')}没有完成` : '', lawSummary: law?.summary || '', integritySummary: integrity?.summary || '', figureSummary: figure?.summary || '' }
  },
  async (prev, u) => {
    let fix = null
    if (prev.findings.length) {
      fix = await agent(fixPrompt(u, prev.findings, prev.enrich), { label: `fix:${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
      if (!fix) log(`${id(u)}：修改没有返回结果，审稿意见交给最后一道检查处理`)
    }
    return { ...prev, fix }
  },
  async (prev, u) => {
    const verify = await agent(verifyPrompt(u, prev.findings, prev.fix, prev.reviewMissing + (prev.findings.length && !prev.fix ? '；按审稿意见修改的一步没有完成，下面的意见都还没有处理' : '')), { label: `verify:${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA })
    const count = (sev) => prev.findings.filter((f) => f.severity === sev).length
    const out = {
      unit: id(u),
      fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null,
      recheck: prev.recheck ?? null,
      overview: prev.overview ?? null,
      enLines: prev.enrich.enLines,
      corrections: prev.enrich.corrections,
      findings: { high: count('high'), medium: count('medium'), low: count('low'), figure: prev.findings.filter((f) => f.from === 'figure').length },
      figureSummary: prev.figureSummary,
      zhErrors: prev.findings.filter((f) => f.kind === 'zh-error'),
      lost: prev.findings.filter((f) => f.kind === 'lost' || f.kind === 'altered').length,
      reviewMissing: prev.reviewMissing,
      fixRejected: (prev.fix?.handled || []).filter((x) => x.result === '不采纳'),
      glossary: [...(prev.fix?.glossary || []), ...(verify?.glossary || [])],
      verify: verify ? { verdict: verify.verdict, checkPassed: verify.checkPassed, diffClean: verify.diffClean, fixed: verify.fixed.length, openQuestions: verify.openQuestions, notes: verify.notes } : null,
    }
    if (detail) { out.allFindings = prev.findings; out.fix = prev.fix; out.verifyFixed = verify?.fixed }
    if (!verify) log(`${id(u)}：最后一道检查没有返回结果`)
    else if (verify.verdict !== 'ok' || !verify.checkPassed) log(`${id(u)}：最后一道检查结论为 ${verify.verdict}，检查${verify.checkPassed ? '通过' : '未通过'}`)
    return out
  },
)

const done = results.filter(Boolean)
const failed = units.filter((u, k) => !results[k]).map(id)
if (failed.length) log(`没有完成的单元：${failed.join(' ')}`)
return {
  units: units.length,
  completed: done.length,
  failed,
  needsWork: done.filter((r) => !r.verify || r.verify.verdict !== 'ok' || !r.verify.checkPassed).map((r) => r.unit),
  results: done,
}
