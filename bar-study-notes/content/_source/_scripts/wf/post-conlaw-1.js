export const meta = {
  name: 'review-conlaw-1',
  description: 'Review, fix, verify and finalize rewritten units of the bar notes (conlaw, group 1)',
  phases: [
    { title: 'Review', detail: 'law accuracy and coverage/style reviewers per unit' },
    { title: 'Fix', detail: 'one editor per unit applies verified findings' },
    { title: 'Verify', detail: 'second law check against sources and drill points, plus a copy-editing read' },
    { title: 'Finalize', detail: 'apply second-round findings where any remain' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "A-1", "chapter": "A", "code": "A", "title": "联邦法院管辖权的宪法限制", "en": "Constitutional Limits on Federal Court Jurisdiction", "part": 1, "parts": 1, "codes": ["A.1", "A.2", "A.3", "A.4"], "continues": "", "oldChars": 8104, "drillChars": 11147}, {"subject": "conlaw", "subjectName": "宪法", "name": "D-1", "chapter": "D", "code": "D", "title": "总统的权力", "en": "Presidential Powers", "part": 1, "parts": 1, "codes": ["D.1", "D.2", "D.3", "D.4"], "continues": "", "oldChars": 9885, "drillChars": 11093}, {"subject": "conlaw", "subjectName": "宪法", "name": "G-1", "chapter": "G", "code": "G", "title": "联邦制对州权力的限制", "en": "Federalism Limits on State Power", "part": 1, "parts": 2, "codes": ["G.1", "G.1(a)", "G.1(b)", "G.2"], "continues": "", "oldChars": 9040, "drillChars": 12444}, {"subject": "conlaw", "subjectName": "宪法", "name": "I-1", "chapter": "I", "code": "I", "title": "州行为要件", "en": "State Action Requirement", "part": 1, "parts": 1, "codes": ["I.1"], "continues": "", "oldChars": 3074, "drillChars": 4137}, {"subject": "conlaw", "subjectName": "宪法", "name": "L-1", "chapter": "L", "code": "L", "title": "征收（第五修正案）", "en": "Takings (Fifth Amendment)", "part": 1, "parts": 1, "codes": ["L.1", "L.1(a)", "L.1(b)"], "continues": "", "oldChars": 5800, "drillChars": 5359}, {"subject": "conlaw", "subjectName": "宪法", "name": "O-1", "chapter": "O", "code": "O", "title": "言论自由（第一修正案）", "en": "Freedom of Speech (First Amendment)", "part": 1, "parts": 3, "codes": ["O.1", "O.2", "O.3", "O.4", "O.4(a)", "O.4(b)"], "continues": "", "oldChars": 12522, "drillChars": 10606}, {"subject": "conlaw", "subjectName": "宪法", "name": "P-1", "chapter": "P", "code": "P", "title": "新闻自由（第一修正案）", "en": "Freedom of the Press (First Amendment)", "part": 1, "parts": 1, "codes": ["P.1", "P.1(a)", "P.2", "P.3"], "continues": "", "oldChars": 5452, "drillChars": 3421}]
const WRITES = {"conlaw/A-1": {"chars": 27326, "diagrams": 17, "examples": 35, "check_passed": true, "corrections": ["旧 A.3 称“只有国会明文规定专属管辖，州法院才无权审理”。改为 Gulf Offshore / Tafflin v. Levitt 的规则：并行管辖的推定可由明文规定、立法史的明确无误表示、或州法院管辖与联邦利益明显不相容三种方式推翻；并说明联邦反垄断赔偿请求的专属管辖出自判例而非明文。", "刷题要点把 Haywood v. Drown 说成“州法单单拒绝联邦 § 1983 诉讼却受理同类州侵权诉讼”。该案的纽约州法对州法和联邦法的赔偿诉讼一并排除，最高法院仍认定违宪。正文改为“同等对待是必要条件而非充分条件”，旧 A.3 “对同类州法请求同等适用即可拒审”的说法相应加上这一限制；“只拒绝联邦请求而受理同类州法请求同样违宪”的规则另行保留（McKnett、Testa v. Katt）。", "旧 A.2 表格只写国会“不能扩大”最高法院的原审管辖。改为既不能扩大也不能缩小，只能规定专属或与下级法院并行（Marbury；28 U.S.C. § 1251）。", "旧 A.2 称“只有男性才能上诉”的联邦法“违反平等保护”。改为违反第五修正案正当程序条款所包含的平等保护要求（Bolling v. Sharpe）；第十四修正案只约束州。", "旧 A.1 把“州主动移送到联邦法院即放弃豁免”写成一般规则。补明 Lapides v. Board of Regents 的判决限于州已同意在本州法院应诉的州法请求，其余情形最高法院没有裁决；例题事实相应改为州法允许在本州法院提起合同之诉。", "旧笔记和刷题要点把破产、联邦征收、战争权说成国会“可以废除/取消州豁免”的权力。改为各州在制宪方案中的让步（Katz、PennEast、Torres），不是国会废除，不要求清楚无误的声明。刷题要点把依第十三、十五修正案废除豁免当作确定规则；改为最高法院只就第十四修正案第 5 款作过裁决（与旧 A.1 正文一致）。", "州的分支机构的判断标准：刷题要点以“判决是否由州库支付”为准。按 2026 年 Galette v. New Jersey Transit Corp. 改为三项考虑（是否独立法人、州在法律上是否对其债务负责、州的控制程度），事实上的补贴分量较轻；另补真正的利害关系方规则。", "旧 A.4 例 2 的理由（州法依据“并非充分到能压倒联邦权利”）不准确。改为：州法给予的保护低于联邦标准时，联邦主张一旦成立结果即改变，所以州法依据不充分。旧 A.4 “州给更高保护且最高法院不得审查”加上 PruneYard 的限定：对方当事人针对该州法提出的联邦主张仍可复审。", "译名统一：旧笔记的“州籍不同管辖”改为全书术语表的“分散管辖”；“Pullman回避”改为“Pullman回避审理”；Standing 用大纲的“起诉资格”。", "旧 A.1 称“无国会同意，私人不能告联邦政府要钱”。改为未经国会同意不能起诉联邦政府，金钱请求须有法律明确放弃豁免，并说明联邦豁免与第十一修正案无关。"], "additions": ["章首：宪法第三条第二款列举的联邦司法权类别、两套法院与最终解释权的归属、司法审查三案（Marbury、Martin v. Hunter's Lessee、Cohens v. Virginia）、全章结构图和审级路径图、分析顺序、与中国法的对照。", "A.1 豁免的范围：Chisholm 与第十一修正案的来历；文字之外同样被禁止的诉讼（Hans、Monaco、Blatchford、海事诉讼、Alden 本州法院、Hyatt 2019 他州法院、FMC v. South Carolina State Ports Authority 联邦行政裁决）；豁免不等于不受联邦法约束；可在任何阶段提出、可放弃、法院不必主动审查（Edelman、Schacht）。", "A.1 被告与原告：Galette（2026）的三项考虑和真正的利害关系方、Regents v. Doe；州际协定机构推定无豁免（Hess）；地方政府判例（Lincoln County、Mt. Healthy）；州替公民收债不得起诉他州（New Hampshire v. Louisiana 与 South Dakota v. North Carolina）。", "A.1 同意：须清楚无误（Sossamon）；“可以起诉和被诉”条款、只同意在本州法院被诉、领取联邦拨款、推定放弃（College Savings Bank）均不构成同意；以拨款条件换取放弃；州作为原告起诉即放弃（Clark v. Barnard）；加州宪法 art. III § 5 不构成放弃（Atascadero）。", "A.1 废除：两个条件（Atascadero 的清楚无误、Fitzpatrick 的第 5 款权力）；依第 5 款立法的判例表（Fitzpatrick、Hibbs、Lane、Kimel、Garrett、Coleman、Florida Prepaid、Allen v. Cooper）；United States v. Georgia；§ 1983 不废除豁免且州不是“人”（Quern、Will），地方政府是“人”（Monell）；Allen v. Cooper 的第二层理由。", "A.1 制宪方案：PennEast（2021）和 Torres（2022）的具体内容；破产追回偏颇清偿的例题。", "A.1 Ex parte Young 的细节：Verizon 的两问标准、被告须与执法有联系、州和州机构本身不能作被告（Alabama v. Pugh）、Milliken、违法须持续（Green v. Mansour）、国会已设详细救济程序时不适用（Seminole Tribe）、律师费（Hutto）、州法官和书记官不是适当被告（Whole Woman's Health v. Jackson）；官方身份与个人身份（Kentucky v. Graham、Hafer v. Melo）、州代付赔偿不改变性质、有限豁免；以州官员为被告的四种情形表；联邦主权豁免的三部放弃法律（FTCA、Tucker Act、APA § 702）。", "A.2：§ 1251 的专属与非专属划分；“州为当事方”在第十一修正案之后的范围；Illinois v. City of Milwaukee；Ex parte Gruber；原审管辖自动生效、裁量受理、特别主事官；上诉管辖的两个来源（§§ 1254、1257）；案件到达最高法院的三种方式；调卷令（裁量、四名大法官、90 天期限 § 2101(c) 与规则 13、拒绝受理的意义）；直接上诉（§§ 1253、2284）；判决前调卷令（Nixon）。", "A.2：McCardle 的经过与时间线、Ex parte Yerger、Felker v. Turpin；下级联邦法院管辖由国会决定（Sheldon v. Sill）；Bank Markazi、Patchak、Klein 的事实、Plaut、Boumediene；“允许/禁止”对照图；公立学校祈祷案件的攻防例题。", "A.3：Claflin / Tafflin 的推定；专属管辖的法条清单（28 U.S.C. §§ 1334、1338(a)，18 U.S.C. § 3231，15 U.S.C. § 78aa，反垄断）；RICO、§ 1983、第七章请求可在州法院提出（Yellow Freight）；移送 30 天；不构成正当理由的五种情形（McKnett、Mondou、Testa、Howlett 等）与构成正当理由的规则（Douglas、Mayfield、Herb）；州法院适用本州程序但不得不当加重联邦权利的负担（Johnson v. Fankell、Felder v. Casey）；与反征用原则的关系（Printz）；Pullman 的细节（保留案件、保留联邦问题、法律问题认证）；Younger、Burford、Colorado River 的简述和交叉引用；专利请求例题。", "A.4：§ 1257 的复审前提（最高审级法院、终局、联邦问题已提出）；Murdock；咨询意见理由（Herb v. Pitcairn）和管辖权性质；四种判决组合表；保护水平阶梯图；PruneYard；Glossip（2025）对独立性的界定；Long 推定取代发回澄清的旧做法；以受理不当为由撤销调卷令；复审后的处理图；州程序法依据（确立且一贯遵循、Cruz v. Arizona 2023、NAACP v. Alabama、Beard v. Kindler）及例题；加州宪法 art. I § 24 与第 8 号提案的限制。", "篇幅说明：检查脚本统计 27326 字（含英文判例名；汉字约 2.1 万），约为旧笔记加刷题要点的 2.1 倍，高于通常的 1.2 到 1.8 倍，原因是旧笔记在本章范围内缺少大量基本规则和主导判例。图 17 张、表 6 张、例题 35 个、易错点 13 个、加州框 2 个。"], "unverified": ["加州法条无法在 Cornell LII 核对：Cal. Const. art. I § 24（州宪法权利独立于联邦宪法）、art. I § 2、art. I § 28(f)(2)（1982 年第 8 号提案）及 In re Lance W.；Cal. Gov. Code § 810 以下（《政府请求权法》）及“该法不构成放弃在联邦法院的豁免”的说法。Cal. Const. art. III § 5 的内容已通过 Atascadero 判决核对。", "Haywood v. Drown 的判决全文在 LII 上打不开，正文的描述依据宪法注释（Constitution Annotated）的概述，建议对照原文复核事实细节（专门法庭、救济限制）。", "国会能否依第十三、第十五修正案的执行条款废除州豁免：最高法院没有直接裁决，正文写的是“一般认为可以，答题以第十四修正案第 5 款为准”。", "“没有下级裁判的上诉”例题（案件直接在联邦上诉法院起诉、最高法院在任何裁判之前调审即违宪）：依据是 Marbury 对上诉管辖的界定和刷题要点的分析，没有直接的最高法院判例，正文已注明“按 Marbury 的界定”。", "Lapides 之外的情形（州在本州法院也享有豁免的请求，移送是否构成放弃）最高法院未裁决，各上诉法院有分歧；正文只写了“没有裁决”。", "“州自愿替官员支付赔偿不使个人身份诉讼变成对州的诉讼”：依据是 Lewis v. Clarke（部落豁免案）的推理和下级法院的通说，没有针对州的直接最高法院判例。“州立大学多数被认定为州的分支机构”是下级法院的通常结论，Galette（2026）之后个案可能变化；加州学区在第九巡回法院曾被认定为州的分支机构（未写入正文）。", "“下级联邦法院的判例对州法院一般只有说服力”是通说，未找到可引用的最高法院判决。", "调卷令的“四名大法官”规则和“以受理不当为由撤销调卷令”是最高法院的惯例，不是成文规则；McCardle 的辩论月份和判决年份（1868 年 3 月辩论、1869 年判决，Yerger 同年）部分凭记忆，法律的日期已在判决原文中核对。", "“版权人剩下的救济”例题中联邦政府起诉州的途径：一般规则（豁免不能对抗联邦政府）已核对，但现行版权法是否授权联邦机关为权利人起诉州并不确定，正文写的是“法律授权联邦机关起诉的”。", "与中国法的对照（四级法院、司法解释、全国人大及其常委会监督宪法实施、行政诉讼与国家赔偿）按一般知识写，没有查原文。", "Tucker Act（28 U.S.C. § 1491）只核对了条文标题，具体措辞未逐字核对；Younger、Burford、Colorado River 的一句话概括较粗，细节以民诉 A.10 为准。"]}, "conlaw/D-1": {"chars": 24228, "diagrams": 19, "examples": 27, "check_passed": true, "corrections": ["联邦储备委员会理事的免职保护：旧笔记写“尚未决定”。与 Slaughter 同日（2026 年 6 月 29 日）作出的 Trump v. Cook（No. 25A312，已在 LII 核对原文）在中止程序中指出该保护与宪法相符，并认定“正当理由”可受司法审查、门槛较高、免职前须通知本人并给予答辩机会。新稿据此改写，并注明这是就中止申请作出的裁定。", "多成员独立委员会的正当理由保护：刷题要点仍把 Humphrey's Executor 当作现行有效的例外（“单一局长违宪、多人合议合宪”）。Trump v. Slaughter（No. 25-332，2026 年 6 月）已推翻该先例；新稿把它作为 2026 年以前的旧框架介绍，现行规则下行使行政权的多成员委员会与单一首长机构结论相同。", "旧笔记把“职责有限的下级官员”列为尚未定论的留白。准确的说法是：这是 Morrison v. Olson 确立、Seila Law 承认的例外，Slaughter 没有涉及也没有推翻；新稿改为“没有被推翻，今后能否维持尚不确定”。", "Dames & Moore v. Regan：旧笔记把它写成行政协定可以使冲突的国内诉讼和财产扣押让路（作为行政协定不能抵触联邦制定法的例外）。该案的依据是《国际紧急经济权力法》的明确授权和国会对总统以协定解决对外索赔的长期默许，不是行政协定高于联邦制定法；新稿改正并归入 Youngstown 第一类。", "国会传票：旧笔记写国会“须证明三点”。Trump v. Mazars 列的是四项非穷尽的考虑因素，新稿补上“国会须有证据说明传票服务于正当立法目的”一项，并说明法院既没有采纳“经过证明的具体需要”标准，也没有接受有立法目的即可的看法。", "国会的调查权和传票权：旧笔记称其为“依必要且适当条款”的附带权力。判例的表述是立法权本身附带的默示权力（McGrain v. Daugherty；Mazars），新稿改正。", "扣押拨款：刷题要点把 Train v. City of New York 当作“扣押违宪”的宪法判例，并称条文写“不超过（up to）”时总统即可少花。Train 是法律解释判决，且该案的法律恰恰写着“不超过”，因同时规定款项“应当分配”而被认定必须全额分配。新稿改为看条文是命令还是授权，并说明最高法院没有正面裁判宪法上的扣押权，选择题按“总统没有扣押强制性拨款的固有权力”作答。", "reprieve 旧笔记译作“缓刑”，应为“暂缓执行刑罚”（缓刑是 probation）。", "赦免权的边界：旧笔记正文只列两条（州罪、尚未实施的行为），与刷题要点的四条不一致；新稿统一为四条（联邦罪行、弹劾除外、只及刑事责任、只及已实施的行为）。", "刑事豁免例题：旧笔记把“因受贿迹象调查赦免决定”简单写成绝对豁免。新稿保留结论，补上 Trump v. United States 的证据规则及其脚注（检方仍可用公开记录证明赦免确已作出，并证明总统索取或收受了什么），避免读成受贿指控本身也被豁免。", "Medellín v. Texas 的表述更正为：国际法院认定的是违反领事通知方面的条约义务；最高法院认定的是要求美国遵守国际法院判决的几项条约不是自动执行的，国际法院判决和总统备忘录因此都不能约束州法院。"], "additions": ["章首：宪法授予总统的主要权力及国会角色对照表、五步分析顺序、与中国法的对照（特赦和条约批准的权限分配）。", "任命：合众国官员的认定标准（Buckley、Lucia）；主要官员与下级官员的区分（Edmond、Arthrex、Kennedy v. Braidwood Management 2025）；雇员不受任命条款约束；国会把任命权交给其他部门时的“不相称”限制（Morrison）；休会任命（NLRB v. Noel Canning，休会不满 10 天推定过短）；任命程序图和“职位由谁任命”判断图。", "免职：1926 年至 2026 年的判例演变时间线；Free Enterprise Fund 的两层保护；Slaughter 的判决要点和保留事项；Cook 对联邦储备委员会理事（任期 14 年，12 U.S.C. § 242）的处理；不行使行政权的机构不在免职权范围内；总统签署法律不构成弃权（Free Enterprise Fund、Clinton v. City of New York）；九行的限制方式与效力对照表。", "赦免：赦免的形式（减刑、附条件、大赦，Schick v. Reed）；刑事藐视可赦、民事藐视不可赦（Ex parte Grossman）；可以拒绝赦免而减刑不需同意（Burdick、Biddle）；Ex parte Garland 和 United States v. Klein；总统能否自我赦免没有判例；可以赦免的时间线图。", "宪法规定的表决门槛对照表（同意任命、同意条约、推翻否决、弹劾、提出和批准修正案）。", "拨款：Kendall v. United States ex rel. Stokes；Train 的事实和性质；1974 年《扣押控制法》（2 U.S.C. §§ 683–684：建议撤销后国会会期连续 45 天内不通过即须支出，暂缓支出的理由和期限限制）；否决、单项否决、扣押三种做法的对比图。", "条约：参议院可以附加保留；Reid v. Covert 的事实；Whitney v. Robertson；Missouri v. Holland；被制定法取代的条约在国际法上义务不消灭；Medellín 的事实和推理；条约作为总统权力来源；条约终止（Goldwater v. Carter）。", "行政协定：国会授权或事后批准的协定（congressional-executive agreement）；United States v. Belmont、United States v. Pink、American Insurance Ass'n v. Garamendi（加州大屠杀保单披露法被排除）；条约与行政协定的逐项比较表和效力顺序图。", "外交与用兵：Zivotofsky v. Kerry 的护照事实；Learning Resources, Inc. v. Trump（2026，《国际紧急经济权力法》不授权征收关税）；Curtiss-Wright “唯一机关”说法的限度；Prize Cases；《战争权力决议》的期限（48 小时、60 天、至多再 30 天，50 U.S.C. §§ 1543–1544）及其合宪性未决。", "Youngstown：钢厂接管案的事实和多数意见；Jackson 三类各自的含义和无效的条件；国会的意志只能以立法表达（明示与默示）；分类判例表（Dames & Moore、Hamdi、Youngstown、Hamdan、Medellín、Zivotofsky、扣押拨款）；Hamdi、Hamdan、Boumediene 三案的依据对比。", "豁免：Harlow v. Fitzgerald 的有限豁免标准；豁免不等于行为不受审查（通过起诉下级官员审查总统命令）；Trump v. United States 的细节（不得探究动机、豁免行为不得用作证据、豁免问题须先行解决、追诉不以弹劾定罪为前提）；司法部关于在任总统不受起诉的立场。", "行政特权与传票：卸任总统主张特权（Nixon v. Administrator of General Services）；民事诉讼中的处理（Cheney）；法官不公开审查（in camera）；Vance 中总统可以提出的州法异议和针对具体传票的宪法异议；McGrain v. Daugherty；Mazars 标准适用于发给银行、会计师事务所等第三方的传票。", "据刷题要点新增 12 个例题：大使人选的名单、由部长任命的委员、前任总统签署的法律、免职须经参议院同意、集会之前宣布的赦免、服满三分之一刑期的条件、以外交理由扣押援助款、条约授权废止州法、在押的外国公民、联邦机关每周办公四天、一道命令的两个条款、总统设立的咨询委员会；旧笔记原有的 15 个例题全部保留。"], "unverified": ["与中国法对照中的《宪法》条文编号（第 67 条、第 80 条、第 81 条、第 89 条）凭记忆写成，LII 查不到原文，需要复核。", "Trump v. Cook 是就中止申请作出的裁定，不是终局判决，实体审理后结论可能变化；Slaughter 之后，Morrison 的下级官员例外和非第三条法院法官（税务法院、联邦索赔法院）的任期保护能否维持，尚无定论。", "NCBE 和加州考题何时按 2026 年 6 月的新判例命题不明，新稿保留了旧笔记“两套框架都要认得出、作答以现行法为准”的说法，需要按考试机构的最新说明复核。", "“参议院 30 天内不表决视为同意”和“只能从参议院事先批准的名单中提名”违宪，出自旧笔记和刷题要点，没有直接对应的最高法院判例，按任命条款的文本和通说写。", "例题“在押的外国公民”和“条约授权废止州法”的事实是根据刷题要点的摘要重构的，原题不可见；后者分析中“条约没有改动国会确定的全国度量衡标准”一句照刷题要点保留，原题的具体事实需要核对。", "扣押拨款：最高法院没有正面裁判总统是否享有宪法上的扣押权，新稿按“没有固有权力”的通说和 MBE 的作答口径写；近年围绕扣押和“口袋撤销”（pocket rescission）的争议没有写入。", "国会沉默时“管理行政部门内部的命令有效、直接规制私人的命令无效”的二分，以及“突然遭受攻击时总统可以采取临时措施”的例外，是选择题的通行处理和旧笔记的写法，不是最高法院明确宣示的规则。", "《战争权力决议》的合宪性、总统能否自我赦免、在任总统能否被刑事起诉、总统能否单方终止条约，都没有最高法院的实体判决，正文已按“未决”如实说明。", "本章是联邦宪法内容，旧笔记没有加州规定，新稿未设加州提示框；正文提到的加州只有 Garamendi 案被排除的州法。"]}, "conlaw/G-1": {"chars": 28650, "diagrams": 20, "examples": 31, "check_passed": true, "corrections": ["Dean Milk 的距离：旧笔记写巴氏消毒厂须在“距市界 5 英里内”；判决是距麦迪逊市中心 5 英里以内，已改为“距市中心 5 英里”。", "使用税的抵免：刷题笔记写“拒绝抵扣外州已缴销售税即违宪”；最高法院在 Williams v. Vermont 中明确保留了宪法是否要求抵免的问题。已改为：最高法院没有正面裁决，不给抵免的使用税难以通过内部一致性检验；“税率不高于销售税并给予抵免”是确定有效的设计。", "对外商业州税的附加标准：旧笔记写“不得造成不可避免的国际重复征税”；Japan Line 的标准是“国际多重征税的重大风险”（substantial risk of international multiple taxation），规则框、流程图和正文均已改正。", "非歧视替代办法：刷题笔记把“减税”与补贴、自愿标签并列为非歧视替代手段；对本州产品或企业的减税本身可以构成歧视（Bacchus、New Energy），已删去“减税”，只保留一般财政补贴和自愿产地标签。", "Bibb 案：旧笔记例题写卡车在州界“花 2 小时”拆换挡泥板；判决认定为两到四个小时，已改正。", "“州平等保护条款”：刷题笔记三处把第十四修正案平等保护条款写成“州平等保护（条款）”，已改为平等保护条款。", "Metropolitan Life v. Ward 的引法：刷题笔记把它列为“国会无权以普通立法推翻的平等保护判决”；该案的要点是国会依 McCarran-Ferguson Act 的授权只解除商业条款的限制，平等保护条款对同一州法照常适用。已按此改写，并把 City of Boerne v. Flores 的要点写成“国会依第十四修正案第 5 款不能自行界定权利的内容”。", "术语：旧笔记把 narrowly tailored 译作“严格限定”并当作歧视分支的标准名称；已按术语表统一为“精确剪裁”，并写明歧视分支的要求是“没有合理的非歧视替代办法”，只是相当于严格审查中的这一要求。"], "additions": ["条文依据：Art. I § 8 cl. 3、Art. I § 10 cl. 2（进出口条款）、Art. I § 9 cl. 5（出口条款）、第二十一修正案第 2 款、15 U.S.C. § 1011（McCarran-Ferguson Act）。", "两个分支以及州税审查中的证明责任分配；歧视目的（Bacchus）和歧视性执行两种形态；负担落在某些外州企业身上不等于歧视（Exxon），比较对象须实质相似（General Motors v. Tracy）。", "国会授权的先例与标准：Leisy v. Hardin、Wilson Act、In re Rahrer；South-Eastern Underwriters、McCarran-Ferguson Act、Prudential v. Benjamin；“清楚无误”标准的例子（Sporhase、Maine v. Taylor）；授权不及于平等保护（Metropolitan Life v. Ward）及加州报复性保险税获维持（Western & Southern Life）。", "地方政府、自然资源和废弃物判例：Fort Gratiot、Oregon Waste、Hughes v. Oklahoma、New England Power、Wyoming v. Oklahoma、H.P. Hood v. Du Mond；互惠要求（Cottrell、Sporhase）；检疫法的区分；强制本地加工或检验一类（Pike、Carbone）。", "市场参与者例外的判例和理由：Alexandria Scrap、Reeves、White；Wunnicke 的下游市场界限出自相对多数意见；Camden 认定第四条特权与豁免条款适用后发回重审；发放执照和征税属于规制。", "公共实体例外与补贴：United Haulers、Kentucky v. Davis（本州债券利息免税）、Carbone 的界限；最高法院没有正面裁决单纯补贴的合宪性；West Lynn Creamery、New Energy 的事实。", "第二十一修正案：Granholm、Tennessee Wine、三级分销制度和州营专卖；该修正案不能对抗的四个宪法条款对照表。", "Pike平衡检验：Pike 案事实；公路和铁路判例（Barnwell、Southern Pacific、Raymond、Kassel、Bibb）；Cooley v. Board of Wardens 的渊源；CTS 与 Edgar v. MITE 的对比；Clover Leaf。", "域外规制：Baldwin、Brown-Forman、Healy 的事实（约束的是向本州批发商供货的跨州供货商）；National Pork Producers Council v. Ross 的 12 号提案事实和各意见的票数（一致否定“域外效果当然违宪”；Pike 部分三位和四位大法官理由不同；六位大法官保留 Pike 检验）。", "州税框架：国会对州税的最后决定权；正当程序的联系要求与商业条款实质联系的区别，国会只能免除后者；Quill 到 Wayfair 的变化及 10 万美元、200 笔两个数字的性质；应税所在地（Braniff、Union Refrigerator、Central Railroad）和住所地州、非住所地州的规则。", "公平分摊：内部一致性与外部一致性；Comptroller v. Wynne；公式分摊（Moorman）和整体业务原则（Allied-Signal）；销售税无须分摊（Jefferson Lines）。", "歧视性州税与补偿性税：补偿性税的三项条件（Oregon Waste）、Henneford、Associated Industries、Williams v. Vermont；Camps Newfound/Owatonna；定额卡车税（Scheiner）、使用费三条件（Evansville）和检验费；第四项要求的 Commonwealth Edison。", "对外商业州税：Japan Line 的事实和两项附加审查的理由；Container、Barclays、Kraft、Itel、Wardair。", "进出口条款：Michelin 的三项政策目的和原包装规则的废弃（Low v. Austin 被推翻）、Washington Stevedoring、Woodruff v. Parham、Richfield Oil；运输途中货物的规则（Coe v. Errol、Kosydar、Blasius）；出口条款与进出口条款的区别。", "与其他条款的关系：平等保护、实质正当程序、第十四修正案特权或豁免条款、契约条款、征收条款的对照；与中国《反垄断法》行政垄断规定和公平竞争审查制度的对照。", "章首的全章结构图、分析顺序流程图和联邦法优先适用要点；全文共 20 幅图、5 张表、31 个例题、11 个易错点。"], "unverified": ["“第四条特权与豁免条款没有国会授权例外”：按备考通说写，最高法院没有直接判例，未查到原始出处。", "与中国法的对照（《反垄断法》滥用行政权力排除、限制竞争专章，公平竞争审查制度，行政诉讼中法院无权宣告地方性法规或规章无效）：凭一般知识撰写，未写条文序号，本环境无法核对原文。", "使用税不给抵免的处理：最高法院保留了宪法是否要求抵免的问题（Williams v. Vermont），正文写成“难以通过内部一致性检验”；刷题笔记的答题口径是“违宪”，选择题的标准答案口径需要复核。", "“国会授权下的市政条例”例题中的征收分析（普通费率管制通常不构成征收，救济是公正补偿而不是免于遵守）是概括性表述，费率管制的没收性费率标准（Duquesne Light v. Barasch）没有在正文展开；例题中的联邦有线电视授权是假设事实。", "Oregon Waste 的附加费数额没有写入（判决书与判决要旨的数字不一致）；American Trucking Ass'ns v. Michigan PSC 只在 Constitution Annotated 中查到，没有写入正文。", "Alexandria Scrap、United Haulers、Kentucky v. Davis、Itel、Wardair、Allied-Signal、General Motors v. Tracy、Camps Newfound 的描述主要依据 LII 上的判决要旨，没有逐段核对判决全文。", "“住所地州通常是公司的注册地州”是简化说法，商业住所可能不同于注册地。", "Cooley v. Board of Wardens 的年份写作“19 世纪中叶”；Richfield Oil（1946 年）早于 Michelin，其推理在 Michelin 和 Washington Stevedoring 之后的效力有争议，正文只把它作为出口运输已经开始的例子。", "本单元旧笔记没有加州法条，正文没有设 :::ca 框；加州只作为判例事实出现（12 号提案、全球合并申报、报复性保险税、洛杉矶县集装箱税）。", "按刷题笔记改编的例题（玩具外壳厚度标准、出租车登记条例、农贸市场条例、防火面料检测等）是假设事实，不对应具体判例。", "非法律内容：工具在本次任务期间新增了 --english 检查（content/ENGLISH.md 尚不存在）。本文件按任务给定的命令（不带 --english）检查通过；#### 小标题没有配英文名，正文没有规则框以外的英文规则句，留待后续补英文的步骤处理。"]}, "conlaw/I-1": {"chars": 18207, "diagrams": 14, "examples": 19, "check_passed": true, "corrections": ["旧笔记称第十三修正案是“唯一例外”，题库称它是“宪法中唯一直接适用于私人行为的条款”，都说得过宽。已改为：第 1 款本身只禁止奴隶制和强迫劳役（并写明刑罚例外）；私人之间的种族歧视要靠国会依第 2 款制定的 42 U.S.C. §§ 1981、1982，或依商业条款制定的法律来禁止。另写明州际迁徙权也可以对抗私人干涉（Griffin v. Breckenridge），所以表述改为“保障个人权利的各修正案中只有它不要求州行为”。", "旧笔记把显著政府参与概括为“政府授权、鼓励或促成”。单纯的授权、核准或默许并不够（Flagg Bros.、Blum、Jackson）。已改为强制或显著鼓励、共同行动与互利共生、深度交织三种形态，并把“法律的授权”“批准或默许”列入不足以构成州行为的因素。", "旧笔记把 Shelley v. Kraemer 归在“强制或积极促成（Nexus 联系）”之下。nexus 是 Jackson 案提出的一般标准，不是 Shelley 所属的类别。已把“法院执行私人安排”单列，并写明 Shelley 没有被推广为法院一介入就有州行为（Evans v. Abney）。", "旧笔记说传统公共职能“典型仅两个”，题库又把“行使土地征收权”当作确定的一项。已写明征收权只见于 Jackson 案的附带意见，最高法院没有就此直接判决；同时补上“受托履行政府的宪法义务”（West v. Atkins，监狱医疗）。", "题库把 Brentwood 案的协会称为“州际高中体育协会”。它是田纳西一个州的中学体育协会，这正是它与会员遍布各州的 NCAA（Tarkanian）的区别，已改正并用对照图说明。", "题库把 Batson 与 Edmonson 并列为“律师用无因回避”的州行为例子。Batson 针对的是检察官，本来就是政府行为人；私人当事人的情形是 Edmonson（民事诉讼当事人）和 Georgia v. McCollum（刑事被告人），已分别写明。", "题库说 Burton 案的餐馆在停车楼“底层”。判决写的是楼内租给餐馆的多层空间，租期 20 年，已按判决改为“楼内的部分店面”。", "题库把“广泛监管加财政扶持（深度缠绕）”称为最强论点，容易读成这样主张就能成立。已在例题中写明它只是现有论点中最强的一个，按 Rendell-Baker 和 Blum，州没有参与招生决定时法院仍很可能认定没有州行为。"], "additions": ["成稿文件：/home/user/mbe/bar-study-notes/content/conlaw/I-1.md。写作中途仓库新增了 content/ENGLISH.md（AUTHORING.md 的补充规范），因此全文按两份规范写成并带英文层：17 个小标题都有英文名，规则框 1 句英文规则，正文和提示框 50 句英文规则句，图表、易错点、加州框都带英文术语。node tools/check.mjs content/conlaw/I-1.md --codes \"I.1\" 在默认模式和 --english 模式下都是“通过”，0 错误 0 提示。另有 2 张表、7 个易错点、2 个加州框。", "章首：全章判断流程图和五步分析顺序；I.1 开头的州行为来源分类树。", "州行为要件的依据和理由：Civil Rights Cases、Shelley 的“erects no shield”表述、Lugar 对要件作用的说明；政府行为人的范围，包括政府设立并控制的公司（Lebron）和州机构作受托人（Girard College 案）；市政水电局与私营电力公司的对照例题（Memphis Light 与 Jackson）。", "第十三修正案与国会立法：第 2 款的“奴隶制的标记和附带后果”、Jones v. Alfred H. Mayer、Runyon、第十四修正案第 5 款的限制（Morrison）、1964 年《民权法》第二编依商业权力、州际迁徙权；两个修正案的对照表；一个例题和一个易错点。", "官员的职务行为（under color of state law）：Monroe v. Pape 的滥用职权规则、与 § 1983 的关系、Polk County（公设辩护人）、West v. Atkins、Griffin v. Maryland；执勤警察与下班警察的例题。", "Lindke v. Freed 的细节：实际权力的来源、个人账号标注的强推定、公私混用账号逐帖判断、删评与拉黑的区别；判断流程图。", "传统公共职能：Halleck 的“传统且专属”框架和三个不够的理由、白人初选案（Smith v. Allwright、Terry v. Adams）、不符合条件的职能清单及判例（Jackson、Rendell-Baker、Blum、American Manufacturers、Tarkanian、USOC、Flagg Bros.、Polk County、Halleck、Hudgens）；范围嵌套图。", "公司城镇与购物中心：Marsh 的事实、Logan Valley 到 Lloyd 到 Hudgens 的演变（Hudgens 宣布 Logan Valley 的理由已不成立）、PruneYard 的两点理由（不是征收、不侵犯不说话的自由）；时间线图；加州宪法与购物中心的加州框。", "强制与显著鼓励：Jackson 的 nexus 标准、Blum 的表述、Peterson、Lombard、Moose Lodge 中关于章程规章的部分、Reitman v. Mulkey、批准或默许不够；介入程度阶梯图和执照威胁三方关系图。", "法院执行私人安排：Shelley、Barrows v. Jackson、New York Times v. Sullivan、Evans v. Abney；邻居请求禁令的例题。", "共同行动与互利共生：Lugar 的两步标准（要件图）、Dennis v. Sparks、Batson、Edmonson、McCollum、Burton 的事实和限度；长期共生租赁与短期平等租用的对照图和易错点。", "深度交织：Brentwood 的四项事实、Evans v. Newton、Tarkanian；两个体育协会对照图。", "不足以构成州行为的因素：七项因素的对照表（监管、执照、资助、垄断或特许、政府合同、法律授权、平等使用公共设施）及判例；认定与否定州行为的代表判例对照图。", "政府自己的资助行为：Norwood v. Harrison、Gilmore v. City of Montgomery，起诉私人与起诉政府的区别（对照图和教科书例题）。", "政府胁迫：Bantam Books、NRA v. Vullo 的标准和参考因素、说服与胁迫的界线（对照图、市长与书店例题）、Murthy v. Missouri 的起诉资格问题；易错点。", "政府的不作为（DeShaney）和没有州行为的后果：联邦制定法（含附条件拨款）、州法、州宪法三条途径；规制私人的法律本身是州行为，被规制者可主张自己的权利（结社自由、Moody v. NetChoice）；安鲁民权法的加州框；与中国法对照的提示框（基本权利的第三人效力、齐玉苓案批复）。"], "unverified": ["加州宪法与购物中心：只能在 Cornell LII 上的 PruneYard（1980）判决里核对到加州宪法第 1 条第 2、3 款的引文和加州最高法院的结论。“业主不能按言论的内容取舍”（通说出自 Fashion Valley Mall v. NLRB）和“独立的单体商店、购物中心内单个商店门前的出入口一般不在保护之内”（通说出自 Ralphs Grocery v. UFCW Local 8 及 Trader Joe's、Costco 等上诉法院判决）无法查到原文，按通说写成，需要复核；加州宪法条文现行文字也未对照官方文本。", "安鲁民权法（Cal. Civ. Code § 51）：条文原文查不到。文中列举的受保护特征（性别、种族、肤色、宗教、血统、原籍国、残疾、性取向等）和“各类营业机构”的表述按通说写成，需要对照现行条文。", "与中国法的对照：2001 年最高人民法院关于齐玉苓案的批复（法释〔2001〕25号）及其 2008 年废止，以及“法院在民事裁判中一般不把宪法直接作为裁判依据”，凭通说写成，无法在本环境核对。", "征收权是否属于传统公共职能：只有 Jackson 案的附带意见，正文已如实说明；题库把它当作确定的一项，复核时请决定是否保留这一提示。", "“按同等条件使用公共设施不构成州行为”：旧笔记的这一因素没有给出判例。我引用的 Gilmore v. City of Montgomery 对非独占使用的问题是发回重审，并未直接判定，判决只说场地对所有人无条件开放时认定州行为的理由较弱。表格和正文已按这一程度表述，需要复核是否有更直接的依据。", "第十三修正案第 1 款本身能否及于奴隶制和强迫劳役以外的私人歧视，Jones v. Alfred H. Mayer 没有回答。正文写的是“条文本身禁止的是奴隶制和强迫劳役，其他私人歧视靠国会立法”，属于通说。", "若干例题的结论是按一般规则推出的，没有直接对应的判例：只收男性的社团租用市政礼堂、银行拒绝录用、私立宗教大学解雇教授、私立高中的“最强论点”、市长致函书店。两个社交媒体例题沿用旧笔记的“可能构成州行为”，Lindke 案本身只确立标准并发回重审。", "Lindke 只解决州行为问题。拉黑或删评构成州行为之后是否违反第一修正案（评论区属于哪一类论坛、适用什么标准），最高法院没有回答，本章也没有展开。"]}, "conlaw/L-1": {"chars": 22174, "diagrams": 12, "examples": 22, "check_passed": true, "corrections": ["起诉途径：旧笔记说“被州或地方政府征收的所有人，可直接依联邦民权法到联邦法院起诉”。这只对市、县等地方政府成立（Knick）；州本身不是 42 U.S.C. § 1983 所说的“人”（Will v. Michigan Dept. of State Police），在联邦法院还可以主张主权豁免，通常要走州法上的反向征收之诉（DeVillier v. Texas, 2024）。正文和表“向不同政府请求补偿的途径”已把联邦、地方政府、州三种被告分开写。", "“唯一狭窄例外”：旧笔记把紧急毁损称为免除补偿的唯一例外，同一份笔记的图里却又写“犯罪没收不构成征收”。不构成征收的政府行为还有制止妨害（Miller v. Schoene）、刑事扣押和没收（Bennis）、普遍适用的税和使用费；它们是本来就不构成征收，不是构成征收而免赔。正文改为逐项列举。", "Hodel v. Irving：刷题要点把“彻底消灭遗嘱和继承权”列为与 Loretto、Lucas 并列的第三类当然征收。该案是在 Penn Central 检验之下、以政府行为的性质极不寻常为由认定征收的，最高法院没有另立一类当然征收。正文、例题“小额份额不得继承”和表“征收的四种类型”都按此改写。", "救济（旧笔记表述过于绝对）：旧笔记写救济只能是补偿。正文保留这一原则，并写明三点限定：征收不是为了公共用途的，法院可以禁止；违宪的许可条件可以宣告无效；申请人拒绝条件、许可被拒时没有财产被取走，能否得到金钱赔偿取决于据以起诉的诉因（Koontz）。", "加油站例题（旧例题不完整，容易误读）：旧例题只说预期利润不赔，容易被理解为部分征收后其余损失一概不赔。部分征收使剩余土地市价下降的，可以请求剩余地损害，只是按地价差额计算、不按预期利润计算；例题分析已补上。", "术语不统一：旧笔记对 Nollan 的第一步混用“必要联系”“实质关联”“本质关联”，对 Dolan 的第二步混用“大致比例”“大致成比例”。全文统一为术语表的“本质关联”和“大致相称”。"], "additions": ["章首：条款的目的（Armstrong v. United States, 1960）、政府干预财产的三种形态、六步分析顺序，以及概括全章结构的树状图。", "条文与主体：条款经第十四修正案适用于各州的出处（Chicago, Burlington & Quincy R. Co. v. Chicago, 1897）、政府行为要件、征收权的来源和授权（Kohl；PennEast, 2021）、正式征收程序与反向征收之诉的区别。", "受保护的财产：不动产上的各种权益、动产（Horne）、无形财产和商业秘密（Ruckelshaus v. Monsanto）、不属于财产的期待利益，以及州不得靠重新定义财产规避条款（Tyler）。", "公共用途：Berman、Midkiff、Kelo 三案的事实和理由，借公共目的为特定私人谋利的界限，缺乏公共用途时可以请求法院禁止，Kelo 之后各州的限制属于州法问题。", "公正补偿的计算：自愿买卖双方标准（United States v. Miller）、最高且最佳用途（Olson）、看所有人的损失而不是政府的所得（Boston Chamber of Commerce；Brown v. Legal Foundation of Washington）、项目带来的增值不计、重置成本不是标准（564.54 Acres）；不在补偿之内的附带损失（Mitchell）和成文法上的搬迁给付（42 U.S.C. § 4622）。", "特殊情形的补偿：部分征收的剩余地损害与利益抵销、暂时征收按使用价值补偿及 Kimball Laundry 的例外、先占有后付款要加利息（Jacobs, 1933）、联邦宪法不要求陪审团认定补偿（Bauman v. Ross）。", "救济与起诉途径：对联邦政府依 Tucker Act（28 U.S.C. §§ 1491、1346(a)(2)），对地方政府依 § 1983（Knick 推翻 Williamson County 的州诉讼要求），保留下来的终局决定要求（Pakdel），对州的特殊问题（Will；DeVillier）。", "不产生补偿义务的政府行为：Bowditch、Caltex、Miller v. Schoene、Bennis、Timbs，以及执法毁损无辜第三人财产的问题尚无定论；新增对照表“不需要补偿与需要补偿的相邻情形”。", "欠税拍卖余款的两个限定：州法提供了申领余款的程序而所有人没有使用的，不构成征收（Nelson v. City of New York, 1956）；补偿的基数是公平进行的拍卖实际所得，不是公平市价，过度罚金条款的主张也不成立（Pung v. Isabella County, 2026 年 6 月判决）。", "物理占有：Loretto、Cedar Point 的事实和理由，“取得财产还是限制使用”的区分标准，Kaiser Aetna、Causby、Arkansas Game & Fish、Horne；Cedar Point 列出的三类不构成征收的进入；所有人自愿开放之后的规制不是物理占有（PruneYard；Yee）。", "限定和出处：Caltex 只免除为免资敌而毁损财产的补偿，军队征用财产供自己使用仍须补偿；“合理检查不构成征收”以条件与许可所针对的风险有关联并且大致相称为前提（Cedar Point）；“贬值 75% 通常不构成征收”的出处是 Euclid（约 75%）和 Hadacheck（约 87.5%），并补上 Lucas 关于损失 95% 仍不适用当然规则的说明。", "规制性征收：基本原理（Mahon；Lingle 把“是否促进正当利益”划归正当程序），Lucas 的事实、“全部”的严格含义（Palazzolo 的 200,000 美元剩余价值、象征性利益不足以规避、动产不适用及 Andrus v. Allard）、背景原则的证明要求和 Lucas 举的例子。", "Penn Central 检验：案件事实、三项因素各自的考量、举证责任在所有人、衡量图；整宗财产的空间、权能、时间三个维度（Keystone；Murr 的三项因素）；暂时性规制（Tahoe-Sierra；First English）和补偿期间的时间线；取得财产之前已有的规制（Palazzolo）。", "许可附加条件：违宪条件原则的法理；直接命令让出财产、把让与作为许可条件、许可只限制使用三者审查强度的差别（Del Monte Dunes）；Nollan、Dolan 的事实和法院认可的替代做法；说服责任和审查强度的定位；Koontz（付款、拒发许可、备选条件）；Sheetz 的事实和未决问题；条件违宪之后的救济；四个主要判例的对照表。", "加州：补偿数额由陪审团认定、Cal. Const. art. I, § 19(b) 对征收自住住宅后转给私人的限制、Cal. Code Civ. Proc. § 1263.510 的商誉补偿、Sheetz 之前加州对立法设定的影响费的做法（San Remo Hotel；Mitigation Fee Act）。", "与中国法的对照：征收与征用的区分、没有一般性的规制性征收制度、补偿范围的差别。", "按刷题要点和新增规则补写的例题，例如“历史街区的限高”“滨河步道的通行权”“规制生效后买地”“拒绝条件后许可被拒”“统一收费表上的影响费”；全章共 12 张图、4 张表、11 个易错点。"], "unverified": ["加州宪法 Cal. Const. art. I, § 19：“征收或损害”的条文、补偿数额由陪审团认定（当事人可以放弃），以及 § 19(b)（2008 年 Proposition 99）原则上禁止征收业主自住的住宅后转让给私人及其例外。LII 上查不到原文，按通说写。", "Cal. Code Civ. Proc. § 1263.510 的商誉补偿及其法定条件：未能核对条文。", "加州公共工程损害私人财产的反向征收责任：正文写的是“公共工程按其设计建造和运行，直接损坏私人财产的，即使没有达到联邦法上征收的程度，也可以提起反向征收之诉”，未引判例；需要对照加州判例（通说依据 Albers v. County of Los Angeles、City of Oroville v. Superior Court）复核表述。", "加州 Mitigation Fee Act（Cal. Gov. Code § 66000 起）的“合理关系”标准、San Remo Hotel L.P. v. City and County of San Francisco (2002) 在加州法上的地位（只核对了 Sheetz 判决中的转述），以及 Sheetz 发回之后加州法院的处理结果：均未能核实。", "Pung v. Isabella County（2026 年 6 月 23 日判决）：内容依据 LII 上的判决摘要和意见全文，判决很新，正式引注和后续发展需要复核。2026 年下半年以后是否还有新的征收判决，在只能访问 LII 的条件下无法穷尽检索。", "“执法过程中毁损无辜第三人的财产是否需要补偿，下级法院意见不一，最高法院尚未决定”：依据是 Sotomayor 大法官在 Baker v. City of McKinney (2024) 和 O'Donnell v. City of Chicago (2026) 不予受理决定中的个人陈述，不是判决。", "州在联邦法院能否以主权豁免对抗征收补偿请求：最高法院没有直接判决，正文按下级法院的通行做法写成“可以主张”；DeVillier 也没有回答征收条款本身是否直接提供诉因。", "Horne v. Department of Agriculture (2015) 的全文在 LII 上没有找到，事实和结论依据 Constitution Annotated 的转述。", "“Kelo 之后多数州通过立法或者修宪限制为经济开发而征收”：凭一般了解写，没有查到可以引用的统计。", "加油站例题中关于剩余地损害的说明：依据 United States v. Miller 的一般规则；进出通道受损能否获赔，各法域规则不一。", "Tucker Act 一栏“有这条补偿途径就不能请求禁止联邦政府的行动”：依 Monsanto 和 Knick 的一般表述，成文法排除索赔法院管辖的情形（如 Horne 2013）没有展开。", "判例年份：Kohl v. United States 写作 1876（Constitution Annotated 和近年判决的写法，判决属 1875 年度庭期）；Bowditch v. Boston 写作 1880（Lucas 多数意见的写法，Lucas 的反对意见写 1879）。", "中国法条文凭记忆写，需要对照原文：《宪法》第十条第三款、第十三条第三款，《民法典》第二百四十三条、第二百四十五条，《行政许可法》第八条，《国有土地上房屋征收与补偿条例》第十七条。", "过程说明（非法律内容）：本次只写了 /home/user/mbe/bar-study-notes/content/conlaw/L-1.md，没有运行 tools/build.mjs，没有提交。工作前段我曾在共享草稿目录 /tmp/claude-0/s/947319725202/scratchpad/lii/ 里，对其中已有的 .html 下载件批量生成同名 .txt 文本（约 2,470 个，时间戳 04:44 至 04:45），可能覆盖了其他代理在该目录里已有的同名 .txt；内容是同一 HTML 的文本转写，没有删除任何文件。此后只使用自己的目录 /tmp/claude-0/s/947319725202/scratchpad/conlaw-L1/。"]}, "conlaw/O-1": {"chars": 34706, "diagrams": 23, "examples": 47, "check_passed": true, "corrections": ["NRSC v. FEC（2026 年 6 月 30 日）：旧笔记把“政党协调支出上限”归入“支出限制—严格审查”。判决原文是：适用哪一种标准“ultimately academic”，该上限连紧密剪裁标准也通不过，法院没有决定是否适用严格审查；Colorado II 被推翻；政党以外团体的协调支出判决明示不处理；对候选人和政党的捐款上限不受影响。正文、时间线和汇总表均已按此改写。", "Davis v. FEC（百万富翁条款）：旧笔记把它列为“适用紧密剪裁审查的捐款限制”。判决原文把它当作加在候选人自费竞选上的负担，要求“compelling state interest”（脚注 7 另称即使按捐款限制看也很难维持）。已从“违宪的捐款限制”中移出单列，并改正易错点和汇总表；易错点中“适用较宽松标准不等于合宪”的提示保留给合计上限（McCutcheon）。", "附带效应的“边界”：旧笔记称把成人场所完全赶出本市“回到严格审查”。改为：全市禁绝是没有留下合理的替代经营地点，通不过中度审查（Schad）；只有目的在于压制信息或照顾听众感受时才适用严格审查（Boos）。", "Moody v. NetChoice 是 2024 年的判决，旧笔记把平台编排放在“2023 年规则”下；并补明该案因表面挑战分析不足而发回，没有终局认定州法违宪（判例表中由 ✗ 改为 △）。", "刷题要点把 Lukumi 案的宗教写成“萨满教”，应为桑泰里亚教（Santería）。", "旧笔记称公司城镇是“联邦唯一例外”：例外实为业主的行为构成州行为，公司城镇只是典型情形；译名按术语表改为“公司城镇”。另，Marsh 案中邮局是设在公司地产上的联邦机构，并非“邮局归公司”。", "旧笔记把“学校”不加限定地列为非公共论坛：改为只有没有开放给外界表达的学校设施（如教师信箱，Perry）才是；学生自己的校内言论适用 Tinker 标准，不按论坛规则分析。", "刷题要点的速判法“执法者要不要先看内容”：按 City of Austin (2022) 改为只是线索而不是标准，按位置、尺寸、时间区分的规则即使要读标志仍然内容中立。", "Mosley 和 Carey 是依平等保护条款作出的判决，旧材料当作第一修正案判例引用，已注明。", "旧笔记例题“逐一审批的专用车牌”：Walker 案涉及的是州发行的特制车牌图案（specialty plate designs），已改正表述。", "旧总表把 Chiles v. Salazar 型的执业者谈话简单标为“严审”：判决认定的是该法适用于谈话咨询时按观点规制言论，下级法院只用合理依据审查有误，观点限制既不适用合理依据审查也不适用中度审查，案件发回；已按原文写准。", "Hurley 案旧笔记写作接纳“传达相反信息的队伍”：判决的说法是组织者不愿传达的信息，规则表述已改（例题中的假设事实保留）。", "旧笔记 PruneYard 对照称“重点看公众会否把话当成业主自己的表达”：NetChoice 多数意见明确，对从事编辑、编排的一方，保护不取决于误认风险；PruneYard 和 FAIR 的关键是业主自己没有在表达。判断流程图和正文已按此区分，PruneYard 的三点理由保留在购物中心的语境里。"], "additions": ["章首：全章结构图、四步分析流程图、16 行审查标准总表；最高法院拒绝增设不受保护类别的规则（Stevens、Brown v. EMA、Alvarez）。", "表达性行为：Spence 两步检验的出处，FAIR（需另行解释才看得懂的行为通常不是表达）和 Hurley（不要求可简明概括的信息）的限定。", "匿名言论的判例依据 Talley、McIntyre。", "强制言论：NetChoice 归纳的前提和三点原则（含收录多数、排除少数仍受保护，保护不取决于误认风险），Tornillo、PG&E、FAIR、NIFLA、Zauderer、AOSI，判断流程图和 11 行判例表。", "政府言论：Summum、Walker、Tam、Iancu v. Brunetti、Johanns 及判例对照表；Rust / Velazquez / Finley 对政府资助的区分；政府言论的两项限制（禁止确立宗教条款；Bantam Books、Vullo 的胁迫第三方规则）；与 Wooley 的对比。", "强制资助：Janus 的审查标准、理由和“明确同意”要求及新例题；农产品推广费三案（Glickman、United Foods、Johanns）；Southworth 对学生公投的保留；Keller 判决自己举的例子和新例题；2018 年加州律师协会分出 California Lawyers Association。", "内容规制：Reed 的两步判断和“范围过窄”理由，偏袒发言者的规则，City of Austin 的细节，Barr 的可分割性处理，Leathers、Simon & Schuster，Minneapolis Star 的 100,000 美元起征点。", "严格审查：四种常见的失败原因，少数通过的例子（Burson、Williams-Yulee、Holder v. Humanitarian Law Project）。", "中度审查：Ward 的表述；被认定违宪的内容中立规制（McCullen、Grace、Ladue、Schneider、Packingham）和得到维持的（Kovacs、Heffron、Clark、Hill 及其在 Dobbs 中受到的批评）；Madsen 对禁令的较严标准；Vincent（市容是重大利益）。", "附带效应：Renton 和 Young 的具体距离，可以依据其他城市的研究，审查流程图；传播媒介差别的提示（Reno、Pacifica）。", "竞选资金：独立支出与协调支出的区分，不足以支持限制的利益，Shrink Missouri、McConnell、California Medical Association、Beaumont、Randall（400 美元）、Cruz（250,000 美元，未决定审查标准）、Bellotti、Colorado I、Super PAC 与 SpeechNow、公共资助与 Arizona Free Enterprise。", "披露要求：Bonta 的精确剪裁要求，骚扰豁免及其适用（Brown v. Socialist Workers），Citizens United 维持披露的部分。", "NRSC 判决的三点内容（标准、理由、范围）和例题，竞选资金判例时间线、资金流向关系图、9 行合宪性汇总表。", "公共论坛：论坛按所请求的渠道界定（Cornelius），Hague，Kokinda 与 Grace 的两种人行道对照，指定公共论坛须出于有意开放，许可制度（Shuttlesworth、Thomas、Cox v. New Hampshire），Forsyth County 的事实，Terminiello、Edwards、Gregory、Feiner，与宗教自由行使条款的衔接（Smith、Lukumi、Masterpiece）。", "有限论坛与非公共论坛：Lamb's Chapel、Good News Club、CLS v. Martinez，九类非公共论坛的判例（含 Greer、Adderley、Mansky、Forbes），合理性审查的两个界限（Lee v. ISKCON、Mansky），术语用法的说明，四类论坛比较表。", "私人财产：Logan Valley 到 Lloyd 到 Hudgens 的演变，Halleck、Lindke，PruneYard 的两项认定（征收、强制言论），采取加州做法的州是少数，加州的 Fashion Valley、Trader Joe's、Ralphs 及 Cal. Const. art. I §§ 2、3，自己的财产与住户意愿（Ladue、Rowan、Struthers、Watchtower）。", "与中国法的对照（《宪法》第 35、51 条，《刑法》第 299 条，《集会游行示威法》的许可制）。", "根据刷题要点新写的 14 个例题（如三类标志、自动语音电话、对特定影片加税、营业执照附带的标语禁令、山顶篝火仪式、公交车广告位拒登批评性广告等）。"], "unverified": ["加州法无法在 LII 核对原文，均按通说写：Cal. Const. art. I §§ 2、3 的措辞；Robins v. Pruneyard Shopping Center (1979) 的适用范围；Fashion Valley Mall v. NLRB (2007) 关于抵制商户言论的认定；Trader Joe's v. Progressive Campaigns (1999) 关于独立商店的认定；Ralphs Grocery v. UFCW Local 8 (2012) 关于商店出入口不是公共论坛、劳资纠察另受加州制定法（Moscone Act、Lab. Code § 1138.1）保护的说法。", "2018 年加州律师协会的专业分会改组为 California Lawyers Association，凭记忆写入，未核对。", "Keller 在 Janus 之后没有被推翻、Hill v. Colorado 没有被推翻：只核对了 Dobbs 脚注 65 对 Hill 的批评，无法在 LII 上确认此后没有新判决。", "两个 2026 年判决（Chiles v. Salazar，3 月 31 日；NRSC v. FEC，6 月 30 日）依据的是 LII 上的 slip opinion，正式版本可能有文字修订。", "SpeechNow.org v. FEC 是联邦上诉法院判决，只通过 NRSC 判决对它的引述间接核对。", "只凭通说写、没有重读判决原文的几处：Fraser / Hazelwood / Morse 的一句话概括（属 O.11），Abood 的内容，Bantam Books 的事实，Holder v. Humanitarian Law Project 归为“通过严格审查”的通行说法（判决本身没有使用这一标签）。", "“采取加州做法的州是少数”以及“私营企业与工会之间的会费安排主要由联邦劳动法调整”是概括性说法，没有逐州或逐条核对。", "有限论坛的例子“只供讨论市政事务的市议会公众发言环节”是教学上常用的例子，没有最高法院的直接判例。", "Ladue 和 Packingham 两案中法院只是假定条例内容中立，正文已注明“被法院假定为内容中立”，分类是否合适请复核。", "中国法的表述（《宪法》第 35、51 条，《刑法》第 299 条侮辱国旗罪，《集会游行示威法》的许可制）凭记忆写，未核对现行条文。", "正文中的交叉引用在构建后会展开成“编号 + 标题”。导言和一处正文已为此调整措辞，但没有运行 tools/build.mjs，成品页面上的效果未实际查看。"]}, "conlaw/P-1": {"chars": 27412, "diagrams": 16, "examples": 26, "check_passed": true, "corrections": ["术语统一：“公共事务”改为术语表的“公共关切事项”（matter of public concern）；“清楚且有说服力的证据”改为“清楚且令人信服的证据”；题库对比里的“附带禁反言规则（Collateral Bar Rule）”改为“禁止附带攻击规则”。", "旧笔记一面写“必须为假（真实是完全抗辩）”，一面写“由原告证明陈述是假的”，前后矛盾。改为：普通法推定诽谤性陈述为假、真实是被告的抗辩；原告是公职人员、公众人物，或陈述涉及公共关切事项时，宪法要求原告证明虚假（Hepps）；只有私人原告就私人事项起诉时，州才可以沿用由被告证明真实的做法。", "“发布真实信息的四项条件”被写成近乎绝对的保护。改为：处罚须通过严格审查（为最高位阶的州利益所必需），Florida Star 明确声明判决有限，并未宣布如实报道一律受保护；Bartnicki 保留了纯粹私人信息和发布者参与非法取得两个问题。同时说明第四项条件出自 Bartnicki，不是 Daily Mail。", "“记者潜入医院偷看病历”一例：旧笔记只说“受保护前提也不成立”。改为更准确的表述：取得行为可按非法侵入追究，发布者不能再援引“合法取得”；发布这样得来的信息能否另行处罚，最高法院没有决定。", "对新闻界的差别征税：旧笔记写“受较严格审查”，改为严格审查（州须证明区别征税为迫切利益所必需，增加财政收入的一般需要不够），并补充认定违宪不需要证明立法者有压制言论的动机（Minneapolis Star）。", "三档速查表第二档“证明标准”一格写成“过失（一般标准）/ 实际恶意（高标准）”，含混。改为：过失按州法的一般民事标准；实际恶意须以清楚且令人信服的证据证明。", "旧笔记和题库把“普遍适用的法律”当作分析的终点。补充限定：Bartnicki 中的窃听法本身就是内容中立、普遍适用的法律，但它直接禁止披露信息，适用于没有参与截听的发布者时，仍按发布真实信息的原则审查；区别在于法律规制的对象是承诺和采访手段，还是发布本身。", "旧例题的“成立/不成立 ✓✕”标签与结论相反或含糊（如“全员邮件诬陷偷电脑”标为“不成立”而结论是构成诽谤；“当面单独指责”标为“成立”而结论是不构成）。全部改为开头直接写明结论的分析段。", "题库对比把刑事被告的权利写成“刑事陪审权”，改为第六修正案的公开审判权（Waller v. Georgia；Presley v. Georgia），并说明被告可以放弃该权利但无权要求秘密审判（Gannett）。", "题库把 Bartnicki 的当事人写成“校董会主席被工会成员窃听”。正文和关系图按判决原文写：被截听的是教师工会首席谈判代表与工会主席的手机通话，截听者身份不明，录音带经当地纳税人团体负责人转交给电台评论员；法院对电台和转交录音的个人适用同一规则。", "Zacchini 原案是在集市上表演“人体炮弹”，没有单独收取门票，表演约十五秒。旧笔记和题库的“收费体育场特技飞车”只作为例题保留，案情介绍按判决原文写，并说明原告要的是报酬而不是禁止播出。", "旧笔记说“发布者知道或有理由知道来源非法并不失去保护”，没有写前提。补上 Bartnicki 判决所依据的三项事实（没有参与截听、自己取得录音的方式合法、内容涉及公共关切事项），避免把结论扩大到一切非法来源的信息。"], "additions": ["章首：新闻界与普通发言者的关系（Lovell v. Griffin 对“新闻界”的宽泛界定；Miami Herald v. Tornillo 禁止强制刊登；没有特权也没有额外负担的两栏图）、对各州的适用与州行为（Gitlow、Near、Sullivan、Cohen、Shelley）、五步分析顺序、本章总图。", "Sullivan 案的事实与说理：1960 年整版付费广告、Sullivan 未被点名、500,000 美元赔偿；“不受抑制、充满活力、完全开放”的辩论、“喘息的空间”、自我审查、与 1798 年《惩治煽动叛乱法》的类比；付费广告不失保护；对政府的批评不能当作对主管官员个人的诽谤；资料室存有旧报道只是过失。另加 United States v. Alvarez（单凭虚假不足以追究）。", "诽谤宪法规则的形成时间线（Sullivan、Garrison、Butts、Gertz、Dun & Bradstreet、Hepps、Falwell、Milkovich）；受限制的责任形式：刑事诽谤（Garrison）、请愿条款不提供绝对豁免（McDonald v. Smith）。", "虚假的证明责任：Hepps 的适用范围与理由（真假难辨时风险由原告承担）、实质真实（Masson 的 gist/sting 标准）、私人事项可沿用普通法；新增例题“真假难辨的报道”和易错点。", "事实陈述与意见：Milkovich 的两项标准（能否证明为假、能否被合理理解为陈述事实）、修辞性夸张（Greenbelt 的“敲诈”、Letter Carriers 的“工贼”）、讽刺和戏仿；流程图。", "媒体与非媒体被告：Dun & Bradstreet 中至少六位大法官表示新闻机构的保护不多于也不少于其他发言者，Hepps 对非媒体被告未表态。", "公职人员的界定（Rosenblatt v. Baer 的标准；公职候选人与 Monitor Patriot；不包括一切公共雇员，Hutchinson）及规则适用的范围（职务行为与任职资格，Garrison）。", "公众人物：提高要求的两个理由（反驳的渠道、自愿承担风险）；被认定为私人的四类原告（Time v. Firestone、Gertz、Wolston、Hutchinson，被告不能靠自己的指控制造公众人物）；新增例题“卷入新闻事件的目击者”“反对建厂的居民代表”。", "实际恶意的证明：St. Amant 列举的间接证据、Harte-Hanks 的有意回避真相、严重背离行业做法和牟利动机单独不够、判断时点是发表之时、事后拒绝更正不足、改动引语（Masson）、机构被告须证明负责人员的心态；流程图；新增例题“明知失实的市长报道”和易错点“实际恶意与敌意”。", "证明标准与程序保障：简易判决阶段按清楚且令人信服的标准衡量（Anderson v. Liberty Lobby）、上诉法院独立审查案卷（Bose）、编辑过程没有开示特权（Herbert v. Lando）。", "私人原告：Rosenbloom 相对多数意见到 Gertz 的转变；Gertz 的两条规则；实际损害的范围（名誉、社区地位、羞辱、精神痛苦，须有证据）；Dun & Bradstreet 的案情（五家订户、学生抄错记录）与公共关切事项的判断标准（内容、形式、语境；Snyder v. Phelps）；两栏图；新增例题“发给五家订户的信用报告”。", "其他诉因：Falwell 的案情与理由；私人原告的精神痛苦之诉也可能被阻挡（Snyder v. Phelps）；虚假形象（Time v. Hill，Cantrell 留下的问题）；六种请求与宪法限制的对照表；关于近年有大法官主张重新检讨 Sullivan 的说明。", "发布真实信息一线判例表：Cox Broadcasting、Oklahoma Publishing、Landmark、Daily Mail、Florida Star、Bartnicki，各列发布的信息、取得方式和被否定的州措施；Florida Star 指出的三点缺陷（政府自己放出信息且报社接收不违法、自动责任、只管大众传播工具）；新增例题“获准观刑的记者”独立成例。", "Bartnicki 的案情、两项政府利益为何不足、判决保留的问题和协同意见；关系图；“发布者本人非法取得”单列一小节。", "政府的保密手段：Landmark（可规定调查不公开，不得处罚局外的第三人）、Seattle Times v. Rhinehart（证据开示保护令）、Butterworth v. Smith（大陪审团证人讲述自己的证词）；政府控制信息的手段与审查强度的阶梯图。", "普遍适用的法律：Cohen 的案情、两步说理及其与 Florida Star 的区别（义务是报社自己设定的；请求的是经济损失）；劳动法与反垄断法判例（AP v. NLRB、Oklahoma Press v. Walling、AP v. United States）；针对性的法律与普遍适用的法律对比图；新增例题“违背保密承诺的报社”和易错点“私人诉讼中的州行为”。", "记者的作证义务与搜查：Branzburg 的理由与保留（非善意调查、骚扰）、州的 shield law、新增例题“拒绝向大陪审团作证的记者”；Zurcher v. Stanford Daily 与 1980 年《隐私保护法》（42 U.S.C. § 2000aa）。", "对新闻界征税的判例表（Grosjean、Minneapolis Star、Arkansas Writers' Project、Leathers v. Medlock）和新增例题“只落在大报身上的油墨税”。", "公开权：Zacchini 的案情与理由，以及为何不适用实际恶意规则（与 Time v. Hill 对比）；易错点“把事后追究当作事前限制”“违宪的法律与违宪的禁令”（Walker v. City of Birmingham）。", "旁听权：Richmond Newspapers 的案情与历史、功能两层理由；权利的三个特点；封闭前听取意见的机会（Globe）；可能重复发生却逃避审查的例外；经验与逻辑标准（Press-Enterprise II）、陪审员遴选与预审听证、大陪审团程序不在其内；树状图。", "封闭的条件：三项认定、Press-Enterprise II 的“实质的可能”标准、替代办法清单（Nebraska Press、Press-Enterprise I）、Globe 的个案考虑因素；流程图；新增例题“被告同意的封闭”。", "旁听权与第六修正案公开审判权的对比（Gannett、Waller、Presley）及两栏图、易错点；封闭法庭与禁止报道的区别（Oklahoma Publishing、Nebraska Press、Sheppard）；录音录像与转播（Chandler、Estes、Nixon v. Warner Communications、Fed. R. Crim. P. 53）。", "政府信息与设施：Pell、Saxbe、Houchins；查阅权来自制定法（FOIA，5 U.S.C. § 552）；LAPD v. United Reporting、McBurney v. Young；易错点“查阅与发布分开判断”。", "加州：记者保护的细节（适用对象、未发表的信息、是免于藐视法庭处罚而非特权、Delaney 与 Miller）；加州民事审判的旁听权（NBC Subsidiary 的四项认定、CCP § 124）、州宪法第 I 条第 3(b) 节和《加州公开记录法》。", "与中国法的对照：《民法典》第 1025、1026 条的合理核实义务，《刑法》第 246 条，《宪法》第 130 条和《刑事诉讼法》的法定不公开情形，《政府信息公开条例》。"], "unverified": ["全部加州法内容凭通说写成，未能查到原文：Cal. Const. art. I, § 2(b) 与 Cal. Evid. Code § 1070 的适用对象和保护范围；Delaney v. Superior Court (1990) 的“合理可能性”门槛和利益权衡；Miller v. Superior Court (1999) 关于检察机关不能突破保护的结论；记者本人是民事诉讼当事人时仍可能受藐视法庭以外的制裁（Mitchell v. Superior Court 一线）。", "加州民事审判旁听权：NBC Subsidiary (KNBC-TV), Inc. v. Superior Court (1999) 的四项认定的表述、Cal. Code Civ. Proc. § 124 的条文内容、Cal. Const. art. I, § 3(b) 和《加州公开记录法》的表述，均未核对原文。", "Smith v. Daily Mail Publishing Co.（443 U.S. 97）在 LII 上打不开（404）。规则表述和案情（监听警用无线电、采访证人和警察检察官、须经少年法庭批准的刑法）依据 Florida Star 和 Bartnicki 对它的引述及记忆，需要对照原文复核。", "“近年有大法官在拒绝受理案件时主张重新检讨 Sullivan，最高法院至今没有受理这类案件”一句依据截至知识截止日的情况写成，需确认现状。", "“多数州有保护消息来源的制定法或判例，联邦没有这样的制定法”“在大陪审团以外的场合，联邦下级法院做法不一”“下级法院多承认民事审判的旁听权”三处是对下级法院和各州情况的概括，未逐一核实。", "私人原告为取得推定损害或惩罚性赔偿而证明实际恶意时，是否同样须达到清楚且令人信服的标准：正文按通行理解写为须达到，最高法院对此没有直接的判决。", "私人原告加私人事项一档“多数州的普通法对私人原告一律要求至少有过失”，以及宪法在这一档是否仍要求过错“最高法院没有回答”，按通说写成。", "树状图中“陪审团的评议历来不公开”是通行说法，未找到最高法院在旁听权判例中的直接表述。", "McDonald v. Smith 概括为“信中的诽谤性陈述适用同样的标准”：判决的结论是请愿条款不提供绝对豁免，保护不高于言论和新闻条款，表述是否恰当可再看一眼。", "“获准观刑的记者”一例沿用旧笔记的说法，把“在报道前加上内容提示”作为限制更少的手段；这是题库解析的思路，不是最高法院判例的原话。", "中国法部分凭记忆写成：《民法典》第 1025、1026 条的内容，《刑法》第 246 条，《宪法》第 130 条，《刑事诉讼法》关于不公开审理的规定，《政府信息公开条例》，未核对现行条文。", "（非法律内容，供留意）仓库里的检查点提交 7d760fe 收进了本文件写到一半的版本（约 540 行，末尾带临时标记）；工作区里的 /home/user/mbe/bar-study-notes/content/conlaw/P-1.md 才是完整的成稿（1089 行，检查通过），下次提交时需要带上。"]}}
const DONE = {}
const head = (u) => {
  const file = `content/${u.subject}/${u.name}.md`
  const codes = u.codes.length ? u.codes.join(', ') : '（本章不分节）'
  const fm = [`subject: ${u.subject}`, `chapter: ${u.chapter}`, `part: ${u.part}`].concat(u.continues ? [`continues: ${u.continues}`] : []).join(' / ')
  const check = `node tools/check.mjs ${file}` + (u.codes.length ? ` --codes "${u.codes.join(',')}"` : '')
  return { file, codes, fm, check }
}

const writerPrompt = (u) => {
  const h = head(u)
  const opening = u.part === 1
    ? `这是本章的第 1 部分（共 ${u.parts} 部分）。文件以章标题 “# ${u.code} ${u.title} | ${u.en}” 和 :::intro 开头；旧笔记章首的导语、总图和通用分析方法，重写后放在第一个 ## 之前（章首应当有一张概括全章结构的图）。`
    : u.continues
      ? `这是本章的第 ${u.part} 部分（共 ${u.parts} 部分），接着上一个文件继续写 ${u.continues} 节的小节。文件头要有 “continues: ${u.continues}”，正文直接从第一个 ### 小节开始，不写章标题、导语和 ## 标题。`
      : `这是本章的第 ${u.part} 部分（共 ${u.parts} 部分）。正文直接从第一个 ## 开始，不写章标题和导语。`
  return `你要为一份中文的加州律师考试（California Bar Exam）笔记重写一个单元。这份笔记原来写得杂乱、应试腔重，现在要改写成一本行文干净、层级分明、内容完整准确、图表清楚的教材。

工作目录：${ROOT}（下面的路径都相对于它）

动笔之前把这些文件全部读完：
1. content/AUTHORING.md —— 编写规范，必须严格遵守。
2. content/exemplar.md —— 样章。行文、层级、例题、易错点和图表的写法以它为准。
3. content/outline/${u.subject}.txt —— 本科目全部章节的编号和标题。交叉引用只能用其中存在的编号；其他科目的编号见同目录下的其他文件。
4. content/glossary/${u.subject}.tsv —— 术语译名表。
5. content/_source/${u.subject}/${u.name}.old.txt —— 旧笔记里本单元的全部内容，是改写的对象。
6. content/_source/${u.subject}/${u.name}.drills.txt —— 旧笔记附在这些节后面的刷题要点，要并入正文。

本单元：${u.subjectName}，第 ${u.code} 章「${u.title}」（${u.en}）
包含的编号（一个都不能少，顺序不变）：${h.codes}
输出文件：${h.file}
文件头：${h.fm}
${opening}

怎么做：
- 先把旧笔记和刷题要点逐条读懂，列出本单元要讲的全部规则、例外、数字、判例和例题，再按 AUTHORING.md 第三节的顺序重新组织。不要照着旧笔记的句子改字，要用自己的话把规则讲清楚。
- 内容只增不减：旧笔记里的每条规则、例外、期限、因素、判例、加州规定、与中国法的对照和每个例题都要保留；刷题要点里的每个判断点和对比都要在正文、易错点或例题里体现。旧笔记在本单元范围内漏掉的重要规则要补上。旧笔记有错的地方改正。
- 每个 ## 节的 :::rule 要有准确的英文规则表述（black-letter rule）。
- 多画图。每一节都考虑规则的结构能画成哪一种图（要件、判断流程、分类、并列比较、时间线、等级、包含关系、权衡、当事人关系），通常一节两三张；表格用于逐项比较。图里只写短语。
- 对没有十足把握的规则、数字、法条编号和判例，查原始资料核实后再写。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。加州法条查不到原文，按可靠的通说写，并在最后的报告里列为需要复核。
- 写完后在 ${ROOT} 下运行：
  ${h.check}
  把“错误”全部改正，“提示”逐条处理，直到通过。然后从头到尾通读一遍成稿，改掉不通顺、啰嗦、有应试腔或 AI 腔的句子。
- 只写这一个文件，不要修改其他任何文件，不要运行 tools/build.mjs。

最后按要求的结构回复：成稿的字数、图和例题的数量；你改正的旧笔记错误；你补充的旧笔记没有的内容；仍然没有把握、需要复核的法律内容。`
}

const lawPrompt = (u) => {
  const h = head(u)
  return `你是一位严格的美国法审稿人，熟悉 MBE 七科和加州法。请审查一份中文的加州律师考试笔记中一个单元的法律内容是否准确。读者把它当唯一的教材，错误会直接导致丢分，所以要逐句核对。

工作目录：${ROOT}
要审查的文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
可以参考：content/outline/${u.subject}.txt（全科章节），content/scope/${u.subject}.txt（加州考试官方范围提纲）。

逐项核对：
- 每个规则框的中文表述和英文表述（black-letter rule）是否准确、完整，两者是否一致。
- 要件、例外、适用范围、效果；数字、期限、金额、票数；法条和规则编号；判例名及其判旨。
- 多数规则与少数规则、普通法与成文法（UCC、FRE、FRCP、Restatement）的归属是否写对；是否反映现行法。
- “加州”框里的加州规则是否准确（法条出处是否正确）。
- 每个例题的结论和理由是否正确；图和表里的内容是否与规则一致。
- 有没有把有条件的规则说成无条件的，或者遗漏了会改变结论的限制条件。

有疑问的地方查原始资料核实。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。查不到时凭可靠的通说判断，并如实标明把握程度。

只报告法律内容的问题：错误、过时、过度概括、有误导性、遗漏关键限制、例题结论或理由错误。不要报告文风和排版问题，不要为了凑数报告无关紧要的措辞差异。没有问题就返回空列表。
另外单独列出：按 MBE 考试大纲和加州考试范围，这几节范围内应当讲而没有讲的重要规则。

不要修改任何文件。`
}

const coverPrompt = (u) => {
  const h = head(u)
  return `你是一份中文法学教材的责任编辑。一位作者刚把旧笔记的一个单元重写成新稿，请你对照旧稿检查新稿有没有丢内容，并检查文风和图表。

工作目录：${ROOT}
新稿：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
旧稿：content/_source/${u.subject}/${u.name}.old.txt
旧的刷题要点：content/_source/${u.subject}/${u.name}.drills.txt
规范：content/AUTHORING.md（先读完）；样章：content/exemplar.md

检查四件事：
1. 覆盖。逐段对照旧稿，找出新稿里缺失或被弱化的内容：规则、例外、数字、期限、考虑因素、判例、加州规定、与中国法的对照、例题。逐条对照刷题要点，找出其中的“判断点”和“对比”在新稿任何地方都没有体现的。旧稿中表述有误而新稿已改正的不算缺失。
2. 文风。通读新稿，找出违反规范第一节的句子：问句或口号式标题、应试腔、套话、空洞的总结句、堆砌的排比、滥用“不是……而是……”、没有信息量的过渡句、滥用加粗、读起来像机器写的句子。每处给出改写。
3. 图表。指出：只是把段落装进框里、没有表达结构的图；与正文矛盾的图；用错类型的图；文字过长的节点；该有图而没有图的地方（说明建议用哪种类型、画什么）。
4. 结构。层级是否清楚，小标题是否恰当，例题是否紧跟它说明的规则，易错点是否具体。

只报告确实存在的问题，每条都要具体到可以直接照改。不要修改任何文件。`
}

const fixPrompt = (u, r) => {
  const h = head(u)
  return `你是一份中文的加州律师考试笔记的定稿编辑。文件 ${h.file}（工作目录 ${ROOT}；${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）刚由作者写完，两位审稿人分别从法律准确性和“覆盖、文风、图表”两方面提了意见。请你逐条处理并定稿。

先读 content/AUTHORING.md 和 content/exemplar.md，再读这个文件，然后处理下面的意见。

法律审稿人的意见（JSON）：
${JSON.stringify(r.law ?? { findings: [], missing: [] })}

覆盖与文风审稿人的意见（JSON）：
${JSON.stringify(r.cover ?? { missing: [], style: [], diagrams: [], structure: [] })}

作者自己标出的没有把握的内容：
${JSON.stringify(r.write?.unverified ?? [])}

处理规则：
- 法律问题：每一条先自己核实，审稿人说得对就改正，说错了就不改，并在报告里写明理由。作者标出没有把握的内容同样要核实。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。
- 审稿人指出应当补充的规则和旧稿中丢失的内容：核实后补进合适的位置（旧稿原文在 content/_source/${u.subject}/${u.name}.old.txt 和 ${u.name}.drills.txt）。
- 文风、图表、结构方面的意见：合理的都采纳。
- 不要删减已有的正确内容，不要引入新的错误。
- 改完后在 ${ROOT} 下运行：
  ${h.check}
  直到没有错误。最后把全文从头到尾再读一遍，确认通顺、前后一致。
- 只修改这一个文件，不要运行 tools/build.mjs。

最后按要求的结构回复。`
}

const verifyPrompt = (u, r) => {
  const h = head(u)
  return `你是一位严格的美国法审稿人，熟悉 MBE 七科和加州法。一份中文的加州律师考试笔记中有一个单元已经过一轮审稿和修订，现在由你做定稿前的第二轮法律核对。读者把它当唯一的教材，任何一处错误都会直接导致丢分。

工作目录：${ROOT}
要核对的文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
刷题要点：content/_source/${u.subject}/${u.name}.drills.txt（来自真题的解析，每条有“判断点”和“对比”）
可以参考：content/outline/${u.subject}.txt，content/scope/${u.subject}.txt

做三件事：
1. 不看别人的意见，先自己把全文从头到尾核对一遍：每个规则框的中英文表述，要件、例外、数字、期限、法条编号、判例名和判旨，多数规则与少数规则的归属，加州规则及其出处，每个例题的结论和理由，每张图和每张表的内容。特别留意修订时新加进去的段落，它们没有被审过。
2. 逐条对照刷题要点：笔记里的说法是否与每条“判断点”“对比”一致。不一致时判断哪一边正确（刷题要点也可能有错），把笔记错的地方报告出来。
3. 对照下面第一轮的意见和修订报告，确认每条确实已经正确处理，修订没有引入新的错误，被驳回的意见驳回得有道理。

第一轮法律意见（JSON）：
${JSON.stringify(r.law ?? { findings: [], missing: [] })}

修订报告中驳回的意见和存疑的问题（JSON）：
${JSON.stringify({ rejected: r.fix?.rejected ?? [], open_questions: r.fix?.open_questions ?? [] })}

有疑问就查原始资料。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。存疑的问题要给出结论；加州法条查不到原文的，凭可靠的通说判断并标明。

只报告仍然存在的法律问题：错误、过时、过度概括、有误导性、遗漏关键限制、中英文不一致、例题或图表与规则矛盾。不报告文风问题，不凑数。没有问题就返回空列表。不要修改任何文件。`
}

const polishPrompt = (u) => {
  const h = head(u)
  return `你是一位挑剔的中文法学图书编辑。下面这个文件是一本加州律师考试教材的一个单元，已经修订过一轮。请你像读者一样把它从头到尾读一遍，找出读起来不像一本编辑过的教科书的地方。

工作目录：${ROOT}
文件：${h.file}（${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）
规范：content/AUTHORING.md（先读完，尤其是第一节“文风”和第四节“图表”）；样章：content/exemplar.md

要找的问题：
- 机器腔和应试腔：空洞的总结句、没有信息量的过渡句、堆砌的排比、滥用“不是……而是……”、口号式的判断、对读者喊话、反复出现的同一种句式。
- 啰嗦和重复：同一条规则在相邻段落里说了两遍；例题的分析只是把事实重复一遍；图和正文、表和正文逐字重复。
- 不清楚：一句话里塞了三层意思；指代不明；术语前后译名不一致；先用了术语后面才解释；生硬的直译。
- 层级：小标题不是名词短语；小标题之下只有一句话；例题没有紧跟它说明的规则；易错点只是把规则再说一遍，没有说明错在哪里。
- 图表：节点是句子而不是短语；一张图想表达两个结构；颜色没有含义；图与正文矛盾；还有哪一节的规则结构明显可以画出来却没有图（说明用哪种类型、画什么）。

每个问题都要引用原文，并给出可以直接替换的改写。不改变法律内容。只报告值得改的地方，不凑数。不要修改任何文件。`
}

const finalPrompt = (u, v) => {
  const h = head(u)
  return `你是一份中文的加州律师考试笔记的定稿编辑。文件 ${h.file}（工作目录 ${ROOT}；${u.subjectName}，第 ${u.code} 章「${u.title}」，编号 ${h.codes}）已经修订过一轮，第二轮审稿又提了下面的意见。请逐条处理并定稿。

先读 content/AUTHORING.md，再读这个文件。

第二轮法律核对的意见（JSON）：
${JSON.stringify(v.law2?.findings ?? [])}

文字编辑的意见（JSON）：
${JSON.stringify(v.polish?.issues ?? [])}

处理规则：
- 法律问题：每一条先自己核实，意见正确就改正，不正确就不改并写明理由。改规则时，规则框的中英文表述、相关的例题、图和表要一起改，保持一致。联网只能访问 www.law.cornell.edu（用 WebFetch 或 curl）：联邦规则 /rules/fre/rule_803 、/rules/frcp/rule_12 ，法典 /uscode/text/28/1332 ，UCC /ucc/2/2-207 ，宪法注释 /constitution-conan/ ，最高法院判决 /supremecourt/text/304/64（卷号/页码），术语条目 /wex/hearsay 。其他网站（加州法院、Justia、leginfo、FindLaw、CourtListener、维基百科等）在这个环境里都打不开，不要尝试。
- 文字和图表方面的意见：合理的都采纳，改写时不改变法律内容。
- 不要删减已有的正确内容，不要引入新的错误。
- 改完后在 ${ROOT} 下运行：
  ${h.check}
  直到没有错误。
- 只修改这一个文件，不要运行 tools/build.mjs。

最后按要求的结构回复。`
}

const WRITE_SCHEMA = {
  type: 'object',
  properties: {
    chars: { type: 'number' },
    diagrams: { type: 'number' },
    examples: { type: 'number' },
    check_passed: { type: 'boolean' },
    corrections: { type: 'array', items: { type: 'string' }, description: '改正的旧笔记错误' },
    additions: { type: 'array', items: { type: 'string' }, description: '补充的旧笔记没有的内容' },
    unverified: { type: 'array', items: { type: 'string' }, description: '没有把握、需要复核的法律内容' },
  },
  required: ['chars', 'diagrams', 'check_passed', 'corrections', 'additions', 'unverified'],
}
const LAW_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          quote: { type: 'string', description: '有问题的原文片段' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '应当改成什么' },
          basis: { type: 'string', description: '依据：法条、判例或通说，是否查证过' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          confidence: { type: 'string', enum: ['certain', 'likely', 'unsure'] },
        },
        required: ['quote', 'problem', 'fix', 'severity', 'confidence'],
      },
    },
    missing: {
      type: 'array',
      items: {
        type: 'object',
        properties: { topic: { type: 'string' }, rule: { type: 'string', description: '应当补充的规则内容' }, where: { type: 'string', description: '建议放在哪一节' } },
        required: ['topic', 'rule'],
      },
    },
  },
  required: ['findings', 'missing'],
}
const COVER_SCHEMA = {
  type: 'object',
  properties: {
    missing: {
      type: 'array',
      items: {
        type: 'object',
        properties: { source: { type: 'string', enum: ['old', 'drills'] }, item: { type: 'string', description: '缺失或被弱化的内容' }, where: { type: 'string', description: '建议补在哪里' } },
        required: ['source', 'item'],
      },
    },
    style: {
      type: 'array',
      items: { type: 'object', properties: { quote: { type: 'string' }, problem: { type: 'string' }, rewrite: { type: 'string' } }, required: ['quote', 'problem'] },
    },
    diagrams: { type: 'array', items: { type: 'object', properties: { issue: { type: 'string' }, suggestion: { type: 'string' } }, required: ['issue'] } },
    structure: { type: 'array', items: { type: 'string' } },
  },
  required: ['missing', 'style', 'diagrams', 'structure'],
}
const FIX_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    law_fixed: { type: 'number' },
    content_restored: { type: 'number' },
    style_fixed: { type: 'number' },
    diagrams_changed: { type: 'number' },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' }, description: '仍然存疑、需要人工复核的法律问题' },
    final_stats: { type: 'string', description: '检查脚本输出的统计行' },
  },
  required: ['check_passed', 'rejected', 'open_questions', 'final_stats'],
}

