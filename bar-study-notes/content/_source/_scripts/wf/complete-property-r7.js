export const meta = {
  name: 'complete-property-r7',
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
const cfg = {"subject": "property", "subjectName": "不动产法", "caRequired": false, "files": [{"name": "A-1", "codes": ["A.1", "A.2", "A.3", "A.4", "A.4(a)", "A.4(b)", "A.4(c)"], "title": "现有地产与将来权益", "next": ""}, {"name": "A-2", "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10", "A.11", "A.12"], "title": "现有地产与将来权益", "next": "A.13"}, {"name": "B-1", "codes": ["B.1", "B.2", "B.3", "B.4", "B.5", "B.6", "B.7"], "title": "共有", "next": "B.8"}, {"name": "C-1", "codes": ["C.1", "C.1(a)", "C.1(b)", "C.2", "C.3", "C.4", "C.5", "C.6"], "title": "出租人与承租人", "next": ""}, {"name": "C-2", "codes": ["C.7", "C.8", "C.8(a)", "C.9", "C.10", "C.11", "C.11(a)", "C.12", "C.13", "C.14", "C.15", "C.16"], "title": "出租人与承租人", "next": "C.17"}, {"name": "D-1", "codes": ["D.1", "D.2", "D.3", "D.4", "D.5"], "title": "不动产契约与衡平地役", "next": "D.6"}, {"name": "E-1", "codes": ["E.1", "E.1(a)", "E.1(b)", "E.1(c)", "E.1(d)", "E.2"], "title": "地役权、许可与收益权", "next": ""}, {"name": "E-2", "codes": ["E.3", "E.4", "E.5", "E.6", "E.7", "E.8", "E.9"], "title": "地役权、许可与收益权", "next": "E.10"}, {"name": "F-1", "codes": ["F.1"], "title": "附着物", "next": "F.2"}, {"name": "G-1", "codes": ["G.1", "G.1(a)", "G.2"], "title": "时效取得", "next": "G.3"}, {"name": "H-1", "codes": ["H.1", "H.2", "H.3", "H.3(a)", "H.4", "H.5"], "title": "土地买卖", "next": ""}, {"name": "H-2", "codes": ["H.6", "H.7", "H.8", "H.9", "H.10", "H.11"], "title": "土地买卖", "next": "H.12"}, {"name": "I-1", "codes": ["I.1", "I.1(a)", "I.2", "I.2(a)", "I.2(b)", "I.2(c)"], "title": "产权移转：契据与登记", "next": ""}, {"name": "I-2", "codes": ["I.3", "I.4", "I.5", "I.6", "I.7", "I.8"], "title": "产权移转：契据与登记", "next": "I.9"}, {"name": "J-1", "codes": ["J.1", "J.2", "J.3", "J.4", "J.5", "J.5(a)", "J.6"], "title": "按揭与其他担保方式", "next": ""}, {"name": "J-2", "codes": ["J.7", "J.8", "J.9", "J.9(a)", "J.10", "J.11", "J.11(a)"], "title": "按揭与其他担保方式", "next": ""}, {"name": "J-3", "codes": ["J.12", "J.13", "J.14", "J.15"], "title": "按揭与其他担保方式", "next": "J.16"}, {"name": "K-1", "codes": ["K.1", "K.2", "K.3", "K.4", "K.5", "K.6"], "title": "分区", "next": "K.7"}, {"name": "L-1", "codes": ["L.1"], "title": "冲突法", "next": "L.2"}, {"name": "M-1", "codes": ["M.1", "M.2"], "title": "公平住房与住房歧视", "next": "M.3"}, {"name": "N-1", "codes": ["N.1", "N.1(a)", "N.1(b)"], "title": "反永久权规则", "next": "N.2"}]}
const units = [{"subject": "property", "subjectName": "不动产法", "name": "C-1", "chapter": "C", "code": "C", "title": "出租人与承租人", "en": "Landlord and Tenant", "part": 1, "parts": 2, "codes": ["C.1", "C.1(a)", "C.1(b)", "C.2", "C.3", "C.4", "C.5", "C.6"], "next": "", "overview": false}]
const GAPS = {"C-1": [{"file": "C-1", "code": "C.3", "topic": "租约的其他终止事由：目的落空与违法（提纲 II.J.1）", "kind": "missing", "severity": "medium", "detail": "提纲 II.J.1「目的落空与违法」作为租约的终止事由在不动产法中没有讲：C.3 的表「付租义务中止或消灭的情形」没有这两行，C.6 只有一则关于出租时已违反住房法规的「违法租约」注。一般法理在 [[contracts:E.8(c)]]（其中已有 *Krell v. Henry* 和 *Lloyd v. Murphy*），这里要补的是它在租约上的适用。建议在 C.3「付租义务的中止与消灭」的表中增加「目的落空」「用途违法」两行，并在表后各写一段。(1) 目的落空（frustration of purpose）。现代法把租约当合同处理，承认承租人可以援引。要件：租约订立时双方都知道承租人使用租赁物的主要目的（通常体现在限定用途的条款里）；订约后发生了不可合理预见、承租人也没有承担其风险的事件；该事件使这一目的全部或几乎全部落空，租约对承租人几乎不再有价值；承租人没有过错。效果：租约终止，承租人交还占有，此后的租金不再支付，已到期的仍须支付；承租人不能一面继续占有一面停付租金。不成立的情形：只是利润下降或经营亏损；限定的用途只是受到限制而没有被禁止；租约允许其他用途，或者出租人放弃了用途限制；事件在订约时可以预见；停业只是暂时的而剩余租期还很长。*Lloyd v. Murphy*（Cal. 1944）是代表判例：租约限定销售新车，战时管制限制新车销售，出租人表示放弃用途限制并允许转租，法院认为管制可以预见、租约的价值没有被摧毁，承租人不得解约。新冠疫情期间的停业令，加州上诉法院同样认为不免除租金（*SVAP III Poway Crossings, LLC v. Fitness International, LLC*, 2023）。(2) 违法（illegality）。(a) 订约时约定的用途即属违法：双方都打算把租赁物用于违法目的的，租约不能强制执行，出租人不能请求租金；出租人不知情的，可以执行；出租人仅仅知道承租人的违法意图而没有参与的，多数法院仍允许执行，但涉及严重犯罪的除外。(b) 用途需要许可或者为分区条例所禁止：租约把用途限定为一种订约时就被分区条例禁止的用途的，承租人可以解约，除非双方都知道这一点并由承租人承担取得变通许可或重新分区的风险；许可可以申请取得的，由承租人负担申请不成的风险。(c) 嗣后违法：租约只允许一种用途，而该用途因后来的法律变得违法的，承租人可以终止租约，禁酒令之下限定经营酒馆的租约是典型；租约允许其他合法用途，或者法律只是加以限制、增加成本的，租约继续。(d) 区别于承租人在租期内自行从事违法活动：这不使租约自动终止，而是给出租人终止权，加州出租人可以发出 3 天迁出通知，不必给补救机会（`Cal. Code Civ. Proc. § 1161(4)`）。出租时已严重违反住房法规的违法租约见 [[C.6]]。建议配两例：限定经营酒类零售的铺面因当地禁酒而解约；限定开餐馆的铺面因附近修路客流下降而主张落空，不成立。", "evidence": "Grep 目的落空/frustration/Lloyd v. Murphy/履行不能/嗣后违法/illegal，范围 content/property：租赁部分只有 C-1:1107–1108 的「违法租约」注（*Brown v. Southall Realty*）；读 C-1:693–708 的表，没有目的落空和违法两行。合同法 contracts/E-2.md:1643–1708（E.8(c)）有一般规则和 *Krell*、*Lloyd v. Murphy*，不动产法没有指引。", "lens": "scope"}, {"file": "C-1", "code": "C.3", "topic": "租约的其他终止事由：租赁物毁损（提纲 II.J.2）", "kind": "thin", "severity": "medium", "detail": "提纲 II.J.2「租赁物毁损」只有 C.3 表中的一行（「普通法：租金照付；多数州的成文法：承租人可以终止租约」，参见栏为空）和 C.8(a) 的一句，没有例外、部分毁损和加州规则。建议在 C.3「付租义务的中止与消灭」表后写一段，并把表中该行指向这一段。应写入：(1) 普通法规则及其理由：租约移转的是土地上的地产，建筑物因火灾、风暴等意外毁损而双方都没有过错的，租约不终止，租金照付；除租约另有约定外，双方都没有重建的义务；承租人概括承诺修缮的，普通法上须重建（已见 [[C.8(a)]]）。(2) 普通法的例外：租赁物只是建筑物的一部分（公寓的一套、写字楼的一层或几间），承租人对土地没有权益的，建筑物毁损使租约终止。(3) 现代规则：多数州以成文法或判例规定，租赁物非因承租人的过错毁损或变得不能使用的，承租人可以搬离并终止租约，此后不再付租，预付的租金和押金应当退还。《统一住宅出租人与承租人法》§ 4.106 规定：住宅因火灾或其他事故受损、使用受到实质妨碍的，承租人可以立即搬离，并在 ==14 天==内书面通知出租人终止租约，终止自搬离之日生效；也可以只腾出不能使用的部分，租金按减损的比例降低。(4) 部分毁损：普通法上租金不减；成文法多允许按比例减租，毁损重大的可以终止。(5) 承租人有过错的，不得终止，并就损害负毁损责任（见 [[A.5]]）。(6) 租约的约定优先：商业租约通常有灾损条款，约定谁负责修复、修复期间租金是否减免、多长时间修不好可以解约。(7) 加州：租赁物的大部分，或者作为承租人订约主要动因的部分，非因承租人欠缺通常注意而灭失的，承租人可以在租期届满前终止（`Cal. Civ. Code § 1932(2)`）；租赁物毁灭的，租赁终止（`§ 1933(4)`）；提前终止时租金按实际使用的部分分摊（`§ 1935`）。这些规定可以由租约另行约定。(8) 与买卖合同的风险负担区分：买卖适用衡平转换和《统一买卖双方风险法》（见 [[H.5]]），租赁不适用。建议配一例：整栋独立厂房烧毁，普通法下租金照付；同一事实在采现代规则的州和加州，承租人可以终止。", "evidence": "读 C-1:697–708（表中「租赁物非因承租人的过错毁损」一行，参见栏为空）和 C-2:374（承租人概括承诺修缮时的重建义务一句）；Grep 1932/1933/灭失/destruction，C-1、C-2 没有其他关于租赁物意外毁损的规则，C-2:479 只在中国法对照里提到。", "lens": "scope"}, {"file": "C-1", "code": "C.3", "topic": "承租人接受占有的义务（提纲 II.C.2.a）", "kind": "missing", "severity": "low", "detail": "提纲 II.C.2.a「承租人接受占有的义务」没有任何表述（C.9 只讲出租人交付占有的义务）。建议在 C.3「付租义务的内容」之后补一小段。应写入：(1) 一般规则：除租约另有约定外，承租人没有入住或持续使用租赁物的义务，租约给他的是占有的权利；但付租义务自租期开始时发生，不以实际入住为条件，承租人不入住、不取钥匙，租金照付。(2) 不入住又不付租的，按弃租处理，出租人可以接受交还，也可以保留租约并依减损规则追讨租金（见 [[C.10]]、[[C.15]]）。(3) 例外一：租约明示约定了开业或持续经营义务（continuous operation clause）的，从其约定，常见于购物中心的主力店。例外二：租金全部或主要按营业额提成、保底租金不高的，多数法院推定承租人负有在租赁物内持续经营的默示义务，承租人关店或把生意转移到别处的，须赔偿出租人本可取得的提成租金；保底租金已经相当于市场租金的，不作这一推定（加州：*Lippman v. Sears, Roebuck & Co.*, Cal. 1955；*College Block v. Atlantic Richfield Co.*, Cal. Ct. App. 1988）。(4) 住宅租约可以要求承租人在长期外出时通知出租人；承租人长期空置致使房屋受损的（例如冬季水管冻裂），可能构成消极毁损（见 [[A.5]]）。合同法科目的诚信义务部分已有一则提成租金的例题，可以互相指引。", "evidence": "Grep take possession/continuous operation/持续经营/连续营业/接受占有/进驻/College Block，范围 content/property：无相关结果；读 C-1:599–605（C.3 付租义务的内容）和 C-2:482 以下（C.9 只讲出租人的交付义务）确认。合同法 contracts/E-2.md:51–53 有提成租金与诚信义务的例题，不在不动产法内。", "lens": "scope"}, {"file": "C-1", "code": "C.3", "topic": "出租人拒收租金的权利与收租弃权（提纲 II.C.3.b(2)）", "kind": "thin", "severity": "low", "detail": "提纲 II.C.3.b(2)「拒收租金的权利」没有作为出租人的救济单独表述；相关规则只出现在逾期占有（C.5：出租人收取租金即成立新的租赁）和未经同意的转让（C.11(a)：知情后收租构成弃权）两处。建议在 C.3「承租人仍占有而欠租」之后补一小段通用规则。应写入：(1) 承租人违约、出租人因此取得终止权之后，出租人有权拒收此后提出的租金，并继续行使终止权和驱逐程序，没有义务接受迟到的清偿来保留租约；但成文法规定了补救期的除外，承租人在补救期内提出全部欠租的，出租人必须接受，租约继续（加州的 3 天付租通知即属此类，`Cal. Code Civ. Proc. § 1161(2)`）。(2) 弃权：出租人明知违约事由，仍然接受违约之后到期的租金，视为选择让租约继续，不得再以该次违约为由终止；对持续性的违约，弃权只及于收租之前的期间。接受违约之前已经到期的欠租不构成弃权。(3) 终止通知期满或者租期届满之后又收租的，可能使通知失效，或者成立新的周期性租赁（见 [[C.5]]），所以打算收回房屋的出租人应当拒收。(4) 部分付款：出租人可以拒收不足额的租金；收下的，要看是否保留了权利。租约中的不弃权条款（non-waiver clause）通常有效，但反复接受迟交也可能使该条款本身被弃权。加州对商业租赁规定，出租人送达通知之后接受部分付款不构成弃权，可以就差额继续诉讼（`Cal. Code Civ. Proc. § 1161.1`）。(5) 承租人有效提出而被无理拒收的，不构成欠租违约。并与 [[C.11(a)]] 的弃权与免除互相指引。", "evidence": "Grep 拒收/拒绝受领/拒绝收取/弃权/waiver/接受租金/收取租金，范围 C-1.md、C-2.md：只有 C-1:209、C-1:968（逾期占有人：出租人收租即成立新租赁）和 C-2:877–958（C.11(a)：知情后收受让人的租金构成弃权）；读 C-1:607–618（欠租时出租人的两条路）确认没有一般性的拒收与弃权规则。", "lens": "scope"}, {"file": "C-1", "code": "C.3", "topic": "扣押承租人的动产（提纲 II.C.3.b(5)）", "kind": "thin", "severity": "low", "detail": "提纲 II.C.3.b(5)「扣押」只有 C.3 的一句话（普通法允许扣押，多数州已废除或严格限制），没有要件和现行规则。建议扩成一小段。应写入：(1) 普通法的扣押（distress，也称 distraint）：承租人欠租时，出租人可以不经诉讼进入租赁物，扣留在其中找到的承租人动产作为欠租的担保，后来的成文法允许变卖受偿；前提是租金已经到期未付，进入须和平，不得破门。(2) 现行法：多数州已经废除，或者改为成文法上的出租人留置权（landlord's lien），并要求经司法程序执行、事先通知和听证，同时豁免生活必需的家庭用品、衣物和谋生工具；《统一住宅出租人与承租人法》§ 4.205 废除了住宅租赁中的扣押，并规定出租人对承租人家庭用品的留置权或担保权益不得执行；部分州只对商业租约保留这一救济。由州官员协助、未经事先通知和听证即扣押承租人财产的程序，有违反正当程序之虞。(3) 与自力驱逐的关系：扣押承租人的物品迫使其搬走，同样属于被禁止的自力救济（见本节「驱逐必须经司法程序」一段）。(4) 加州：不承认普通法的扣押；出租人不得搬走或扣留住宅承租人的物品（`Cal. Civ. Code § 789.3`）；公寓经营者的法定留置权只有在取得判决或法院命令之后才能执行，并有大量豁免财产（`Cal. Civ. Code § 1861a`）；承租人搬走后遗留的物品依 `Cal. Civ. Code § 1980` 以下的通知和处置程序办理。(5) 出租人要以承租人的动产作担保，应当订立担保协议并依 UCC 第九编完善。", "evidence": "读 C-1:616–618：扣押只有一句；Grep distress/distraint/扣押/landlord's lien/出租人留置/1861a，范围 content/property：除该句外无相关结果（I-1:622 的「扣押」指债权人扣押土地）。C-1:720–721 的加州栏只提 § 789.3 的换锁、断水断电。", "lens": "scope"}, {"file": "C-1", "code": "C.3", "topic": "承租人付租以外的义务：维修、不得毁损、占用（Tenant's duty to repair; duty not to commit waste; duty to take possession）", "kind": "thin", "severity": "medium", "detail": "现状：承租人付租以外的义务只有 C.3 里的一段话（C-1.md 第 605 行）和 C.8(a) 里的两句（C-2.md 第 350、374 行），没有规则框，也没有英文表述。“毁损的分类见 [[A.5]]”指向的是终身地产人的规则；承租人擅自改建（改良性毁损）、客人造成的损坏、出租人对毁损的救济、接受租金即弃权、承租人有无占用义务都没有写。加州考纲 II.C.2 把 duty to take possession、duty to repair、duty not to commit waste 单列为承租人的义务，论述题常以“承租人搬走时房屋受损”“擅自拆改”“租约有概括修缮条款”的事实出现。建议把第 605 行扩成一个小节（如“#### 付租以外的义务：维修与不得毁损”），并在 C.3 规则框或该小节内补一条中英文规则，C.8(a) 的两句保留并互相参引。\n\n应写入的内容：\n\n1. 一般规则：租约没有另行约定的，承租人不得毁损租赁物，期满时应按受领时的状况交还，正常损耗（ordinary wear and tear）除外。\n(1) 积极毁损（voluntary waste）：承租人本人，或者经其允许进入的家人、客人、顾客，故意或过失损坏租赁物的，承租人负责。\n(2) 消极毁损（permissive waste）：承租人须作通常的小修，使房屋不受风雨侵蚀（wind- and water-tight），如修补破窗、堵住小漏；不修致使损害扩大的，对扩大的部分负责。承租人不负重大或结构性修缮的义务，也不对正常损耗和非因其过错的火灾、风暴等事故造成的损坏负责。应由出租人修缮的事项（租约约定、公共区域、居住适宜默示担保范围内的缺陷），承租人应当及时通知出租人。\n(3) 改良性毁损（ameliorative waste）：传统规则下，承租人未经出租人同意不得对租赁物作实质性改建（拆墙、拆除或新建建筑物、改变用途），升值不是抗辩，出租人可以请求恢复原状的费用。现代法院放宽的情形：长期租约的承租人，因周边环境已经改变而作出不降低（通常是提高）租赁物价值的改建，不构成毁损（与 [[A.5]] 的 *Melms v. Pabst* 规则相同）；短期承租人仍按传统规则。为约定用途合理必要的非实质性改动可以做，出租人要求的，期满时恢复原状。\n\n2. 约定的修缮义务（covenant to repair）：商业租约可以把修缮约定由承租人承担。概括的修缮约定在普通法上及于一切损坏，包括正常损耗（除非明文排除）和意外毁损后的重建，所以租约通常写“ordinary wear and tear and damage by fire or other casualty excepted”；现在多数州不再要求无过错的承租人重建（C.8(a) 已有）。住宅租约中属于居住适宜默示担保的修缮不能转给承租人（见 [[C.6]]）。违反修缮约定的赔偿：租期内起诉的，按复归权价值的减少计算；租期届满后起诉的，按修复费用计算。\n\n3. 出租人的救济：(a) 损害赔偿，按修复费用或租赁物价值的减少计算，部分州的成文法规定加倍或三倍赔偿；(b) 禁令，制止正在进行或即将发生的毁损和改建；(c) 终止租约并经司法程序收回占有，以租约订有终止条款或成文法把毁损列为驱逐事由为前提，否则依义务相互独立的规则只能请求赔偿；(d) 从押金中扣除超出正常损耗的损坏（见 [[C.16]]）。出租人知道违约后仍接受此后到期的租金的，视为放弃就该次违约终止租约的权利（C.11(a) 的弃权规则同样适用于毁损等其他违约），所以主张终止的出租人应当拒收租金，这就是考纲 II.C.3.b 所列的 right to refuse rent；持续的或此后新发生的违约不在弃权之内。\n\n4. 占用义务（duty to take possession）：没有明示约定的，承租人不负实际入住或持续营业的义务，不入住不免除租金，也不当然违约。例外：租金全部或主要按营业额提成而保底租金很低的商业租约，法院可以默示持续经营的义务（implied covenant of continuous operation）。承租人始终不入住并拒付租金的，按弃租处理（见 [[C.15]]、[[C.10]]）。\n\n5. 分析顺序：先看租约对修缮、改建有无约定；没有约定的，住宅适用居住适宜默示担保，商业租约的出租人原则上无修缮义务，承租人负小修和不得毁损的义务；再把损坏归类（承租人或其客人造成、正常损耗、意外事故、擅自改建）；最后写救济。\n\n6. 英文规则表述：\n> Absent a contrary agreement, a tenant has a duty not to commit waste and must return the premises at the end of the term in the condition in which they were received, ordinary wear and tear excepted. The tenant is liable for voluntary waste (intentional or negligent damage by the tenant or by persons on the premises with the tenant's permission) and for permissive waste (failure to make the ordinary repairs needed to protect the premises from the elements), but need not make structural repairs or repair damage caused without the tenant's fault. Traditionally, a tenant also commits ameliorative waste by making a substantial alteration without the landlord's consent, even one that increases the property's value; modern courts allow a long-term tenant to make value-increasing changes that reflect a change in the neighborhood. A tenant who covenants to repair is bound by the covenant; at common law a general covenant to repair obligated the tenant to rebuild after a casualty. The landlord may recover damages (the cost of repair or the diminution in value of the reversion) and may enjoin threatened waste.\n\n7. 加州框（可选；以下条文凭记忆列出，写入前须核对原文）：承租人须以通常注意保管租赁物，并修复因自己欠缺通常注意造成的损坏（Cal. Civ. Code §§ 1928、1929）；住宅承租人负有保持清洁、妥善处理垃圾、正确使用水电煤气设备、不得故意损坏房屋等法定义务，承租人实质违反并对缺陷的形成有实质影响的，出租人不负 §§ 1941–1942 的修缮义务（§ 1941.2）；住宅承租人放弃 §§ 1941–1942 权利的约定无效，但双方可以约定由承租人承担修缮作为租金对价的一部分（§ 1942.1）；承租人违反租约毁损租赁物、在租赁物上实施妨害或用于违法目的的，租约终止，出租人送达 3 天的搬离通知后即可提起非法占有之诉，不必给补救机会（CCP § 1161(4)）；承租人毁损的，可以判三倍赔偿（CCP § 732）。", "evidence": "在现行文件中用 Grep 核对：C-1.md 第 605 行是第 C 章关于承租人毁损义务的唯一一段；C.3 规则框（中英文）只写付租义务；C-2.md 第 350、374 行（C.8(a)）各有一句承租人的小修义务和概括修缮约定。A-2.md 的 A.5 规则框和正文只针对终身地产人，其中提到承租人的只有“终身地产人订立的租约”一句。在 C-1.md、C-2.md 中检索 ameliorative、改良性、改建、continuous operation、提成租金、占有的义务、拒收租金，均无相关内容（“改建”只出现在报复性驱逐的例题里）；“接受租金即弃权”只在 C.11(a) 就擅自转让写过。对照 content/scope/property.txt 的 II.C.2 和 II.C.3.b。毁损的分类另在 www.law.cornell.edu 的 Wex 条目（waste、permissive waste、ameliorative waste）核对过。", "lens": "essay"}, {"file": "C-1", "code": "C.3", "topic": "租金管制（Rent control）", "kind": "missing", "severity": "low", "detail": "现状：加州考纲 II.I 单列 rent control，第 C 章没有任何表述。C.1(a) 的加州框只提到《租客保护法》的正当理由终止（§ 1946.2），没有提租金涨幅上限；宪法一侧只有 conlaw 第 L 章里关于 *Yee* 的一句。论述题按一般规则作答，这一项单独成题的可能性低，补一小段即可。建议放在 C.3“付租义务的内容”之后，作为“#### 租金管制”或一个 :::note，并从 C.1(a)“部分法域还要求终止住宅租赁须有法定的正当理由”一句参引过来。\n\n应写入的内容：\n\n1. 定义与内容：租金管制是州或地方立法对住宅租金的数额或涨幅设定上限，通常同时规定出租人须有法定的正当理由（欠租、违约、收回自住、退出出租市场等）才能终止租赁或拒绝续租，以防止出租人借终止租赁规避上限。\n\n2. 效力（一般规则）：租金管制是治安权的正当行使，只需与正当的公共目的合理相关，表面上不违反正当程序和平等保护（*Pennell v. City of San Jose*, 485 U.S. 1 (1988)；战时紧急租金管制见 *Block v. Hirsh*, 256 U.S. 135 (1921)）。它规制的是出租人自愿建立的租赁关系，不构成物理占有征收（*Yee v. City of Escondido*, 503 U.S. 519 (1992)）；是否构成规制性征收按 Penn Central 因素判断（见 [[conlaw:L.1(a)]]）。管制应当让出租人取得公平合理的回报，否则可能因具有没收性而被认定违宪。\n\n3. 对本章规则的影响：在有租金管制和正当理由驱逐法的法域，周期性租赁“任何一方可以不说明理由通知终止”的规则（见 [[C.1(a)]]）和出租人对逾期占有人提高租金的权利（见 [[C.5]]）受成文法限制；出租人超出上限收取的租金，承租人可以拒付并在驱逐之诉中作为抗辩，已付的可以请求返还。题目没有给出这类成文法的，按普通法规则作答。\n\n4. 英文表述：\n> Rent control laws limit the rent a landlord may charge and usually permit eviction only for specified just causes. They are a valid exercise of the police power if rationally related to a legitimate public purpose, and they are not a physical taking because the landlord has voluntarily rented the property; a ceiling that denies the landlord a fair return may be challenged as confiscatory or as a regulatory taking.\n\n5. 加州框（可选，可并入 C.3 现有的加州框；以下内容凭记忆列出，写入前须核对原文）：《租客保护法》规定，任何 12 个月内的租金涨幅不得超过 5% 加生活费用指数的涨幅，且最高不超过 10%（Cal. Civ. Code § 1947.12）；取得使用许可未满 15 年的住房，以及不由公司或房地产投资信托持有、并已书面告知承租人的独户住宅和公寓单元等除外；该法定于 2030 年 1 月 1 日失效。地方可以制定更严格的租金管制条例，但须保证出租人取得公平合理的回报（*Birkenfeld v. City of Berkeley*, Cal. 1976）。州法对地方条例的限制：Costa-Hawkins Rental Housing Act（Civ. Code § 1954.50 以下）允许出租人在新租赁开始时自行定价，并使 1995 年 2 月 1 日之后取得使用许可的住房以及可以单独转让的独户住宅和公寓单元不受地方租金管制；Ellis Act（Gov. Code § 7060 以下）保障出租人退出出租市场的权利。", "evidence": "在现行文件中用 Grep 核对：content/property 全部文件检索 rent control、租金管制、1947.12、Costa-Hawkins、涨幅上限，均为 0 处；C-1.md 第 318 行只有“部分法域还要求终止住宅租赁须有法定的正当理由”一句，第 327 行的加州框只写 § 1946.2。conlaw/L-1.md 第 420 行有一句 *Yee v. City of Escondido*，只涉及物理占有征收。对照 content/scope/property.txt 的 II.I。*Pennell*（485 U.S. 1）、*Yee*（503 U.S. 519）、*Block v. Hirsh*（256 U.S. 135）的判决要旨在 www.law.cornell.edu 核对过；加州成文法在该网站查不到，未能核对。", "lens": "essay"}, {"file": "C-1", "code": "C.1(a)", "topic": "重述名称写作“《财产法重述（第二次）》”，A.2 写作“《财产法第二次重述》”", "kind": "contradiction", "severity": "low", "detail": "C-1 三处写“《财产法重述（第二次）》”：C.1(a)（约第 280 行）、C.3（第 710 行）、C.4（第 787 行，引 `Restatement (Second) of Property: Landlord and Tenant`）。同一套 Restatement (Second) of Property 在 A.2 写作“《财产法第二次重述》”；第三次重述在 A、D、E、N 章写作“《财产法第三次重述：役权》”；合同法术语表定为“合同法第二次重述”。建议三处统一改为“《财产法第二次重述》”，与 C-2 同步。", "evidence": "Grep“《[^》]*重述[^》]*》”全科：C-1 第 280、710、787 行；A-1 第 315 行“《财产法第二次重述》”；glossary/contracts.tsv 第 251 行“Restatement (Second) of Contracts 合同法第二次重述”。", "lens": "consistency"}, {"file": "C-1", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- 第 65 行：“…弃租（Abandonment）”，术语表作“抛弃”。原文：普通法主要把租约看作地产权益的移转，由此得出一批对承租人不利的规则：双方的义务相互独立，出租人不修缮，承租人仍须付租；出租人不担保房屋的状况；承租人**弃租**（abandonme\n- 第 656 行：“…构成弃租（Abandonment）”，术语表作“抛弃”。原文：承租人无正当理由搬走并停付租金的，构成弃租（abandonment）。弃租视为交还租约的要约，后果取决于出租人是否接受。出租人接受的，租约终止，承租人不再对此后的租金负责（见 [[\n- waiver：全科有几种译法（…可能因放弃 / …弃权 / …即构成弃权），本文件第 648 行作“…弃权”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}]}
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
