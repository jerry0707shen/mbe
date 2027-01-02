export const meta = {
  name: 'fill-criminal-f4',
  description: 'Finish units of the bar notes: fill the gaps found by the subject audit, recheck, then add English with independent review and verification',
  phases: [
    { title: 'Fill', detail: 'one editor per file adds confirmed gaps' },
    { title: 'Recheck', detail: 'independent law check of every changed file' },
    { title: 'Overview', detail: 'write, review and finalize the subject overview' },
    { title: 'Inventory', detail: 'list every rule, exception and number that must survive the condensation' },
    { title: 'Condense', detail: 'cut repetition and secondary examples down to the target length' },
    { title: 'Check', detail: 'independent check against the inventory; restore anything lost' },
    { title: 'Enrich', detail: 'one editor per unit adds English rule sentences, glosses and labels' },
    { title: 'Review', detail: 'independent checks: accuracy of the English; nothing lost and coverage; every figure as rendered' },
    { title: 'Fix', detail: 'one editor per unit applies the findings' },
    { title: 'Verify', detail: 'final independent read of every English sentence' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const cfg = {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)", "A.4(b)", "A.4(c)"], "title": "一般原则", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7"], "title": "一般原则", "next": "A.8"}, {"name": "B-1", "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.3", "B.3(a)", "B.3(b)", "B.4"], "title": "杀人罪", "next": "B.5"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.2", "C.3"], "title": "其他犯罪", "next": ""}, {"name": "C-2", "codes": ["C.4", "C.5", "C.6", "C.7", "C.8"], "title": "其他犯罪", "next": ""}, {"name": "C-3", "codes": ["C.9", "C.10", "C.11"], "title": "其他犯罪", "next": "C.12"}, {"name": "D-1", "codes": ["D.1", "D.1(a)", "D.2", "D.3"], "title": "未完成罪", "next": ""}, {"name": "D-2", "codes": ["D.4", "D.5", "D.5(a)"], "title": "未完成罪", "next": "D.6"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.2", "E.3"], "title": "犯罪参与人", "next": "E.4"}, {"name": "F-1", "codes": ["F.1", "F.2", "F.3", "F.3(a)", "F.4", "F.4(a)", "F.4(b)", "F.5"], "title": "抗辩事由", "next": ""}, {"name": "F-2", "codes": ["F.6", "F.7", "F.8", "F.9"], "title": "抗辩事由", "next": "F.10"}, {"name": "G-1", "codes": ["G.1", "G.2", "G.3", "G.4", "G.5"], "title": "逮捕、搜查与扣押（第四修正案）", "next": ""}, {"name": "G-2", "codes": ["G.6", "G.7", "G.8", "G.9", "G.10", "G.11", "G.12", "G.13", "G.14"], "title": "逮捕、搜查与扣押（第四修正案）", "next": "G.15"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.2(a)", "H.2(b)", "H.2(c)", "H.2(d)", "H.2(e)", "H.2(f)", "H.3", "H.4"], "title": "供述与不自证其罪特权", "next": "H.5"}, {"name": "I-1", "codes": ["I.1", "I.2", "I.3"], "title": "获得律师帮助的权利", "next": "I.4"}, {"name": "J-1", "codes": ["J.1", "J.1(a)", "J.1(b)", "J.1(c)"], "title": "警方安排的辨认程序", "next": "J.2"}, {"name": "K-1", "codes": ["K.1", "K.1(a)", "K.1(b)"], "title": "排除规则", "next": "K.2"}, {"name": "L-1", "codes": ["L.1", "L.2", "L.3", "L.4", "L.5", "L.6", "L.7"], "title": "公正审判与认罪答辩", "next": "L.8"}, {"name": "M-1", "codes": ["M.1", "M.1(a)", "M.1(b)", "M.2"], "title": "一事不再理", "next": "M.3"}, {"name": "N-1", "codes": ["N.1", "N.1(a)", "N.1(b)", "N.1(c)"], "title": "证明责任", "next": "N.2"}, {"name": "O-1", "codes": ["O.1", "O.2", "O.3"], "title": "上诉与审判错误", "next": "O.4"}], "fillOnly": true}
const units = [{"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "L-1", "chapter": "L", "code": "L", "title": "公正审判与认罪答辩", "en": "Fair Trial and Guilty Pleas", "part": 1, "parts": 1, "codes": ["L.1", "L.2", "L.3", "L.4", "L.5", "L.6", "L.7"], "next": "L.8", "overview": false}, {"subject": "criminal", "subjectName": "刑法与刑事诉讼法", "name": "O-1", "chapter": "O", "code": "O", "title": "上诉与审判错误", "en": "Appeals and Trial Errors", "part": 1, "parts": 1, "codes": ["O.1", "O.2", "O.3"], "next": "O.4", "overview": false}]
const GAPS = {"L-1": [{"file": "L-1", "code": "L.4", "topic": "对质条款与法庭科学报告：检验人员必须出庭，替代证人不够（Melendez-Diaz、Bullcoming），以及“通知并要求”程序", "kind": "thin", "severity": "medium", "detail": "L.4“对质条款的一般规则”对法庭科学证据只有两处零散的提及：图里把“为审判制作的法庭科学鉴定报告”列为证言性陈述；第 957 行在“不为证明真实”一项下提到 Smith v. Arizona（2024）。正文没有写出 MBE 在刑诉和证据两科都常考的一组规则，应在“下列情形不违反对质条款”之前补一小段并配例题：\n（1）为刑事追诉而制作的鉴定、化验报告或证明书，例如认定查获的粉末是可卡因及其重量的化验证明、酒驾案的血液酒精浓度报告，是证言性陈述。检方不传唤制作报告的检验人员出庭而只提交报告的，违反对质条款，除非该检验人员不能出庭并且被告此前有机会对他交叉询问（Melendez-Diaz v. Massachusetts，2009）。报告属于业务记录或公共记录、检验方法中立可靠、被告自己可以传唤检验人员，都不能代替对质。\n（2）替代证人不够。检方不得让没有参与、也没有观察该项检验的另一名检验人员出庭，转述或宣读原检验人员的报告（Bullcoming v. New Mexico，2011）。\n（3）也不得让专家以“说明自己意见的依据”为名转述未出庭检验人员的陈述：这些陈述只有内容为真才能支持专家的意见，仍是为证明内容真实而提出（Smith v. Arizona，2024；Williams v. Illinois（2012）中相对多数意见的相反思路已被否定）。第 957 行的现有句子可以并入这里。\n（4）程序。对质异议须由被告及时提出。州可以采用“通知并要求”（notice-and-demand）规则：检方事先通知将使用报告，被告须在规定期限内要求检验人员出庭，逾期不要求即视为放弃。这类规则只规定提出异议的时间，合宪（Melendez-Diaz）。\n（5）对比：不是为追诉而制作的记录，例如医院为治疗所作的检验记录，不具有证言性，只受传闻规则约束。\n例题可设两问：毒品案检方提交化验证明书而不传唤化验员；原化验员已离职，检方改由同一实验室的同事出庭宣读报告。两种情形均违反对质条款，定罪是否撤销再按无害错误规则判断。", "evidence": "Grep “Melendez|Bullcoming|notice-and-demand|surrogate|Ohio v\\. Clark” 在 content/criminal 下 0 命中（evidence 科的练习材料里有，本科正文没有）。Grep “化验|检验人员|鉴定报告|实验室|证明书” 在 L-1.md 只命中第 957 行、图中一行和 Rule 16 开示表。通读了 L-1.md 第 901 至 1008 行确认。在 Cornell LII 核对：/supremecourt/text/07-591（Melendez-Diaz 提要，Held: admission of the certificates violated the Sixth Amendment；“power to subpoena the analysts is no substitute for the right of confrontation”）；/supremecourt/text/22-899（Smith v. Arizona 正文复述 Bullcoming：不得通过没有参与检验的 surrogate analyst 提出原检验人员的陈述）。", "lens": "mbe"}, {"file": "L-1", "code": "L.4", "topic": "Hemphill v. New York（2022）：被告“打开了门”不是对质条款的例外", "kind": "missing", "severity": "medium", "detail": "“下列情形不违反对质条款”的清单（第 954 至 959 行）和其后的流程图都没有交代一条近年确立的限制，应在清单之后补一段：\n被告提出某项证据或辩护主张，使检方手中未经对质的证言性陈述变得相关，甚至为纠正误导性印象所合理必需的，法院也不得据此采纳该陈述（Hemphill v. New York，2022 年 1 月 20 日，8 比 1）。该案被告主张开枪的是第三人，并引出证言说警方在第三人住处查到了涉案口径的子弹；初审法院按州法的“打开了门”规则，准许检方提出该第三人（未出庭）在认罪听证中的陈述来反驳。最高法院认定这违反第六修正案：证言性传闻是否可靠、是否为纠正误导所必需，不由法官判断，只能经交叉询问检验；被告并不因为使某项证据与自己的辩护理论相关而丧失对质权。\n与之区别的三点：一，因不法行为而失权（Giles），要求被告有阻止证人作证的目的；二，被告没有依程序规则及时提出异议的，视为放弃对质权；三，完整性规则（被告自己提出某陈述的一部分后，检方能否提出同一陈述的其余部分）是否适用于证言性传闻，Hemphill 明确没有决定。\n做题提示：“辩方打开了门，所以可以采纳未出庭者的证言性陈述”是错误选项。检方的对策是传唤该陈述人出庭，或者请求法官依证据规则限制、排除辩方有误导性的证据。", "evidence": "Grep “Hemphill|打开.*门|opening the door” 在 content/criminal 下 0 命中；L-1.md 第 954 至 959 行的清单只列陈述人出庭、不为证明真实、因不法行为失权、被告本人的陈述四项。在 Cornell LII /supremecourt/text/20-637 核对：2021 年 10 月 5 日辩论，2022 年 1 月 20 日判决，Sotomayor 主笔，Thomas 反对；正文 “Hemphill did not forfeit his confrontation right merely by making the plea allocution arguably relevant to his theory of defense”；并写明 “the Court does not decide today the validity of the common-law rule of completeness as applied to testimonial hearsay”。", "lens": "mbe"}, {"file": "L-1", "code": "L.4", "topic": "证人出庭但记不起来：对质条款只保障交叉询问的机会（United States v. Owens）", "kind": "thin", "severity": "low", "detail": "第 956 行只写“陈述人出庭作证并接受交叉询问。此时他先前的陈述不论是否具有证言性，都不产生对质问题”，没有交代常考的一种变化：证人出庭了，但说自己记不清。应补一两句并配一个小例：\n对质条款保障的是有效交叉询问的机会，不保证交叉询问取得辩方想要的效果。证人出庭、宣誓并愿意回答提问的，即使已经记不起先前陈述的内容或依据，被告仍有充分机会向陪审团揭示他的记忆缺陷，采纳他先前的陈述（包括庭外辨认）不违反对质条款（United States v. Owens，1988；Delaware v. Fensterer，1985）。Owens 案中，被害人头部受重伤后在医院向探员指认了被告，出庭时只记得自己作过指认，说不出指认的依据；最高法院认定对质条款和 FRE 801(d)(1)(C) 的“就该陈述接受交叉询问”都已满足。\n相对照的情形：证人到庭却拒绝回答，或者援引不自证其罪特权不作答的，被告没有得到交叉询问的机会，该证人的证言性陈述不得采纳（Douglas v. Alabama）。\nJ-1.md 第 140 行讲 FRE 801(d)(1)(C) 的说明处可以加一个指向这里的交叉引用。", "evidence": "Grep “Owens|Fensterer|Douglas v\\. Alabama|拒绝回答” 在 content/criminal 下 0 命中；Grep “记不清|记不起|失忆|想不起” 在 L-1.md 只命中第 723 行（受审能力）和第 1937 行（Madison v. Alabama），与对质无关；J-1.md 第 138 至 142 行的说明也没有提证人失忆。在 Cornell LII /supremecourt/text/484/554 核对了 Owens 的 Held：“Neither the Confrontation Clause nor Rule 802 is violated by admission of a prior, out-of-court identification statement of a witness who is unable, because of memory loss, to explain the basis for the identification”。", "lens": "mbe"}, {"file": "L-1", "code": "L.7", "topic": "因贫困交不起罚金而被监禁或撤销缓刑的限制（Williams v. Illinois、Tate v. Short、Bearden v. Georgia）", "kind": "missing", "severity": "low", "detail": "L.7“过度罚金与过度保释金”只讲了过度罚金条款（Timbs、Austin、Bajakajian），全科没有因交不起罚金而被监禁的规则。这组规则的依据是第十四修正案的平等保护和正当程序，不是第八修正案，但考点出在罚金和缓刑的题目里，宜在该小节末尾补一段：\n（1）被告因贫困交不起罚金或诉讼费用的，州不得因此让他服刑超过该罪的法定最高刑期（Williams v. Illinois，1970：盗窃罪判处最高刑一年并处罚金 500 美元，判决规定刑满时未缴清的按每天 5 美元折抵继续关押，违反平等保护）。\n（2）法律对某罪只规定罚金的，不得仅仅因为被告无力立即缴清就把罚金折换成监禁（Tate v. Short，1971：交通违章罚金共 425 美元，按每天 5 美元折成 85 天监禁，违宪）。\n（3）因未缴罚金或赔偿金而撤销缓刑之前，法院必须查明不缴的原因。有能力而故意不缴，或者没有真诚努力筹款、找工作的，可以撤销缓刑并监禁。已尽真诚努力仍无力缴纳的，法院必须先考虑监禁以外的办法，例如延期或分期缴纳、减少数额、改服社区劳动；只有这些办法不足以实现州的惩罚和威慑利益时，才可以监禁（Bearden v. Georgia，1983）。\n做题提示：“被告没有按期缴纳罚金，所以法院可以当然撤销缓刑”是错误选项，先问不缴是否出于故意。", "evidence": "Grep “Bearden|Tate v\\. Short|Williams v\\. Illinois” 在 content/criminal 下 0 命中；Grep “无力缴纳|交不起|缴不起|付不起|无力支付|因贫” 只命中 F-1.md 第 412 行（紧急避险），与此无关；逐一看了 L-1.md 中“罚金”的全部出现处（第 65、154、167、237、261、298、1756 至 1781、2055 至 2060 行），都不涉及。在 Cornell LII 核对了 /supremecourt/text/461/660（Bearden 的 Held）、/supremecourt/text/401/395（Tate 的 Held）、/supremecourt/text/399/235（Williams）。", "lens": "mbe"}, {"file": "L-1", "code": "L.7", "topic": "死刑量刑程序的两条规则：以统计数据主张种族歧视（McCleskey v. Kemp）和被害人影响证据（Payne v. Tennessee）", "kind": "missing", "severity": "low", "detail": "L.7 的死刑程序要求列了四项（Furman/Gregg 限制任意性、Woodson 不得一律强制判处死刑、Lockett 须允许考虑任何减轻情节、加重情节由陪审团认定），缺两条常见规则，可在该清单下各补一行：\n（1）以统计数据主张死刑适用中的种族歧视。被告仅凭统计研究（Baldus 研究显示杀害白人被害人的被告更可能被判死刑）不能推翻自己的死刑判决。平等保护的主张要求证明本案的决策者怀有歧视目的，或者立法机关是为了歧视效果而制定或保留该法；统计上的差异也不足以证明死刑制度任意而违反第八修正案（McCleskey v. Kemp，1987）。conlaw 的 K-1.md 表中已有此案，可加交叉引用。\n（2）被害人影响证据。第八修正案不当然禁止死刑量刑阶段的陪审团考虑被害人的个人情况以及犯罪给被害人家属造成的影响，检察官也可以就此发表意见（Payne v. Tennessee，1991，推翻 Booth v. Maryland 和 South Carolina v. Gathers 的相应部分）。这类证据过分偏颇、使量刑程序根本不公正的，由正当程序条款提供救济。被害人家属对罪行、被告和应判刑罚的评价和意见仍然不得提出（Booth 的这一部分未被推翻，Bosse v. Oklahoma，2016）。", "evidence": "Grep “McCleskey|Payne v\\. Tennessee|被害人影响|受害人影响|victim impact” 在 content/criminal 下 0 命中（“Payne” 只匹配到 G-1.md、K-1.md 中的 United States v. Payner）；在 L-1.md 第 1756 至 2110 行（L.7）内检索“统计”“种族”“歧视”均无命中，死刑程序清单在该节只有 Furman、Gregg、Woodson、Lockett 四项；conlaw/K-1.md 第 244 行有 McCleskey。在 Cornell LII /supremecourt/text/481/279、/supremecourt/text/501/808 核对了两案的 Held。", "lens": "mbe"}, {"file": "L-1", "code": "L.8", "topic": "迅速审判权与公开审判权（Speedy and Public Trial）：只在章首，没有规则框、英文规则表述和加州规则", "kind": "thin", "severity": "medium", "detail": "官方提纲在第六修正案下单列 Right to public trial，迅速审判也是程序论述题会碰到的争点。教材只在 L 章章首『#### 其他审判保障』用一张表加几段列表讲这两项权利。中文内容准确、齐全（Marion 起算、Barker 四因素、Doggett、Brillon、Strunk、Betterman、联邦《迅速审判法》30/70/30 天；Waller 四条件、Presley、Weaver），但章首没有规则框，全科没有一句可以直接写进答卷的英文规则，也没有加州规则。建议在 L-1 章末新增『## L.8 迅速审判权与公开审判权 | Speedy Trial and Public Trial』，把章首这部分正文和例题移入（章首保留表格和指引）；如不新增一节，至少在章首相应段落后补英文规则句和加州框。应补内容：（1）规则框中文：第六修正案的迅速审判权自被告被逮捕或被正式起诉时产生，以先发生者为准；是否受到侵害，综合迟延的长短、迟延的原因、被告是否主张过权利、被告受到的损害四项因素判断；唯一的救济是撤销指控并禁止再诉。公开审判权及于排除证据的听证和陪审员遴选；不顾被告反对而不公开审理，须同时满足四项条件：申请方提出一项可能受损的压倒性利益，不公开的范围不超过保护该利益所必需，法院考虑过合理的替代办法，法院作出足以支持不公开的认定；被告当庭异议并在直接上诉中主张的，属于结构性错误。英文：> The Sixth Amendment right to a speedy trial attaches when the defendant is arrested or formally charged, whichever occurs first. Whether it has been violated is determined by balancing four factors: (1) the length of the delay, (2) the reason for the delay, (3) the defendant's assertion of the right, and (4) prejudice to the defendant (*Barker v. Wingo*). The only remedy is dismissal of the charges with prejudice. > The Sixth Amendment also guarantees the accused a public trial, including suppression hearings and jury selection. A courtroom may be closed over the defendant's objection only if (1) the party seeking closure advances an overriding interest that is likely to be prejudiced, (2) the closure is no broader than necessary to protect that interest, (3) the court considers reasonable alternatives to closure, and (4) the court makes findings adequate to support the closure (*Waller v. Georgia*). A violation that the defendant preserved by objection is structural error. （2）起诉前迟延的英文句：> Delay before arrest or formal charge is not governed by the Speedy Trial Clause; it violates due process only if the defendant shows actual prejudice and that the government delayed for an improper reason, such as to gain a tactical advantage (*United States v. Lovasco*). （3）作答顺序：迅速审判——权利是否已经产生（逮捕或正式起诉）→ 迟延是否长到足以启动审查（接近一年）→ 逐项写 Barker 四因素 → 救济；公开审判——哪一程序被封闭 → 被告有无异议 → 逐项写 Waller 四条件 → 结构性错误，未异议而事后主张律师无效帮助的须证明 Strickland 损害（Weaver）。（4）加州框（以下凭记忆写出，写入前请核对条文）：Cal. Const. art. I, § 15 和 Cal. Penal Code § 686(1) 保障迅速而公开的审判。Cal. Penal Code § 1382 规定固定期限，无正当理由（good cause）超过的，法院应当驳回起诉：被告被裁定交付审判后 15 天内检方没有提出 information；重罪案件自就 indictment 或 information 提审（arraignment）起 60 天内没有开庭；轻罪案件，被告提审或答辩时在押的 30 天内、其他情形 45 天内没有开庭。驳回后能否再诉受 § 1387 限制（见 M.1(a) 的加州框）。州宪法上的迅速审判权自提出重罪控告书（felony complaint）时即产生，早于联邦权利；但州宪法上不推定损害，被告须证明实际损害，再与迟延的理由相权衡（People v. Martinez (2000) 22 Cal.4th 750）。起诉前的迟延按州正当程序审查，出于疏忽的迟延造成实际损害的也可能构成违反（People v. Nelson (2008) 43 Cal.4th 1242），比联邦标准宽。英文：> Unlike the federal rule, California sets statutory deadlines: absent good cause, a felony charge must be dismissed if trial does not begin within 60 days of arraignment on the indictment or information (Cal. Penal Code § 1382), and the state constitutional right attaches when a felony complaint is filed. （5）术语表 criminal.tsv 没有 speedy trial、public trial 两条，一并补上。", "evidence": "Grep『speedy trial|迅速审判|公开审判|Barker v. Wingo』：刑法科只有 L-1 章首第 90–121 行（表格加列表加一个例题）；L-1 全部 10 行英文（第 127、386、682、856、858、1235、1448、1450、1758、1760 行）都不涉及这两项权利，07:13 UTC 复查『^> .*(speedy|public trial)』为 0；Grep『1382|Humphrey』在 content/criminal 为 0；conlaw/P-1 只从第一修正案旁听权角度提到公开审判。Waller 四条件、Barker 四因素和『only possible remedy』、Marion 起算点的英文措辞已在 www.law.cornell.edu 的判决原文（467 U.S. 39；407 U.S. 514；404 U.S. 307）核对。加州部分凭记忆，无法联网核对。", "lens": "essay"}, {"file": "L-1", "code": "L.4", "topic": "对质条款下的法庭科学鉴定报告（Reports of forensic analyses）：刑法科只有一个图条目和一句 Smith v. Arizona", "kind": "thin", "severity": "low", "detail": "官方提纲在对质权下单列『Reports of forensic analyses』。L.4 对此只有两处：『证言性陈述与非证言性陈述』图里的条目『为审判制作的法庭科学鉴定报告』，以及『下列情形不违反对质条款』列表中关于 Smith v. Arizona 的一句。谁必须出庭、能否用证明书或同事代替，这条规则本身在刑法科没有写，只能靠 [[evidence:G.4]] 的交叉引用（证据法科 G.4(b) 讲得很细）。建议在『#### 对质条款的一般规则』的图后面补一段，并把交叉引用具体到 [[evidence:G.4(b)]]。中文：为刑事追诉制作的鉴定报告（毒品成分、血液酒精浓度、DNA 比对等）是证言性陈述。检方不能只提交鉴定证明书（*Melendez-Diaz v. Massachusetts*），也不能让没有参与、没有观察检验的同事或主管代替出具报告的分析员作证（*Bullcoming v. New Mexico*）；必须传唤分析员本人出庭，除非他不能出庭而被告此前有机会对他交叉询问。被告自己有权传唤分析员，不能代替检方的这一责任。各州可以设通知与要求出庭（notice-and-demand）程序：检方事先通知将使用报告，被告不在期限内要求分析员出庭的，视为放弃对质。为治疗制作的病历、为日常管理制作的仪器校验记录不是为追诉制作的，通常不具有证言性。英文：> A forensic report prepared for use in a criminal prosecution is testimonial. The prosecution may not prove its contents by a certificate (*Melendez-Diaz v. Massachusetts*) or through a surrogate analyst who did not perform or observe the test (*Bullcoming v. New Mexico*); the analyst who made the report must testify, unless he is unavailable and the defendant had a prior opportunity to cross-examine him. The defendant's power to subpoena the analyst does not cure the violation, but a State may require the defendant to demand the analyst's presence in advance. 加州可加一句交叉引用：People v. Sanchez (2016) 63 Cal.4th 665 对专家转述本案特有的庭外陈述作了与 Smith v. Arizona 相同的处理（证据法科 F-2、G-1 已有说明）。", "evidence": "Grep『Melendez|Bullcoming』在 content/criminal 为 0；Grep『鉴定|forensic|Smith v. Arizona』在 L-1 只命中第 926 行（图条目）和第 957 行；通读 L.4 第 861–1008 行确认没有其他说明。证据法科有详细内容：evidence/G-6.md（G.4(a)/(b)，第 84–88、205、217、279、500 行）、G-3.md 第 979 行、G-4.md 第 820 行、C-1.md 第 314–319 行；outline/evidence.txt 确认 G.4(b)『证言性陈述』存在。Melendez-Diaz 的判旨（证明书是证言性陈述、被告的传唤权不能代替对质）已在 www.law.cornell.edu/supremecourt/text/07-591 核对。", "lens": "essay"}, {"file": "L-1", "code": "L.7", "topic": "过度保释金与过度罚金：规则框未涵盖、没有英文规则表述；加州框没有保释规则", "kind": "thin", "severity": "low", "detail": "官方提纲把 excessive bail、excessive fines 与残酷和异常的刑罚并列为第八修正案的三项内容。L.7『#### 过度罚金与过度保释金』的中文说明准确（Timbs、Austin、Browning-Ferris、Bajakajian；Stack v. Boyle、Salerno、18 U.S.C. § 3142），但 L.7 的规则框（中英文）只讲残酷和异常的刑罚，这两项没有可以直接写进答卷的英文规则；『加州的刑罚限制』框也没有保释规则。建议：（1）在该小标题下补英文（或并入规则框）：> The Excessive Bail Clause does not guarantee a right to bail; it requires only that bail, when set, not be excessive. Bail set higher than an amount reasonably calculated to assure the defendant's appearance at trial is excessive (*Stack v. Boyle*). Pretrial detention without bail is permissible if, after an adversary hearing, the court finds by clear and convincing evidence that no release conditions will reasonably assure the safety of any other person and the community (*United States v. Salerno*). > The Excessive Fines Clause, which applies to the states (*Timbs v. Indiana*), limits the government's power to extract payments, in cash or in kind, as punishment for an offense. A fine or punitive forfeiture is excessive if it is grossly disproportional to the gravity of the offense (*United States v. Bajakajian*). （2）加州框补保释（凭记忆，请核对）：Cal. Const. art. I, § 12 规定被告有权凭充分的担保获得保释，例外是：可判死刑的犯罪且事实明显；暴力重罪或重罪性侵害，法院以清楚且令人信服的证据认定释放极可能导致他人受到严重身体伤害；被告曾威胁他人并极可能付诸实施的重罪。同条禁止过度保释金；art. I, § 28(f)(3) 规定确定保释时以公众和被害人的安全为首要考虑。In re Humphrey (2021) 11 Cal.5th 135 认定，仅仅因为被捕人付不起保释金而羁押他违反正当程序和平等保护：法院定保释金必须考虑被捕人的支付能力和非金钱的释放条件；只有以清楚且令人信服的证据认定没有任何较轻的措施足以保护公众、被害人或保证到庭的，才可以羁押。英文：> Unlike the federal Constitution, the California Constitution grants a right to release on bail except in specified cases (Cal. Const. art. I, § 12), and a court setting money bail must consider the arrestee's ability to pay and less restrictive alternatives (*In re Humphrey*). 术语表只有 Excessive Fines Clause，没有 excessive bail，一并补上。", "evidence": "读 L-1 第 2055–2062 行（小标题全文）和第 2064 行起的『加州的刑罚限制』框：只有中文，框内是 art. I § 17、三振出局、死刑、未成年人四项；L.7 规则框英文（第 1758、1760 行）不含 bail 或 fines；07:13 UTC 复查『^> .*(bail|fines)』为 0；Grep『Humphrey』为 0。Stack v. Boyle、Salerno、Bajakajian 的英文措辞已在 www.law.cornell.edu（342 U.S. 1；481 U.S. 739；524 U.S. 321）核对。加州部分凭记忆。", "lens": "essay"}, {"file": "L-1", "code": "L.6", "topic": "ineffective assistance、prejudice、plea offer 的译名与 I.2、O.1、O.2 及术语表不一致（涉及章首、L.5、L.6）", "kind": "contradiction", "severity": "medium", "detail": "L-1 对 Strickland 的三个核心术语另用了一套译名。(1) ineffective assistance of counsel 写作「律师无效帮助」，共 6 处：章首公开审判段「以律师无效帮助为由主张的」，L.5「与律师无效帮助中的损害标准相同（见 [[I.2]]）」，L.6 图注、正文「律师无效帮助是最常见的理由」、表题「表：认罪阶段的律师无效帮助」、易错点。(2) prejudice 写作「损害」：章首「仍须证明 *Strickland* 意义上的损害」，L.5 同上句，L.6「损害的内容因情形而异」、表头「被告须证明的损害」、表后「前两种情形的损害是“本来不会认罪”……」。(3) plea offer 写作「条件」：L.6 表中「没有转告检方的条件」「检方正式提出的有利条件过期失效」「错误建议拒绝条件而受审」。这些句子所引的 I.2，以及 O.1、O.2 和术语表，用的是「无效的律师帮助」「不利影响」「认罪要约（plea offer）」。L-1 应统一改为这三个译名：表题改为「表：认罪阶段无效的律师帮助」，表头改为「被告须证明的不利影响」，「条件」改为「要约」。章首迅速审判一行（*Barker v. Wingo* 四因素之「被告受到的损害」）也是 prejudice，建议同改为「不利影响」。实体内容（Hill、Padilla／Lee、Frye、Lafler 各自的证明内容）与 I.2 核对一致。", "evidence": "grep：「不利影响」I-1 50 处、O-1 8 处、L-1 0 处；「律师无效帮助」仅 L-1 6 处，「无效的律师帮助」I-1 1 处（加粗定义）、O-1 6 处；「要约」I-1 32 处、L-1 0 处；glossary 第 183 行（Ineffective Assistance of Counsel 无效的律师帮助）、第 278 行（Prejudice 不利影响）。逐行对照了 L-1 [L.6] 表与 I-1 [I.2] 认罪阶段各段。", "lens": "consistency"}, {"file": "L-1", "code": "L.6", "topic": "miscarriage of justice 的译法与 O.1 不一致", "kind": "contradiction", "severity": "low", "detail": "L.6 上诉权放弃条款处写「执行条款会造成司法不公（miscarriage of justice）的，联邦上诉法院不予执行」，示例分析也说「不会造成司法不公」。O.1 加州框把同一英文术语加粗定为「**审判不公**（miscarriage of justice）」（Cal. Const. art. VI, § 13；*People v. Watson*）。两处应统一，建议 L.6 随 O.1 的加粗术语改为「审判不公」。", "evidence": "grep 'miscarriage|司法不公|审判不公'：L-1 [L.6] 2 处「司法不公」；O-1 [O.1] 加粗「审判不公」1 处，另有一处叙述用法。", "lens": "consistency"}, {"file": "L-1", "code": "L.7", "topic": "principal 误写为「主犯」", "kind": "wrong", "severity": "low", "detail": "L.7「送同伙到银行门口的司机」示例分析写「共犯此前只是口头鼓励的，向主犯明确表示撤回即可退出」。全科把 principal 译为「正犯」（术语表 Principal → 正犯；E 章 144 处），E.2 的中国法对照还专门说明美国法的分类不同于中国刑法按作用区分的主犯、从犯。此处应改为「向正犯明确表示撤回即可退出」。该示例的结论（可定重罪谋杀，依 *Enmund* 不得判死刑；已提供实质帮助的须消除帮助或及时报警）与 B.2、E.1(a)、E.2 一致。", "evidence": "grep「主犯」：E-1 2 处均指中国刑法的主犯，L-1 [L.7] 1 处指美国法的 principal；glossary 第 282 行。用 casectx 对照了 Enmund、Tison 在 B-1、E-1、L-1 的描述。", "lens": "consistency"}, {"file": "L-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- recklessness / recklessly：全书统一译作“鲁莽”。本文件 第 1923 行“轻率”、第 1932 行“轻率”、第 1956 行“轻率”、第 1969 行“轻率”、第 1973 行“轻率”。理由：既定译名。criminal 正文里的“轻率”经逐章抽查都是 reckless 义（包括 Franks 案的“轻率地不顾真相”），统一改“鲁莽”；术语表 Recklessly、Reckless Crime 两行相应改。只在 criminal 里查找：civpro 的“轻率”是 frivolous，torts C-4“轻率、鲁莽的程度”是普通用语，都不改。\n- reckless disregard (for the truth)：全书统一译作“鲁莽漠视”。本文件 第 1923 行“轻率漠视”、第 1932 行“轻率漠视”、第 1956 行“轻率漠视”、第 1969 行“轻率漠视”、第 1973 行“轻率漠视”。理由：reckless 既定为“鲁莽”，actual malice 里的 reckless disregard 随之改“鲁莽漠视”（“对真假的鲁莽漠视”）；“只有轻率的人才会传播”改“只有鲁莽的人才会传播”。conlaw 术语表 Reckless Disregard for the Truth 一行相应改。\n- jury trial：全书统一译作“陪审团审理”；jury trial，各科用“陪审团审理”；right to (a) jury trial / right to trial by jury，各科用“陪审权”。本文件 第 26 行“陪审团审判”、第 63 行“陪审团审判”、第 81 行“陪审团审判”、第 187 行“陪审团审判”、第 190 行“陪审团审判”、第 195 行“陪审团审判”、第 200 行“陪审团审判”、第 207 行“陪审团审判”、第 214 行“陪审团审判”、第 221 行“陪审团审判”、第 223 行“陪审团审判”、第 230 行“陪审团审判” 等共 42 处。理由：Bench Trial 既定为“法官审理”，jury trial 与之对称作“陪审团审理”（正文已有 90 处）；right to (a) jury trial 用 civpro 术语表的“陪审权”（正文 134 处）。所以“陪审团审判权”改“陪审权”，其余“陪审团审判”改“陪审团审理”。criminal 术语表 Jury Trial、Right to Trial by Jury 两行相应改，标题 L.1 同步。\n- subpoena（conlaw 正文）：全书统一译作“传唤令”。本文件 第 138 行“传票”、第 146 行“传票”、第 147 行“传票”。理由：civpro、evidence 术语表以“传唤令”译 subpoena，“传票”留给 summons。conlaw 正文 70 余处“传票”除一处外都指 subpoena（国会调查、大陪审团、州检察长的 subpoena），改“传唤令”，subpoena duces tecum 作“文件传唤令”。例外：M-1“收到传票后没有出庭”指 summons，不改。\n- penalty（合同法）：全书统一译作“惩罚性违约金”。本文件 第 219 行“罚金”、第 238 行“罚金”、第 304 行“罚金”、第 332 行“罚金”、第 1536 行“罚金”、第 1769 行“罚金”、第 1776 行“罚金”、第 1795 行“罚金”、第 1818 行“罚金”、第 2082 行“罚金”、第 2084 行“罚金”、第 2086 行“罚金” 等共 14 处。理由：采纳审稿人的意见。“罚金”在中国法里是刑罚，用来译合同里不可执行的 penalty 会混淆；它相对于 liquidated damages“约定违约金”，指数额过高、意在惩罚的违约金，译“惩罚性违约金”。contracts 28 处、property C-2、H-2 的“罚金”改从之；property J-2、J-3 的 prepayment penalty 改“提前还款违约金”（简称处写“违约金”）。合同条款自己写明“罚金”字样的例题（contracts H-2）可保留引号里的原文。例外：property J-2“第八修正案的过度罚金条款”是 fines，不改；conlaw、criminal、civpro 的“罚金”指刑事或法定罚金，不在此列。contracts、property 术语表 Penalty 相应改，property 新增 Prepayment Penalty；标题 contracts H.10 同步。\n- national origin（civpro、criminal 正文）：全书统一译作“原国籍”。本文件 第 482 行“民族血统”、第 707 行“民族血统”。理由：同上。civpro K-1、I-2 和 criminal L-1 列举禁止歧视的事由时写“民族血统”“民族出身”，改“原国籍”。\n- civil commitment：全书统一译作“民事收治”。本文件 第 812 行“民事收容”、第 835 行“民事收容”、第 845 行“民事收容”。理由：采纳审稿人的意见。civil commitment 是把精神病人或有性侵危险的人送入医疗机构，“收容”使人想到中国已经废止的收容制度，conlaw J-1 的“民事收治”更贴切；两种写法各约 10 处，统一为“民事收治”。“强制收治”是对措施的描述，可以保留。\n- shocks the conscience：全书统一译作“震惊良知”。本文件 第 2095 行“震撼良知”。理由：四种写法并存：conlaw J-1 和 criminal G-2“震惊良知”（8 处），civpro、contracts“令良心震惊”（7 处），criminal L-1“震撼良知”，property J-2“良知震惊”。取用得最多、审稿人二也主张的“震惊良知”；句子相应调整（如“高到震惊良知的程度”）。civpro、contracts 术语表相应改。\n- venue：全书统一译作“地区管辖”。本文件 第 504 行“审判地”。理由：采纳审稿人的意见。civpro 以“地区管辖”译 venue（地区不当、地区移转，正文约 200 处），其他科还有 17 处“审判地”“审判地点”：conlaw M-1“审判地不当”改“地区不当”；civpro O-1、T-1、conlaw O-3、P-1、M-1、criminal L-1“变更/改变审判地点”改“地区移转”（必要时补一句“把案件移到别的地区审理”）；criminal A-2、M-1 和 conlaw H-1 的“审判地（点）”改“地区管辖”。\n- arson：全书统一译作“放火罪”。本文件 第 2022 行“纵火”。理由：criminal 术语表 Arson“放火罪”，正文 165 处“放火”，与中国刑法的罪名相同；另有 28 处“纵火”（纵火案、纵火罪、有人纵火），统一改“放火”。\n- sexual assault：全书统一译作“性侵”。本文件 第 2099 行“性侵害”。理由：正文 86 处作“性侵”，13 处作“性侵害”，取多数；criminal C-2 作为罪名处写“性侵罪”。\n- in camera review：全书统一译作“法官私下审阅”。本文件 第 1098 行“不公开审查”、第 1421 行“不公开审查”。理由：civpro 术语表和 civpro、evidence 正文作“法官私下审阅”；conlaw D-1、criminal L-1 三处改从之。evidence D-1“不公开听证（in camera hearing）”是另一术语，不动。"}, {"file": "L-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 190 行：“…陪审团审判（Jury Trial）”，术语表作“陪审团审理”。原文：第六修正案保障刑事被告受**陪审团审判**（jury trial）的权利，但只限于严重犯罪：一项罪名的法定最高监禁刑超过==6 个月==的，是严重犯罪；不超过 6 个月的，推定为*\n- Three Strikes Law：全科有几种译法（…法），本文件第 1877 行作“…法”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "O-1": [{"file": "O-1", "code": "O.1", "topic": "Brady 的 materiality 写作「重要性」，与 L.5、术语表的「实质性」不一致", "kind": "contradiction", "severity": "medium", "detail": "O.1 写「检方违反披露义务的，被告要证明未披露的证据具有重要性，标准与此相同（见 [[L.5]]）」。这句所引的 L.5 把 Brady 的这一要件定为「实质性」（「对定罪或者量刑具有实质性的证据」「证据可以对定罪具有实质性」），术语表同（Materiality → 实质性）。O.1 应改为「被告要证明未披露的证据具有实质性」。「标准与无效的律师帮助中的不利影响相同」这一点两处一致。", "evidence": "grep「重要性」：O-1 5 处，其中 [O.1] 1 处指 Brady；L-1「实质性」21 处；glossary 第 229 行。读了 L-1 [L.5] Brady 三项要件和与 I.2 标准的比较句。", "lens": "consistency"}, {"file": "O-1", "code": "O.2", "topic": "示例中虚假陈述罪的 materiality 要件写作「重要性」，与术语表「实质性」不一致", "kind": "wrong", "severity": "low", "detail": "O.2「遗漏一项要件」的示例（*Neder v. United States* 的事实）写「依法，虚假陈述必须具有重要性才构成犯罪。法官认为重要性由法官判断，没有把这项要件交给陪审团」，分析写「重要性是犯罪要件」。materiality 全科译「实质性」（术语表；L.5；C 章诈骗取财的要件表述）。这三处应改为「实质性」。O.2 另一处「不能从一项权利的重要性推出……」是一般用语，不用改。", "evidence": "grep「重要性」O-1 [O.2] 共 4 处，其中示例的 3 处对应 materiality；glossary 第 229 行；C-1、C-2、C-3、L-1、N-1 都用「实质性」。", "lens": "consistency"}, {"file": "O-1", "code": "", "topic": "全书术语译名统一（总编决定）", "kind": "contradiction", "severity": "medium", "lens": "terms", "detail": "全书七科的术语译名已经统一，下列术语在本文件里还有旧的译法，请改为统一的译名：指这一法律概念的地方都改（标题、规则框、正文、例题、图表、表格），第一次出现处写成“**译名**（English）”；作普通词语使用的不改；改后读一遍上下文，句子要通顺。术语表 content/glossary/criminal.tsv 已按决定更新，以它为准。\n- waiver：全书统一译作“弃权”。本文件 第 597 行“放弃**（waiver）”、第 414 行“不能证明有效放弃”。理由：waiver 作为术语全书用“弃权”（正文约 200 处，contracts、property、criminal 都以它为主），civpro、evidence 术语表的“放弃”改“弃权”。行文中“放弃某项权利”“放弃陪审”这类动宾用法是通常用语，不改；带英文注的几处（放弃（waiver））照 contracts D-2 的写法改为“……，即**弃权**（waiver）”；subject-matter waiver 改“主题弃权”，implied waiver 改“默示弃权”，Miranda 的 waiver 名词改“弃权”“弃权书”。既有的复合条目 Waiver of Service（放弃送达）、Waiver of Defenses（抗辩放弃）、Waiver of Counsel（放弃律师）、Waiver of Miranda Rights 不在争议之列，不动；civpro C-1 的“放弃书”是放弃送达的表格，property E-2 的“放弃书”是 release，也不动。注意 criminal D-1“有效放弃”指未遂的 abandonment，不属此项。\n- forfeiture：全书统一译作“失权”；civpro、criminal、evidence 的程序性 forfeiture 和 forfeiture by wrongdoing；contracts 的条件与失权（不成比例的失权）；property 的地产权、地役权、租约失权和 forfeiture restraint用“失权”；contracts、property 里定金、押金、已付价款、担保物被没收的情形，以及 conlaw、criminal 的民事没收、刑事没收用“没收”。本文件 第 597 行“丧失**（forfeiture”、第 607 行“\"label\": \"丧失\"”。理由：forfeiture 按所失去的东西分两个译名。因自己的不作为或不当行为而失去一项权利或权益的，用“失权”：程序上没有及时主张而失权（与 waiver“弃权”相对）、forfeiture by wrongdoing（evidence 术语表已作“因不法行为而失权”）、合同条件造成的失权（contracts C-2、E-2 已用）、地产权、地役权、租约因违反条件而失权，forfeiture restraint 作“失权型限制”。钱或物被收走的，用“没收”：定金、押金、分期付款买卖的已付价款、担保物、民事没收。“丧失”是通常的动词（丧失权利、丧失对质权），不再作 forfeiture 的译名。property 术语表 Forfeiture 改“没收；失权”，Forfeiture Restraint 改“失权型限制”。\n- jury trial：全书统一译作“陪审团审理”；jury trial，各科用“陪审团审理”；right to (a) jury trial / right to trial by jury，各科用“陪审权”。本文件 第 424 行“陪审团审判”、第 506 行“陪审团审判”、第 508 行“陪审团审判”、第 795 行“陪审团审判”、第 803 行“陪审团审判”。理由：Bench Trial 既定为“法官审理”，jury trial 与之对称作“陪审团审理”（正文已有 90 处）；right to (a) jury trial 用 civpro 术语表的“陪审权”（正文 134 处）。所以“陪审团审判权”改“陪审权”，其余“陪审团审判”改“陪审团审理”。criminal 术语表 Jury Trial、Right to Trial by Jury 两行相应改，标题 L.1 同步。\n- reasonable suspicion：全书统一译作“合理嫌疑”。本文件 第 842 行“*合理怀疑”、第 938 行“没有合理怀疑”、第 914 行“合理怀疑或”、第 938 行“合理怀疑或”、第 945 行“的合理怀疑”、第 914 行“成合理怀疑”、第 943 行“有合理怀疑，”。理由：采纳审稿人的意见。“合理怀疑”在中文刑事诉讼法里是证明标准（排除合理怀疑，reasonable doubt）的固有用语；criminal 里 Terry 拦停的 reasonable suspicion 也写“合理怀疑”，同一科一个词指两个标准，N-1、O-1 两种用法并存。suspicion 是对某人涉嫌犯罪的怀疑，译“合理嫌疑”，与“相当理由”“排除合理怀疑”三级分明。criminal G-1、G-2 里不带“排除”的“合理怀疑”（含 G-1 的小标题“#### 合理怀疑”，它单独占一行，没有列入查找串）以及 K-1、O-1、evidence F-3 里指拦停标准的几处改“合理嫌疑”；查找串是带前后文的片段，已逐一核对，只匹配 reasonable suspicion 义。不改的：“排除合理怀疑”和 N-1、F-1、F-2、I-1 等处指 reasonable doubt 的“合理怀疑”，civpro K-1“公正性可能受到合理怀疑”，torts B-1“合理怀疑对方偷窃”一类的动词用法。criminal 术语表相应改。\n- retrial：全书统一译作“重新审判”。本文件 第 873 行“以再审”、第 873 行“得再审。”、第 68 行“再审（*”、第 873 行“再审（*”、第 68 行“得再审（”、第 66 行“再审判”。理由：采纳审稿人的意见。“再审”在中国法里专指对生效裁判的审判监督程序，criminal M-1 的中国法对照正是在这个意义上用它；美国法的 retrial 是审判无效或者定罪被撤销之后重新开庭，译“重新审判”（正文已有 34 处，图表等处可简作“重审”）。criminal 里指 retrial 的“再审”（主要在 M-1，约 140 处，如“可以再审”“不得再审”“能否再审”）改“重新审判”，标题 M.1(a) 同步；查找串是带前后文的片段，只匹配这一含义。不改的：M-1、N-1 中国法对照里的“再审”，以及“不再审理”这类普通用语；其他各科的“再审”多是“不再审查”“再审理一次”或中国法的再审，不在此列。criminal 术语表新增 Retrial。"}, {"file": "O-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 842 行：“…合理怀疑（Reasonable Suspicion）”，术语表作“合理嫌疑”。原文：| 重新审查 | 法律结论 | 上诉法院独立判断，不尊重初审结论 | 法条和宪法的解释；陪审团指示是否正确表述了法律；已认定的事实是否构成拦停所需的**合理怀疑**（reasona\n- waiver：全科有几种译法（…弃权 / …他的弃权 / …即弃权 / …放弃），本文件第 597 行作“…放弃”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
const ADDING = [] // every gap of the subject being filled in this round: [{ file, code, topic }]
const detail = false
const EN2 = !!cfg.en2 // English sentences only in rule boxes (content/ENGLISH2.md)
const CONDENSE = !!cfg.condense // run the condensation stages
const CONDENSE_ONLY = !!cfg.condenseOnly // … and stop after them (units that already have their English)
const CDIR = '/tmp/claude-0/s/947319725202/scratchpad/condense'
const HANZI = 'python3 /tmp/claude-0/s/947319725202/scratchpad/wf/hanzi.py'
const ENDOC = EN2 ? 'content/ENGLISH2.md' : 'content/ENGLISH.md'
const ENREAD = EN2 ? 'content/ENGLISH2.md 和它所修订的 content/ENGLISH.md' : 'content/ENGLISH.md'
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

const NET = `联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl -s）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 、/rules/frcrmp/rule_11 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站在这个环境里都打不开，不要尝试。加州法条（CCP、CEC、Civ. Code 等）打不开原文：可以用 WebSearch 检索，它只返回检索结果的摘要，用来核对条文的现行内容和近年的修正（今天是 2027 年 1 月，注意 2025、2026 年通过、2026 年或 2027 年 1 月 1 日生效的修正）。检索摘要只作线索：有两个以上可靠来源（法院、州律师协会、法律出版机构）互相印证的才据以修改正文；只有一个来源、来源之间说法不一或者看不出生效日期的，正文按可靠的通说写，并把疑点写进报告的未决问题。下载的网页、自己写的脚本和截图一律放在你自己新建的目录里（mktemp -d -p /tmp/claude-0/s/947319725202/scratchpad），不要往那个目录下已有的子目录（lii、dl、scripts、figs 等）里写，也不要改动里面的文件：别的编辑正在用。`

const FIGS = '/tmp/claude-0/s/947319725202/scratchpad/figs'
const head = (u) => {
  const file = u.file || `content/${u.subject}/${u.name}.md`
  const backup = u.backup || `content/_source/${u.subject}/${u.name}.pre-en.md`
  const overview = !u.codes.length && u.chapter === '0'
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '') + (EN2 ? ' --en2' : ' --english')
  const diff = `node content/_source/_scripts/zhdiff.mjs ${backup} ${file}`
  const figs = `node tools/figshots.mjs ${u.subject} ${u.name} --out ${FIGS}/${u.subject}/${u.name}`
  const what = overview ? `《${u.subjectName}》的科目导读` : `《${u.subjectName}》第 ${u.code} 章「${u.title}」（${u.en}）的第 ${u.part} 部分（共 ${u.parts} 部分），包含编号 ${u.codes.join('、') || '（本章不分节）'}`
  return { file, backup, overview, check, diff, what, figs }
}

const INTRO = EN2 ? `这是一本中文的加州律师考试（California Bar Exam）七科笔记，读者是以中文为母语的考生。笔记用中文讲解，但考试用英文出题、用英文作答，所以讲规则的地方要带英文：每个规则框里有一句可以直接写进答卷的英文规则，术语和判断标准在中文后面的括号里注出英文，标题、图和表里有英文名称。读者明确要求：除了规则框里的那一句，不要单独成段的英文句。

工作目录：${ROOT}（下面的路径都相对于它）
英文写在哪里、怎么写，由 content/ENGLISH2.md 规定。它修订了 content/ENGLISH.md：两者不一致时以 ENGLISH2.md 为准；ENGLISH.md 里讲标题、规则框、术语、图、表格和英文质量的部分仍然有效。样章是 content/exemplar-en2.md。文件格式见 content/AUTHORING.md，其中与 ENGLISH2.md 不一致的地方以 ENGLISH2.md 为准。` : `这是一本中文的加州律师考试（California Bar Exam）七科笔记，读者是以中文为母语的考生。笔记用中文讲解，但考试用英文出题、用英文作答，所以每一条规则都要在讲解它的地方同时给出英文：读者要认得选择题里的英文术语和说法，论述题里要能直接写出英文的规则表述。

工作目录：${ROOT}（下面的路径都相对于它）
英文写在哪里、写多少、怎么写，由 content/ENGLISH.md 规定；样章是 content/exemplar-en.md（对照 content/exemplar.md 可以看出加了什么）。文件格式见 content/AUTHORING.md，其中与 ENGLISH.md 不一致的地方以 ENGLISH.md 为准。`

const enrichPrompt = (u) => {
  const h = head(u)
  if (EN2) return `${INTRO}

你的任务：给 ${h.file} 补上英文。这个文件是${h.what}。中文内容已经过多轮审校，并且刚刚压缩过篇幅，是定稿；你只加英文，不改写中文。

先做这几件事：
1. 通读 content/ENGLISH2.md、content/ENGLISH.md 和 content/exemplar-en2.md，再看 content/AUTHORING.md 里关于文件格式和图表长度限制的部分。
2. 备份：如果 ${h.backup} 还不存在，运行 mkdir -p 建好目录后 cp ${h.file} ${h.backup}；已经存在就不要覆盖。
3. 通读 ${h.file} 全文和术语表 content/glossary/${u.subject}.tsv。

然后从文件开头到结尾，把下面几个位置的英文补全：
(1) 每个 #### 小标题加英文名（“#### 中文 | English Name”）。
(2) 每个 ## 和 ### 标题后面的 :::rule：已有的，逐条核对英文是否准确、要件是否齐全，不够好的重写；### 后面还没有规则框的，补一个（用一两句中文概括这个小节的规则，再用一行 “> ” 写英文规则）。规则框里的这一句是读者在这一节能看到的唯一一句完整的英文规则，要写到可以背下来直接写进答卷：要件齐全，主要的例外点到。${h.overview ? '科目导读不分节，没有规则框，这一项跳过。' : ''}
(3) 术语：每个 ## 节里第一次出现的术语、判断标准、证明标准、法条用语，都写成“中文（English）”。要件、例外和判断标准的名称尤其不能漏：读者要靠括号里的英文认出题目里的说法。${h.overview ? '科目导读按每个 #### 小标题为单位处理。' : ''}
(4) 图：表示法律概念的节点补英文术语，注意长度限制。
(5) 表格：表头、行名和单元格里的法律概念补英文。
(6) 提示框：每个 :::trap 把错误选项常见的英文说法写在相应中文后面的括号里；:::example 的关键事实和术语按 ENGLISH.md 的要求标英文。
(7) 规则框以外不写 “> ” 开头的英文行：正文、易错点、加州框、注里都不写。文件里已有的删掉（它带着中文里没有的英文术语时，先把术语写进中文的括号里）。

要求：
- 只加不减。中文里的每一条规则、例外、数字、判例、例题、易错点、加州规定、图和表都原样保留，不要删改、合并、缩写或改写中文句子，也不要调整内容的顺序。允许的改动只有：在中文里插入“（English）”；为了给图表腾出地方而精简图表里的说明文字；改正你确认的错误（中英文一起改，并在报告里逐条列出）。
- 不要扩写。这个文件刚压缩过篇幅：不添加新的讲解、例题或易错点，不把压缩时删掉的内容写回来。
- 英文必须准确，并且是英美法里通行的说法，达到可以直接写进论述题答卷的水平（见 ENGLISH.md 第二部分）。每句英文都要和它对应的中文说同一件事，条件和例外一个不多、一个不少。不要按中文语序硬译。
- 拿不准的规则表述、法条用语和数字，先核对再写。${NET} 加引号的条文必须与原文一字不差；没有核对过的，用自己的话转述，不加引号。
- 文件很长，按 ## 节（科目导读按 #### 小标题）一节一节地做，做完一节再做下一节，直到文件末尾。最后几节要和前几节一样仔细。
- 只修改 ${h.file} 这一个文件（以及建立备份）。不要运行 tools/build.mjs。

全部做完后：
1. 运行：${h.check}
   把“错误”全部改正；“提示”逐条看，应当补英文的都补上。
2. 运行：${h.diff}
   它会列出改之前的中文里现在找不到原样文字的地方。逐条确认：除了图表说明的精简和你改正的错误，其他都按备份恢复原文。
3. 把文件里所有的英文从头到尾再读一遍，对照上下文的中文，改掉不准确、不自然或者与中文不一致的地方。

最后按要求的结构回复：规则框里的英文规则句一共多少句（填在 enLines）、其中你重写或新补了几句；你改正的中文错误（逐条写明原文、改后和理由）；精简过说明文字的图表；仍然没有把握、需要复核的英文表述。`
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

先读 ${ENREAD}，再通读 ${h.file}。

假定其中有错误，逐句审查文件里的每一处英文：规则框里的 “> ” 行，${EN2 ? '' : '正文里的 “> ” 行，易错点、加州框和注里的 “> ” 行，'}#### 小标题的英文名，括号里的英文术语和短语，图和表里的英文。对每一句问：
1. 法律上对不对。要件是否齐全；说的是多数规则还是少数规则，是否点明；是不是现行法（联邦规则近年的修订）；数字、期限、票数、金额、主体、举证责任的分配是否正确；规则的范围有没有说得过宽或过窄。
2. 与它对应的中文是不是说同一件事。英文多出了条件、漏掉了条件或例外、把“可以”写成了“必须”，都算错。
3. 术语是不是通行的 term of art，与 content/glossary/${u.subject}.tsv 是否一致；同一概念在文件里的英文前后是否一致。
4. 加引号的条文和判例用语是否与原文一字不差。
5. 英文本身是否正确、自然，可以直接写进答卷：语法、冠词、时态、搭配；有没有按中文语序硬译的句子。

拿不准的一律核对原始资料，不要凭印象判断。${NET}

另外报告这两类问题：
- 审查中发现的中文法律错误（kind 写 zh-error）。
${EN2 ? '- 明显应当注英文而没有注的地方：要件、例外、判断标准、证明标准的名称在所在的 ## 节里第一次出现时，后面没有括号里的英文（kind 写 missing）。\n- 规则框以外的 “> ” 行（kind 写 missing，fix 写“删除这一行”；它带着中文里没有的英文术语时，fix 里写明把术语移到中文的哪个括号里）。\n- 规则框里的英文规则不完整：读者只能看到这一句英文规则，它漏了要件或者主要的例外（kind 写 mismatch）。' : '- 明显应当有英文规则句而没有的地方：一个要件、例外或判断标准用中文讲完了，后面没有 “> ” 行（kind 写 missing）。'}

每条意见写明：行号；kind（wrong-law 法律错误 / mismatch 与中文不一致 / term 术语 / quote 引文 / language 英文表达 / missing 缺英文 / zh-error 中文错误）；原文（照录有问题的那句英文或中文）；问题是什么，依据是什么；改成什么（给出可以直接替换的完整句子）；严重程度（high：法律错误或与中文矛盾；medium：不完整、不精确、术语不当；low：表达可以更好）。
没有问题的句子不要报告，不要为了凑数而提意见；但真有问题的一条都不要放过，文件后半部分要和前半部分审得一样细。`
}

const integrityPrompt = (u) => {
  const h = head(u)
  return `${INTRO}

你是这本书的责任编辑。${h.file}（${h.what}）刚由一位编辑补上了英文，改之前的版本保存在 ${h.backup}。你的任务有两项：确认原有的中文内容没有被删改；确认英文按 ${ENDOC} 规定的位置${EN2 ? '' : '和分量'}补全了。只报告，不要修改任何文件。

步骤：
1. 读 ${ENREAD}，以及 ${EN2 ? 'content/exemplar-en2.md' : 'content/exemplar-en.md'}。
2. 运行：${h.diff}
   对它列出的每一处，打开两个版本对照，作出判断：为了放英文而精简了图表说明、或者改正了错误，属于可以接受（但要看改得对不对）；规则、例外、数字、例题的事实或分析、易错点、加州规定被删掉、缩写或改变了意思，属于内容丢失（kind 写 lost 或 altered，fix 里给出应当恢复的原文）。数量变化（图、表、例题、提示框的个数）也要逐项解释。
3. 运行：${h.check}
   错误逐条报告（kind 写 check）；提示逐条判断，有道理的也报告。
4. 通读改之后的文件，按 ${EN2 ? 'ENGLISH2.md “保留的”各项' : 'ENGLISH.md 第一部分的七个位置'}逐项检查有没有遗漏（kind 写 missing-english），具体到行号和应当补什么：
   - #### 小标题的英文名是否是通行的叫法；
   - 每个 ## 和 ### 是否有带英文的规则框；
${EN2 ? '' : '   - 每个要件、定义、判断标准、例外、限制、举证责任、效果或救济的中文讲解后面，是否有一行英文规则句；\n'}   - 每个 ## 节里术语、判断标准、证明标准、法条用语第一次出现时是否有英文；
   - 图里表示法律概念的节点、表格的表头和行名是否有英文；
${EN2 ? '   - 每个易错点是否在括号里写出了错误选项常见的英文说法，例题的关键事实是否标了英文；\n   - 规则框以外是否还有 “> ” 开头的英文行（应当删除）。\n5. 版式（kind 写 placement 或 figure）：图加了英文之后节点是否仍然是短语而不是句子；表格是否因为加英文而过宽；括号里的英文是否过长、打断了中文句子；全文加粗是否超过一成。\n6. 篇幅：这个文件刚压缩过。补英文的编辑有没有借机添加讲解、例题或易错点（kind 写 altered，fix 写“删去新增的内容”）。' : '   - 每个易错点是否有英文说法和 “> ” 行，每个加州框是否有 “> ” 行，例题的关键事实是否标了英文。\n5. 版式（kind 写 placement 或 figure）：英文行是否紧跟它对应的中文、放在例题之前；有没有连着两条英文行、直接放在标题下面的英文行、与规则框完全重复的英文行、没有内容的空话；图加了英文之后节点是否仍然是短语而不是句子；表格是否因为加英文而过宽；全文加粗是否超过一成。\n6. 分量：与样章相比是否明显偏少，文件后半部分是否比前半部分稀。偏少的节逐一点名。'}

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

先读 ${ENREAD}，再通读 ${h.file}，然后处理下面的每一条意见：
- 先核实意见本身对不对。涉及法律对错的，自己判断并在必要时核对原始资料，不要照单全收。${NET}
- 意见成立的，按它的建议改；你有更准确、更自然的改法就用你的。意见不成立的不改，在报告里写明理由。
- lost / altered：对照备份把原文恢复回来（保留已经加上的英文）。
- missing / missing-english：按 ${ENDOC} 补上英文，质量要求与别处相同。${EN2 ? '规则框以外不写 “> ” 行。' : ''}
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

1. 先读 ${ENREAD}，再通读 ${h.file}。
2. 独立地把文件里的每一句英文再审一遍，不要因为前面有人审过就放松：规则框里的英文、${EN2 ? '' : '正文和提示框里的 “> ” 行、'}#### 英文名、括号里的术语、图表里的英文。${EN2 ? '规则框以外不应当再有 “> ” 行，见到就删。' : ''}对照中文逐句看：法律上是否准确（要件、例外、数字、主体、多数规则与少数规则）；是否与中文说同一件事；术语是否通行、前后一致；引文是否与原文一致；英文是否自然。假定还有错误没有被发现。拿不准的核对原始资料。${NET}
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
5. 可以删或压缩的内容，逐项指出位置（小标题加开头几个字）：重复讲解的段落；只复述规则的易错点；沿革、学说争论和背景介绍；罗列的次要判例和案情细节；过长的中国法对照；与本科目其他文件重复的内容（用 Grep 在 content/${u.subject}/ 里核实哪个文件是主讲；别处主讲的，本文件只需要留一句结论加交叉引用 [[编号]]，写明引用哪个编号）。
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
- 所有 ## 和 ### 标题、编号和先后顺序不变。每个规则框都保留：中文规则，加一行 “> ” 开头的英文规则。
- 图和表全部保留，这是读者明确要求的。只有两张图表表达完全相同的内容时，才删去较差的一张，并在报告里写明。图里的文字可以改短，不要重画，不要换类型。每张图前面仍然要有一句引出它的话。
- 不添加新的法律内容。不为了省字把几条规则糅成一句含糊的话。保留下来的规则不改变实质。
- 术语的英文：每个 ## 节里术语第一次出现时写成“中文（English）”。原来带英文的那一处被删了，就把英文移到现在第一次出现的地方。加粗只用于术语第一次出现。
- 交叉引用：[[编号]] 指向的内容如果在本文件里被你删了，改掉这个引用。清单建议改为引用其他文件的，引用那个编号。
- 规则框以外不写 “> ” 开头的英文行；见到就删（它带着中文里没有的英文术语时，先把术语写进中文的括号里）。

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
5. 结构：## 和 ### 的标题、编号、顺序与备份相同；每个规则框都在，有中文和一行英文；图和表的数量与备份相符（编辑报告删去的除外；判断删得对不对，删错的恢复）；每张图前面有引出它的一句话；[[…]] 交叉引用有效；每个 ## 节里术语第一次出现时有英文；规则框以外没有 “> ” 行。
6. 双下划线的小标题（“__名称__。”）用得对不对：只用在列表项或段落开头的名称上；同一个列表里要么都有、要么都没有；没有标在完整的句子上。
7. 核对中觉得可疑的规则表述，查原始资料确认。${NET}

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
- 确实缺失的：按规范的写法补进最合适的位置（正文、列表、表格、易错点、加州框或例题；规则结构适合画图的加一张图）。补写的内容要完整准确：规则、要件、主要例外。全书正在压缩篇幅，补写必须精炼：一条规则只在一处讲清楚，不在正文、图、例题、易错点里各说一遍；例题只在不举例就难以理解时配一个，事实和分析各不超过三句；不写沿革、学说争论和背景介绍；易错点只写确有陷阱的。
${f.next ? `- 缺的是一个完整的主题、现有各节都放不进去时，可以在本文件末尾新增一节，编号用 ${f.next}（再有就顺延），标题写成 “## ${f.next} 中文标题 | English Title”，按规范第三节的写法写：规则框（中英文）、要件讲解，规则结构适合画图的画一张图，例题最多两个，易错点只写确有陷阱的；篇幅以讲清规则为限。检查脚本会提示“新增了原大纲没有的编号”，这是正常的。` : '- 不要新增带编号的节（## 或 ###），内容并入现有的节。'}
- 有误或矛盾的：改成正确的说法，同一处涉及的规则框中英文、例题、图表一起改。矛盾涉及别的文件时，只改本文件，并在报告的 other_files 一栏写明别的文件应当怎么改（文件名、位置、原文、改后的说法）。
- 意见不成立的不改，写明理由。
- 不要删减已有的正确内容，不要改动与这些意见无关的段落。
- 英文：新写的规则框里写一句英文规则（“> ” 开头）；规则框以外不写单独成行的英文句，术语在括号里注英文即可。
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
  // 2b. Condense (inventory → condense → independent check), when asked for.
  condenseStage,
  // 3. Add English.
  async (prev, u) => {
    if (cfg.fillOnly || CONDENSE_ONLY) return prev
    const enrich = await agent(enrichPrompt(u), { label: `enrich:${id(u)}`, phase: 'Enrich', schema: ENRICH_SCHEMA })
    if (!enrich) throw new Error(`enrich failed: ${id(u)}`)
    return { ...prev, enrich }
  },
  async (prev, u) => {
    if (cfg.fillOnly || CONDENSE_ONLY) return prev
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
    if (cfg.fillOnly || CONDENSE_ONLY) return prev
    let fix = null
    if (prev.findings.length) {
      fix = await agent(fixPrompt(u, prev.findings, prev.enrich), { label: `fix:${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
      if (!fix) log(`${id(u)}：修改没有返回结果，审稿意见交给最后一道检查处理`)
    }
    return { ...prev, fix }
  },
  async (prev, u) => {
    if (cfg.fillOnly) return { unit: id(u), fillOnly: true, fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null, recheck: prev.recheck ?? null }
    if (CONDENSE_ONLY) return { unit: id(u), condenseOnly: true, condense: prev.condense ?? null }
    const verify = await agent(verifyPrompt(u, prev.findings, prev.fix, prev.reviewMissing + (prev.findings.length && !prev.fix ? '；按审稿意见修改的一步没有完成，下面的意见都还没有处理' : '')), { label: `verify:${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA })
    const count = (sev) => prev.findings.filter((f) => f.severity === sev).length
    const out = {
      unit: id(u),
      fill: prev.fill ? { applied: prev.fill.applied.length, rejected: prev.fill.rejected, open: prev.fill.open_questions || [], otherFiles: prev.fill.other_files || [] } : null,
      recheck: prev.recheck ?? null,
      overview: prev.overview ?? null,
      condense: prev.condense ?? null,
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
  needsWork: done.filter((r) => (r.condense && (r.condense.verdict !== 'ok' || !r.condense.checkPassed)) || (!r.fillOnly && !r.condenseOnly && (!r.verify || r.verify.verdict !== 'ok' || !r.verify.checkPassed))).map((r) => r.unit),
  condensed: done.filter((r) => r.condense).map((r) => ({ unit: r.unit, before: r.condense.before, after: r.condense.after, target: r.condense.target, verdict: r.condense.verdict, restored: r.condense.restored.length, altered: r.condense.altered.length })),
  results: done,
}