const VERIFY_SCHEMA = {
  type: 'object',
  properties: {
    findings: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          quote: { type: 'string', description: '有问题的原文片段' },
          problem: { type: 'string' },
          fix: { type: 'string', description: '应当改成什么' },
          basis: { type: 'string', description: '依据：法条、判例或通说，是否查证过' },
          severity: { type: 'string', enum: ['high', 'medium', 'low'] },
          source: { type: 'string', enum: ['own_review', 'drills', 'round1_unresolved', 'introduced_by_revision'] },
        },
        required: ['quote', 'problem', 'fix', 'severity'],
      },
    },
    drills_checked: { type: 'number', description: '核对过的刷题要点条数' },
    resolved_open_questions: { type: 'array', items: { type: 'string' }, description: '对存疑问题的结论' },
  },
  required: ['findings'],
}
const POLISH_SCHEMA = {
  type: 'object',
  properties: {
    issues: {
      type: 'array',
      items: {
        type: 'object',
        properties: { quote: { type: 'string' }, problem: { type: 'string' }, rewrite: { type: 'string' }, kind: { type: 'string', enum: ['style', 'repetition', 'clarity', 'structure', 'diagram'] } },
        required: ['quote', 'problem'],
      },
    },
    overall: { type: 'string', description: '一两句话的总体评价' },
  },
  required: ['issues'],
}
const FINAL_SCHEMA = {
  type: 'object',
  properties: {
    check_passed: { type: 'boolean' },
    law_fixed: { type: 'number' },
    style_fixed: { type: 'number' },
    rejected: { type: 'array', items: { type: 'object', properties: { item: { type: 'string' }, reason: { type: 'string' } }, required: ['item', 'reason'] } },
    open_questions: { type: 'array', items: { type: 'string' }, description: '仍然存疑、需要人工复核的法律问题' },
    final_stats: { type: 'string', description: '检查脚本输出的统计行' },
  },
  required: ['check_passed', 'rejected', 'open_questions', 'final_stats'],
}

