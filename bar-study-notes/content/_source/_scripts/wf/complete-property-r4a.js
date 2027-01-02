export const meta = {
  name: 'complete-property-r4a',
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
const units = [{"subject": "property", "subjectName": "不动产法", "name": "A-2", "chapter": "A", "code": "A", "title": "现有地产与将来权益", "en": "Present Estates and Future Interests", "part": 2, "parts": 2, "codes": ["A.5", "A.6", "A.7", "A.8", "A.9", "A.10", "A.11", "A.12"], "next": "A.13", "overview": false}, {"subject": "property", "subjectName": "不动产法", "name": "K-1", "chapter": "K", "code": "K", "title": "分区", "en": "Zoning", "part": 1, "parts": 1, "codes": ["K.1", "K.2", "K.3", "K.4", "K.5", "K.6"], "next": "K.7", "overview": false}, {"subject": "property", "subjectName": "不动产法", "name": "J-1", "chapter": "J", "code": "J", "title": "按揭与其他担保方式", "en": "Mortgages and Other Security Devices", "part": 1, "parts": 3, "codes": ["J.1", "J.2", "J.3", "J.4", "J.5", "J.5(a)", "J.6"], "next": "", "overview": false}]
const GAPS = {"A-2": [{"file": "A-2", "code": "A.13", "topic": "信托之下的衡平权益：受托人的权利与义务、受益人的权益与权利（提纲 I.D.1、I.D.2）", "kind": "missing", "severity": "high", "detail": "提纲 I.D「信托之下土地上的衡平权益」的第 1、2 项全科没有一节讲，本书又没有单独的信托法科目。需要在 A-2 章末新增一节 A.13（建议题为「信托之下的衡平权益 | Equitable Interests in Land Under a Trust」）。应写入：(1) 结构与设立。信托把产权一分为二：受托人（trustee）持有法定产权并负管理之责，受益人（beneficiary）持有衡平产权。明示信托的要件：设立人有设立信托的现时意思（仅表示希望、建议的祈愿用语不够）；有确定的信托财产；受益人确定或可得确定（慈善信托除外）；目的合法；生前信托须把财产移转给受托人，或者由设立人声明自己为受托人。信托不因缺少受托人而失效，法院另行指定。以土地为信托财产的，须有设立人或受托人签字的书面（反欺诈法；加州 `Cal. Prob. Code § 15206`）；归复信托和推定信托依法律产生，不要求书面。口头的土地信托不能强制执行，但受让人以欺诈、胁迫、不当影响取得土地，或者与转让人有信赖关系的，法院可以设推定信托防止不当得利。唯一的受托人与唯一的受益人是同一人的，两种产权合并，信托消灭；受托人没有任何积极职责的消极信托，法定产权直接归受益人。传统规则下信托未保留撤销权即不可撤销；UTC § 602 和加州（`Cal. Prob. Code § 15400`）相反，未写明不可撤销的可以撤销。(2) 受托人的权利与权力。受托人对外是所有人，有权占有、管理土地并以自己的名义起诉应诉。权力来自信托文书和法律：传统规则只承认明示授予和实现信托目的所必需的权力；现代成文法给受托人与所有人大致相同的权力，包括出售、出租、设定按揭、修缮、投保（UTC §§ 815–816；`Cal. Prob. Code § 16200` 以下）。受托人有权取得合理报酬，并就正当支出的费用从信托财产受偿（`§§ 15681、15684`）。与受托人善意、有偿交易而不知其越权或违反信托的第三人受保护（UTC § 1012；`Cal. Prob. Code § 18100`；登记法上的效果见 [[I.6]]）。(3) 受托人的义务。(a) 依信托条款管理（`§ 16000`）。(b) 忠实义务（duty of loyalty）：只为受益人的利益管理，禁止自我交易（自己买卖信托财产、向信托借款）和利益冲突的交易（`§§ 16002、16004`；UTC § 802）。适用「不再追问」规则：交易即使价格公平、出于善意，受益人也可以撤销或请求交出利润；例外是文书授权、法院批准，或者全体受益人充分知情后同意。(c) 公平对待各受益人（impartiality）：兼顾收益受益人与剩余权益人；土地长期不产生收益的，应当设法使其产生收益或者出售改投（`§§ 16003、16007`；对照 [[A.5]] 没有信托时的终身地产）。(d) 审慎义务：以合理的注意、技能和谨慎管理；投资适用审慎投资人规则，按投资组合整体判断，原则上应当分散，信托财产只有一处不动产时尤其要考虑（`§§ 16040、16047、16048`）。(e) 取得并保全信托财产：收租、纳税、投保、修缮、主张债权（`§§ 16006、16010`）。(f) 分别管理并标明归属，不得与自己的财产混同（`§ 16009`）。(g) 告知与报账：使受益人合理知悉管理情况，至少每年报账一次（`§§ 16060、16062`）。(h) 不得把全部管理职责转托他人，但可以审慎地委托投资等事务（`§§ 16012、16052`）。共同受托人原则上须一致行动，并应防止和纠正其他受托人的违反（`§§ 15620、16013`）。(4) 违反信托的责任。受益人可以择一请求：赔偿信托财产因违反所受的损失及利息；交出受托人因违反取得的利润；赔偿若无违反本应取得的利润（`§ 16440`；UTC § 1002）。还可以请求强制履行、禁令、撤销交易、解任受托人、减免报酬，并对被不当处分的财产及其变形物主张推定信托或衡平留置权（`§ 16420`）。抗辩：受益人知情同意、追认或懈怠；文书中的免责条款有效，但不能免除故意、重大过失、恶意或鲁莽漠视受益人利益的违反（`§ 16461`）；受托人合理而善意行事的，法院可以酌情免责。对第三人：合同中表明受托人身份的不负个人责任，因持有或管理信托财产产生的义务和侵权只在本人有过错时负个人责任（`§§ 18000–18002`）。(5) 受益人的权益。衡平权益本身是土地权益，可以是现有权益或将来权益（终身收益权、剩余权益），适用地产分类规则和反永久权规则（见 [[N.1]]）；除文书另有限制外可以转让、遗赠、继承，受益人的债权人可以执行。挥霍者条款（spendthrift clause）禁止受益人转让、禁止其债权人执行，是禁止型转让限制无效规则的例外（见 [[A.2]]）；但它不能对抗子女抚养费和配偶扶养费的债权人，设立人为自己设立的信托不受保护，已经分配到受益人手中的财产可以执行（UTC §§ 502–505；`Cal. Prob. Code §§ 15300–15307`）。(6) 受益人的权利。按文书取得分配；取得信息和账目；请求法院强制执行信托、指示或解任受托人；受托人无正当理由不向第三人主张权利的，受益人可以自行起诉并把受托人列为当事人；受托人违反信托转让土地的，受益人可以向无偿受让人和知情的买受人追及土地，对善意有偿买受人只能追及价款并向受托人求偿（见 [[I.6]]）。除文书另有规定外，占有和管理权在受托人，受益人无权直接占有土地。(7) 变更与终止。期限届满、目的实现、目的违法或不能实现时信托终止；全体受益人同意并且信托已无尚待实现的重大目的的，可以提前终止或变更（Claflin 规则；`Cal. Prob. Code § 15403`）；设立人与全体受益人一致同意的，即使有挥霍者条款也可以终止（`§ 15404`）；发生设立人未预见的情况、照原条款执行会妨害信托目的的，法院可以变更或终止（`§ 15409`）。(8) 归复信托与推定信托。甲出资买地而产权登记在乙名下的，推定乙为甲持有（购置款归复信托），乙是甲的配偶或子女的推定为赠与；明示信托不成立或目的完成后有剩余的，财产归复设立人或其继承人。推定信托是防止不当得利的救济，适用于以欺诈、违反信义义务等方式取得的财产。建议配两例：受托人以市价把信托土地卖给自己控制的公司，受益人仍可撤销；受托人擅自出售后，受益人向知情的买受人追及土地。慈善信托的补充见另一条。", "evidence": "Grep 受托人/trustee/受益人的权利/信义义务/fiduciary/duty of loyalty/prudent/Claflin/自我交易，范围 content/property 全部 21 个文件：受托人只出现在 A.2（挥霍者信托一句，A-1:309）、A.4（慈善信托一句，A-1:635）、H.5（卖方「像受托人一样」保管，H-1:1024）、I.1（受托人违反转让权担保，I-1:872）、I.6（受托人擅自出售与登记法，I-2:862–879）、J.7（信托契据的受托人）和 N.1；信义义务只出现在 B.7（共有人）和 H.11（经纪人）。章节编号总表 content/outline/property.txt 没有信托一节。", "lens": "scope"}, {"file": "A-2", "code": "A.13", "topic": "慈善信托（提纲 I.D.3）：慈善目的、执行主体和近似原则不适用时的后果", "kind": "thin", "severity": "low", "detail": "提纲 I.D.3 的两个子项已经讲到：近似原则的两项要件和它不能对抗复归可能权（A.4、A.7），慈善信托可以永久存续和慈善转慈善例外（N.1），这些不必重复。缺的是慈善信托本身的规则，A.4 只用一句话定义。建议作为新增 A.13 的一个小标题补入（也可以扩写 A.4「慈善信托与近似原则」一段），并与 A.4、N.1 互相指引。应写入：(1) 慈善目的的范围：救济贫困、促进教育、促进宗教、增进健康、政府或市政目的，以及其他有益于社区的目的（UTC § 405(a)；Restatement (Third) of Trusts § 28）。(2) 受益人须不特定：慈善信托为公众或不特定的一类人而设，不以确定的个人为受益人；只为设立人的几位亲属设立的，即使他们贫困，也是私益信托，要受受益人确定性要件和反永久权规则约束。(3) 执行：由州检察长代表公众监督和起诉（加州见 `Cal. Gov. Code § 12598`），对信托有特别利益的人（如文书指定的机构）也可以起诉，一般公众不可以；采 UTC 的州还允许设立人起诉（§ 405(c)）。现有文本只在 A.4 的例题和陷阱里提到「州总检察长」。(4) 期限：慈善信托可以无限期存续；但给慈善机构的将来权益何时归属，仍受反永久权规则约束，只有慈善转慈善例外（已见 [[N.1]]）。(5) 近似原则的完整结构：先有有效的慈善信托；特定目的已经违法、不能或难以实现，UTC § 413 和 Restatement (Third) of Trusts § 67 再加上「造成浪费」；设立人有一般的慈善意图。传统规则下一般意图须予证明，文书没有规定目的落空时财产转归他人、赠与出自剩余遗产条款等，是一般意图的证据；UTC § 413 推定有一般意图。只有特定意图的，信托失败，财产以归复信托回到设立人或其继承人手中；文书规定了转归或复归的，依文书。(6) 与衡平偏离（equitable deviation）的区别：近似原则改的是慈善目的本身；偏离只改管理条款，例如文书禁止出售的校地因情况变化必须出售，条件是发生了设立人未预见的情况、照原条款执行会妨害信托目的（加州见 `Cal. Prob. Code § 15409`）。", "evidence": "读 A-1:633–663、A-1:775–786（A.4）、A-2:513–524（A.7）、N-1:622、N-1:925–929：近似原则的两项要件、不能对抗复归可能权、慈善转慈善例外、两种近似原则的区别都已讲。Grep 慈善目的/charitable/检察长/attorney general/deviation，范围 content/property：慈善目的的种类、受益人不特定、一般意图欠缺的后果、衡平偏离均未出现，「州总检察长」只见于 A-1:780–786 的例题和陷阱。", "lens": "scope"}, {"file": "A-2", "code": "A.6", "topic": "waiver 译作“放弃”，C.11(a) 等处译作“弃权”", "kind": "contradiction", "severity": "low", "detail": "A.6 写“明知违反而长期不主张的，可能因放弃（waiver）、禁反言或懈怠（laches）而丧失权利”。waiver 在 C.11(a) 写作“即构成弃权（waiver）”（小标题“弃权与免除”），C.9、B.6、J.8、J.10 也都用“弃权”；“放弃”在本书另用于 release（术语表“书面放弃”）。改为“可能因弃权（waiver）、禁反言或懈怠（laches）而丧失权利”。同一文件里指同一概念的几处可一并统一：A.6 例题“保留收回权的校地”分析中的“迟延放弃”改为“迟延弃权”，A.8 图示注“依本州关于行使期限、放弃和懈怠的规则”和正文“可能被认定为放弃，或者受时效、懈怠的限制”中的“放弃”改为“弃权”。", "evidence": "Grep“waiver|弃权”：A-2 第 396 行“放弃（waiver）”；C-2 第 925 行“弃权（waiver）”，另有 C-2 第 560、570、896、923、930、933、947、955 行，B-1 第 1229 行，J-2 第 331、334、351、746 行用“弃权”。A-2 第 403、589、610 行是同一概念的无英文用法。术语表没有 Waiver 条目，第 332 行“Release 书面放弃”。", "lens": "consistency"}, {"file": "A-2", "code": "", "topic": "术语与术语表不一致（检查工具发现）", "kind": "contradiction", "severity": "low", "lens": "terms", "detail": "检查工具发现本文件里下列“中文（English）”的中文与术语表或全科其他地方不一致。逐条判断：确实是同一概念的两种译法，就改成术语表的译名；只是句子里碰巧出现在括号前面的别的词，或者有意换一种说法解释这个术语，就不改，写明理由。\n- merger：全科有几种译法（…合并 / …混同），本文件第 1363 行作“…合并”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。\n- waiver：全科有几种译法（…可能因放弃 / …弃权 / …即构成弃权），本文件第 418 行作“…可能因放弃”。请用 Grep 看全科的用法，定一个并在本文件统一；别的文件要改的写进 other_files。"}], "K-1": [{"file": "K-1", "code": "K.7", "topic": "土地分割管制与场地规划审查（提纲 VIII.C.1）", "kind": "missing", "severity": "medium", "detail": "提纲 VIII.C.1「土地分割管制与场地规划审查」全科没有讲（「土地分割图」只在 K.6 作为不产生既得权利的前期批准出现；D.3 的共同计划讲的是私法上的限制）。需要在 K-1 章末新增一节 K.7（建议题为「土地分割管制与其他土地使用管制 | Subdivision Controls and Other Land Use Regulation」，与本文件的另两条合为一节）。应写入：(1) 土地分割管制（subdivision control）。含义：把一宗土地分成两块以上用于出售、出租或开发，须先取得地方政府对分割图（plat，加州称 map）的批准，批准之前不得出售地块。与分区的分工：分区管用途和建筑尺度，分割管制管地块和街道的布局以及配套的基础设施，二者都要符合。程序：提交初步分割图，规划委员会按条例的标准审查（与总体规划和分区是否一致，地块的大小和形状，街道与通行，排水、供水、排污，学校、公园等公共设施是否足够），可以附条件；条件成就后核准最终分割图并登记。初步图的审批有裁量，须有认定和证据支持；最终图与已批准的初步图实质相符的，批准是羁束行为，不得拒绝。可以附加的条件：要求开发商自费修建区内街道、人行道、管线，并把街道、公园或学校用地无偿奉献（dedication）给公众或缴纳替代费，这就是开发许可的附加条件，须通过本质关联和大致相称的检验（见 [[K.1]]、[[conlaw:L.1(b)]]）。违法分割的后果：成文法通常规定罚则，政府可以请求禁令、拒发建筑许可，买受人可以撤销买卖；合同并非当然无效，对产权适销性的影响见 [[H.3(a)]]。已登记的分割图上标明的街道和公共用地，可以构成向公众的奉献，也可以使购地人取得对图上街道的默示地役权（默示地役权见 [[E.1]]）。(2) 加州《土地分割图法》（Subdivision Map Act，`Cal. Gov. Code § 66410` 以下）。分成 ==5 块==以上的，须先后取得暂定图（tentative map）和最终图（final map）的批准；==4 块==以下的一般只需宗地图（parcel map）（`§§ 66426、66428`）。分割图及其设计与总体规划不一致、场地不适合该类开发或该密度、可能造成重大环境损害或公共卫生问题的，必须不予批准（`§§ 66473.5、66474`）；最终图与暂定图实质相符的必须批准（`§§ 66458、66474.1`）。地方可以要求奉献街道等用地，并可以要求为公园奉献土地或缴纳替代费（`§§ 66475、66477`）。违反该法出售地块的，买受人可以在发现违法后 ==1 年==内撤销交易并请求赔偿（`§ 66499.32`），地方政府可以拒绝为违法分割的地块核发开发许可（`§ 66499.34`）。既得权暂定图见 [[K.6]]。(3) 场地规划审查（site plan review）。含义：对具体地块上的开发布局作行政审查，内容是建筑物的位置、出入口与内部交通、停车、排水、绿化、照明、遮挡和缓冲等，通常适用于商业、工业和多户住宅项目，即使用途本身是分区条例当然允许的。界限：审查机关只能依条例载明的标准审查并附加与场地设计有关的合理条件，不得借审查否决条例当然允许的用途，否则等于未经立法程序的重新分区；标准过于空泛的，构成不当授权或因含糊而无效；决定须有认定和证据，法院按是否有实质证据、是否专断审查；要求让出土地或缴费的条件适用 Nollan/Dolan 检验。与特别例外（用途本身须经许可）和变通许可（偏离条例）区分，见 [[K.3]]、[[K.4]]。加州：设计审查等裁量性批准须经环境审查（见本节环境保护部分）；对符合客观标准的住房项目，地方政府原则上不得否决或降低密度（`Cal. Gov. Code § 65589.5`）。建议配一例：超市是商业区当然允许的用途，规划委员会以「社区不需要第二家超市」为由否决场地规划，违法；以出入口设计造成交通危险为由要求修改，合法。", "evidence": "Grep 土地分割/subdivision/site plan/场地规划/Subdivision Map Act/66410，范围 content/property：只有 D-1:527（共同计划规则的英文表述）、K-1:602（自己分割造成的困难）、K-1:1104 和 K-1:1141–1143（分割图批准不产生既得权利、既得权暂定分割图）。K-1 的节标题（K.1 至 K.6）没有相应内容。", "lens": "scope"}, {"file": "K-1", "code": "K.7", "topic": "影响费、联动要求与开发权转让（提纲 VIII.C.2）", "kind": "thin", "severity": "medium", "detail": "提纲 VIII.C.2 中，开发许可的附加条件（exactions）已在 K.1 和 [[conlaw:L.1(b)]] 讲清，不必重复；影响费在不动产法中只以「缴纳费用」一语带过（加州规则在 conlaw L.1(b) 的加州栏），联动要求全书没有出现，开发权转让只在 conlaw L.1(a) 讲 *Penn Central* 时带过一句。建议在新增的 K.7 中设一个小标题。应写入：(1) 影响费（impact fee）：政府在批准新开发时收取、用于项目所在地块之外的公共设施（道路、学校、公园、排污）的费用，理由是新开发增加了对这些设施的需求。与区内奉献的区别是付钱而不是让地，用于区外设施。宪法上，金钱给付的条件同样适用 Nollan/Dolan 检验，因拒绝缴费而被拒发许可的也可以起诉（*Koontz v. St. Johns River Water Management District*, 2013）；由立法统一设定的收费表并不因此豁免（*Sheetz v. County of El Dorado*, 2024）。州法上通常要求费用与开发造成的需求有合理关联，并专款专用。加州《减缓费法》（Mitigation Fee Act，`Cal. Gov. Code § 66000` 以下）要求收费机关说明收费的目的和用途，认定费用的用途和对设施的需求都与该类开发有合理关系（`§ 66001`），费用存入专门账户，满 ==5 年==仍未动用的部分须重新作出认定，作不出的应当退还；开发商可以在缴费的同时提出异议，然后起诉（`§ 66020`）。与 [[conlaw:L.1(b)]] 的加州栏互相指引。(2) 联动要求（linkage）：以非住宅开发（写字楼、商业）为对象，要求开发商建造一定数量的可负担住房或缴纳替代费（也有用于托儿、公共交通的），依据是新增的就业岗位带来中低收入住房的需求。效力取决于政府能否以研究证明项目与该需求之间的关联；第九巡回法院维持了萨克拉门托市对非住宅开发征收的住房联动费（*Commercial Builders of Northern California v. City of Sacramento*, 9th Cir. 1991）。相近的是包容性住房要求（inclusionary zoning），即要求住宅项目留出一定比例的可负担单元：加州最高法院认为这是对用途和价格的规制而不是附加条件，不适用 Nollan/Dolan 检验，只按治安权的合理性审查（*California Building Industry Ass'n v. City of San Jose*, Cal. 2015）；与排斥性分区的对照见 [[K.1]]。(3) 开发权转让（transfer of development rights，TDR）：把一块土地上未用完的开发容量（容积率、层数、户数）与土地分离，允许移转或出售给指定的接收地块，接收地块可以超出原有的密度或高度限制建造。用途是在限制地标、农地或环境敏感地带开发的同时，给受限制的所有人保留一部分经济价值。在征收分析中的地位：*Penn Central* 把中央车站可以移转给附近地块的开发权计入对经济影响的衡量，认为它减轻了规制的负担；可转让的开发权是能用来否定征收成立，还是只能抵充应付的补偿，最高法院没有定论（*Suitum v. Tahoe Regional Planning Agency*, 1997：所有人不必先尝试出售开发权，征收请求即已成熟）。开发权价值不确定、没有现实市场的，不足以挽救实际剥夺了全部用途的规制（*Fred F. French Investing Co. v. City of New York*, N.Y. 1976）。", "evidence": "Grep 影响费/impact fee/linkage/联动/开发权转让/TDR/transferable development，范围 content/property：零结果；K-1:352 只有「让出土地或缴纳费用」。conlaw L-1:497 提到中央车站未用掉的上空开发权可以转让，L-1:752–794 讲 *Sheetz* 和加州影响费（Mitigation Fee Act、*San Remo*）；linkage 和联动在 conlaw L-1 中也检索不到。", "lens": "scope"}, {"file": "K-1", "code": "K.7", "topic": "历史、美观与环境保护方面的土地使用管制（提纲 VIII.C.3）", "kind": "thin", "severity": "medium", "detail": "提纲 VIII.C.3 在 K.1 只有一句（公共福利「也包括市容和历史风貌」，*Berman*；*Penn Central*），标牌规制在 K.1 另有说明，地标保护的征收分析在 [[conlaw:L.1(a)]]。缺的是这三类管制各自的效力规则和加州的环境审查。建议在新增的 K.7 中设一个小标题。应写入：(1) 历史保护。地方政府可以指定单体地标或划定历史街区，规定未经保护委员会批准不得拆除或改变外观。这是治安权的正当行使；对个别地标的限制不因只落在少数所有人身上而无效，只要它属于一项覆盖面广的综合保护计划（*Penn Central*）。是否构成征收按 Penn Central 因素判断：所有人能够照原用途继续使用并取得合理回报的，不构成征收，可转让的开发权减轻其负担；限制使所有人无法取得任何合理回报的，才需要补偿或给予困难豁免。适用于宗教建筑的地标法是中立而普遍适用的法律，原则上不违反宗教自由（*St. Bartholomew's Church v. City of New York*, 2d Cir. 1990），但可能受《宗教土地使用与被监禁者法》的实质负担标准约束（见 [[K.1]]）。(2) 美观管制。早期判例认为仅以美观为由不足以支持治安权的行使；现代多数规则认为美观本身就是正当的公共目的（*Berman v. Parker* 的论述；*Members of City Council v. Taxpayers for Vincent*, 1984；加州最高法院在 *Metromedia, Inc. v. City of San Diego*, 1980 中持同一立场，该案后来因第一修正案问题被联邦最高法院推翻）。典型形式是建筑设计审查委员会、标牌和广告牌规制、废旧车场的遮挡要求。限制有二：标准必须足够明确，只要求「协调」「有趣」而没有客观指引的，因含糊而无效（*Anderson v. City of Issaquah*, Wash. Ct. App. 1993；对照维持设计审查的 *State ex rel. Stoyanoff v. Berkeley*, Mo. 1970）；涉及标牌等表达的，须符合第一修正案（见 [[K.1]]「成人场所与标牌」）。(3) 环境保护。(a) 环境审查。联邦《国家环境政策法》（NEPA，`42 U.S.C. § 4332`）要求联邦机关对重大的联邦行为编制环境影响报告，只是程序性要求。《加州环境质量法》（CEQA，`Cal. Pub. Res. Code § 21000` 以下）适用于公共机关实施、资助或批准的项目，包括须经裁量性批准的私人开发（*Friends of Mammoth v. Board of Supervisors*, Cal. 1972），羁束性的批准（如符合条件即应核发的建筑许可）不在其内；有实质证据支持「项目可能造成重大环境影响」这一合理论点的，必须编制环境影响报告（EIR），否则可以作否定声明；存在可行的替代方案或减缓措施能够实质减轻重大影响的，机关不得照原案批准，除非作出压倒性考虑的认定（`§§ 21002、21081`）。重新分区、附条件用途许可、变通许可、暂定分割图都是裁量性批准，因此都要经过这一审查。(b) 实体管制。向湿地等「美国水域」排放疏浚或填充物须取得许可（《清洁水法》§ 404，`33 U.S.C. § 1344`；管辖范围经 *Sackett v. EPA*, 2023 收窄）；加州海岸带内的开发须取得海岸开发许可（`Cal. Pub. Res. Code § 30600`），以提供公共通道为条件的须通过 *Nollan* 的检验；开阔空间和低密度分区表面上有效（*Agins v. City of Tiburon*, 1980）。(c) 与征收的界限：环境管制使土地丧失全部经济用途的构成征收，除非该用途依州财产法和妨害法的背景原则本来就可以禁止（*Lucas*）；所有人在管制生效之后才取得土地，不当然丧失征收请求（*Palazzolo v. Rhode Island*, 2001）；暂时的开发禁令按 Penn Central 因素衡量（*Tahoe-Sierra*，已见 [[K.1]]）。建议配一例：市政府把一座老剧院指定为地标并拒绝拆除申请，剧院仍可照常营业并有合理回报，不构成征收。", "evidence": "Grep 历史/historic/aesthetic/美观/市容/地标/landmark/CEQA/NEPA/环境影响/湿地/建筑审查，范围 content/property：K-1:166（一句）、K-1:296（标牌规制中「交通安全和市容是实质的政府利益」）、E-2:55（保育地役权）、D-1:1021（业主协会规则）；CEQA、NEPA、地标指定、设计审查均未出现。conlaw L-1:497、L-1:539–540 有 *Penn Central* 和历史街区限高例题。", "lens": "scope"}, {"file": "K-1", "code": "K.1", "topic": "征收权：公共用途与公正补偿（提纲 VIII.B）——K 章只有一句，指引没有指向 conlaw L.1 本节", "kind": "thin", "severity": "low", "detail": "提纲 VIII.B 的规则在 [[conlaw:L.1]]，讲得完整；不动产法 K 章只有 K.1「分区与征收的界限」开头一句（政府为公共用途取得私人财产须给予公正补偿），章首和该段的指引都只指向 [[conlaw:L.1(a)]]、[[conlaw:L.1(b)]]，没有指向讲公共用途和补偿计算的 [[conlaw:L.1]] 本节。不必重写，建议在 K.1 该段补两三句可以直接答题的规则并补上指引。应写入：(1) 公共用途：只要求征收与一个可以设想的公共目的合理相关，法院尊重立法判断；成片改造、打破土地寡占、依综合规划进行的经济开发都属于公共目的，财产可以转给私人（*Berman*、*Midkiff*、*Kelo*）；不得仅为特定私人的利益而征收。*Kelo* 之后多数州以州法限制为经济开发而征收，加州禁止征收业主自住的住宅再转给私人（`Cal. Const. art. I, § 19(b)`）。(2) 公正补偿：按被征财产在征收之时的公平市价计算，以最高最佳用途为准，衡量的是所有人的损失而不是政府的所得；部分征收的，另加剩余土地的贬值（剩余地损害）；营业利润、商誉和搬迁费用不在宪法要求的补偿之内，加州以成文法补偿符合条件的商誉损失（`Cal. Code Civ. Proc. § 1263.510`）。(3) 政府不提起征收程序而实际取得财产或过度规制的，所有人提起反向征收之诉。(4) 补偿在各类权益人之间的分配，列出本科目已有各处的指引：可废止地产与将来权益（[[A.4(a)]]）、承租人（[[C.4]]）、契约受益人（[[D.4]]）、地役权人（[[E.4]]）、收益权人与被许可人（[[E.6]]）。", "evidence": "读 K-1:10（章首只指向 conlaw:L.1(a)）和 K-1:314–316；Grep 公共使用/public use/Kelo/Berman/Midkiff/公正补偿/conlaw:L.1，范围 content/property：A-1:764、C-1:750、D-1:784、E-2:422、J-2:1181 各有一句指向 conlaw:L.1，K 章没有；*Kelo*、*Midkiff* 在不动产法中未出现。conlaw/L-1.md:64–230、312–315 完整讲了公共用途、补偿计算、剩余地损害、反向征收和加州的商誉补偿。", "lens": "scope"}], "J-1": [{"file": "J-1", "code": "J.1", "topic": "seller 在 J.1 两处译作“出卖人”，同文件其余处作“卖方”", "kind": "contradiction", "severity": "low", "detail": "J.1 讲附着物的两段：“按揭权人对这类物品没有权益，无权阻止出卖人或动产担保权人取回”；“但出卖人或贷款人为该物品的价款取得的担保权益，只要在物品成为附着物之前或之后 20 天内办理了附着物登记……”。本文件其余 49 行都用“卖方”。两处改为“卖方”，与 F.1 同步修改（F-1 相应段落现在也用“出卖人”，见 F-1 条目）。", "evidence": "Grep“出卖人”：J-1 第 288、296 行。Grep“卖方”：J-1 49 行。这两段的规则（20 天内办理附着物登记的购置款担保权益优先于在先按揭，建筑贷款按揭除外）与 F.1 第 451 至 479 行、第 616 行核对一致。", "lens": "consistency"}, {"file": "J-1", "code": "J.3", "topic": "动词用“抵押”；重述名称的写法与 A、D、E、N 章不同", "kind": "wrong", "severity": "low", "detail": "（1）J.3 写“购置款按揭没有登记，买方又把土地卖给或抵押给没有通知的有偿买受人的，后者依登记法优先”；J.4“登记法与判决债权人”写“债务人在判决备案之前已经把土地转让或抵押给别人，而受让人或按揭权人没有登记的”。Mortgage 全书译作“按揭”，“抵押”只用于中国法对照。分别改为“买方又把土地卖给没有通知的有偿买受人，或者为其设定按揭的”“已经把土地转让给别人或者在土地上为别人设定按揭”。（2）J.3 首次引用重述时写“《财产法重述（第三次）：按揭》（以下称《重述》）”。同一套 Restatement (Third) of Property 在 A.2、D.1、D.2、E.1(a)、E.3、N.1(a) 写作“《财产法第三次重述：役权》”，合同法术语表把 Restatement (Second) of Contracts 定为“合同法第二次重述”。建议改为“《财产法第三次重述：按揭》（以下称《重述》）”，简称不变。", "evidence": "Grep“抵押”并排除 :::note 提示框：全科只有 J-1 第 517、707 行。术语表第 248 行“Mortgage 按揭”。Grep“《[^》]*重述[^》]*》”：J-1 第 483 行；“第 N 次重述”写法见 A-1 第 315、331 行，D-1 第 164、519 行，E-1 第 371 行，E-2 第 73 行，N-1 第 723 行；glossary/contracts.tsv 第 251 行。", "lens": "consistency"}]}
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
