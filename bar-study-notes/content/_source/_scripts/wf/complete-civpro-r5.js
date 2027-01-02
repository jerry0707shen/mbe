export const meta = {
  name: 'complete-civpro-r5',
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
const units = [{"subject": "civpro", "subjectName": "民事诉讼法", "name": "L-3", "chapter": "L", "code": "L", "title": "动议", "en": "Motions", "part": 3, "parts": 3, "codes": ["L.6"], "next": "L.7", "overview": false}, {"subject": "civpro", "subjectName": "民事诉讼法", "name": "I-1", "chapter": "I", "code": "I", "title": "当事人与请求的合并", "en": "Joinder & Class Actions", "part": 1, "parts": 2, "codes": ["I.1", "I.2", "I.3", "I.3(a)", "I.3(b)", "I.4", "I.5"], "next": "", "overview": false}]
const GAPS = {"L-3": [{"file": "L-3", "code": "L.6", "topic": "加州撤销判决的途径一表：缺少 `§ 473.2`，`§ 473(d)` 未写期限", "kind": "outdated", "severity": "low", "detail": "L.6 的图“加州撤销判决的四种途径”和加州框“撤销判决的途径与期限”列了 § 473(b) 裁量救济、律师过错的强制救济、§ 473.5、衡平救济和 § 473(d)。与 M.2 同步补两点：（1）表格“笔误与无效判决”一行加一句：因没有合法送达而无效的判决，依 `§ 473(d)` 申请撤销不受 2 年期限的限制（*California Capital Insurance Co. v. Hoehn* (2024) 17 Cal.5th 207）；联邦一栏可对照 `Rule 60(b)(4)` 须在合理期间内提出（*Coney Island*，本节已有）。（2）增加一行“送达不合法”：`CCP § 473.2`（2027-01-01 施行，适用于该日以后尝试或完成的送达），被告提出送达不合法的证据后，由取得缺席的一方以优势证据证明送达合法，法院须听取证据；详见 [[M.2]]。图的标题相应改为五种途径，或者在图注中说明。", "evidence": "L-3.md:636–672；依据同 M.2 一条。", "lens": "scope"}, {"file": "L-3", "code": "L.6", "topic": "提纲 VIII.E 和解要约：`CCP § 998` 对开庭前和解结案的适用（*Madrigal*）", "kind": "thin", "severity": "low", "detail": "加州框只讨论“判决”不比要约有利的情形。加州最高法院在 *Madrigal v. Hyundai Motor America* (2025) 17 Cal.5th 592 中判定：原告拒绝（或未在期限内接受）被告的 § 998 要约，后来在开庭前以不比该要约有利的条件和解结案的，同样适用 `§ 998(c)(1)` 的费用转移，即原告不能获偿要约之后的诉讼费用，并须负担被告要约之后的诉讼费用；条文并不要求案件经过审理才结案。这是默认规则，当事人可以在和解协议中另行约定费用的负担。建议在表格“原告胜诉但不比被告的要约有利”一行之后加一行“拒绝要约后以更低数额和解”，联邦栏写“`Rule 68` 以受要约人取得的判决为准”，加州栏写上述规则和案名。", "evidence": "L-3.md:838–852 的加州框和 829–836 的例题；全科 grep “Madrigal” 无结果。联网检索确认判决日期 2025-03-20、引注 17 Cal.5th 592 和结论（[Gibson Dunn 简报](https://www.gibsondunn.com/california-supreme-court-holds-that-plaintiffs-who-refuse-a-section-998-settlement-offer-can-be-liable-for-costs-and-fees-when-they-later-settle-before-trial/)）。", "lens": "scope"}, {"file": "L-3", "code": "L.6", "topic": "诉讼费用的一般规则与律师费的美国规则（Rule 54(d)；Alyeska；Buckhannon；Lackey v. Stinnie，2025 年）", "kind": "thin", "severity": "low", "detail": "教材只在“判决要约”部分顺带说费用“依 Rule 54(d)(1) 的一般规则处理，原则上判给胜诉方”；“律师费各自负担”只出现在 :::note 的中美比较（L-3:923）和几个例题的事实里，没有作为美国法的规则写出，例外也没有集中列出；Rule 54(d)(2) 只提到 14 天。建议在 L.6“判决要约”之前加一小节“诉讼费用与律师费”（条文已对照 LII）：\n1. 诉讼费用。除联邦成文法、联邦规则或法院命令另有规定外，律师费以外的诉讼费用应当判给胜诉方；对合众国及其官员、机构判付费用以法律允许的为限。书记官可以在通知 ==14 天==后核定费用；当事人可以在其后 ==7 天==内送达动议，请求法院审查书记官的核定（Rule 54(d)(1)）。可以计入的项目以 28 U.S.C. § 1920 为限（教材已列）。\n2. 美国规则（American Rule）。胜诉方原则上不能要求败诉方负担自己的律师费，除非成文法明文授权或者合同有约定；法院不能自行创设“私人检察总长”之类的例外（Alyeska Pipeline Service Co. v. Wilderness Society, 421 U.S. 240 (1975)）。公认的例外：成文法的费用转移规定，例如 42 U.S.C. § 1988(b)；合同约定；共同基金，即为一群人取得或保全一笔基金的当事人可以从基金中获偿律师费（Boeing Co. v. Van Gemert；集团诉讼的律师费见 I.8）；对方恶意诉讼或故意违抗法院命令时，法院凭固有权力判付（Chambers v. NASCO，见 H.2）；规则和法律规定的制裁，例如 Rule 11、Rule 37、28 U.S.C. § 1927、§ 1447(c)。\n3. “胜诉方”（prevailing party）。须有法院认可的、持久改变双方法律关系的实体救济，即实体判决或法院批准的合意判令；被告因诉讼压力自愿改变做法的不算，“催化剂理论”已被否定（Buckhannon Board & Care Home, Inc. v. West Virginia DHHR, 532 U.S. 598 (2001)）。原告只取得初步禁令、案件在终局判决前因争议消灭而终结的，也不是 § 1988(b) 意义上的胜诉方：初步禁令只认定很可能胜诉，没有终局地决定请求（Lackey v. Stinnie，2025 年 2 月 25 日）。F.1“性质与目的”可加一句交叉引用。\n4. 程序。律师费请求以动议提出，除非实体法要求把律师费作为损害赔偿的一项在庭审中证明；除法律或法院命令另有规定外，动议须在判决登记后 14 天内提交，写明所依据的判决和据以请求的法律、规则或其他依据，并写明数额或合理的估计（Rule 54(d)(2)(A)–(B)）。律师费动议待决不影响实体判决的终局性和上诉期，除非法院依 Rule 58(e) 另作命令（O.1(a) 已述）。", "evidence": "在 content/civpro 全部文件中 grep：“American rule|美国规则|Alyeska|Buckhannon|Lackey|common fund|共同基金”零命中；“律师费.*各自|各自.*律师费”只命中 L-3:923（:::note 中美比较）和 A-1:1033（金额计算）；“54(d)(1)”只在 L-3:802–819 的 Rule 68 讨论中出现，“书记官.{0,20}核定|tax costs”零命中；F-1 中没有“prevailing party|§ 1988”。条文在 LII /rules/frcp/rule_54 核对；Lackey 在 /supremecourt/text/23-621 核对（判决提要引用 Alyeska、Buckhannon、Sole v. Wyner）；Alyeska 在 /supremecourt/text/421/240 核对。", "lens": "mbe"}, {"file": "L-3", "code": "L.6", "topic": "Rule 87 民事规则紧急状态：判后动议期限“不得延长”的唯一例外（2023 年 12 月 1 日生效）", "kind": "outdated", "severity": "low", "detail": "L.6“期限的起算与延长”及其陷阱提示把 Rule 6(b)(2) 写成没有例外的规则（法院不得延长 Rule 50(b)、50(d)、52(b)、59(b)、59(d)、59(e)、60(b) 的期限），O.1(a) 据此说逾期的判后动议一律不能使上诉期重新起算。2023 年 12 月 1 日生效的新增 Rule 87 规定了一个例外，全书没有提到。建议在 L.6 该处加两三句（不必展开），O.1(a) 和 C.1 各加一句交叉引用（条文已对照 LII）：\n- 美国司法会议认定与公共健康或安全有关、或者影响进出法院或电子访问的非常情况严重妨碍法院依规则履行职能的，可以宣告民事规则紧急状态（Civil Rules emergency），指明受影响的法院，期限不超过 ==90 天==，可以提前终止，也可以再次宣告（Rule 87(a)–(b)）。\n- 紧急状态下，法院可以裁定适用 Rule 6(b)(1)(A)，延长上述判后动议的期限，但不得超过延期裁定登记后 ==30 天==（Emergency Rule 6(b)(2)，Rule 87(c)(2)(A)）。获准延期并在延长期内提出的动议，就 FRAP 4(a)(4)(A) 而言视为在规则允许的期间内提出，上诉期照常重新起算；法院拒绝延期的，上诉期自拒绝裁定登记之日起对各方计算；获准延期而无人提出动议的，自延长期届满起算；原有的上诉期更长的从其长（Rule 87(c)(2)(B)）。\n- 紧急状态下，法院还可以裁定对 Rule 4(e)、(h)(1)、(i)、(j)(2) 所列的被告以及美国境内的未成年人、无行为能力人，采用足以合理通知的其他方式送达（Rule 87(c)(1)）。\n- 提示读者：没有宣告紧急状态时，Rule 6(b)(2) 的禁止没有例外，选择题仍按“法官批准延期无效”作答。", "evidence": "在 content/civpro 全部文件中 grep：“Rule 87|Civil Rules emergency|民事规则紧急|紧急状态”零命中（“紧急”的其他命中是家庭紧急情况、紧急的 TRO 等）。L-3:47–64 和 O-1 的“判后动议与上诉期的重新起算”一段已逐句读过，均未提例外。Rule 87 条文和 2023 年委员会说明在 LII /rules/frcp/rule_87 核对；同时确认 LII 的 FRCP 目录标注为 as amended to December 1, 2025，已下载的各条（4、5、6、12、15、16、16.1、23、26、30、41、45、62、81 等）没有 2026 年修订说明，即 2026 年 12 月 1 日一批没有民事规则的修订。", "lens": "mbe"}, {"file": "L-3", "code": "L.6", "topic": "加州框缺英文规则行（5 个框）：上诉期间判决的排除效力、§ 473(b) 撤销判决、判决的执行与中止、§ 998 和解要约、判决后动议", "kind": "missing", "severity": "medium", "detail": "5 个加州框都没有英文（“Statutory offer to compromise” 是官方范围单列的一项）。建议补：\n(1) L.6「加州：上诉期间判决的排除效力」\n> Unlike a federal judgment, a California judgment is not final for purposes of claim or issue preclusion until the appeal is concluded or the time to appeal has expired (`CCP § 1049`).\n(2) L.6「加州：撤销判决的途径与期限」\n> Under `CCP § 473(b)`, a court may relieve a party from a judgment, dismissal, or order taken through mistake, inadvertence, surprise, or excusable neglect on an application made within a reasonable time, not exceeding 6 months. Relief from a default, default judgment, or dismissal is mandatory when a timely application is accompanied by the attorney's sworn affidavit of fault, unless the court finds that the default or dismissal was not in fact caused by the attorney.\n(3) L.6「加州：判决的执行与中止」\n> California has no automatic stay comparable to Rule 62(a): a judgment is enforceable upon entry. Perfecting an appeal stays enforcement of most judgments (`CCP § 916`), but a money judgment is stayed only if the appellant gives an undertaking (`CCP § 917.1`).\n(4) L.6「加州：和解要约」\n> Under `CCP § 998`, either party may serve a written offer to compromise at least 10 days before trial; it is deemed withdrawn if not accepted within 30 days or before trial, whichever occurs first. A plaintiff who rejects a defendant's offer and fails to obtain a more favorable judgment may not recover postoffer costs, must pay the defendant's postoffer costs, and may be ordered to pay the defendant's postoffer expert witness fees; a defendant who rejects a plaintiff's offer and fails to obtain a more favorable judgment may be ordered to pay the plaintiff's postoffer expert witness fees.\n(5) L.6「加州：判决后动议、增减额与和解要约」\n> California has two motions with no direct federal counterpart: a motion to vacate the judgment and enter a different judgment when the judgment rests on an incorrect legal basis or is inconsistent with the facts found or the special verdict (`CCP § 663`), and a motion to reconsider a prejudgment order, made within 10 days and based on new or different facts, circumstances, or law (`CCP § 1008`).", "evidence": "L-3.md 的 5 个加州框（第 475、659、753、838、896 行）均无 `> ` 行。中文内容（§ 473(b) 的 6 个月和律师过错宣誓书、§ 473.5、§ 917.1 的 1.5 倍/2 倍、§ 998 的 10 天/30 天、Civ. Code § 3291 的 10%）已核对无误。", "lens": "essay"}, {"file": "L-3", "code": "L.6", "topic": "§ 998 框没有交代加州诉讼费用的一般规则（CCP § 1032、§ 1033.5）", "kind": "thin", "severity": "low", "detail": "L.6 加州框「和解要约」（L-3 第 838 行起）把 § 998 的后果写全了，但没有先讲加州诉讼费用的基线，读者看不出“不能获偿要约后的诉讼费用”“可以判给专家证人费”改变的是什么。联邦一侧的基线（`Rule 54(d)(1)`）在第 802、808 行已经写了。建议在该框表格前加两句：除法律另有规定外，胜诉方（prevailing party）有权当然获偿诉讼费用（`CCP § 1032(b)`）；可以列入的费用由 `CCP § 1033.5` 列举，律师费只有合同、成文法或法律另有规定时才列入，当事人自行聘请的专家证人的费用不在其内（法院指定的专家除外）。§ 998 因此有两层后果：把胜诉原告本来可以获偿的要约后费用取消，并倒过来由原告负担被告的费用；让法院可以判给平时不能获偿的专家证人费。英文：\n> In California, a prevailing party is entitled as a matter of right to recover costs (`CCP § 1032(b)`), but the fees of experts not ordered by the court are not allowable costs (`CCP § 1033.5(b)(1)`). `CCP § 998` alters both rules against a party who rejects an offer and fails to obtain a more favorable judgment.", "evidence": "grep “1032”“1033.5”“prevailing party” 在 L-3、L-2、M-1 中均为 0；L-3.md 第 838 行起的加州框和第 896 行起的对照框全文已读。", "lens": "essay"}, {"file": "L-3", "code": "L.6", "topic": "consent decree、mandatory injunction、prohibitory injunction 的译名与 N.1、O.1(c)、F.1 不一致", "kind": "contradiction", "severity": "low", "detail": "(1) L.6「永久禁令和**同意判决**（consent decree）」及后文「同意判决」：O.1(c) 把同一英文写作「**同意令**（consent decree）」，N.1、N.2、G.7 把 consent judgment 写作「合意判决」。三个名称应当统一，建议 L.6 改为「**合意判决**（consent decree）」，与 N.1 的「合意判决」「合意撤诉」一致。(2) L.6 加州部分「命令作为的禁令（mandatory injunction）因上诉而自动中止，禁止作为的禁令（prohibitory injunction）不中止」：F.1 的定义是「**禁止性禁令**（prohibitory injunction）和**强制性禁令**（mandatory injunction）」，F.1 加州表和 O.1(c) 都用这两个名称。应改为「强制性禁令（mandatory injunction）」「禁止性禁令（prohibitory injunction）」。规则内容三处一致（加州强制性禁令因上诉自动中止，禁止性禁令不中止）。", "evidence": "Grep：「consent decree」L-3 L.6 为「同意判决」，O-1 O.1(c) 为「同意令」；「合意判决」N-1×6 行、G-2 G.7×1；「强制性禁令」「禁止性禁令」见 F-1 F.1、O-1 O.1(c)；术语表无这几条。", "lens": "consistency"}, {"file": "L-3", "code": "L.6", "topic": "hearing、civil docket、material fact 三处用词与 L.3、O.1(a) 不一致", "kind": "contradiction", "severity": "low", "detail": "(1) L.6「须在为此排定的听审日之前的合理期间内送达」（Rule 68(c)）和「加州简易判决动议的通知期是听审前 81 天」：改为「听证日」「听证前 81 天」，与 L.3 一致。(2) L.6「在法院的民事案卷（civil docket）中登记」「自案卷登记之日起满 150 天」：O.1(a) 写「书记官把判决记入民事案卷登记表（civil docket）」，O.2 写「案卷登记表」，而「案卷」在 O.2 指上诉案卷（record）。应改为「民事案卷登记表（civil docket）」「自记入案卷登记表之日起满 150 天」。(3) L.6 图注「依宣誓书等证据材料，重要事实没有真正的争议」：改为「重大事实没有真实争议」，与 L.3 和术语表一致。", "evidence": "Grep：L-3「听审」L.6×2；「civil docket」L-3 L.6 为「民事案卷」，O-1 O.1(a) 为「民事案卷登记表」；L-3「重要事实」L.6×1；术语表第 237 行 Genuine Dispute of Material Fact 重大事实的真实争议。", "lens": "consistency"}, {"file": "L-3", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- entry of judgment：全科有几种译法（…判决登记 / …从判决登记 / …决登记的认定 / …都从判决登记），本文件第 40 行作“…判决登记”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- civil docket：全科有几种译法（…院的民事案卷 / …事案卷登记表），本文件第 40 行作“…入法院的民事案卷”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "I-1": [{"file": "I-1", "code": "I.3", "topic": "加州框缺英文规则行（5 个框）：任意合并、请求合并与交叉起诉状、必要当事人与不可或缺的当事人、参加诉讼、对案外人的交叉起诉状", "kind": "missing", "severity": "medium", "detail": "5 个加州框都没有英文（官方范围把 “Conditionally necessary parties” 单列）。建议补：\n(1) I.1「加州的任意合并」\n> In California, parties may be joined if the right to relief arises out of the same transaction, occurrence, or series of transactions or occurrences and a common question of law or fact will arise, or if they have, or there is asserted against them, a claim, right, or interest adverse to the other side in the property or controversy that is the subject of the action (`CCP §§ 378, 379`). An objection to misjoinder is waived unless raised by demurrer or answer.\n(2) I.2「加州的请求合并与交叉起诉状」\n> A California plaintiff may join any causes of action it has against the defendant (`CCP § 427.10`), and a defendant asserts its own claims against the plaintiff, a co-party, or a nonparty by cross-complaint (`CCP § 428.10`). The court may consolidate actions involving a common question of law or fact or order separate trials (`CCP § 1048`).\n(3) I.3(b)「加州的必要当事人与不可或缺的当事人」\n> `CCP § 389` tracks Rule 19. A person who is subject to service and whose joinder will not deprive the court of subject-matter jurisdiction must be joined if complete relief cannot be accorded without that person, or if the person's claimed interest may be impaired or may expose a party to inconsistent obligations; if joinder is impossible, the court decides whether in equity and good conscience the action should proceed or be dismissed without prejudice, the absent person then being regarded as indispensable.\n(4) I.4「加州的参加诉讼」\n> Under `CCP § 387`, intervention of right tracks Rule 24(a). Permissive intervention is narrower than under Rule 24(b): the applicant must have a direct and immediate interest in the action, the intervention must not enlarge the issues, and the reasons for intervention must outweigh the existing parties' opposition.\n(5) I.5「加州：交叉起诉状不限于派生责任」\n> California has no third-party complaint. A defendant brings in a nonparty by cross-complaint, which need only arise out of the same transaction or occurrence as the claim against the defendant and, unlike Rule 14 impleader, is not limited to derivative liability (`CCP § 428.10(b)`). It may be filed without leave until the court sets a trial date (`CCP § 428.50`).", "evidence": "I-1.md 的 5 个加州框（第 249、460、845、1076、1318 行）均无 `> ` 行。中文内容（§§ 378、379、387、389、428.10、428.50、428.70）已核对无误。", "lens": "essay"}, {"file": "I-1", "code": "I.5", "topic": "100-mile bulge rule 的中文名称与 B.1、C.1(a)、G.7、I.6 不一致", "kind": "contradiction", "severity": "medium", "detail": "I-1 把 Rule 4(k)(1)(B) 的 100-mile bulge rule 写作「100 英里凸起规则」，共 14 处：I.1 两处（加粗定义「**100 英里凸起规则**（100-mile bulge rule）」和陷阱标题「100 英里凸起规则的适用范围」）、I.3(b) 四处、I.5 八处。这条规则的主讲节 B.1 定名为「**一百英里延伸规则**（100-mile bulge rule）」，C.1(a)、G.7、I.6 都用这个名称。I-1 的 14 处应全部改为「一百英里延伸规则」，首次出现处保留英文。规则内容本身各章一致（只适用于依 Rule 14、Rule 19 追加的当事人，距传票签发地 100 英里以内，可以跨越州界，任意合并的被告不适用），不必改。术语表没有这一条，建议同时补入「100-Mile Bulge Rule 一百英里延伸规则」。", "evidence": "06:52 UTC Grep：「凸起规则」只出现在 I-1（I.1×2、I.3(b)×4、I.5×8）；「一百英里延伸规则」见 B-1（B.1×8、B.1(a)×1、B.1(b)×1）、C-1 C.1(a)×1、G-2 G.7×1、I-2 I.6×1；glossary/civpro.tsv 无 bulge 条目。", "lens": "consistency"}, {"file": "I-1", "code": "I.2", "topic": "multidistrict litigation 写作「跨区诉讼」，D.1(a)、K.1、O.1 写「多区诉讼」", "kind": "contradiction", "severity": "low", "detail": "I.2 写「**跨区诉讼**（multidistrict litigation，简称 MDL）」和「跨区诉讼司法专门小组」。D.1(a)、K.1 都写「**多区诉讼**（multidistrict litigation，简称 MDL）」和「多区诉讼司法委员会（Judicial Panel on Multidistrict Litigation）」，O.1 也写「多区诉讼」。I.2 应改为「**多区诉讼**」和「多区诉讼司法委员会」。", "evidence": "06:52 UTC Grep：「跨区诉讼」只在 I-1 I.2 两处；「多区诉讼」见 D-1 D.1(a)×3、K-1 K.1×3、O-1 O.1×1；术语表无此条。", "lens": "consistency"}, {"file": "I-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- conservator：全科有几种译法（…财产监管人 / …财产管理人），本文件第 78 行作“…财产监管人”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