const id = (u) => `${u.subject}/${u.name}`
const results = await pipeline(
  units,
  async (u) => {
    const w = WRITES[id(u)]
    if (!w) throw new Error(`no writer result: ${id(u)}`)
    return w
  },
  async (w, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover) return { write: w, law: d.law, cover: d.cover }
    const [law, cover] = await parallel([
      () => d.law ? Promise.resolve(d.law) : agent(lawPrompt(u), { label: `law ${id(u)}`, phase: 'Review', schema: LAW_SCHEMA }),
      () => d.cover ? Promise.resolve(d.cover) : agent(coverPrompt(u), { label: `cover ${id(u)}`, phase: 'Review', schema: COVER_SCHEMA }),
    ])
    return { write: w, law, cover }
  },
  async (r, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover && d.fix) return { ...r, fix: d.fix }
    const fix = await agent(fixPrompt(u, r), { label: `fix ${id(u)}`, phase: 'Fix', schema: FIX_SCHEMA })
    return { ...r, fix }
  },
  async (r, u) => {
    const d = DONE[id(u)] || {}
    if (d.law && d.cover && d.fix && d.verify && d.polish) return { ...r, law2: d.verify, polish: d.polish }
    const [law2, polish] = await parallel([
      () => agent(verifyPrompt(u, r), { label: `verify ${id(u)}`, phase: 'Verify', schema: VERIFY_SCHEMA }),
      () => agent(polishPrompt(u), { label: `polish ${id(u)}`, phase: 'Verify', schema: POLISH_SCHEMA }),
    ])
    return { ...r, law2, polish }
  },
  async (r, u) => {
    const n2 = (r.law2?.findings?.length ?? 0) + (r.polish?.issues?.length ?? 0)
    const fin = n2 ? await agent(finalPrompt(u, r), { label: `final ${id(u)}`, phase: 'Finalize', schema: FINAL_SCHEMA }) : null
    const law = r.law?.findings ?? []
    const law2 = r.law2?.findings ?? []
    return {
      unit: id(u),
      writer: { chars: r.write.chars, diagrams: r.write.diagrams, corrections: r.write.corrections, additions: r.write.additions },
      review: {
        law: law.length, high: law.filter((f) => f.severity === 'high').length, lawMissing: r.law?.missing?.length ?? null,
        coverMissing: r.cover?.missing?.length ?? null, style: r.cover?.style?.length ?? null, diagrams: r.cover?.diagrams?.length ?? null,
        lawReviewed: !!r.law, coverReviewed: !!r.cover,
      },
      fix: r.fix ?? null,
      verify: {
        lawReviewed: !!r.law2, law: law2.length, high: law2.filter((f) => f.severity === 'high').length,
        medium: law2.filter((f) => f.severity === 'medium').length,
        polishReviewed: !!r.polish, polish: r.polish?.issues?.length ?? null, overall: r.polish?.overall,
      },
      final: n2 ? fin : 'not needed',
      stats: fin?.final_stats || r.fix?.final_stats || null,
      open: (fin ? fin.open_questions : r.fix?.open_questions) ?? [],
      detail: false ? { law: r.law, cover: r.cover, law2: r.law2, polish: r.polish } : undefined,
    }
  },
)
const done = results.filter(Boolean)
log(`${done.length}/${units.length} units finished`)
return { finished: done.length, total: units.length, failed: units.filter((u, k) => !results[k]).map(id), units: done }
