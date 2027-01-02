export const meta = {
  name: 'complete-torts-r1',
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
const cfg = {"subject": "torts", "subjectName": "侵权法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)"], "title": "故意侵权", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10"], "title": "故意侵权", "next": "A.11"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.2", "B.2(a)", "B.2(b)", "B.2(c)", "B.3", "B.4"], "title": "故意侵权的抗辩", "next": "B.5"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "过失", "next": ""}, {"name": "C-2", "codes": ["C.7", "C.8", "C.8(a)", "C.9", "C.10", "C.11", "C.11(a)"], "title": "过失", "next": ""}, {"name": "C-3", "codes": ["C.12", "C.13", "C.14", "C.15", "C.16"], "title": "过失", "next": ""}, {"name": "C-4", "codes": ["C.17", "C.18", "C.18(a)", "C.19", "C.20", "C.21", "C.22", "C.23", "C.24"], "title": "过失", "next": "C.25"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.1(b)", "D.1(c)", "D.2", "D.3"], "title": "过失侵权的抗辩", "next": "D.4"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.1(b)", "E.1(c)"], "title": "过失造成精神痛苦", "next": "E.2"}, {"name": "F-1", "codes": ["F.1", "F.1(a)", "F.1(b)", "F.1(c)", "F.2", "F.3", "F.4", "F.4(a)", "F.5"], "title": "对他人行为的责任", "next": "F.6"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5", "G.6"], "title": "多名被告的责任", "next": "G.7"}, {"name": "H-1", "codes": ["H.1", "H.1(a)", "H.1(b)", "H.1(c)", "H.1(d)"], "title": "经济侵权与其他侵权", "next": ""}, {"name": "H-2", "codes": ["H.2", "H.3", "H.3(a)", "H.3(b)", "H.3(c)", "H.3(d)", "H.4", "H.4(a)", "H.5", "H.5(a)", "H.5(b)", "H.5(c)"], "title": "经济侵权与其他侵权", "next": ""}, {"name": "H-3", "codes": ["H.6", "H.6(a)", "H.6(b)"], "title": "经济侵权与其他侵权", "next": "H.7"}, {"name": "I-1", "codes": ["I.1", "I.1(a)", "I.1(b)", "I.2", "I.3"], "title": "普通法上的严格责任", "next": "I.4"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.1(b)", "J.1(c)", "J.1(d)", "J.1(e)"], "title": "产品责任", "next": ""}, {"name": "J-2", "codes": ["J.2", "J.3", "J.3(a)", "J.4", "J.4(a)", "J.4(b)", "J.4(c)", "J.5"], "title": "产品责任", "next": "J.6"}]}
const units = [{"subject": "torts", "subjectName": "侵权法", "name": "A-1", "chapter": "A", "code": "A", "title": "故意侵权", "en": "Intentional Torts", "part": 1, "parts": 2, "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)"], "next": "", "overview": false}, {"subject": "torts", "subjectName": "侵权法", "name": "H-3", "chapter": "H", "code": "H", "title": "经济侵权与其他侵权", "en": "Economic and Other Torts", "part": 3, "parts": 3, "codes": ["H.6", "H.6(a)", "H.6(b)"], "next": "H.7", "overview": false}, {"subject": "torts", "subjectName": "侵权法", "name": "E-1", "chapter": "E", "code": "E", "title": "过失造成精神痛苦", "en": "Negligent Infliction of Emotional Distress", "part": 1, "parts": 1, "codes": ["E.1", "E.1(a)", "E.1(b)", "E.1(c)"], "next": "E.2", "overview": false}]
const GAPS = {"A-1": [{"file": "A-1", "code": "A.3", "topic": "恶意控告（官方提纲 I.B.3 Malicious prosecution；I.D 的抗辩也涵盖它）", "kind": "thin", "severity": "medium", "detail": "现状：恶意控告在官方提纲里是独立条目，教材只在 A.3「非法拘禁」末尾的无编号小节「恶意控告与滥用程序」里讲：五个要件各一句，加上适用于民事诉讼、检察官绝对豁免两段话和一个三点的加州框。没有规则框和英文规则表述，没有例题和易错点，章节编号总表里也查不到这个主题。各要件没有判断标准，抗辩和赔偿范围没有讲。建议在该小节内扩写（如认为应当独立成节，可在 A-2 章末新增 A.11，A.3 只留交叉引用），补以下内容：\n(1) 规则框：私人发动或促成针对原告的刑事程序，没有相当理由，主要出于使违法者受追究以外的目的，程序以有利于原告的结果终结的，负恶意控告责任（Restatement (Second) of Torts § 653）；民事程序结构相同（§ 674，已引）。\n(2) 发动或促成：签署控告书、宣誓申请逮捕令，或者向警方、检察官提供明知虚假的信息、施压要求起诉，算。如实陈述自己所知的情况、由检察官独立裁量决定起诉的，不算，即使信息事后证明有误（§ 653 cmt. g）。\n(3) 有利终结：算的有无罪判决、预审后被释放、大陪审团拒绝起诉、检察官正式放弃追诉、起诉书被撤销、上诉法院作出有利的终局裁定（§ 659）。不算的有：依与被追诉人的和解或妥协而撤诉、因被追诉人的不当行为使审判无法进行而撤诉、应其请求出于宽恕而放弃、已就同一事实另行起诉且尚未终结（§ 660）。程序未终结的不得起诉。\n(4) 相当理由：以被告发动程序时知道的事实为准，合理的人是否会相信原告实施了所控行为（§ 662）；事后查明无辜不等于当初没有相当理由。证据规则（§§ 663–667）：大陪审团起诉、预审后决定交付审判，是有相当理由的证据；原告曾被定罪的，即使上诉后撤销，也终局地确立相当理由，定罪系以欺诈、伪证取得的除外；无罪判决本身不是欠缺相当理由的证据。律师意见：被告向律师充分、如实披露了自己所知的全部事实，并善意依律师的意见行事的，确立相当理由（§ 666）。民事程序的门槛较低：合理相信所主张的事实存在，并合理相信依这些事实请求可能成立即可（§ 675）。\n(5) 恶意：主要目的不是追究违法或取得正当裁判，例如逼债、报复、逼迫对方和解。可以从欠缺相当理由推断恶意，不能反过来从恶意推断欠缺相当理由，两项须分别证明（§ 669、§ 669A）。\n(6) 抗辩：原告事实上有罪是完全抗辩，被告可以在本诉中以优势证据证明，不受原刑事程序结果的约束（§ 657）；法官、检察官享有绝对豁免（Imbler 已引）。\n(7) 赔偿：名誉损害、精神痛苦、被逮捕羁押的损害、为原程序辩护支出的合理费用（含律师费）和其他金钱损失；可以判惩罚性赔偿（§§ 670、671、681）。\n(8) 例题至少两个：店主向警方谎称顾客偷窃，顾客被起诉后宣告无罪（成立）；店主如实陈述所见，检察官自行决定起诉，后宣告无罪（不成立：没有促成，且有相当理由）。易错点一个：把无罪判决直接当作没有相当理由。\n(9) 加州框补充（现有三点保留）：要件为三项，即由被告提起或指使提起并以有利于原告的结果终结、没有相当理由、出于恶意（Bertero v. National General Corp., 1974）；一个诉讼含数项请求或数种责任理论的，其中任何一项没有相当理由并出于恶意即可成立（Bertero；Crowley v. Katleman, 1994）；向律师充分如实披露后善意依赖律师意见是完全抗辩（Bertero）；中间不利裁决规则：原诉法院曾在实体上驳回对方的简易判决或指示裁决动议，或者原诉原告曾在一审胜诉的，一般即确立相当理由，除非该裁决系以欺诈或伪证取得（Wilson v. Parker, Covert & Chidester, 2002；Parrish v. Latham & Watkins, 2017）；也适用于行政程序（Hardy v. Vial, 1957）；诉讼特权（Civ. Code § 47(b)）不阻却恶意控告之诉（H.1(c) 加州框已提到，应互相引用），但恶意控告之诉属于反 SLAPP 动议的适用对象，原告须在动议阶段证明有胜诉可能（CCP § 425.16；Jarrow Formulas, Inc. v. LaMarche, 2003）；公职人员在职务范围内发动或追行司法、行政程序的，即使出于恶意并且没有相当理由也不负责（Gov. Code § 821.6）。", "evidence": "读 A-1.md 第 797–852 行（小节「恶意控告与滥用程序」及加州框，第 845 行起）；全科 grep「恶意控告|malicious prosecution」只在 A-1 该小节、B-1（FTCA 列举清单）、C-4（存续之诉）、H-1（诉讼特权的例外）出现；A-1 中 grep「advice of counsel|律师意见|SLAPP|Bertero|Crowley|interim adverse|instigat|821.6」无命中；content/outline/torts.txt 中没有恶意控告的节号。", "lens": "scope"}, {"file": "A-1", "code": "A.3", "topic": "滥用程序（官方提纲 I.B.4 Abuse of process）", "kind": "thin", "severity": "low", "detail": "现状：A.3 末尾小节里只有一段话（定义、两项要件、借扣押令或传票逼迫对方的例子、不要求有利终结和欠缺相当理由）加对比表一行，没有规则框、例题和加州规则。应补：\n(1) 规则表述及英文：把刑事或民事的法律程序主要用于其本来用途之外的目的的，对由此造成的损害负责（Restatement (Second) of Torts § 682）。\n(2) 判断标准：仅仅出于不良动机起诉、把诉讼进行到底，不构成滥用程序，那是恶意控告的问题；必须在程序启动之后，另有把扣押、查封、逮捕令、传票、证据开示等具体程序当作筹码，谋取该程序本身不应给予的附带利益的行为或威胁，典型形态近于勒索（交出与案件无关的财产或放弃另一项权利，才撤回扣押）。程序用于其正常目的、只是附带有泄愤的动机的，不成立。被告起诉有相当理由、甚至最终胜诉，也不妨碍成立。\n(3) 典型例子：超额扣押以逼迫就另一件事和解；以刑事控告逼还民事债务；反复签发传票骚扰证人；借证据开示刺探与案件无关的商业秘密。\n(4) 赔偿：滥用行为造成的实际损害（财产被扣的损失、精神痛苦、名誉损害），出于恶意的可以判惩罚性赔偿。\n(5) 加州：要件相同（别有目的，加上程序进行中不属于正常用途的故意行为）；单纯提起或维持诉讼，即使目的不正当，也不构成滥用程序（Oren Royal Oaks Venture v. Greenberg, Bernhard, Weiss & Karma, Inc., 1986）；诉讼特权（Civ. Code § 47(b)）覆盖诉讼中的沟通行为，以这类行为为基础的滥用程序请求多被阻却（Rusheen v. Cohen, 2006），而恶意控告不受诉讼特权阻却。\n(6) 一个例题（债权人对价值远超债额的财产申请扣押，并表示对方就另一笔无关争议让步才解除），一个易错点（「原告必须证明原程序以有利于自己的结果终结」是恶意控告的要件，用于滥用程序是错误选项）。", "evidence": "读 A-1.md 第 813 行（滥用程序一段）和第 817–823 行对比表；全科 grep「滥用程序|abuse of process」只在 A-1 该小节和 B-1 的 FTCA 列举清单出现；grep「Rusheen|Oren Royal|§ 682」无命中。", "lens": "scope"}, {"file": "A-1", "code": "A.3", "topic": "恶意控告与滥用程序（malicious prosecution / abuse of process）没有规则框和英文表述，要件没有展开", "kind": "thin", "severity": "medium", "detail": "现状：加州考试范围提纲把 Malicious prosecution 和 Abuse of process 列为两个独立考点（I.B.3、I.B.4），教材只在 A.3「非法拘禁」末尾用一个 #### 小节处理：中文列出恶意控告五要件、滥用程序两要件和一张三方对比表，另有一个加州框。没有 :::rule 框，没有可以直接写进答卷的英文规则表述，没有例题；“发动或促成”“相当理由”“恶意”的判断方法、赔偿范围和抗辩都没有写。\n\n建议在该小节内补写（若编辑认为应独立成节，可移到 A-2 章末作新节）：\n\n1. 恶意控告规则框。中文：被告发动、促成或继续推进针对原告的刑事程序（多数州也包括民事诉讼），程序以有利于原告的结果终结，被告没有相当理由，并且主要出于使违法者受追究或使请求得到正当裁判以外的目的，原告因此受到损害的，构成恶意控告。\n> To recover for malicious prosecution, the plaintiff must prove that (1) the defendant initiated, procured, or continued a criminal proceeding (or, in most states, a civil proceeding) against the plaintiff, (2) the proceeding terminated in the plaintiff's favor, (3) the defendant lacked probable cause, (4) the defendant acted with malice, that is, primarily for a purpose other than bringing an offender to justice or securing the proper adjudication of the claim, and (5) the plaintiff suffered damages.\n\n2. 要件展开（出处为 Restatement (Second) of Torts，落笔时请核对条文号）：\n- 发动或促成（§ 653 评注）：如实向警方或检察官提供情况、是否追诉完全由官员自行决定的，不算发动程序；明知虚假而告发，或者施压、坚持要求追诉的，算。\n- 有利终结（§§ 658–660）：无罪判决、预审中被释放、大陪审团不予起诉、检察官正式放弃追诉都算；因和解、因被告人请求宽宥、因被告人自己的不当行为使审判无法进行而终结的不算。\n- 相当理由（§ 662）：被告合理地相信原告实施了所控的行为，并且该行为构成所控的罪名。民事程序中是合理地相信请求依法可能成立（§ 675）。向律师充分、如实披露全部事实后善意依其意见行事的，有相当理由（advice of counsel，§ 666）。治安法官裁定交付审判或大陪审团起诉，是有相当理由的证据；有罪判决即使后来被撤销，除非出于欺诈或伪证，也确定有相当理由；审判后的无罪判决本身不说明没有相当理由（§§ 663–667）。事实有争议时由陪审团认定事实，有无相当理由由法官判断。\n- 恶意（§ 668）：可以从没有相当理由推论恶意（§ 669），但不能从恶意反推没有相当理由，两项要件须分别证明。\n- 损害（§§ 670–671）：名誉损害、精神痛苦、因逮捕或羁押所受的损失、在原程序中支出的律师费等辩护费用；可以判惩罚性赔偿。\n- 抗辩：原告事实上有罪是完全抗辩，被告可以在本案中证明，原程序的无罪判决不妨碍（§ 657）；检察官和法官的绝对豁免（教材已有 Imbler）。\n- 民事程序（§ 674）：\n> One who takes an active part in the initiation, continuation, or procurement of civil proceedings against another is subject to liability for wrongful civil proceedings if he acts without probable cause and primarily for a purpose other than that of securing the proper adjudication of the claim, and the proceedings have terminated in favor of the person against whom they are brought.\n\n3. 滥用程序规则框。中文：把民事或刑事的法律程序主要用于该程序本来不是为之设计的目的的人，对由此造成的损害负责。要件是别有目的，以及在程序进行中故意实施了不属于该程序正常用途的行为；不要求程序以有利于原告的结果终结，也不要求没有相当理由。\n> One who uses a legal process, whether criminal or civil, against another primarily to accomplish a purpose for which it is not designed is subject to liability to the other for harm caused by the abuse of process (Restatement (Second) of Torts § 682). The plaintiff must show (1) an ulterior purpose and (2) a willful act in the use of the process that is not proper in the regular conduct of the proceeding. Favorable termination and lack of probable cause are not required.\n补一句界线：典型形态是把程序当作筹码，索取与案件无关的利益（近于敲诈）；仅仅出于恶意起诉、但按程序的正常用途把诉讼进行到底的，不是滥用程序，只可能是恶意控告。\n\n4. 分析顺序：拘禁或程序有无法律根据（没有 → 非法拘禁）→ 有表面有效的程序，且已以有利于原告的结果终结 → 恶意控告五要件 → 程序尚未终结或被告有相当理由 → 看程序启动之后有无滥用程序的行为。\n\n5. 例题两则：店主明知顾客没有偷窃仍报警并坚持追诉，指控因证据不足被撤回（恶意控告成立；改为店主如实陈述、由警方自行决定，则不算发动程序）；债权人申请扣押债务人的货车，表示只要债务人放弃另一宗无关的索赔就解除扣押（滥用程序成立，不必等原程序终结）。\n\n6. 加州框可补一句：加州滥用程序的要件相同；以诉讼中的沟通行为（提交诉状、声明等）为依据的滥用程序请求被诉讼特权阻却（Rusheen v. Cohen，2006；Cal. Civ. Code § 47(b)），恶意控告不受诉讼特权限制，与 H.1(c) 加州框一致。", "evidence": "/home/user/mbe/bar-study-notes/content/torts/A-1.md 第 797–823 行（小节全文，只有中文，无 :::rule、无例题；该文件正在被编辑，行号可能移动）和第 845–851 行（加州框，只讲 Sheldon Appel、Lackner、Zamos 三点）。Grep “malicious prosecution|abuse of process|恶意控告|滥用程序” 于 content/torts/*.md：其余只在 B-1（FTCA 列举）、C-4（生存之诉）、H-1（诉讼特权）顺带出现。提取的全部 110 个 :::rule 框中这两个词 0 次命中。content/scope/torts.txt 的 I.B.3、I.B.4 把两者列为独立考点。已用 law.cornell.edu/wex/malicious_prosecution 和 /wex/abuse_of_process 核对要件的一般表述。", "lens": "essay"}, {"file": "A-1", "code": "A.4", "topic": "innkeeper 的译名：A.4 作“旅店经营者”，C.3 等处作“旅馆”", "kind": "wrong", "severity": "low", "detail": "A.4「极端恶劣的行为」讲公共承运人严重侮辱顾客的规则（`Restatement (Second) of Torts § 48`）时写：“判例把旅店经营者对住客的责任也包括在内”。C.3（C-1）等处对同一类主体用“旅馆”。应改为“旅馆经营者”。", "evidence": "A-1 A.4 该句（全文唯一一处“旅店”）；C-1 C.3、C.6，C-4 C.18(a) 的“旅馆”。", "lens": "consistency"}, {"file": "A-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 600 行：“…刑法上的攻击罪（Assault）”，术语表作“威吓”。原文：刑法上的攻击罪（assault）有两种形态：使人预期即将被接触，或者殴击未遂。后一种不要求被害人察觉，所以室友持冰锥潜入、从背后挥拳打空，都可能构成犯罪（见 [[criminal:"}], "H-3": [{"file": "H-3", "code": "H.6(b)", "topic": "innkeeper 的译名：H.6(b) 作“旅店的住客”，C.3 等处作“旅馆”", "kind": "wrong", "severity": "low", "detail": "H.6(b)「原告的资格」写：“在公共场所受到烦扰的人、临时的访客、旅店的住客和雇员，对受干扰的土地没有占有利益，不能以私人妨害起诉”。C.3（C-1）等处用“旅馆与住客”。应改为“旅馆的住客和雇员”。", "evidence": "H-3 H.6(b) 该句（全文唯一一处“旅店”）；C-1 C.3“旅馆与住客”；全科“旅馆”28 处。", "lens": "consistency"}, {"file": "H-3", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- substantial：全科有几种译法（…实质的 / …干扰实质），本文件第 363 行作“…实质的”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
