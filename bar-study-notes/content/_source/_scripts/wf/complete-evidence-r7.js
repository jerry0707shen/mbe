export const meta = {
  name: 'complete-evidence-r7',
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
const cfg = {"subject": "evidence", "subjectName": "证据法", "caRequired": true, "files": [{"name": "P1-1", "codes": [], "title": "定义", "next": ""}, {"name": "A-1", "codes": ["A.1", "A.1(a)", "A.1(b)", "A.2"], "title": "证明价值", "next": "A.3"}, {"name": "B-1", "codes": ["B.1", "B.2", "B.3", "B.4", "B.5"], "title": "政策性排除", "next": "B.6"}, {"name": "C-1", "codes": ["C.1", "C.2", "C.3"], "title": "实物与书证", "next": "C.4"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.2(a)", "D.2(b)", "D.2(c)", "D.2(d)", "D.3", "D.3(a)", "D.3(b)"], "title": "品格证据", "next": ""}, {"name": "D-2", "codes": ["D.4", "D.5", "D.6", "D.7"], "title": "品格证据", "next": "D.8"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2", "E.2(a)", "E.2(b)"], "title": "弹劾", "next": ""}, {"name": "E-2", "codes": ["E.3", "E.4", "E.5", "E.6", "E.7", "E.8"], "title": "弹劾", "next": "E.9"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.3", "F.4"], "title": "证据的提出", "next": ""}, {"name": "F-2", "codes": ["F.5", "F.6", "F.7"], "title": "证据的提出", "next": ""}, {"name": "F-3", "codes": ["F.8"], "title": "证据的提出", "next": "F.9"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.1(b)", "G.1(c)"], "title": "传闻", "next": ""}, {"name": "G-2", "codes": ["G.2", "G.2(a)", "G.2(b)", "G.2(c)"], "title": "传闻", "next": ""}, {"name": "G-3", "codes": ["G.3", "G.3(a)", "G.3(b)", "G.3(c)", "G.3(d)"], "title": "传闻", "next": ""}, {"name": "G-4", "codes": ["G.3(e)", "G.3(f)", "G.3(g)", "G.3(h)", "G.3(i)"], "title": "传闻", "next": ""}, {"name": "G-5", "codes": ["G.3(j)", "G.3(k)", "G.3(l)", "G.3(m)", "G.3(n)"], "title": "传闻", "next": ""}, {"name": "G-6", "codes": ["G.4", "G.4(a)", "G.4(b)", "G.4(c)"], "title": "传闻", "next": "G.5"}, {"name": "H-1", "codes": ["H.1", "H.1(a)", "H.1(b)", "H.1(c)", "H.2"], "title": "特权", "next": ""}, {"name": "H-2", "codes": ["H.3", "H.4", "H.5", "H.6", "H.7"], "title": "特权", "next": "H.8"}]}
const units = [{"subject": "evidence", "subjectName": "证据法", "name": "H-2", "chapter": "H", "code": "H", "title": "特权", "en": "Privileges", "part": 2, "parts": 2, "codes": ["H.3", "H.4", "H.5", "H.6", "H.7"], "next": "H.8", "overview": false}]
const GAPS = {"H-2": [{"file": "H-2", "code": "H.8", "topic": "咨询师/个案工作者与被害人特权（官方提纲 II.E.4.d Counselor/caseworker and victim）", "kind": "missing", "severity": "high", "detail": "官方提纲把它列为一项具体特权，全科没有任何表述。现有各节放不进去，需要在 H 章章末新增一节 H.8（建议与商业秘密、投票、新闻工作者合为“加州法典规定的其他特权 | Other California Privileges”，各设小标题），并在 H 章导言的特权一览表（H-1.md:78–88）和章首加州框的对比表（H-1.md:260–267）各补一行，outline 同步增加 H.8。应写入的内容：\n\n规则：加州证据法典规定了三项结构相同的特权，联邦法没有对应规定。\n\n1. 性侵害咨询师与被害人特权（sexual assault counselor–victim privilege，`Cal. Evid. Code §§ 1035–1036.2`）\n- 规则（`§ 1035.8`）：性侵害的被害人，不论是否为当事人，有权拒绝披露并阻止他人披露其与性侵害咨询师之间的秘密交流。\n- 咨询师（`§ 1035.2`）：在强奸危机中心（rape crisis center）等以帮助性侵害被害人为主要目的的机构工作、受过规定的咨询培训并符合学历、经验或受督导条件的人，以及符合条件的被害人援助项目人员；不要求是持照的心理治疗师。\n- 秘密交流（`§ 1035.4`）：在咨询关系中以保密方式传递的信息；为促进被害人利益而在场的人，以及为传递信息或实现咨询目的合理必要而知悉的人，不破坏保密性。包括有关性侵害事实经过的全部信息，以及被害人此前或此后的性行为、对其性行为的意见和名声。\n- 持有人（`§ 1035.6`）：被害人；有监护人或财产管理人的由其持有；被害人死亡的由遗产代理人持有。可以主张的人：持有人、持有人授权的人、交流当时的咨询师；咨询师在场并有权主张时必须代为主张（`§ 1036`）。\n- 限制（`§ 1035.4`）：咨询师得到的信息是被害人所控告的性侵害事实经过的相关证据、该性侵害又是刑事程序的标的的，法院认定其证明价值超过强制披露对被害人、治疗关系和治疗服务的影响时，可以强制披露；与虐待儿童有关的程序中同样可以。程序上，法官先在法官室内不公开审查，再在陪审团不在场时听证，裁定哪些内容可以披露；被害人性行为的证据仍受 `§§ 352, 782, 1103` 限制。\n- 性侵害的范围（`§ 1036.2`）：强奸、与未成年人非法性交、鸡奸、口交、异物插入、对儿童的猥亵行为等及其未遂。\n\n2. 家庭暴力咨询师与被害人特权（domestic violence counselor–victim privilege，`§§ 1037–1037.8`）\n- 规则（`§ 1037.5`）：家庭暴力的被害人，不论是否为当事人，有权在任何程序中拒绝披露并阻止他人披露其与家庭暴力咨询师之间的秘密交流；可以主张的人与上一项相同，咨询师在场时须代为主张（`§ 1037.6`）。\n- 咨询师（`§ 1037.1`）：受雇于家庭暴力被害人服务机构（为被害人及其子女提供庇护、项目或服务的非政府机构等），为被害人提供建议或帮助，并受过至少 ==40 小时==规定培训的人，有无报酬不论。\n- 秘密交流（`§ 1037.2(a)`）：包括有关历次家庭暴力的事实经过、被害人或施暴人的子女、被害人与施暴人关系的全部信息。\n- 限制（`§ 1037.2(b)`）：信息是针对被害人或其他家庭成员的犯罪的相关证据、该犯罪又是刑事程序的标的的，法院认定证明价值超过披露对被害人、咨询关系和咨询服务的影响时，可以强制披露；被害人已经死亡，或者不是对施暴人的刑事诉讼中的控告证人的，法院可以强制披露；与虐待儿童有关的程序同上。法官同样先作不公开审查。\n- 咨询师须把保密的限制告知被害人（`§ 1037.8`）；家庭暴力的定义依 `Cal. Fam. Code § 6211`（`§ 1037.7`）。\n\n3. 人口贩运个案工作者与被害人特权（human trafficking caseworker–victim privilege，`§§ 1038–1038.2`）\n- 规则（`§ 1038`）：人口贩运的被害人，不论是否为当事人，有权拒绝披露并阻止他人披露其与人口贩运个案工作者之间的秘密交流；持有人、持有人授权的人和交流当时的个案工作者可以主张，个案工作者在场并有权主张时必须主张，并须把保密的限制告知被害人。\n- 限制（`§ 1038.1`）：信息是针对被害人的犯罪的相关证据、该犯罪又是刑事程序的标的的，法院认定证明价值超过披露对被害人、咨询关系和咨询服务的影响时，经不公开审查可以强制披露。\n- 被害人的定义依 `Cal. Penal Code § 236.1`（`§ 1038.2`）。\n\n共同规则：三项特权都列在 `§ 912`（持有人未受强制而披露交流的重要部分或同意披露的，放弃；为实现咨询目的合理必要的秘密披露不构成放弃）和 `§ 917`（这些关系中的交流推定为秘密，由反对特权的一方证明不保密）之内；第八号提案保留特权的制定法规则，刑事案件中照常适用。\n\n联邦对比：联邦普通法没有对应的特权。心理治疗师特权只及于精神科医师、心理学家和持照的临床社会工作者（*Jaffee v. Redmond*，见 [[H.5]]），不具执照的危机中心咨询师不在其内；适用州法的民事案件依 `FRE 501` 适用加州的特权。\n\n与心理治疗师特权的区别（易错点）：咨询师不必持照；这三项特权不是绝对的，刑事程序和虐待儿童程序中法院可以权衡后强制披露。答题顺序：咨询师和机构是否符合定义 → 交流是否保密 → 谁在主张 → 是否已放弃 → 是否属于法院可以权衡强制披露的程序。", "evidence": "在 content/evidence 全目录 Grep `§ 1035|§ 1037|§ 1038|咨询师|个案工作者|counselor|caseworker|人口贩运`，无一命中（提交前再次确认，H-1.md、H-2.md 计数均为 0）。H-2.md 各节标题只有 H.3–H.7；H-1.md:78–88 的特权一览表、H-1.md:249–268 的章首加州框、H-2.md:442–646 的 H.5 都没有提到。提要 digest.txt 中也没有。", "lens": "scope"}, {"file": "H-2", "code": "H.8", "topic": "新闻工作者庇护法（官方提纲 II.E.4.j Newspersons）", "kind": "missing", "severity": "high", "detail": "官方提纲把它列为一项具体特权。证据法一科只在 H.4 说联邦普通法不承认记者特权（H-2.md:288、301），加州的规则没有写；需要写入章末新增的 H.8（小标题“新闻工作者的豁免 | Newsperson's Shield Law”）。宪法一科 P.2“记者的作证义务与搜查”（conlaw/P-1.md:798–800）有四句概要，可以交叉引用 [[conlaw:P.2]]，但本科要有能答题的完整表述：\n\n规则（`Cal. Evid. Code § 1070`；`Cal. Const. art. I, § 2(b)`，1980 年写入州宪法）：报纸、杂志等定期出版物、通讯社的出版人、编辑、记者和其他受雇或有关联的人，广播电视台的新闻记者和其他受雇或有关联的人，包括曾经担任这些职务的人，拒绝披露下列两类信息的，司法、立法、行政机关以及其他有权签发传唤令的机构不得判其藐视：\n- 为发表而取得的信息的来源（source）；\n- 在为向公众传播而采集、接收、处理信息的过程中取得或准备的未发表信息（unpublished information），包括没有向公众传播的笔记、剪余片段（outtakes）、照片、录音录像等一切资料，即使依据这些资料写成的报道已经发表（`§ 1070(c)`）。\n\n要件和范围：\n- 主张的人须证明自己属于条文列举的人，信息是在新闻采集过程中取得的，并且没有由其本人向公众传播。判例已把网络新闻出版者包括在内（*O'Grady v. Superior Court*）。\n- 未发表信息不以保密为条件：没有保密约定的信息、记者在公共场所的亲眼所见都在其内（*Delaney v. Superior Court*）。\n- 性质是免于藐视处罚的豁免（immunity from contempt），不是证据特权。记者或媒体本身是诉讼当事人的，拒绝披露仍可能受到藐视以外的制裁，例如发现程序上的制裁。记者是民事诉讼当事人（典型的是诽谤案被告）时，另有第一修正案和州宪法上有条件的记者特权，法院权衡五项因素：记者是否为当事人；信息是否触及原告请求的核心；原告是否已穷尽其他来源；保密对信息来源的重要性；原告是否已初步证明报道不实（*Mitchell v. Superior Court*）。\n\n强度（按要求披露的一方区分）：\n- 民事案件中针对非当事人的记者：豁免是绝对的，民事当事人没有足以压倒它的宪法权利（*New York Times Co. v. Superior Court*）。\n- 检方要求披露：同样不能突破，人民依州宪法享有的正当程序权不足以压倒庇护法（*Miller v. Superior Court*）。\n- 刑事被告要求披露：可以凭联邦宪法上的公平审判权突破。被告先证明有合理的可能性（reasonable possibility）表明该信息对辩护有实质帮助，不必证明它触及案件的核心；然后法院权衡四项因素：未发表信息是否保密或敏感；庇护法所要保护的利益；信息对被告的重要性；有无其他来源（*Delaney*）。\n\n第八号提案：证据求真条款明文规定不影响新闻界既有的制定法和宪法权利（`Cal. Const. art. I, § 28(f)(2)`），[[A.1(a)]] 的保留项清单宜一并列出这一项。\n\n联邦对比：没有联邦庇护法，联邦证据规则也没有条文；第一修正案不给记者拒绝向大陪审团作证的特权（*Branzburg v. Hayes*），部分上诉法院在其他场合承认有条件的保护（H.4 已写）。适用州法的民事案件依 `FRE 501` 适用州的保护。联邦题按没有特权作答，加州论述题按庇护法分析。\n\n答题顺序：是否属于受保护的人 → 要求披露的是来源还是未发表信息 → 记者是当事人还是第三人 → 谁要求披露（民事当事人或检方：绝对；刑事被告：*Delaney* 的门槛加权衡）→ 后果只是不得判藐视。易错点：把庇护法说成“特权”；以为只保护保密的消息来源；以为刑事案件中一律让步。\n\n另：章首加州框“加州的特权全部规定在《加州证据法典》中”（H-1.md:250）一句宜相应调整，庇护法同时规定在州宪法。", "evidence": "在 content/evidence 全目录 Grep `§ 1070|庇护法|shield law|newsperson|新闻工作者|Delaney`，无命中（`shield` 只命中 D-1.md:732 的 rape shield rule）；`记者` 只命中 H-2.md:288（图中“记者与消息来源”列在联邦普通法不承认的特权之下）和 H-2.md:301（*Branzburg* 一条）。加州规则只出现在另一科 conlaw/P-1.md:798–800。", "lens": "scope"}, {"file": "H-2", "code": "H.8", "topic": "商业秘密特权（官方提纲 II.E.4.g Trade secrets）", "kind": "missing", "severity": "high", "detail": "官方提纲把它列为一项具体特权，证据法一科没有规则表述，需要写入章末新增的 H.8（小标题“商业秘密特权 | Trade Secret Privilege”）。民事诉讼一科就联邦法写的是“商业秘密不是特权”（civpro/J-2.md:251–256），只读本科的读者不知道加州有制定法上的特权。应写入：\n\n加州规则（`Cal. Evid. Code § 1060`）：商业秘密的所有人（owner of a trade secret）有权拒绝披露该秘密，并阻止他人披露；由所有人或其代理人、雇员主张；条件是承认特权不会掩盖欺诈，也不会以其他方式造成不公正（if the allowance of the privilege will not tend to conceal fraud or otherwise work injustice）。\n\n要件与判断标准：\n- 商业秘密的定义依 `Cal. Civ. Code § 3426.1(d)`：配方、模式、汇编、程序、装置、方法、技术、工艺等信息，因不为公众或可从其披露、使用中获得经济价值的人所普遍知悉而具有独立的经济价值，并且持有人采取了合理的保密措施。刑事案件另见 `Cal. Penal Code § 499c(a)(9)`。\n- 这是有条件的特权，不是绝对的。举证分三步（*Bridgestone/Firestone, Inc. v. Superior Court*）：主张特权的一方先证明所涉信息是商业秘密；请求披露的一方须作出具体的初步说明，表明该信息对证明或抗辩本案诉因的某一实质要件相关而且必要，是公正解决案件所必需的；此后由特权持有人说明保护令（protective order）为什么不足以保护其利益。法院通常的处理是附保护令披露（限定可以查阅的人和用途、封存记录），而不是一概拒绝披露。\n- 裁定方式：法官可以在法官室内不公开审查（`§ 915(b)`），这是 `§ 915(a)` 的例外（F.8 已提到）。\n- 例外：承认特权会掩盖欺诈或造成不公正的，特权不成立。\n\n刑事案件的程序（`§§ 1061–1063`）：所有人（或经其同意的检方）可以申请保护令，须提交基于亲身知识的宣誓书，在不泄露内容的前提下指明所称的商业秘密；申请人以优势证据证明签发保护令适当的，法院限制该秘密的使用和传播（`§ 1061`）。申请方证明公开审理有使商业秘密泄露的实质可能、泄露会给所有人造成严重损害，并且没有压倒性的公开审理利益的，法院可以就相关部分不公开审理，但不得因此侵害被告的宪法权利（`§ 1062`）；有关物品可以封存（`§ 1063`）。\n\n相关规则：商业秘密侵害诉讼中，法院须以保护令、不公开听证、封存记录等合理手段保守所称的商业秘密（`Cal. Civ. Code § 3426.5`）；原告须在就该秘密开始发现之前，以合理的具体程度指明所称的商业秘密（`Cal. Code Civ. Proc. § 2019.210`）。\n\n联邦对比：联邦证据规则没有商业秘密特权（拟议的 FRE 508 未被采纳），商业秘密不当然免于发现（*Federal Open Market Committee v. Merrill*）。持有人只能依 `Fed. R. Civ. P. 26(c)(1)(G)` 申请保护令，或者依 `Rule 45(d)(3)(B)(i)` 申请撤销、修改传唤令，法院权衡披露的必要与造成的损害，通常附条件准许披露（可交叉引用民事诉讼一科相应小节）。适用州法的民事案件依 `FRE 501` 适用州特权法，`§ 1060` 可以适用。\n\n易错点：在加州论述题中写“商业秘密不是特权”是错的；但加州的特权也不是绝对的，典型结果是附保护令披露，掩盖欺诈或造成不公正时不适用。H 章导言的特权一览表（H-1.md:78–88）同步补一行。", "evidence": "在 content/evidence 全目录 Grep `§ 1060|商业秘密|trade secret`，只有 F-3.md:758 在讲 `§ 915(a)` 的例外时顺带列举“官方信息、线人身份、商业秘密”几个字，没有规则。H-1.md:78–88 一览表、H-1.md:249–268 章首加州框、H-2.md 各节都没有。civpro/J-2.md:251 只写了联邦法下商业秘密不是特权。", "lens": "scope"}, {"file": "H-2", "code": "H.7", "topic": "官方信息特权（政府秘密）（官方提纲 II.E.4.k Official information (governmental secrets) and identity of informer 的前半项）", "kind": "missing", "severity": "high", "detail": "官方提纲把“官方信息（政府秘密）”与“线人身份”并列。H.7 只写了线人身份（`§§ 1041–1042`），官方信息特权没有规则表述；联邦的国家秘密特权只有 H.4 中一句话。建议在 H.7“政府线人特权的范围”之前增设小标题“官方信息特权 | Official Information Privilege”（`§§ 1040–1042` 在法典中同属一个条目），节名和 outline 相应改为“官方信息、线人与神职人员特权”；如编排上更方便，也可并入章末新增的 H.8。应写入：\n\n一、加州（`Cal. Evid. Code § 1040`）\n1. 定义（`§ 1040(a)`）：**官方信息**（official information）指公职人员在履行职务中秘密取得（acquired in confidence）、在主张特权之前没有向公众公开或正式披露的信息。\n2. 持有人和主张：特权属于公共机构（public entity），由其授权的人主张；可以拒绝披露，也可以阻止他人披露。私人当事人和提供信息的人不能主张。\n3. 两种情形（`§ 1040(b)`）：(1) 绝对的：联邦国会的法律或加州制定法禁止披露的，法院不作权衡；(2) 有条件的：披露违背公共利益，即为信息保密的必要超过为司法公正而披露的必要（the necessity for preserving the confidentiality of the information outweighs the necessity for disclosure in the interest of justice）。权衡时不得考虑公共机构作为当事人对诉讼结果的利益；有权同意的人已同意在该程序中披露的，不得依第 (2) 项主张。\n4. 裁定方式：法官不了解信息内容就无法裁定的，可以要求在法官室内、只有有权主张特权的人在场时披露；认定特权成立的，不得对外披露（`§ 915(b)`）。这是 `§ 915(a)`“不得为裁定特权而要求披露”的例外。\n5. 主张成立的后果（`§ 1042(a)`）：刑事案件中，州或公共机构依本条目（官方信息或线人身份）主张特权获得支持的，法院须就该信息具有实质意义（material）的争点，作出法律所要求的、对提起程序的公共机构不利的命令或事实认定，例如删除有关证言、驳回指控；联邦法律禁止披露的除外。依表面有效的令状搜查的，检方不必为证明搜查合法而披露官方信息（`§ 1042(b)`）。民事案件没有这种后果，信息只是不得强制披露。\n6. 与相邻规则的关系：`§ 1041` 是同一结构下针对线人身份的特别规定（本节已写）。警察人事档案的披露另有 Pitchess 动议程序（`§§ 1043–1045`），刑事程序一科已写，可交叉引用。\n\n二、联邦\n联邦证据规则没有条文（拟议的 FRE 509 未被国会采纳），依 `FRE 501` 适用普通法：\n1. **国家秘密特权**（state secrets privilege）：保护披露后有危及国家安全的合理危险的军事、外交、情报秘密。特权属于政府，私人当事人不能主张也不能放弃；须由主管该事项的部门首长亲自考虑之后正式提出。法院自行判断主张是否成立，但不得为此强迫披露特权所要保护的内容；对方的需要越大，法院审查越仔细，但特权一旦成立就是绝对的，再大的需要也不能突破（*United States v. Reynolds*）。后果是该证据退出案件，诉讼照常进行；诉讼标的本身就是国家秘密的，驳回起诉（*Totten v. United States*；*Tenet v. Doe*）。\n2. 其他政府信息的普通法特权是有条件的：审议过程特权（deliberative process privilege）保护作出决定之前的、属于审议性质的意见和建议，不保护事实和最终决定；执法调查档案也有类似的有条件保护。法院权衡披露的需要与保密的利益。总统通讯的行政特权见 [[conlaw:D.4]]。\n\n三、对比要点：加州是制定法上的一般特权，覆盖各级公共机构秘密取得的信息，除法律禁止披露的以外一律权衡，并明文规定刑事案件中的不利裁定；联邦只有国家秘密特权是绝对的，其余靠普通法逐项权衡。答题顺序：信息是否由公职人员在履职中秘密取得且未公开 → 是否由公共机构授权的人主张 → 有无法律禁止披露（绝对）→ 否则权衡保密与披露的必要 → 刑事案件中适用 `§ 1042(a)`。H 章导言的特权一览表（H-1.md:78–88）在“政府线人特权”一行之前补一行。", "evidence": "在 content/evidence 全目录 Grep `§ 1040|官方信息|official information`，只有 F-3.md:758 在讲 `§ 915(a)` 的例外时顺带列举；Grep `国家秘密|state secrets|Reynolds|审议过程|deliberative` 只命中 H-2.md:284（图中“政府线人、国家秘密”一格）和 H-2.md:304（“政府一方另有国家秘密特权（*United States v. Reynolds*）”一句）。通读 H-2.md:885–1068 的 H.7，正文和加州框（1054–1060 行）只有线人身份和神职人员两项。", "lens": "scope"}, {"file": "H-2", "code": "H.8", "topic": "投票内容的特权（官方提纲 II.E.4.i Vote disclosure）", "kind": "missing", "severity": "medium", "detail": "官方提纲把它列为一项具体特权，全科没有表述，需要写入章末新增的 H.8（小标题“投票特权 | Privilege to Protect Secrecy of Vote”）。内容不多，可以直接照此写：\n\n加州规则（`Cal. Evid. Code § 1050`）：在以秘密投票（secret ballot）方式举行的公共选举（public election）中投票的人，本人主张时，有权拒绝披露其投票的内容（the tenor of his vote），即投给了谁、赞成还是反对。\n\n两项例外：\n- 该人是非法投票的（voted illegally），例如没有投票资格或者重复投票。是否非法投票是特权的前提事实，由法官认定；认定为非法投票的，可以强制其说明投给了谁。\n- 该人此前已经就投票内容作过不受特权保护的披露（previously made an unprivileged disclosure）。\n\n范围：持有人是投票人本人，只有本人可以主张。特权只保护投票的内容，不保护是否投过票、在哪里投票等事实。依据是投票秘密原则（`Cal. Const. art. II, § 7`）。典型场景是选举争议诉讼中要求选民说明投给了谁：合法选民可以拒绝，非法投票的人不能。非法投票的人虽然没有这项特权，回答可能使其入罪的，仍可以主张不自证其罪特权（`§ 940`，见 [[H.6]]）。\n\n联邦对比：联邦证据规则没有条文。1972 年的规则草案有内容相同的一条（拟议的 FRE 507：秘密投票的政治选举中有权拒绝披露投票内容，非法投票的除外），未被国会采纳；联邦法院依 `FRE 501` 按普通法承认这一特权，适用州法的民事案件适用州特权法。\n\nH 章导言的特权一览表（H-1.md:78–88）同步补一行。", "evidence": "在 content/evidence 全目录 Grep `§ 1050|投票|选票|vote`，命中的都是陪审员投票、陪审团裁决等无关语境，没有关于选民投票特权的内容；H-1.md、H-2.md 中 `§ 1050` 计数为 0。", "lens": "scope"}, {"file": "H-2", "code": "H.8", "topic": "加州特有的制定法特权：辅导员/个案工作者与被害人、官方信息、商业秘密、投票内容、新闻工作者", "kind": "missing", "severity": "medium", "detail": "官方考试大纲在 Particular privileges 下列有 d. Counselor/caseworker and victim、g. Trade secrets、i. Vote disclosure、j. Newspersons、k. Official information (governmental secrets) and identity of informer，教材 H 章只讲了其中的线人身份。这几项联邦证据规则都没有对应条文，正属于大纲要求比较的“加州有而联邦没有”的内容。需要在 H 章末尾新增一节 H.8“加州的其他制定法特权”（官方信息也可以并入 H.7 的加州线人特权框），每项写明持有人、保护对象、例外和联邦对照；H 章章首加州框的对比表和 H.4“联邦不承认的特权”一段各加一句指引。应写内容如下。\n\n1. 辅导员、个案工作者与被害人。\n（1）性侵害辅导员与被害人特权（Cal. Evid. Code §§ 1035–1036.2）：性侵害的被害人不论是不是当事人，都有权拒绝披露并阻止他人披露自己与性侵害辅导员（sexual assault counselor）之间的秘密交流（§ 1035.8）。持有人是被害人；有监护人的由监护人持有，被害人死亡的由遗产代理人持有（§ 1035.6）。辅导员在场并且有权主张时必须代为主张（§ 1036）。例外：在追诉该性侵害的刑事程序以及涉及虐待儿童的程序中，法院认定信息的证明价值超过披露对被害人、治疗关系和治疗服务的影响的，可以命令披露，法院可以先在不公开的程序中审查（§ 1035.4）。\n（2）家庭暴力辅导员与被害人特权（§§ 1037–1037.8）：结构相同（§ 1037.5）；法院在有关的刑事程序中可以按同样的权衡命令披露（§ 1037.2）。\n（3）人口贩运个案工作者与被害人特权（§§ 1038–1038.2）：结构相同。\n联邦对照：联邦普通法没有这类特权；辅导员本身是持证心理治疗师或临床社会工作者的，才可能适用 Jaffee 的心理治疗师特权。\n英文表述：In California, a victim of sexual assault, domestic violence, or human trafficking has a privilege to refuse to disclose, and to prevent another from disclosing, a confidential communication with a sexual assault counselor, domestic violence counselor, or human trafficking caseworker. The court may compel disclosure in a related criminal proceeding if the probative value of the information outweighs the effect of disclosure on the victim and the counseling relationship. The Federal Rules have no counterpart.\n\n2. 官方信息特权（official information，§ 1040）。官方信息指公职人员在履行职务过程中秘密取得、在主张特权之前没有向公众公开的信息。公共机构有权拒绝披露并阻止他人披露，条件是下列之一：（a）联邦国会的法律或加州的制定法禁止披露，这时特权是绝对的；（b）保密的必要超过为实现公正而披露的必要，由法院权衡，权衡时不得考虑公共机构作为当事人对诉讼结果的利害。法院为裁定这项主张可以要求在不公开的程序中向法官披露（§ 915(b)）。刑事案件中法院支持了特权主张的，须就该信息对之有实质意义的争点作出对检方不利的裁定或认定（§ 1042(a)），与线人特权共用这一后果。联邦对照：相近的是国家秘密特权（United States v. Reynolds）等普通法上的政府特权。\n英文表述：A public entity has a privilege to refuse to disclose official information, that is, information acquired in confidence by a public employee in the course of duty and not open to the public, if disclosure is forbidden by a federal or California statute, or if the necessity for preserving confidentiality outweighs the necessity for disclosure in the interest of justice. If the privilege is sustained in a criminal case, the court must make an order or finding adverse to the prosecution on any issue to which the information is material.\n\n3. 商业秘密特权（§ 1060）。商业秘密的所有人（可由其代理人或雇员代为主张）有权拒绝披露并阻止他人披露该秘密，条件是准许特权不会有助于掩盖欺诈或者以其他方式造成不公正。这是有条件的特权：对方证明该信息为证明或抗辩所必需的，法院通常命令披露并附保护令；刑事案件中的保护令、不公开审理和封存程序见 §§ 1061–1063。联邦对照：联邦法没有这项证据特权，靠发现程序中的保护令处理（FRCP 26(c)(1)(G)）。\n英文表述：The owner of a trade secret has a privilege to refuse to disclose the secret, and to prevent another from disclosing it, if allowing the privilege will not tend to conceal fraud or otherwise work injustice.\n\n4. 投票内容特权（§ 1050）。在以秘密投票方式进行的公共选举中，任何人有权拒绝披露自己投票的内容，除非他的投票是违法的，或者他此前已经在不受特权保护的情况下披露过。\n英文表述：A person has a privilege to refuse to disclose the tenor of his or her vote at a public election by secret ballot, unless the person voted illegally or previously made an unprivileged disclosure of the vote.\n\n5. 新闻工作者的保护（newsperson's shield law，§ 1070；Cal. Const. art. I, § 2(b)）。报纸、期刊、通讯社、广播电视的发行人、编辑、记者以及与其有工作关系的人，拒绝披露消息来源，或者拒绝披露为向公众传播而采集、接收、加工信息过程中取得的未发表信息（包括笔记、未播出的录像、照片等）的，不得被认定为藐视法庭。要点：（a）它是免于藐视处罚的豁免，不是严格意义上的特权；新闻工作者本人是民事诉讼当事人的，法院仍可以施加藐视以外的制裁，这时另有基于第一修正案的有条件保护（Mitchell v. Superior Court）。（b）刑事被告依联邦宪法享有的公正审判权可以压倒它：被告先证明有合理的可能该信息对辩护有实质帮助，法院再权衡信息是否秘密或敏感、保护法所维护的利益、信息对被告的重要性、有无其他来源（Delaney v. Superior Court）。（c）检方不能以自己的正当程序权利突破这一保护（Miller v. Superior Court）。联邦对照：Branzburg v. Hayes，联邦普通法不承认记者特权（H.4 已写）。\n英文表述：Under California's shield law, a newsperson may not be held in contempt for refusing to disclose a source or unpublished information obtained in gathering news for the public. The protection is an immunity from contempt rather than a privilege, and it yields to a criminal defendant's federal constitutional right to a fair trial when the defendant shows a reasonable possibility that the information will materially assist the defense.", "evidence": "在 H-1.md、H-2.md 中检索 § 1035、§ 1037、§ 1038、§ 1040、§ 1050、§ 1060、§ 1070、trade secret、newsperson、counselor、caseworker、官方信息、商业秘密、投票、辅导员，均无命中。H.7 的两个加州框（H-2 第 1054、1062 行起）只有 §§ 1041–1042（线人）和 §§ 1032–1034（神职人员）。记者只在 H-2 第 301 行的联邦部分出现（Branzburg）。F-3 第 758 行在 § 915 的例外里顺带提到“官方信息、线人身份、商业秘密”，全书没有解释。官方大纲 content/scope/evidence.txt 第 95–109 行列有这几项。", "lens": "essay"}, {"file": "H-2", "code": "H.5", "topic": "加州心理治疗师特权的例外清单缺犯罪或侵权例外（§ 1018）等", "kind": "thin", "severity": "low", "detail": "H.5 加州框列了病人诉讼例外（§ 1016）、法院指定的治疗师（§ 1017）和危险病人例外（§ 1024）。H.4 的医师特权框写了对应的犯罪或侵权例外（§ 997），心理治疗师一侧却没有，读者容易以为这项特权没有这一例外。建议补一项“其他例外”：\n- 为使人实施或计划实施犯罪、侵权，或者为在犯罪、侵权之后逃避发现或抓捕而寻求或取得治疗师服务的，特权不适用（Cal. Evid. Code § 1018）。注意加州的例外包括侵权，范围比通常所说的犯罪欺诈例外宽。\n- 治疗师与病人之间关于违反因这一关系产生的义务的争议（§ 1020）。\n- 病人是未满 16 岁的儿童，治疗师有合理理由相信其是犯罪的被害人，并且披露符合儿童的最大利益的（§ 1027）。\n英文表述：There is no psychotherapist-patient privilege in California if the therapist's services were sought or obtained to enable or aid anyone to commit or plan a crime or a tort, or to escape detection or apprehension after a crime or a tort (CEC § 1018).", "evidence": "H-2 第 636–645 行的加州框只有 §§ 1010、1014、1015、1016、1017、1024 和 Tarasoff；在 H-2 检索 § 1018、§ 1020、§ 1027 无命中；同文件第 433 行的医师特权框写了 § 997。", "lens": "essay"}, {"file": "H-2", "code": "H.5", "topic": "wrongful death 译“不当致死”", "kind": "contradiction", "severity": "low", "detail": "“特权的确立与依据”讲 Jaffee 案处（约第 468 行）写“同时依据联邦民权法和州的不当致死法”。D-1:908、G-2（499、638）、G-4（531、709、713、721）都用“不法致死”。应改为“州的不法致死法”。", "evidence": "Grep“不当致死|不法致死”：H-2:468 是唯一的“不当致死”，其余 8 处均为“不法致死”。", "lens": "consistency"}, {"file": "H-2", "code": "H.6", "topic": "corroborating circumstances 译“补强情况”", "kind": "contradiction", "severity": "low", "detail": "“与传闻规则的关系”下例题“主张特权的朋友”（约第 828 行）两次写“有补强情况清楚地表明……可信”（FRE 804(b)(3)(B)）。G-4 的 G.3(h) 把同一要件定义为“**佐证情况**（corroborating circumstances）”，小标题是“刑事案件中的佐证要求”，G-2 总表、E-1:294、G-6:495 也都用“佐证”。应改为“条件是有佐证情况清楚地表明乙的话可信”“FRE 804(b)(3)(B) 要求有佐证情况清楚地表明其可信”。", "evidence": "Grep“补强”只见 H-2:828（2 次）；“佐证”见 G-4（21 处）、G-2、G-3、G-5、G-6、E-1、D-2。实体内容（2024 年修订后综合全部情况判断）与 G-4:586 一致。", "lens": "consistency"}, {"file": "H-2", "code": "H.6", "topic": "H.6 章节标题与章节编号总表不一致", "kind": "contradiction", "severity": "low", "detail": "H-2 的 H.6 标题是“不自证其罪特权 | Privilege Against Self-Incrimination”，与术语译名表一致；但章节编号总表 content/outline/evidence.txt 第 92 行写的是“H.6 反对自证其罪特权”。全科 89 个节标题中只有这一处与总表不符。以术语表为准时，H-2 的标题和正文不必改，应把总表的 H.6 同步为“不自证其罪特权”；正文第 655 行的“又译反对自证其罪特权”可以保留。E-1、E-2、F-1、F-3、G-3 中残留的“反对自证其罪特权”已另条分别报告。", "evidence": "用脚本逐条比对 content/outline/evidence.txt 与各文件的 ##/### 标题，仅 H.6 不同；glossary/evidence.tsv：Privilege Against Self-Incrimination→不自证其罪特权；content/outline/criminal.txt H 章“供述与不自证其罪特权”。", "lens": "consistency"}, {"file": "H-2", "code": "H.7", "topic": "probable cause 译“合理根据”", "kind": "contradiction", "severity": "low", "detail": "加州框“加州的线人特权”（约第 1058 行）写“争点是逮捕或搜查有无合理根据的，法官确信线人可靠，也可以不要求披露（§ 1042(c)）”。同一节正文（约第 963、972、973、1047 行）以及 G-1、G-5 都用“相当理由”，刑法科术语表 Probable Cause→相当理由。应改为“有无相当理由”。", "evidence": "Grep“合理根据|相当理由”：H-2:1058 与同节 H-2:963/972/973/1047 不一致；G-1:785/796/823/825、G-5:432/436/443 用“相当理由”。", "lens": "consistency"}]}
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
