export const meta = {
  name: 'review-conlaw-2',
  description: 'Review, fix, verify and finalize rewritten units of the bar notes (conlaw, group 2)',
  phases: [
    { title: 'Review', detail: 'law accuracy and coverage/style reviewers per unit' },
    { title: 'Fix', detail: 'one editor per unit applies verified findings' },
    { title: 'Verify', detail: 'second law check against sources and drill points, plus a copy-editing read' },
    { title: 'Finalize', detail: 'apply second-round findings where any remain' },
  ],
}

const ROOT = '/home/user/mbe/bar-study-notes'
const units = [{"subject": "conlaw", "subjectName": "宪法", "name": "B-1", "chapter": "B", "code": "B", "title": "可诉性", "en": "Justiciability", "part": 1, "parts": 1, "codes": ["B.1", "B.1(a)", "B.1(b)", "B.2", "B.2(a)", "B.3"], "continues": "", "oldChars": 10946, "drillChars": 11426}, {"subject": "conlaw", "subjectName": "宪法", "name": "E-1", "chapter": "E", "code": "E", "title": "联邦各分支之间的关系", "en": "Separation of Powers Among the Federal Branches", "part": 1, "parts": 1, "codes": ["E.1", "E.2", "E.3", "E.4"], "continues": "", "oldChars": 7551, "drillChars": 5835}, {"subject": "conlaw", "subjectName": "宪法", "name": "G-2", "chapter": "G", "code": "G", "title": "联邦制对州权力的限制", "en": "Federalism Limits on State Power", "part": 2, "parts": 2, "codes": ["G.3", "G.4"], "continues": "", "oldChars": 3058, "drillChars": 4503}, {"subject": "conlaw", "subjectName": "宪法", "name": "J-1", "chapter": "J", "code": "J", "title": "正当程序（第五与第十四修正案）", "en": "Due Process (Fifth and Fourteenth Amendments)", "part": 1, "parts": 1, "codes": ["J.1", "J.1(a)", "J.2", "J.3"], "continues": "", "oldChars": 9088, "drillChars": 7756}, {"subject": "conlaw", "subjectName": "宪法", "name": "M-1", "chapter": "M", "code": "M", "title": "其他保护", "en": "Other Constitutional Protections", "part": 1, "parts": 1, "codes": ["M.1", "M.2", "M.3", "M.4", "M.4(a)", "M.4(b)", "M.5", "M.6"], "continues": "", "oldChars": 8668, "drillChars": 8033}, {"subject": "conlaw", "subjectName": "宪法", "name": "O-2", "chapter": "O", "code": "O", "title": "言论自由（第一修正案）", "en": "Freedom of Speech (First Amendment)", "part": 2, "parts": 3, "codes": ["O.5", "O.6", "O.7", "O.8", "O.9", "O.10", "O.11", "O.12"], "continues": "", "oldChars": 10554, "drillChars": 8211}, {"subject": "conlaw", "subjectName": "宪法", "name": "Q-1", "chapter": "Q", "code": "Q", "title": "结社自由（第一修正案）", "en": "Freedom of Association (First Amendment)", "part": 1, "parts": 1, "codes": ["Q.1", "Q.2"], "continues": "", "oldChars": 3306, "drillChars": 2145}]
const WRITES = {"conlaw/B-1": {"chars": 31254, "diagrams": 18, "examples": 37, "check_passed": true, "corrections": ["旧笔记称“可诉性与管辖权（SMJ）相互独立”。改为：法定的事物管辖依据与宪法第三条的要求分别判断，但欠缺可诉性本身就是欠缺管辖权，法院须依职权审查，当事人不能补正，任何阶段（含上诉审）都可提出（Rule 12(h)(3)），处理方式是驳回而不及实体。", "第三方起诉资格的条件：刷题要点 CL-0062 写成“关系密切，或第三人难以起诉，或过宽挑战”择一。按 Powers v. Ohio、Kowalski v. Tesmer 统一为本人受损、关系密切、第三人起诉有阻碍三项并列，并说明在卖方与顾客、医生与病人以及过宽挑战中法院对后两项掌握较宽。", "旧笔记“未认证前具名原告消灭，一般全案消灭”过于绝对，补上两项例外：认证申请被驳回后仍可就该裁定上诉（Geraghty）；请求本身为时很短的，认证效力追溯到起诉时（Gerstein）。", "议员的起诉资格：旧笔记称“仅当议员的投票被抵消、彻底丧失效力时才具具体损害”，遗漏了个人席位或薪俸受损（Powell v. McCormack）和立法机关作为机构经授权起诉（Arizona State Legislature v. AIRC；单独一院不行，Bethune-Hill）两种情形。", "政治问题的判断标准旧笔记只列两项，容易被当作全部标准；补全 Baker v. Carr 的六项因素，并说明后来的判例以前两项为主。", "刷题要点把 Singleton v. Wulff 当作多数意见引用；该案关于医生主张病人权利的部分只是四名大法官的相对多数意见，正文已标明。Hein 同样标明为三名大法官的相对多数意见。", "Roe v. Wade 只作为“可能重复发生却逃避审查”的例子保留，并注明其实体结论已被 Dobbs 推翻、争议消灭部分的论述不受影响。", "电视转播例题旧笔记只写“通常消灭”；改为区分两种情形：上诉、撤销、重审、再次禁止的一连串假设不构成合理预期（消灭），媒体反复遭遇同类短期命令的不消灭（Globe Newspaper、Nebraska Press）。", "译名统一：集体诉讼改为集团诉讼；诉讼资格改为起诉资格；hindrance 由“障碍”改为术语表的“阻碍”；《总统单项否决法》《逐项否决法》改为《单项否决法》；“杰利蝾螈”改为选区划分；宣誓书、参加诉讼、分散管辖、禁言令、无因回避等按术语表。"], "additions": ["章首：可诉性与法定管辖依据的两层关系；欠缺可诉性的程序后果（依职权、不可补正、任何阶段、驳回而非中止）；州法院不受第三条约束而来到联邦法院仍须满足（ASARCO v. Kadish）；六步分析顺序；全章结构图。", "事实上的损害：国会可以创设诉因但不能免除具体损害（FEC v. Akins、Havens、Spokeo、TransUnion）；程序性权利须附着于具体利益（Summers）；Clapper 的“确定即将发生或实质风险”及自行花钱防范不算损害；失去平等竞争机会本身即损害（Northeastern Florida）；环境案件看原告的损害而非环境的损害；污名感只有本人受不平等对待者可以主张（Allen v. Wright）。", "因果关系与可救济性：第三人可预见的反应（Department of Commerce v. New York；Diamond Alternative Energy v. EPA，2025）；第三人独立决定时不成立（Allen v. Wright；Murthy v. Missouri，2024）；“救济损害的是判决不是意见”（Haaland v. Brackeen）；没有执行手段的条款（California v. Texas）；对他人是否受追诉没有可保护的利益（Linda R.S.；United States v. Texas，2023）；向国库缴纳的民事罚款何时满足可救济性（Laidlaw 与 Steel Co.）。", "执法前起诉的两项条件（Steffel、Susan B. Anthony List）、威胁是否可信的判断因素、Poe v. Ullman、Laird v. Tatum、Carney v. Adams（有能力并准备好）、Bost v. Illinois State Board of Elections（2026，候选人对计票规则的利益）。", "举证责任随诉讼阶段提高（Lujan）；起诉资格以起诉时为准；一名原告有资格即可（Rumsfeld v. FAIR）；参加人请求不同救济须自有资格（Town of Chester）；上诉也要有起诉资格（Hollingsworth）；“没有人有资格”不是理由（Schlesinger）；宪法要求与审慎性限制的区别及利益范围（Lexmark）；近年判例对照表。", "B.1(a)：法院从宽认定的三类案件（卖方与医生、Barrows v. Jackson；Powers v. Ohio 的无因回避；过宽挑战）；Kowalski v. Tesmer；个人可以自己提出联邦制主张（Bond v. United States，2011）；组织自身损害的界限（Havens、FDA v. Alliance for Hippocratic Medicine、Sierra Club）；代表成员须指明受损成员（Summers），第三项要件可由国会排除（United Food）；受让人（Sprint v. APCC）、父母代子女（Elk Grove v. Newdow）、州的 parens patriae 及其限制（Snapp、Massachusetts v. Mellon、Brackeen）、州自身损害（Massachusetts v. EPA、Biden v. Nebraska）；五种途径对照表。", "B.1(b)：Frothingham 的理由；州纳税人在联邦法院同样没有资格（DaimlerChrysler v. Cuno）与市纳税人的传统例外；Flast 的两项条件原文及 Valley Forge、Bowen v. Kendrick、Hein、Winn 对照表；援引其他宪法条款不适用例外；公民诉讼（Schlesinger、Richardson）；Raines 的理由、Coleman v. Miller 的事实、机构原告（AIRC、Bethune-Hill）、Clinton v. City of New York 的原告；加州纳税人诉讼的 :::ca 框。", "B.2：1793 年大法官复信与 Hayburn's Case、Muskrat；咨询意见的三项要求；28 U.S.C. § 2201 与确认判决的判断标准（Aetna、MedImmune、Maryland Casualty）；串通诉讼的判例（United States v. Johnson）与被告同意原告观点但仍执行法律的情形（Windsor）；不成熟的典型情形清单；执法前审查两因素的出处和对照判例（Abbott Laboratories、Toilet Goods）；成熟性与起诉资格的关系（SBA List）；征收案件的成熟性与 Knick。", "B.2(a)：常见消灭原因；“任何有效救济”标准（Chafin）；损害赔偿和名义赔偿不消灭（Uzuegbunam）；联邦法决定是否消灭、没有“问题重大”例外（DeFunis）；Weinstein v. Bradford 两项条件、选举案件（FEC v. WRTL）、短期合同（Kingdomware）；自愿停止的标准与判例（Laidlaw；FBI v. Fikre，2024；NYSRPA；City of Mesquite；Northeastern Florida；Already v. Nike）；集团诉讼（Sosna、Geraghty、Gerstein、Campbell-Ewald）；刑事定罪的附带后果（Sibron、Spencer v. Kemna）；上诉期间消灭时撤销原判（Munsingwear、U.S. Bancorp）。", "B.3：政治问题原则的根据（分权）与“政治问题不是政治性案件”；按领域排列的对照表；外交与战争（Oetjen、Gilligan v. Morgan、Goldwater v. Carter、Japan Whaling、Zivotofsky v. Clinton 与 Zivotofsky v. Kerry）；Nixon v. United States 的三点理由；Powell 的理由、开除须三分之二、Roudebush v. Hartke；选区划分三类主张表，国会选区与州选区的人口偏差标准（Karcher、Brown v. Thomson 的 10%），Rucho 的理由，种族与党派的区分（Alexander，2024）；共和政体保障条款与修宪程序（Luther v. Borden、Pacific States、Coleman）；只限制联邦法院及 Moore v. Harper（2023）；驳回的效果。", "与中国法的对照（:::note）：行政诉讼的原告资格、受案范围、规范性文件附带审查、司法解释与咨询意见的区别、公益诉讼、国家行为。旧笔记没有这部分。", "图表：新画 18 张图（全章结构树、三要件、供应商受损的三方关系、两类救济、执法前起诉流程、第三方资格三方关系、代表成员三要件、纳税人起诉流程、时间轴、咨询意见三要求、无对立当事人的关系图、执法前审查两因素、消灭判断流程、大桥案时间线、自愿停止对照、集团认证时间线、政治问题两种情形、外交两类请求）和 6 张表；例题 37 个，其中 24 个来自旧笔记，13 个取自刷题要点的事实模型。"], "unverified": ["加州：Cal. Code Civ. Proc. § 526a 的内容（纳税人可请求禁止地方政府机构及其官员违法支出或浪费公款，不必证明区别于其他纳税人的损害）以及“加州判例把这类诉讼扩及州官员”，康奈尔站上查不到加州法条和判例原文，按通说写，需对照原文复核。", "与中国法的对照全部凭记忆：《行政诉讼法》第十三条（受案范围的排除，含国防、外交等国家行为）、第二十五条（原告资格和检察机关公益诉讼）、第五十三条（规范性文件一并审查，不含规章）的条文序号和内容；最高人民法院制定司法解释、答复请示的概括；公益诉讼起诉主体的概括。", "对各州法的概括未逐州核对：“不少州允许纳税人诉讼”“一些州的宪法允许州最高法院应州长或州议会的请求出具咨询意见”“不少州的法院可以审理已经消灭但涉及重大公共利益的案件”。", "集团诉讼的“认证效力追溯到起诉时”是综合 Sosna 脚注、Gerstein v. Pugh 脚注和 County of Riverside v. McLaughlin 的通说表述，正文只引了 Gerstein。", "“医生与低收入病人”例题沿用刷题要点的事实（医疗补助拒付男性结扎手术费），与 Singleton v. Wulff 原案（拒付非医疗必需的堕胎费用）不同，只借用其规则；该案第三方资格部分是相对多数意见。", "“市民团体的游说”例题里的实体表述（裸体舞蹈是表达性行为而非淫秽；分区和禁止全裸按内容中立规制适用中度审查，引 City of Renton、City of Erie v. Pap's A.M.；针对表演内容一概禁止的推定违宪）是概括，应与 O.13 的写法核对一致。", "一人一票的细则（国会选区可避免的偏差须说明理由，州和地方选区最大偏差 10% 以内推定合宪）和种族选区划分的标准在本章只作概述，应与 K.3 的写法核对一致；州主权豁免（市、县、警察局、学区不享有豁免；Ex parte Young）应与 A.1 核对一致。", "Poe v. Ullman 是相对多数意见，正文按通说当作规则引用，没有标明。", "例题中的数字（本地采购法的 500 万、1,000 万、750 万美元，市长候选人居住满五年，学费三倍，200 美元培训费，5 万美元宣传费等）来自旧笔记和刷题要点，不是判例事实。", "Bost v. Illinois State Board of Elections（2026 年 1 月）和 Diamond Alternative Energy v. EPA（2025 年 6 月）已在康奈尔站核对判决要旨，但判例很新，是否进入考试范围不确定。"]}, "conlaw/E-1": {"chars": 24346, "diagrams": 14, "examples": 28, "check_passed": true, "corrections": ["2026 年关税案（Learning Resources, Inc. v. Trump）：旧笔记称最高法院“据此”（重大问题原则）认定《国际紧急经济权力法》未授权课征关税。实际上六名大法官同意“规制进口”不含课征关税，其中只有三名以重大问题原则为依据，另外三名认为通常的解释方法已足够；法院意见是制定法解释。已按 LII 上的判决改写。", "旧笔记把林务局“在最大可行程度内减少篝火危险”列为“最高法院维持过”的标准。这是练习题的假设事实，不是判例。正文改用真实判例（NBC、Yakus、Whitman、Mistretta），篝火事实保留为例题。", "旧笔记“国会可以规定违反授权规章构成犯罪，也可以授权机构设定罚款标准”过于笼统。改为：须由国会的法律宣布违反规章是犯罪并规定刑罚，机关只用规章界定禁止行为（Grimaud、Loving）；法律没有这样规定的，机关不能自行设罪（Eaton）。", "州议员豁免：旧笔记称州议员在“州民事、州刑事和联邦民事”程序中都依普通法享有绝对豁免。联邦普通法上的豁免（Tenney）只解决联邦民事诉讼；州法院程序中的保护取决于本州宪法和州法，不是联邦法的要求。另补充 Gillock 同时否定了州议员的证据特权。", "推翻否决的三分之二：旧笔记没有说明基数，容易理解为全体议员。应为达到法定人数时出席议员的三分之二（Missouri Pacific Ry. v. Kansas）。", "弹劾定罪的后果：旧笔记“仅限于免职，并可附加取消资格”不精确。定罪即当然免职；取消日后任职资格须由参议院另行表决，按惯例简单多数即可。", "议员受贿的追诉：旧笔记只说“检察官可举证受贿事实，不受言论或辩论条款阻挡”，漏掉证据上的限制。控方不得以议员实际的投票、发言及其动机为证据（Johnson、Helstoski），已补入正文和例题。", "练习题讲解中的免职权对比已经过时：讲解称联邦贸易委员会一类多成员独立机构可以设“正当理由”保护（Humphrey's Executor）。该先例已被 2026 年 6 月 29 日的 Trump v. Slaughter 推翻；同日的 Trump v. Cook 认为联邦储备委员会理事的免职保护与宪法相符。阶梯图和正文已按现行法改写。", "练习题讲解称地区法院、上诉法院是“宪法设立的联邦法院”。宪法只设立最高法院，下级法院由国会以法律设立，但行使第三条司法权，法官因此受第三条保障。讲解中的“哥伦比亚特区地方法院”指特区高等法院和特区上诉法院，不是联邦的特区地区法院，正文已写明。", "练习题讲解称法官从事行政行为“仅有限豁免”。Forrester v. White 只认定这类行为没有绝对豁免，没有就有限豁免作出结论，表中改为“没有绝对豁免，至多主张有限豁免”。", "旧笔记“第十一修正案不阻止联邦政府起诉州议员”表述不准。州主权豁免保护的是州本身，挡不住合众国或另一州的起诉，也与联邦政府对官员个人的刑事追诉无关；已按保护对象和范围重写。", "旧笔记 E.4 把“忠于职守期间”与“行为端正任期”混用，并把 Article III 法官限定为三级法院法官。正文统一为“行为端正”（注明也译“品行良好”，与 A、D 两章用语对应），并说明第三条法官“主要是”这三类。"], "additions": ["章首：分权原则的宪法依据（第一至三条的授权条款）和两类违反情形；“授权、另行立法、立法否决”三栏图；五步分析顺序；本章 14 个主导判例一览表；与中国法的对照（人民代表大会制度、《宪法》第 75 条和第 80 条、《立法法》的授权规则、法官任免）。", "E.1：可理解的原则的出处 J.W. Hampton 和“政策加边界”的审查方法；Wayman v. Southard 的“填补细节”；Panama Refining 和 Schechter Poultry 的事实；FCC v. Consumers' Research（2025）；对私人团体的授权（Carter Coal、Sunshine Anthracite）；Whitman 的两点（容许的裁量随权力大小变化，机关不能靠自行限缩补救空白授权）；外交和军事事项的宽授权（Curtiss-Wright、Loving）；对司法分支的授权（Sibbach、Mistretta）。", "E.1：国会不得自留执行权的四种安排（立法否决、Bowsher、MWAA、Buckley v. Valeo）和“可以使用与不得使用的控制手段”对照图；审查授权的五步流程图；重大问题原则的判例（West Virginia v. EPA、Biden v. Nebraska）及其结论是“越权无效”而非“授权违宪”；Loper Bright 与 5 U.S.C. § 706；“依据旧法重组全国电网”例题。", "E.2：国会四种议案的对照表和 art. I, § 7, cl. 3；否决的四点说明；口袋否决的判例（The Pocket Veto Case、Wright v. United States）和例题；Chadha 的事实和判断标准；两院否决同样违宪（United States Senate v. FTC，463 U.S. 1216）；可分性规则（Alaska Airlines v. Brock）。", "E.2：报告并等待的现行例子（28 U.S.C. § 2074、国会审查法 5 U.S.C. §§ 801–802）；单项否决与拨款裁量、Field v. Clark 的区别；州长的单项否决不受联邦呈送条款约束；一院或两院单独行使的权力表（含第十二修正案的总统、副总统或有选举和各项表决要求）；议员资格的数字（25 岁、7 年、30 岁、9 年）与 Powell、U.S. Term Limits v. Thornton；修宪程序（Hollingsworth、Coleman）；“呼吁中止谈判的共同决议”“拒绝当选人就职”等例题。", "E.3：条款的三重保护（责任豁免、证据特权、作证特权）；禁令同样被排除（Eastland）；Gravel 对立法行为的定义；Doe v. McMillan、Kilbourn；助理的特权属于议员并可由议员放弃，执行违法命令的议院雇员没有豁免（Kilbourn、Powell）；地方立法者的豁免与动机无关（Bogan、Lake Country Estates）及例题；Gillock 的理由。", "E.3：三个分支人员豁免的对照表（Nixon v. Fitzgerald、Trump v. United States、Clinton v. Jones、Harlow、Stump、Forrester、Imbler、Buckley v. Fitzsimmons）；与诽谤法、Bartnicki v. Vopper、主权豁免三组规则的区别；免于逮捕的特权（Williamson、Long v. Ansell）。", "E.4：可弹劾对象的范围（军官和国会议员不在内，1799 年 Blount 案）；“重罪与轻罪”不限于刑事犯罪；弹劾规则表（参议员宣誓、首席大法官主持、赦免不及于弹劾、不适用陪审团）；弹劾与刑事程序互相独立、一事不再理不构成障碍、Trump v. United States（2024）否定“先弹劾后追诉”；Nixon v. United States 的事实；弹劾的实践（三位总统、八名法官、Hastings）。", "E.4：薪俸保障的规则（United States v. Will、United States v. Hatter、必要性规则）和“生效之后取消的加薪”例题；司法委员会不得免去第三条法官（28 U.S.C. § 354(a)(3)(A)）；服刑期间仍领薪俸的法官（Claiborne、Nixon）。", "E.4：第一条法院的种类、法定任期和免职事由（26 U.S.C. § 7443、28 U.S.C. § 152、§ 172）；非第三条裁判的界限（Northern Pipeline、Stern v. Marshall、SEC v. Jarkesy）；“任期届满未获续任的破产法官”例题；总统免职权的阶梯图和现行规则（Myers、Seila Law、Free Enterprise Fund、Trump v. Slaughter、Trump v. Cook）。"], "unverified": ["中国法对照：《宪法》第 75 条、第 80 条、法院院长和法官的任免，以及《立法法》关于授权决定的内容（正文没有写条号），都凭通常理解写成，无法在 LII 上核对，请对照现行文本。", "下列判例没有读全文，依据 Constitution Annotated 的摘要和通说写成：Carter v. Carter Coal、Sunshine Anthracite、Wayman v. Southard、Yakus、NBC v. United States、Curtiss-Wright、United States v. Eaton、Grimaud、Lake Country Estates、Buckley v. Valeo、Myers、Field v. Clark。", "第一条法院的列举（属地法院、军事法院、特区高等法院和特区上诉法院归为立法法院）以及“当事人同意时可以由非第三条法官裁判”按通说写成，没有逐一核对判例。", "“被参议院定罪免职的八人都是联邦法官”“三位总统被弹劾、其中 Trump 两次”“参议院审理过已经离职的官员”是截至 2026 年年中的情况，此后如有新的弹劾需要更新。", "“机关的方案须经共同决议批准才生效，也属于违宪的立法否决”依 Constitution Annotated 和备考通说；最高法院没有专门针对这种形式作出判决。", "口袋否决：会期之间或会期之内的休会能否构成口袋否决，实践中仍有争议。正文只写了 The Pocket Veto Case 和 Wright v. United States 两案的结论。", "“多数州的宪法有自己的言论或辩论条款”依据 Tenney 判决中的统计；州法院程序中州议员“通常是绝对豁免”是概括说法。本章没有加州内容（旧笔记也没有），没有写加州宪法的相应规定。", "Trump v. Slaughter、Trump v. Cook（均为 2026 年 6 月 29 日）和 Learning Resources v. Trump（2026 年 2 月）依 LII 上的判决提要写成。Cook 是就中止申请作出的裁定，不是终局判决；职责有限的下级官员（Morrison v. Olson）和第一条法院法官的免职保护仍然未决，日后如有新判决，E.4 的阶梯图和相关段落需要更新。", "弹劾定罪后取消任职资格“简单多数即可”是参议院的惯例，宪法没有明文规定。", "（非法律内容）收尾阶段检查工具正在被修改：有一次运行多出 26 条“小标题要带英文名”的提示，重新运行后消失。本文件按任务指定的命令（不带 --english）检查通过；小标题没有加英文名，正文也没有规则框以外的英文规则句，因为现行 AUTHORING.md 规定小标题不带英文，content/ENGLISH.md 尚不存在。"]}, "conlaw/G-2": {"chars": 12927, "diagrams": 10, "examples": 16, "check_passed": true, "corrections": ["默示优先适用的分类：旧笔记把“冲突优先适用”等同于“无法同时遵守”，又把“障碍优先适用”列为与之并列的第三类。按最高法院的分类（Arizona v. United States、Geier 等），冲突优先适用包括“无法同时遵守”和“妨碍联邦法目的（障碍）”两种形态，正文和类型图已按此重排。", "州与外国的协定：旧笔记称“一律需要国会同意，宪法条文严格适用，无例外”。最高法院从未裁判限缩解释是否适用于州与外国的协定，持“一切约定都要同意”之说的只有 Holmes v. Jennison（1840）中四位大法官的非多数意见；下级法院、行政部门和《对外关系法重述》倾向于适用同一标准，实践中各州与外国地方政府签署的不具拘束力的备忘录并不报国会同意。正文改为说明此点未有定论、MBE 按条文作答（有拘束力的协定需要同意），并补上第一条第十款第一项对条约、同盟、邦联的绝对禁止。", "明示优先适用的例题：旧笔记写“甲州另行立法，处罚使用伪造社保卡应聘的求职者本人”，只得出“未被明示取代”。专门针对无证移民求职另设罪名的州法，按 Arizona v. United States 会因障碍优先适用而无效，原例容易误导。已按 Kansas v. Garcia 的事实改为“依普遍适用的身份盗用罪起诉在州预扣税表上冒用社会安全号码的新雇员”，给出四项完整分析，并另设 Arizona 例题对照。", "刷题要点把 IRCA 的明示排除条款写成“仅限 I-9 表格或雇主罚则”，混淆了两个条文：排除条款是 8 U.S.C. § 1324a(h)(2)（只涉及处罚雇主的州法，执照类处罚除外），I-9 表的规定是 § 1324a(b)(5) 的用途限制。正文已分开写（两条均已核对 LII 原文）。", "后法优先的范围：刷题要点称行政协定“永远低于”联邦制定法、州法院“绝对禁止”等绝对化表述，正文改为规则式表述；后法优先只适用于联邦制定法与条约之间，行政法规、行政协定与联邦制定法冲突时让位。", "反对优先适用的推定：旧笔记写成普遍适用、只有国会明确表示才推翻。正文补上限制：解释明示条款时最高法院近年不再援引（Puerto Rico v. Franklin California Tax-Free Trust，2016）；联邦历来主导的领域不作推定（United States v. Locke）；两法确实冲突时推定不能使州法胜出。", "术语：刷题要点的“合理基础审查”按术语表统一为“合理依据审查”；“目的受挫/直接冲突”等说法统一为“障碍优先适用/无法同时遵守”。"], "additions": ["G.3 最高条款的前提：最高条款只是裁判规则、不授予立法权，优先适用要求联邦法有效且规制私人行为（Murphy v. NCAA）；“州法”包括州宪法、州普通法和地方法规（Hillsborough County）；州官员受最高法院宪法解释约束（Cooper v. Aaron）。", "具有优先效力的法源清单和位阶图：行政法规与制定法同效（Fidelity Federal v. de la Cuesta）、经国会同意的州际协定；执法重点、建议性文件和没有法律效力的机构声明不能排除州法（Kansas v. Garcia、Wyeth v. Levine）。", "明示优先适用：条文限定语决定边界，8 U.S.C. § 1324a(h)(2) 的执照例外与 Chamber of Commerce v. Whiting；保留条款（saving clause）不排除冲突优先适用（Geier）。", "Kansas v. Garcia 与 Arizona v. United States 的对照例题（普遍适用的反欺诈法与专门处罚无证移民打工的州罪名）。", "领域优先适用：两种情形的出处（Rice）、外国人登记领域（Arizona）、领域边界按联邦法内容划定（PG&E：核安全与经济规制之分）、法院不轻易认定（Hillsborough、Garcia）。", "无法同时遵守的判断标准：当事人依联邦法能否自行做到州法的要求（Wyeth v. Levine 与 PLIVA v. Mensing 的对比）。", "障碍优先适用的出处（Hines v. Davidowitz）及其限制：必须以联邦法文字和结构体现的目的为依据。", "最低标准、上限与联邦许可三种情形及对应的图：Florida Lime（最低标准）、Geier 与 Williamson v. Mazda 的区别（保留选择是否为重要目的）、Douglas v. Seacoast Products（联邦许可；州仍可施加不歧视的合理管理措施）。", "州普通法请求被排除的理由（Riegel v. Medtronic、Geier），并写了气囊案例题。", "州法院不得对联邦羁押签发人身保护令（Tarble's Case）、联邦法院审查州羁押须先穷尽州救济（28 U.S.C. § 2254），配方向图和例题；联邦政府起诉州不受主权豁免限制。", "主张优先适用的方式：通常是抗辩；禁令之诉的依据是衡平权力，最高条款不提供诉因（Armstrong v. Exceptional Child Center）。", "与相邻规则的分工表：在旧笔记三组对比之外增加政府间豁免、充分信任与尊重条款、契约条款。", "与民诉的衔接：适当诉答起诉状规则、完全优先适用（LMRA § 301、ERISA，Caterpillar v. Williams）、移送只能由被告提出（28 U.S.C. § 1441(a)）。", "新增易错点“内容一致的州法”（领域优先适用与“不同于或多于联邦要求”型明示条款的区别）、“用契约条款审查联邦法”；新增与中国法的对照。", "新例题：联邦推荐名单上的取暖器（最高条款、充分信任与尊重、正当程序三项主张）、联邦渔船许可与州的居民限制（含公司能否援引各条款的对照图、Roth 的财产利益）。", "G.4 协定条款：Virginia v. Tennessee 的标准和判决中的例子；U.S. Steel v. Multistate Tax Commission 的三项考虑因素和不起决定作用的因素；互惠立法不构成协定的标志（Northeast Bancorp）。", "州界协定的区分（勘定既有界线与割让重要土地）；铁路延伸立法不在协定条款之内（St. Louis & San Francisco Ry. v. James）。", "国会同意的时间与方式：事先或事后、明示或默示（Virginia v. Tennessee 中的默示同意）、概括同意一类协定（4 U.S.C. § 112）、可附条件。", "国会同意的效力：协定成为联邦法的条件（Cuyler v. Adams）；缔约州不得单方废改、州法院无最终解释权（West Virginia ex rel. Dyer v. Sims）；最高法院原审管辖；协定的合同性质；单方退出（New York v. New Jersey，2023）；协定机构不当然享有主权豁免（Hess v. PATH）。", "G.4 新增判断流程图、需要与不需要同意的对照图、协定生命周期时间线；新增多州税务委员会、协定与缔约州法律冲突两个例题；新增易错点“不需要国会同意不等于合宪”。"], "unverified": ["州与外国政府的协定：正文写“MBE 按条文作答，有拘束力的协定需要国会同意”，这是沿用旧笔记和刷题要点的备考通说。最高法院对此没有裁判，NCBE 的实际立场无法核实。", "“两州共同经营普通交通设施不需要国会同意”：旧笔记和刷题要点的说法，属于功能标准的推论，没有找到最高法院的直接判例（只查到 St. Louis & S.F. Ry. v. James 关于铁路延伸立法）。实践中跨州港务、桥梁机构的协定大多报国会同意，正文已加限定语，建议复核是否保留在“不需要同意”一栏。", "“两州联合设卡对过境货车收费，任何一州都无权单独征收”：沿用旧笔记例题，依据是歧视州际商业的一般规则，没有找到直接判例。", "Kalo Brick（联邦机构批准停运）归入障碍优先适用：判决既说州法之诉与联邦法的目的冲突，也强调 ICC 对停运的权限“专属而完全”，也可读作领域优先适用。归类沿用旧笔记。该案事实是损害赔偿之诉，“州法院命令继续运营”是旧笔记的假设事实。", "Franklin（2016）“解释明示条款不适用推定”的射程：最高法院早先的判例曾对明示条款适用推定，下级法院对 Franklin 的适用范围有分歧。正文写的是“最高法院近年不再援引”。", "“行政协定与联邦制定法冲突时让位，不论先后”：备考通说，没有最高法院直接判例，须与 D.2 的写法保持一致。", "以下按通说写、未查原文：公司不是第四条特权与豁免条款和第十四修正案特权或豁免条款意义上的“公民”；契约条款只约束州，联邦法损害合同按第五修正案正当程序的合理依据审查；联邦政府起诉州不受州主权豁免限制；行政协定优先于州法。", "中国法对照一段按《立法法》的一般规则概括（下位法不得抵触上位法、由有权机关改变或撤销、法院选择适用上位法），没有引条文号，未核对现行条文。", "例题事实：取暖器推荐名单例题是根据刷题要点“联邦推荐名单”一条自拟的，未见原题；气囊例题对联邦机动车安全标准 208 的描述作了简化（实际是要求部分车辆配备被动约束装置并允许厂商选择种类）。", "译名：障碍优先适用（obstacle preemption）、保留条款（saving clause）、互惠立法（reciprocal legislation）、原研药/仿制药不在术语表中，是自拟译名。“完全优先适用”“适当诉答起诉状规则”已与 civpro 术语表和 civpro/A-1.md 现用译法对齐。", "本单元旧笔记没有加州内容，宪法科按一般规则作答，未设加州提示框。", "（非法律内容）篇幅：成稿约为旧笔记的 5.5 倍、旧笔记加刷题要点合计的 2.6 倍，超出 1.2 到 1.8 倍的一般幅度。原因是旧笔记本节只有约两千字而刷题要点有九条，且补了判例依据。如需压缩，可以先删“主张优先适用的方式”和药品标签两案。"]}, "conlaw/J-1": {"chars": 31297, "diagrams": 21, "examples": 35, "check_passed": true, "corrections": ["Lawrence 与 Cruzan 的定性：练习题把两案列为适用严格审查的隐私权基本权利。Lawrence 没有宣布基本权利，也没有使用严格审查；Cruzan 承认的是拒绝治疗的自由利益，与州利益相权衡（州可以要求清楚且令人信服的证据）。成稿另设“身体自由与拒绝治疗”，把它们写成受保护但不适用严格审查的自由利益。", "Goss v. Lopez：练习题把 10 天以内的停学归入“事前简要通知加事后正式听证”。Goss 只要求非正式的告知和说明机会（通常在停学之前，学生有危险时事后尽快补行），没有要求事后再举行正式听证。成稿在听证时间的分档图、学校处分表和易错点里分别改正。", "公立学校体罚：练习题把 Ingraham 归入“仅需事后及时听证”。Ingraham 既不要求事前也不要求事后的行政听证，依靠的是州侵权法和刑法上的事后救济。成稿归入“不要求行政听证”一档。", "无薪停职：旧笔记和练习题把“无薪停职只需通知加及时的事后听证”写成无条件的规则。Gilbert v. Homar 限于雇员已被独立机关逮捕并正式指控重罪、停职有客观根据的情形，法院仍按 Mathews 权衡，没有宣布无薪停职一律不需要事前程序。成稿改写并加了一条易错点。", "Haig v. Agee 与 Regan v. Wald：练习题说两案都是国务院限制护照前往特定国家。Haig 是以危害国家安全为由吊销护照，Regan 是财政部限制与赴古巴旅行有关的交易；拒绝签发前往特定国家护照的是 Zemel v. Rusk。成稿分别写明，并补充出国旅行自由受第五修正案保护（Kent v. Dulles）但只服从合理规制。", "Mackey v. Montrym：练习题写成“吊销酒驾驾照”。该案是驾驶人拒绝酒精呼气测试后驾照被暂扣 90 天，事后立即给予听证；扣押危险食品的判例是 North American Cold Storage Co. v. Chicago。", "条款依据：旧笔记和练习题把 Zablocki 及居住期限判例一概当作实质正当程序判例。Zablocki、Shapiro、Memorial Hospital、Dunn、Zobel 都依平等保护条款判决，Saenz 依第十四修正案特权或豁免条款；Moore 是相对多数意见，没有明言严格审查。成稿写明各案的条款依据，同时保留“审查标准和结论相同”的做题提示。", "投票与学费的居住期限：练习题把“1 年违宪、50 天以内合宪”都挂在 Dunn 名下。Dunn 判 1 年违宪并称 30 天足够，维持 50 天的是 Marston v. Lewis；学费方面 Starns 维持 1 年的期限，Vlandis 否定的是把学生永久推定为非居民。", "保护对象：旧笔记称外国人和公司同样可以主张保护，没有限制。成稿补正两点：在边境申请首次入境的外国人只享有国会立法给予的程序（DHS v. Thuraissigiam）；州不是第五修正案正当程序条款意义上的“人”（South Carolina v. Katzenbach）。", "学校惩戒与实质正当程序：练习题把“极端失当的惩戒违反实质正当程序”写成确定的规则。Ingraham 明确没有回答过重体罚是否违反实质正当程序，震惊良知标准用于学校惩戒出自联邦上诉法院。成稿如实说明，并把第八修正案、褫夺公权法案、特权或豁免条款不适用的理由分别写出。", "“三类核心基本权利”：旧笔记把选举权、州际迁徙权与隐私权并列为实质正当程序的核心权利，没有说明前两者实际多依平等保护条款或特权或豁免条款主张；Troxel 的相对多数意见也没有指明审查标准。成稿在基本权利图和正文里分别注明。", "严格审查的措辞：练习题只说“narrowly tailored 加 substantial”是错项，容易让人误以为 narrowly tailored 不是严格审查用语。成稿写明“为迫切的利益而精确剪裁”同样是严格审查的表述，判断依据是利益的等级和举证责任。", "任意的个别对待：旧笔记把“政府违背自己设定的标准、任意区别对待处境相同的人”放在实质正当程序的合理依据审查之下，没有说明依据。这一规则（class of one）出自平等保护条款（Village of Willowbrook v. Olech），成稿标明。", "溯及既往的刑事法律：练习题列举的类型不全且表述含混。成稿按 Calder v. Bull 和 Beazell v. Ohio 的表述列出：事后入罪、事后加重刑罚、事后取消行为时可以主张的抗辩、事后降低定罪所需的证据。", "术语统一：旧笔记的“清楚且有说服力的证据”“随意解雇”“合理基础审查”等，按术语表统一为“清楚且令人信服的证据”“任意雇佣”“合理依据审查”。"], "additions": ["章首：两个条款的文字和适用对象（含州立机构、地方政府），“person”的范围，纳入原则与反向纳入（Bolling v. Sharpe）的指引，实质问题与程序问题的区分及例题，五步分析顺序，全章总图和“适用哪一个条款”的流程图。", "J.1 审查框架：两档审查对比表；基本权利四组的树图和各项权利的判例（Loving、Obergefell、Skinner、Griswold、Eisenstadt、Carey、Meyer、Pierce、Troxel、Stanley、Santosky、Moore）；不属于基本权利的利益清单（Rodriguez、Lindsey、Dandridge、Dobbs、Glucksberg、Belle Terre、Muñoz）和“相邻权利”对比表。", "新权利的认定：Glucksberg 检验的三个要素（谨慎描述、深植于历史和传统、有序自由所隐含）及其与 Obergefell、Dobbs、Muñoz 的关系；外籍配偶签证例题。", "实质性干预的门槛：Zablocki 的判断标准和替代手段，Califano v. Jobst（附带负担），Turner v. Safley（监狱内的宽松标准与结婚限制）。", "父母权利与家庭：Troxel 例题（对称职父母的决定须给予特别重视），Rodriguez 学区经费例题，服刑父母亲权例题。", "Dobbs 之后的规则：合理依据审查和很强的合宪推定，判决列举的正当利益，“不当负担”标准不再适用，判决不及于其他先例。", "不适用严格审查的自由利益：Lawrence、Cruzan、Jacobson、Washington v. Harper、Foucha、Hendricks、Youngberg。", "州际迁徙权：Saenz 的三项内容图；居住期限要求效力表（Shapiro、Saenz、Memorial Hospital、Dunn、Marston、Starns、Vlandis、Sosna、Zobel）；真实居住要求（Martinez v. Bynum）、持续居住要求（McCarthy）、Hooper 与 Soto-Lopez；出国旅行（Kent、Haig、Zemel、Regan、Aznavorian）。", "行政人员的个别行为：震惊良知标准（Rochin、County of Sacramento v. Lewis）及其在不同场合的要求；Graham v. Connor 的“特定条款优先”规则和三条款分工图；审前羁押者的客观不合理标准（Kingsley）。", "政府的保护义务：DeShaney、Collins v. Harker Heights，以及羁押关系和政府制造危险两种例外。", "J.1(a)：合理依据审查的四个特点（Beach Communications、Lee Optical）；Lochner 时代到 Ferguson v. Skrupa 的时间线；“不成立的几种主张”清单；治安权；Carlton 案的真实时间线和法院的三点理由，PBGC v. R.A. Gray；涉及溯及既往的四个条款对比表。", "政府败诉的情形与相邻规则：Moreno、Cleburne、Olech；惩罚性赔偿的三项指标（BMW v. Gore）；Lingle（“实质促进”不是征收标准）；模糊无效的指引。", "J.2 适用范围：个别决定与普遍规则的区分（Londoner、Bi-Metallic）及例题。", "财产利益：Roth、Perry v. Sindermann、Castle Rock；“应当”与“可以”的判断方法；州法不能用简略程序缩小宪法要求（Loudermill）；事实上的任期保障；没有财产利益不等于政府可以出于任何理由决定（第一修正案的限制）。", "自由利益：树图；服刑人员（Vitek、Sandin、Wilkinson、Wolff）、假释（Greenholtz、Allen、Morrissey）；“污名加其他损害”的四项条件（Paul v. Davis、Bishop v. Wood、Codd v. Velger）和洗清名誉的听证及例题。", "剥夺：过失（Daniels）、随机且未经授权的行为与事后救济（Parratt、Hudson）、既定制度造成的损失（Logan）及流程图，枕头例题。", "通知与裁决者：Mullane、Mennonite、Dusenbery、Jones v. Flowers；中立裁决者（Tumey、Ward、Gibson v. Berryhill、Withrow、Caperton）及镇长兼任法官例题。", "Mathews 权衡的补充：事实没有争议时不要求听证（Dixon v. Love、Connecticut DPS v. Doe）；举证责任与救济（Carey v. Piphus 的名义赔偿）；州法程序与宪法最低要求的关系。", "J.3：听证时间五档图；Goldberg 与 Mathews 对比表及 Goldberg 听证的六项内容；Loudermill 时间线、“初步把关”的性质和带薪停职；学校处分表（Goss、Horowitz、Ingraham）；执照（Bell v. Burson、Greene、Willner、Perales、Mackey、Barry v. Barchi）；紧急情形三项条件（North American Cold Storage、FDIC v. Mallen）。", "债权人临时救济与没收：Sniadach、Fuentes、Mitchell、Doehr、James Daniel Good、Calero-Toledo 对比表；公用事业停供（Memphis Light）。", "终止亲权与民事收治：Stanley、Lassiter、Turner v. Rogers、M.L.B.、Boddie、Kras、Rivera v. Minnich；Addington、Vitek、Parham、Jones v. United States；三档证明标准图（Winship、驱逐出境）。", "敌方战斗人员：Hamdi 的具体要求（可采传闻证据、可反驳的推定、“有一些证据”不够）；Milligan、Boumediene、Reid v. Covert 对比表。", "加州与中国法：Hill v. NCAA 的三项要件和抗辩；People v. Ramirez 的尊严利益因素；Skelly v. State Personnel Board 的解雇前程序；新增“与中国法的对照”框（行政处罚法的告知、陈述申辩和听证，行政诉讼法的违反法定程序）。", "易错点 17 条，覆盖练习题的全部判断点：严格审查的措辞、把给付当作基本权利、Dobbs 的范围、听证与限制理由的区分、学校惩戒与第八修正案、合理依据审查的举证责任、溯及既往、回避审理、需要与权利、名誉与解雇、执照与竞争、州法程序、证明标准、事后听证能否补救、短期停学、无薪停职等。"], "unverified": ["加州部分全部无法核对原文（加州法院和 leginfo 打不开），按通说写成：Cal. Const. art. I, § 1 的隐私权系 1972 年经选民投票加入、可对私人主张；Hill v. National Collegiate Athletic Assn. 的三项要件和抗辩的措辞；art. I, § 1.1（2022 年修宪）的条文表述；art. I, § 7 与 People v. Ramirez 的第四项“尊严利益”因素，以及其后判例要求主张者仍须有法律赋予的利益；Skelly v. State Personnel Board 的解雇前程序要求。", "中国法对照：《行政处罚法》关于告知、陈述申辩和听证范围的表述，以及《行政诉讼法》以违反法定程序为由撤销行政行为，未对照现行条文逐字核对。", "出自联邦上诉法院而非最高法院的规则：过重的学校惩戒按震惊良知标准认定违反实质正当程序；DeShaney 之外的“政府制造危险”例外；机关未遵守州法规定的程序不当然违反正当程序条款。成稿已用“联邦上诉法院多数认为”“一般认为”等措辞标明。", "申请人的财产利益：符合客观条件即应发照的申请人享有财产利益，最高法院没有直接裁判过；成稿写“MBE 按上述区分作答”是依据旧笔记和练习题的答案，需要对照题库确认。", "“污名加其他损害”的四项条件是对 Paul v. Davis、Bishop v. Wood、Codd v. Velger 的归纳，其中“指控与法律地位的改变同时发生”的表述参照了下级法院的通行说法。", "Ex parte Milligan 在 LII 上没有可用的全文，只通过 Hamdi 判决中的描述间接核对；Starns v. Malkerson 是不附意见的维持判决，只通过 Vlandis v. Kline 中的描述核对。", "几处对判例地位的概括需要复核：MBE 把 Moore v. City of East Cleveland 的“仔细审查”归入严格审查；Obergefell 之后主张新的基本权利以 Glucksberg 检验为准；涉及维持基本生活所必需的给付时居住期限要求“通常违宪”。", "沿用旧笔记和练习题的假设案例结论（没有对应的最高法院判例）：定罪后自动吊销行医执照合宪；仅凭匿名宣誓书吊销药剂师执照违宪；针对流动餐车的敌意立法违宪；美甲店通风条例和房东合规成本条例合宪；学校禁闭处分以实质正当程序为最有力的依据；服刑父母一律终止亲权的州法“很可能违宪”；海外被俘美国公民案的程序违宪。", "例题中的事实细节为教学而简化：Troxel 例题的探视安排、Moore 例题的“家庭”定义和 500 美元罚款（后者沿用旧笔记）、Ward 例题的“近一半”收入比例。", "说明：本文件按任务给定的命令（不带 --english）检查通过。英文只写了四个规则框的法律规则句和术语首现时的英文；严格英文模式要求的正文英文规则句、四级小标题英文名、图表内英文尚未补，留待全书补英文的步骤处理。"]}, "conlaw/M-1": {"chars": 34385, "diagrams": 24, "examples": 44, "check_passed": true, "corrections": ["M.1 市政工程的本地雇用要求：旧笔记说它“仍受第四条审查且违宪”。*Camden* 只认定第四条特权与豁免条款适用并把案件发回，是否违宪取决于市政府能否证明实质理由。例题改为：市政府只提出“把岗位留给本地人”这一理由时才无效。", "M.1 州立医院排斥外州医生：旧笔记把它当作政府雇用问题并直接说违宪。*Camden* 指出公职与私人部门的就业性质不同，没有认定政府职位属于基本特权。例题改为“在州立医院行医的资格”，正文另加一段说明政府职位问题未决，相关易错点同步修改。", "M.3 旧笔记说充分信任与尊重条款“只处理州与州之间”。补正：联邦法院依 `28 U.S.C. § 1738` 负同样的义务；联邦法院判决的效力由联邦普通法决定（*Taylor v. Sturgell*、*Semtek*），州法院同样必须承认。", "M.4 旧笔记的易混点说契约条款的选项出现“严格限定”（narrowly tailored）就应排除。改为：最高法院的表述是“以适当且合理的方式促进重大且正当的公共目的”（*Sveen v. Melin*），“合理并精确剪裁”是部分备考资料的概括，不能据此排除选项；明显错误的是合理依据审查和严格审查的表述。", "M.4 旧笔记把私人合同的检验写成三步，*Sveen* 合并为两步，正文说明两种说法内容相同。旧笔记“四种不算实质损害的情形”补为五种，加上“合同对该事项本来没有约定”（*General Motors v. Romein*）。", "M.5 旧笔记说褫夺公权法案“与时间先后无关”。补正：对象通常以过去的行为或固定的身份确定；任何人改变今后的行为就能避免不利后果的，不是褫夺公权法案（*Selective Service System v. Minnesota PIRG*）。", "M.1 旧笔记的“休闲猎鹿 10 倍”是假设数字。*Baldwin* 的实际数字是 7.5 倍和 25 倍，正文分别写明；10 倍只保留在假设例题里。", "M.3 刷题要点里的跨州污染案没有交代 A 州为什么能在 B 州法院被诉。依 *Franchise Tax Board v. Hyatt*（2019），州未经同意不得在他州法院被私人起诉，例题补上“A 州同意应诉”这一前提。"], "additions": ["章首：各条款适用范围对照表（出处、约束对象、可以主张的人、审查方式）、按事实选择条款的分析顺序、“事后改变法律后果的立法”条款选择流程图。", "M.1：平等税负（*Austin v. New Hampshire*、*Ward v. Maryland*）；医疗服务（*Doe v. Bolton*）；查阅州政府记录不属基本特权（*McBurney v. Young*）；律师执业（*Piper*）；公民与居民可以互换、阿拉斯加优先雇用法（*Hicklin*）；实际效果上的歧视（*Hillside Dairy*）；合理分担成本的差别收费；政府职位问题未决；四类原告各自的依据图；与休眠商业条款的对照表及国会授权问题。", "M.2：*Slaughter-House Cases* 的背景和美国公民身份权利清单；*Colgate v. Harvey* 与 *Madden v. Kentucky*；《权利法案》经正当程序条款纳入；*Saenz* 的三个组成部分及各自的依据；*Edwards v. California*；*Memorial Hospital*、*Dunn*（30 天）、*Marston*（50 天）、*Zobel*、*Martinez v. Bynum*、*McCarthy*、*Vlandis*；“可以带走的利益”对离婚和学费期限的解释；国会不得授权州违反第十四修正案（*Saenz*）；两个条款的对照表。", "M.3：`28 U.S.C. § 1738`；联邦判决的效力（*Taylor v. Sturgell*、*Semtek*）；缺席判决和合意判决；在他州执行的方式；*Fauntleroy v. Lum*；*Baker v. General Motors*（没有公共政策例外、执行方式不随判决转移）；对管辖权的附带攻击（*Baldwin v. Iowa State Traveling Men's Association*、*Durfee v. Duke*）；几类裁判效力表（税款判决 *Milwaukee County*、刑罚性质的判决 *Huntington v. Attrill*、衡平法裁判、离婚 *Williams* 两案、*Sherrer*、*Estin*、`§ 1738A`、`§ 1738B`、`§ 1738C`、他州土地、外国判决）；他州法律（*Pacific Employers*、*Allstate v. Hague*、*Sun Oil v. Wortman*、*Hughes v. Fetter*、*Hyatt* 2016）；与中国法的对照。", "M.4：三道适用门槛和“法律”的范围（*New Orleans Waterworks*：不包括法院判决和行政官员的个别行为）；*Blaisdell* 的五点；主要判例表（*Allied Structural Steel*、*Energy Reserves*、*Exxon v. Eagerton*、*Keystone*、*Sveen*、*U.S. Trust*）；*Sveen* 的三项考虑因素；手段方面的考虑因素；三种审查标准的宽严梯度图；“必要”与“合理”的含义；制定法推定不成立合同（*National Railroad Passenger Corp.*、*Dodge*）；违约与损害合同义务的区别（*Hays v. Port of Seattle*）；保留权力原则（*Stone v. Mississippi*、*West River Bridge*）；联邦立法依正当程序审查（*PBGC v. R.A. Gray*）；未来合同（*Ogden v. Saunders*）；法院判决（*Tidal Oil*）。", "M.5：两项禁止的对照表；褫夺公权法案的三个要件和判断惩罚的三个标准（*Nixon v. Administrator of General Services*、*Cummings*、*Garland*、*Brown*、*Lovett*、*Selective Service*、*Flemming v. Nestor*）；*Calder v. Bull* 四种类型的树图；取消抗辩（*Collins v. Youngblood*）；*Carmell v. Texas* 的事实和它与普通证据规则的区别；以行为时为基准（*Weaver*）；刑罚加重的各种形式（*Lindsey*、*Weaver*、*Lynce*、*Peugh*、*Morales*、*Garner*）；不在禁止之列的法律（*Carlton*、*Galvan*、*Hendricks*、*Smith v. Doe* 的意图与效果检验、*Hopt*、*Dobbert*、*Hawker*、*Gryger*、持续行为）；追诉时效（*Stogner*）及时间线；法院的解释（*Bouie*、*Rogers*）；与中国法的对照。", "M.5 联邦雇员豁免的限度（新增例题“下班后的邮政雇员”）：*Johnson v. Maryland* 自己说明，执行职务时仍须遵守只附带影响履职方式的一般规则，例如路口转弯的交通规则；联邦雇员工资的州所得税（`4 U.S.C. § 111`）；承包商的不歧视州税（*Washington v. United States*）；不得歧视联邦及其承包商（*United States v. Washington*，2022）。", "M.6：*Perry v. Sindermann*、*Speiser v. Randall*；原则的三点含义和三项界限（*AOSI* 2020、*Rumsfeld v. FAIR*、*Regan v. Taxation With Representation*）；两类资助条件（*Rust*、*FCC v. League of Women Voters*、*AOSI* 2013、*Velazquez*）及附属机构这条出路；资助条件分析流程图和关系图；各领域一览表；对州拨款的条件（*Dole*、*NFIB*）；开发许可的条件（*Koontz*、*Sheetz*）。", "本轮在 Cornell LII 上补读了判决原文并据此核对的判例：*Johnson v. Maryland*、*United States v. Washington*（2022）、*Washington v. United States*（1983）、*Carmell*、*Collins*、*Weaver*、*Lindsey*、*Lynce*、*Peugh*、*Morales*、*Garner*、*Galvan*、*Hendricks*、*Hopt*、*Dobbert*、*Hawker*、*Gryger*、*Dole*、*NFIB*、*Taylor v. Sturgell*、*Semtek*、*New Orleans Waterworks*、*Exxon v. Eagerton*、*Keystone*、*Romein*、*Hyatt*（2016）、*Hughes v. Fetter*、*Sun Oil*、*Flemming*、*Hillside Dairy*、*Pacific Employers*、*Austin*、*Doe v. Bolton*、*Huntington v. Attrill*，以及 `4 U.S.C. § 111`。"], "unverified": ["国会能否授权州违反第四条特权与豁免条款：正文和两张对照表写的是“通说认为不能，最高法院没有直接判例”。只有第十四修正案一侧有 *Saenz* 明确支持。", "在州或市政府任职是否属于第四条的基本特权：*Camden* 没有决定，正文按“未认定”处理；下级法院的做法没有查。", "“州立大学对外州学生收取较高学费，一般认为有实质理由”：第四条之下没有最高法院的直接判例，依 *Vlandis v. Kline*（正当程序语境）和通说写成。", "契约条款的“法律”包括具有立法效力的行政规章：*New Orleans Waterworks* 的表述（州赋予法律效力的任何立法，不论来源）可以支持，但没有找到最高法院专门针对行政规章的判决。", "M.4(a) 易错点对备考资料“reasonably and narrowly tailored”这一说法的处理，是对考试用语的判断；NCBE 题目的实际措辞无法核对。", "他州金钱判决在执行地“起诉或者依执行地的法律登记”：各州的《统一外州判决执行法》和加州的 Sister State Money Judgments Act（Cal. Code Civ. Proc. § 1710.10 以下）在本环境无法查证，按通说写成。", "两处“与中国法的对照”凭通行理解写成，没有查法条原文：《民事诉讼法》的委托执行和承认外国法院判决、内地与港澳判决安排中的公共利益例外、《刑法》第三条和第十二条、《立法法》的不溯及既往原则。", "以下判例只依 LII 的宪法注释写成，没有读判决全文：*Paul v. Virginia*、*Slaughter-House Cases*、*Colgate v. Harvey*、*Madden v. Kentucky*、*Cummings v. Missouri*、*Ex parte Garland*、*Fletcher v. Peck*、*Dartmouth College v. Woodward*。*Franchise Tax Board v. Hyatt*（2019）依姊妹章节 A-1 的表述。", "例题里的部分数字是假设的，不是判例事实：休闲猎鹿费 10 倍、污染案的 500 万美元和 10 万美元上限、大桥债券和化工厂例题的年限。判例的实际数字（*Baldwin* 的 7.5 倍和 25 倍、*Toomer* 的 25 美元和 2,500 美元、*Camden* 的 40%、*Allied* 的约 18.5 万美元）已在正文写明。", "本章没有写 `:::ca`：旧笔记没有加州内容，本章各条款都是联邦宪法问题。加州宪法有平行条款（记忆中是 Cal. Const. art. I, § 9，禁止褫夺公权法案、溯及既往的刑事法律和损害契约义务的法律），条文和加州判例无法在本环境查证，没有写入。", "检查命令不带 `--english` 时通过。带 `--english` 时还有缺英文的报错（小标题英文名、正文英文规则句、图表和易错点里的英文、英文字母占比 21%），属于后面“全书补英文”那一步，本次没有做。"]}, "conlaw/O-2": {"chars": 35873, "diagrams": 22, "examples": 55, "check_passed": true, "corrections": ["无线广播的规制理由：旧笔记把“频谱稀缺、直接进入家庭、儿童容易接触”并列为限制不雅内容的理由。已分开写：频谱稀缺支持的是许可制和公平原则（Red Lion）；限定不雅内容播出时段的依据是广播渗入家庭、儿童极易接触（Pacifica）。同章第 1 部分 /home/user/mbe/bar-study-notes/content/conlaw/O-1.md 第 690 行仍是“因为频谱稀缺、直接进入家庭”的并列说法，不在本单元范围内，未改动，建议统一。", "Brandenburg标准的三项：旧笔记把“言论鼓吹使用武力或违法”列为第一项要件。已改为意图、即将发生、很可能发生三项，并写明意图须达到特定故意（Counterman 的说明）。", "Miller标准第三项：旧笔记和刷题要点称“全国标准”。已改为合理人标准（Pope v. Illinois），“全国标准”只作为常见叫法提及；并补充前两项的社区标准不要求划定具体地域，也不要求全国统一。", "Zauderer 的披露内容：刷题要点写成“律师费自担”。该案要求披露的是败诉时当事人仍可能负担诉讼费用，已改，并据此写了例题。", "Kennedy v. Bremerton：旧笔记写教练“在球场边”祈祷，已改为赛后在球场中央独自祈祷。", "术语按术语表统一：recklessness 由“轻率”改为“鲁莽”（“对真假的轻率漠视”只用于实际恶意）；matter of public concern 由“公共事务”改为“公共关切事项”；Central Hudson 的 substantial interest 统一为“实质的政府利益”，与中度审查的“重大利益”分开；刷题要点把 Central Hudson 的手段要求写成“狭义剪裁”，已改为“合理契合”。", "过于绝对的说法：刷题要点称合法商品广告的全面禁令“必死”“几乎一律违宪”，已改为“通常通不过第三项”并写明理由；称 Tornillo 适用“严格审查”，判决没有这样表述，正文只写判决理由（编辑判断、刊登义务由内容触发）。", "Rubin v. Coors：联邦法规对葡萄酒和烈酒是“要求”标注酒精度，不只是允许；啤酒广告只在多数州可以提及酒精度。正文已按判决原文写。", "写法上的调整：人物“老张”“老李”改为甲、乙；删去“最常考”“铁律”“秒认”等说法。"], "additions": ["本单元开头：按内容划分的言论类别树和三条共同规则（类别封闭，Stevens、Brown、Alvarez；类别之内禁止观点歧视；法律须限定在类别之内）。旧图解里的诽谤和真实信息要点改写为提示框，并补上 Sullivan、Gertz、Dun & Bradstreet、Hepps、Hustler。", "O.5：Chaplinsky 的案情和此后未再维持定罪的情况；听者是警察时的标准（Houston v. Hill）；Gooding、Lewis、Hill 三个过宽判例；R.A.V. 的案情和四种允许的类别内区分；Virginia v. Black、Wisconsin v. Mitchell；仇恨言论不是独立类别（Matal、Snyder）；加州 Penal Code § 415 提示框；分析顺序流程图；新例题“对执勤警察说粗话”“因种族挑选被害人”。", "O.6：标准的演变（Schenck、Whitney、Dennis、Yates 时间线）；Brandenburg 的案情；Hess、Claiborne Hardware；与构成犯罪组成部分的言论（Williams、Hansen）、向恐怖组织提供实质支持（Holder）、成员身份（Scales）的区别；处罚单纯鼓吹的法律表面违宪；新例题“读者模仿书中的情节”。", "O.7：Watts 的三项因素；Counterman 的案情、理由和主观状态阶梯图；Elonis；恐吓的定义；处罚威胁的立法（18 U.S.C. § 871、焚烧十字架的“初步证据”条款）；三类言论比较表增加主观状态一栏；新例题“只按客观标准定罪”“集会上焚烧十字架”；两个易错点；加州 Penal Code § 422 提示框。", "O.8：淫欲的定义（Brockett）、面向特殊群体的作品（Mishkin）、Miller 举的硬核示例、纯文字作品（Kaplan）、主观要件（Smith、Hamling）、自愿成年观众不是抗辩（Paris Adult Theatre）、兜售式宣传（Ginzburg）、Jenkins、Erznoznik；Stanley 的边界（Reidel、Orito、12 200-Ft. Reels）；淫秽、儿童色情与公共场所裸体禁令的比较表（Barnes、City of Erie）；新例题“含露骨段落的获奖小说”。", "O.9：Ferber 的三点理由、兜售与索取儿童色情（Williams）；Ginsberg、Butler、Erznoznik；Sable、Reno、Ashcroft v. ACLU、Playboy、American Library Association；Paxton 的具体内容；Stevens；五种媒介的比较表，以及 Red Lion、League of Women Voters、Turner、Tornillo、Moody v. NetChoice、TikTok v. Garland、Packingham、Ward；新例题“电脑生成的未成年人影像”“可能对未成年人有害的图片”“成人频道的时段限制”“报纸被迫刊登回应”“有线电视的必载规则”。", "O.10：商业言论保护的由来（Valentine、Virginia Pharmacy）和范围（Bolger 三因素、Fox）；保护较弱的理由；过宽原则只对纯商业言论的法律不适用（Bates、Fox）；涉及违法活动（Pittsburgh Press）、可能误导（R.M.J.、Peel）；各项要求的判例（Edenfield、Rubin、Greater New Orleans、Discovery Network、44 Liquormart、Lorillard、Thompson）；Sorrell 的说明；强制披露（Zauderer、NIFLA）；执业者招揽的界限（Ohralik、Primus、Shapero、Bates、Edenfield、Went For It）；过错要求表和审查标准比较表；新例题“附带健康知识的宣传册”“红肉广告的全面禁令”“胜诉才收费的律师广告”“病房里的当面招揽”。", "O.11：Tinker 的案情和观点歧视的迹象、Barnette；Fraser、Hazelwood、Morse 的案情与界限（含 Alito 协同意见的限定）；Mahanoy 的三项理由和学校仍可规制的情形；公立大学（Healy、Papish、Widmar、Rosenberger）；加州 Education Code 提示框；适用规则流程图；新例题“集会上的露骨助选演说”“支持大麻合法化的T恤”“校外针对同学的网上骚扰”“州立大学的学生报纸”。", "O.12：Perry、Umbehr；Garcetti 的案情、Givhan、Lane、学术言论的保留；Connick 的判断标准、San Diego v. Roe；Pickering 因素的补充（不实陈述、雇主的合理预测、Waters、Heffernan）和四个案件的结果比较表；因果关系（Mt. Healthy）；针对全体雇员的普遍规则（NTEU、《哈奇法》）；政治归属（Elrod、Branti、Rutan、O'Hare）和职位对照图；与正当程序、征收条款的比较表（Loudermill）；加州 Labor Code 提示框；新例题“应传票出庭作证”“议论州长遇刺的档案文员”“公开承认不执法的建筑检查员”“被移出轮候名单的拖车公司”。"], "unverified": ["加州法条无法联网核对原文，按通说写入，需复核：Cal. Penal Code § 415(3) 的现行措辞；Cal. Penal Code § 422 的要件（特定故意、明确无条件即时具体、持续恐惧、近亲属）；Cal. Educ. Code § 48907、§ 48950（含宗教学校例外）、§ 94367；Cal. Lab. Code § 1102.5（“披露是否属于职责在所不问”一句）和 §§ 1101–1102。Cal. Civ. Code §§ 1746–1746.5 已由 Brown 判决原文核对。", "“虚假商业广告不要求过错、州可以适用严格责任”沿用旧笔记和刷题要点的说法。最高法院判例支持虚假商业言论不受保护，但没有直接以严格责任为判决理由的判例，建议复核表述。", "正文未注出处、依通说写入的三点：淫欲的判断不以最敏感的人或儿童为准（出自 Pinkus v. United States）；在淫秽作品里插入一段有价值的文字不能使它受保护（出自 Kois v. Wisconsin）；Chaplinsky 之后最高法院未再依挑衅性言论维持定罪（学界通说）。", "Sorrell v. IMS Health 提到的“加强审查”与 Central Hudson检验的关系仍有争议。正文按“仍适用 Central Hudson检验”处理，依据是 Constitution Annotated 的综述及其引用的 City of Austin 判词，没有读 City of Austin 原文。", "Valentine v. Chrestensen 只依据 Constitution Annotated 的综述写入，没有读判决原文。其余引用的约 120 个判例和 18 U.S.C. §§ 871、875(c) 已对照 Cornell LII 的判决或法条原文。", "2025 年 7 月以后的最高法院判决没有逐一排查（LII 不便按主题检索最新判决）。如果 2025–2026 年度有涉及年龄核验、社交媒体平台、学生言论或政府雇员言论的新判决，需要补充。"]}, "conlaw/Q-1": {"chars": 24071, "diagrams": 14, "examples": 28, "check_passed": true, "corrections": ["术语：旧笔记把 Specific Intent 译作“特定意图”，按术语表改为“特定故意”；刷题要点把 Exacting Scrutiny 写成“严格/精确审查”，统一为“严密审查”，并写明它与严格审查的区别（不要求限制最少的手段，但须精确剪裁）。", "因成员身份处罚的要件：旧笔记正文列“四项”，刷题要点又称“三要件”，两处不一致。现写明第一项（团体从事非法活动或煽动即将发生的违法行为）是针对团体的前提，后三项（积极成员、明知、特定故意）针对个人，四项均由政府证明。", "例题和导入的位置：旧笔记把“环保组织被迫接纳反对者”这一强制接纳的例题放在“因成员身份处罚个人”标题下，现移回强制接纳；把“政府能否要求团体交出成员名单”的导入（看负担、找利益、核对范围，以及“只问总人数”）从 Q.1 移到 Q.2 的强制披露。", "“2026年4月规则更新”：旧笔记没有案名，表述容易被读成传票本身违宪。该案是 First Choice Women's Resource Centers, Inc. v. Davenport（2026 年 4 月 29 日，一致判决），只解决第三条起诉资格，没有判断传票能否通过严密审查。已据判决书补上：传票不能自动执行、政府承诺保密、只涉及部分捐助人都不影响损害的存在；检察长事后表示愿意缩小范围不使案件消灭；依 § 1983 起诉不必先用尽州法院救济；与 Laird v. Tatum 的区别。", "AFP v. Bonta：旧笔记只说“范围过宽”。判决是以缺乏精确剪裁认定加州的要求表面违宪；并注明“严密审查适用于一切强制披露”只是三位大法官的意见，多数一致的是必须精确剪裁。", "效忠宣誓：旧笔记称“除过宽或模糊外均允许”，过于绝对。补充了执行方式上的限制：州不能让当事人承担证明自己忠诚的责任（Speiser），不能对拒绝就信仰宣誓的人不经听证即解雇（Connell），议会不得审查当选议员宣誓是否真诚（Bond v. Floyd）。", "刷题要点把违宪的誓词写成“不尊重国旗”，表述有误。Baggett v. Bullitt 中被认定模糊的誓词是要求教师“以言传身教促进对国旗和国家制度的尊重”，已按原意改写。", "刷题要点称采购裁量权“不能拿来惩罚站错队的投标人”，范围说大了。O'Hare 和 Umbehr 保护的是已有业务关系的承包人和经常性服务提供者；Umbehr 明确没有处理从未与政府签约的投标人，现按此写。", "刷题要点把 Hurley 与 Dale 并列为“强制吸纳成员”的判例。Hurley 的依据是游行主办方对自身表达的自主权（强制言论），已在判例表中注明并指向 O.1。", "审查标准：旧笔记把一般规则写成“迫切利益所必需/精确剪裁 + 限制最少手段”。按 Roberts v. United States Jaycees 的表述改为“与压制思想无关的迫切利益，且无法以对结社自由限制明显更少的手段实现”，并补上触发条件（直接而实质的负担）和不受保护的一般社交往来只适用合理依据审查。"], "additions": ["成稿在 /home/user/mbe/bar-study-notes/content/conlaw/Q-1.md；另有表 7 张、易错点 10 个、加州框 4 个、中国法对照 1 个。篇幅约为旧笔记加刷题要点的 2 倍，超出 1.2–1.8 倍的一般范围，原因是 K.3、M.6、I.1、O.12 各章把政党初选、党派任免、强制接纳指向本节，而旧笔记没有这些内容。", "权利的来源与内容：NAACP v. Alabama 的推导及经第十四修正案适用于各州，结社自由的五个方面，团体代成员主张，为诉讼而联合（NAACP v. Button），不结社的自由（Janus、Keller、Southworth，指向 O.1）。", "亲密结社与表达性结社的区分及判断因素（Roberts、Rotary），不受保护的一般社交往来（Stanglin；Morales 的相对多数意见），不资助不等于负担（Lyng v. UAW），服刑人员的结社（Overton v. Bazzetta），以及九类措施的审查标准对照表。", "强制接纳：三步分析及其限度（Dale 对团体说明的尊重与“一句断言不够”），团体性质与主张强弱的阶梯图，判例表（Roberts、Rotary、New York State Club Ass'n、Hurley、Dale），三种相邻情形（Rumsfeld v. FAIR、Christian Legal Society v. Martinez、303 Creative），歧视做法本身不受保护（Runyon、Hishon），州行为关系图；新增青年商会、童子军两个例题。", "因成员身份处罚：适用范围（Elfbrandt、Keyishian、Robel、Aptheker、Claiborne Hardware、Healy、Dawson、De Jonge、United States v. Brown），与物质支持罪的区别（Holder v. Humanitarian Law Project），成员身份、宣誓、煽动、物质支持四规则对照表；新增四个例题。", "政治归属与公职、政府合同：Elrod、Branti、Rutan、O'Hare、Umbehr，因果关系与政府动机（Mt. Healthy、Heffernan），归属与言论的区分，《哈奇法》（Letter Carriers 维持的旧规定和现行 5 U.S.C. §§ 7323–7324），公职人员工会（Smith v. Arkansas State Highway Employees）；据刷题要点新写了道路养护合同的例题。", "政党与初选：五种初选的定义，Tashjian、Clingman、Jones、Washington State Grange、Eu、La Follette、López Torres、Rosario、Kusper、Timmons、Rodriguez、Smith v. Allwright；三个例题和一个易错点。", "效忠宣誓：宪法第六条和第二条的宣誓依据，判断步骤图，判例表（Cole、Connell、Wieman、Cramp、Baggett、Elfbrandt、Keyishian），公职以外的适用（Speiser、Whitcomb、Bond v. Floyd）；新增两个例题。", "成员身份询问：Schware、Konigsberg、Baird、Stolar、Wadmond 的判例表及其协调，立法调查（Gibson）；新增“分两步的精确提问”“多年前的党员经历”两个例题。", "强制披露：严密审查的三项要求和三步分析，寒蝉效应，不能挽救过宽要求的几种情况，报复风险的豁免（Buckley、Brown v. Socialist Workers），Doe v. Reed，竞选资金披露的三项利益，判例表；新增民权组织名单、教师五年社团、小党捐款人、公投联署人四个例题；AFP v. Bonta 的事实细节（附表 B、5,000 美元或 2%、约六万家、六比三）。", "加州：Unruh 民权法与 Rotary Club of Duarte，加州初选制度（第 198 号和第 14 号提案、Eu），加州公职誓词（art. XX § 3、Vogel、Speiser、Konigsberg）；旧笔记原有的慈善组织捐助人加州对照保留并充实。", "与中国法的对照（《宪法》第三十五条、社会团体登记、参加恐怖组织和黑社会性质组织罪、宪法宣誓）。"], "unverified": ["加州 Unruh 民权法（Cal. Civ. Code § 51）的保护范围和“营业机构”的解释，以及 Curran v. Mount Diablo Council of the Boy Scouts (Cal. 1998) 认定童子军在会员资格上不是营业机构：查不到原文，按通说写。", "加州初选：1996 年第 198 号提案、2010 年第 14 号提案的年份，Cal. Const. art. II, § 5 的条文编号，前两名初选的适用范围（州公职和国会议员，不含总统初选）：按通说写，未查到原文。", "加州公职誓词（Cal. Const. art. XX, § 3）的内容，以及 Vogel v. County of Los Angeles (Cal. 1967) 认定该款第二段（否认成员身份）违宪：按通说写，未查到原文。", "Cal. Code Regs. tit. 11, § 301 在 Bonta 判决之后的现行内容没有查；文中的数字（5,000 美元或 2%、约六万家续展）取自判决书，描述的是判决时的要求。", "中国法对照：《社会团体登记管理条例》的会员人数要求（50 个个人会员或 30 个单位会员）和直接登记改革的范围，《刑法》第一百二十条、第二百九十四条的分档，宪法宣誓誓词的内容，均凭记忆写，没有核对原文。", "“严密审查介于严格审查与中度审查之间”是通行理解，最高法院没有明确排序；阶梯图按这一理解排列。", "Konigsberg（1961）与 Baird、Stolar（1971）的协调方式是我的归纳，最高法院没有明示；律师资格四个判例的具体票数没有逐一核对，文中只写“有明显分歧”。", "从未与政府有业务关系的投标人是否受 O'Hare、Umbehr 保护：Umbehr 明确保留未决（已核对判决书），下级法院的处理没有查。", "旧笔记原有的四个假设性例题（反堕胎团体、环保团体、公园集会名单、只需总人数）没有直接对应的最高法院判例，结论是按 Dale、Shelton、Bonta 的理由推出的。", "流程说明（非法律内容）：查资料时我曾把一个转换后的文本文件写进多个代理共用的临时目录，覆盖了另一个代理已有的同名文件 /tmp/claude-0/s/947319725202/scratchpad/lii/shelton.txt（由同一份 HTML 重新生成，内容等价，格式可能不同）；原 HTML 未动，之后我的文件都放在自己的子目录里。项目内只写了 Q-1.md 一个文件。"]}}
const DONE = {"conlaw/G-2": {"law": {"findings": [{"quote": "领域一旦被联邦占据，州在其中的任何规制都无效，包括内容与联邦法完全相同、只起补充作用的州法。", "problem": "这句话本身是 Arizona v. United States 的规则，但本节恰好选核电站辐射安全作领域优先适用的示例（「领域的边界」一段和例题「与联邦限值相同的州辐射标准」），却没有交代这个领域最重要的限制：州侵权法上的损害赔偿不在被占据的领域之内。Silkwood v. Kerr-McGee（1984）认定，联邦占据核安全领域并不排除州侵权法对辐射损害判给赔偿，包括惩罚性赔偿，这类请求只按冲突优先适用审查；English v. General Electric（1990）进一步说明，只有以核安全为目的、或者对核设施经营者的辐射安全决策有直接而重大影响的州法才落入该领域。后文「州普通法上的请求」又说陪审团认定侵权责任“与州立法……没有区别”。两处合起来，读者会推断“核电站辐射致害的州侵权诉讼（尤其是惩罚性赔偿）属于被占据领域内的州规制，因而被排除”，与 Silkwood 的结论正好相反。", "fix": "在「领域的边界按联邦法的内容划定」一段补一句：联邦占据的是对核安全的直接规制（标准、许可、处罚），州侵权法上对辐射损害的赔偿请求（含惩罚性赔偿）不在这一领域之内，只按冲突优先适用审查（Silkwood v. Kerr-McGee Corp.；English v. General Electric Co.）。例题末尾加一句对照：假如受辐射伤害的人依州侵权法起诉核电站经营者，请求赔偿和惩罚性赔偿，不因领域优先适用而被排除。「州普通法上的请求」一节相应说明：普通法请求是否落入被占据的领域，要看国会是否有意连同州法上的救济一并排除。", "severity": "medium", "confidence": "certain", "basis": "Silkwood v. Kerr-McGee Corp., 464 U.S. 238 (1984)；English v. General Electric Co., 496 U.S. 72 (1990)；Pacific Gas & Electric, 461 U.S. 190 (1983)。三案均已在 law.cornell.edu 查证原文。"}, {"quote": "联邦法规制的是私人的行为，即给私人设定义务或者赋予权利。", "problem": "这是 Murphy v. NCAA 的原话（已查证），但笔记把它写成一切优先适用的必备前提，并做成分析流程图的第一道关口（“联邦法是否有效，并且规制的是私人行为——否：不发生优先适用”）。按字面适用会得出错误结论：(1) 联邦法把州作为被规制者、对州和私人一体适用，甚至直接规制州的活动时，与之冲突的州法同样让位。Reno v. Condon 中《驾驶员隐私保护法》“把州作为数据库的所有者加以规制”，与之冲突的南卡州法不得适用；Garcia 之下联邦工资工时法适用于州雇主。(2) 国会依第十四修正案第五款、第十五修正案第二款立法，规制的正是州的行为，并依最高条款取代州法（Katzenbach v. Morgan：纽约州的英语识字要求 by force of the Supremacy Clause 不得执行）。(3) 国会依选举条款立法，直接规定各州如何办理联邦选举并取代州法（Arizona v. Inter Tribal Council）。(4) 笔记自己列举的有优先效力的法源还包括联邦宪法本身和经国会同意的州际协定，它们约束的也是州。Murphy 这句话的实际含义是联邦法不能是对州的征用；Murphy 自己也说，国会对州和私人都从事的活动一体规制的，不适用反征用原则。", "fix": "把第二个前提改为：联邦法不是对州的征用。它通常是规制私人行为（给私人设定义务或者赋予权利）；把州作为被规制者、对州和私人一体适用的联邦法（Garcia；Reno v. Condon），以及国会依第十四、十五修正案执行权和选举条款直接约束州的立法，同样优先于州法。国会命令州议会“不得立法”或“必须立法”，则不属于优先适用，而是征用。流程图第一个节点相应改为“联邦法是否有效（在国会权力之内，且不是对州的征用）”。", "severity": "low", "confidence": "likely", "basis": "Murphy v. NCAA (2018)、Reno v. Condon, 528 U.S. 141 (2000)、Katzenbach v. Morgan, 384 U.S. 641 (1966)、Arizona v. Inter Tribal Council of Arizona (2013) 均已在 law.cornell.edu 查证原文；Garcia 凭通说。原文是最高法院的原话，问题在于把它当作没有例外的关口，是否算“错误”有判断成分。"}, {"quote": "国会已就该事项立法的，先作优先适用分析；国会沉默时才审查休眠商业条款", "problem": "“才”字把休眠商业条款限定在国会完全没有立法的场合，过度概括。国会就相关事项立过法，但该联邦法既不排除州法、也没有明白无误地授权州歧视或负担州际商业时，州法仍然要接受休眠商业条款审查。Maine v. Taylor（联邦 Lacey Act 涉及同一事项，但没有授权缅因州的进口禁令，法院照样作休眠商业条款审查）、Sporhase v. Nebraska、New England Power Co. v. New Hampshire 都是如此。考题常同时给出“被联邦法排除”和“违反商业条款”两个选项，按原文，联邦法不排除州法时读者会直接放弃后一项分析。", "fix": "改为：国会已就该事项立法的，先作优先适用分析；州法没有被排除、国会也没有明确授权该州法的，仍要审查休眠商业条款。（G-1.md 中“休眠商业条款只在国会没有表态时适用”一类的相同表述宜一并调整。）", "severity": "low", "confidence": "certain", "basis": "Maine v. Taylor, 477 U.S. 131 (1986)；Sporhase v. Nebraska, 458 U.S. 941 (1982)；New England Power Co. v. New Hampshire, 455 U.S. 331 (1982)，均已在 law.cornell.edu 查证。"}, {"quote": "如果没有设立联合机构，一州的法律不以他州采取行动为条件，各州可以随时单方修改或者废止，就只是**互惠立法**（reciprocal legislation），不在协定条款之内（*Northeast Bancorp, Inc. v. Board of Governors*）。", "problem": "比判例说得更绝对。(1) Northeast Bancorp 只是说对是否存在协定“有些怀疑”（some doubt），列举了这几项特征，随即假定存在协定，以没有增强州相对于联邦的权力为由结案，并没有认定互惠立法一概不在协定条款之内。(2) U.S. Steel 明确说形式不起决定作用：协定条款涵盖正式和非正式的协定，通过互惠立法达成的安排同样可能增强州的权力、威胁联邦的至上地位。流程图的注“各州只是各自通过互惠立法的，不算协定”把形式当成了决定因素。题目如果设计成两州不签书面协定、而以互为条件的对应立法联手行使单独没有的权力，按原文会错答为不适用协定条款。", "fix": "改为：……具备这些特征的互惠立法，通常不被认为构成协定（Northeast Bancorp 对此表示怀疑，但没有作出定论）；形式不是决定性的，通过互惠立法达成的安排如果实际上增强了州相对于联邦的权力，仍然受协定条款约束（U.S. Steel）。流程图的注改为“没有联合机构、互不为条件、可随时单方废止的互惠立法，通常不算协定”。", "severity": "low", "confidence": "certain", "basis": "Northeast Bancorp, 472 U.S. 159 (1985)（“We have some doubt as to whether there is an agreement amounting to a compact”“even if we were to assume…”）；U.S. Steel, 434 U.S. 452 (1978)（“the mere form of the interstate agreement cannot be dispositive”），均已在 law.cornell.edu 查证原文。"}, {"quote": "缔约州不得单方修改或废止协定，缔约州的法院也不能依本州法对协定的效力作最终认定（*West Virginia ex rel. Dyer v. Sims*）。", "problem": "前半句写成了无条件的规则，与下一段引用的 New York v. New Jersey（2023）不协调：该案中新泽西州正是以本州立法单方退出经国会同意的协定，最高法院认定可以。Dyer 的原意是缔约州不能由本州机关单方否定协定或者对协定作最终解释（unilaterally nullified, or given final meaning by an organ of one of the contracting States），不是说任何情况下都不能单方终止自己的参与。两处放在一起，读者无法判断“州议会立法废止本州加入协定的法律”究竟有效还是无效。另外，下文退出规则的除外情形只写了划界和分水，判决还列了“以其他方式转让财产权益”的协定。", "fix": "改为：缔约州留在协定之内时，不得以本州的立法单方修改协定或者否定协定的效力，缔约州的法院也不能依本州法对协定的效力作最终认定（Dyer）；能否单方退出是另一个问题，见下文。下文退出规则的除外情形补全为“划定州界、分配水权或者以其他方式转让财产权益的协定”。", "severity": "low", "confidence": "likely", "basis": "West Virginia ex rel. Dyer v. Sims, 341 U.S. 22 (1951)；New York v. New Jersey, 598 U.S. 218 (2023)，均已在 law.cornell.edu 查证原文。"}, {"quote": "MBE 按条文作答：州与外国政府订立有拘束力的协定，需要国会同意；没有国会同意的，协定无效。", "problem": "(1) “MBE 按条文作答”是对命题口径的断言，NCBE 大纲和公开材料里找不到依据，无法查证。(2) 作为法律陈述过于绝对。笔记上一段已经说明最高法院没有裁判过、下级法院和行政部门及《重述》倾向于适用同一功能标准；国会研究处的宪法注释也指出，各州与外国政府订立的大量安排并未报国会同意，表明许多情形下不需要国会批准；国务院法律顾问的意见是 Taney 在 Holmes v. Jennison 中“一切协定都要同意”的观点没有得到广泛支持。流程图的注（“与外国政府的协定，MBE 按需要同意作答”）和对照图（把“与外国政府订立有拘束力的协定”无条件列入“需要国会同意”）把这一口径当成了确定的规则。按功能标准，州与外国政府就纯粹地方性、技术性事项订立的有拘束力安排并不当然需要国会同意。", "fix": "删去“MBE 按条文作答”的断言，改为：保守的答法是，州与外国政府订立有拘束力、涉及对外事务或联邦权限的协定，需要国会同意；最高法院没有裁判过限缩标准是否适用，通说倾向于适用同一标准，但对外事务属于联邦权限，这类协定更容易被认定侵及联邦的至上地位。流程图的注和对照图条目加上“通常”或“涉及联邦对外事务权限的”。例题结论不必改，按两种标准结论相同。", "severity": "low", "confidence": "unsure", "basis": "Holmes v. Jennison, 39 U.S. (14 Pet.) 540 (1840) 以及 Constitution Annotated 的 Overview of Compact Clause、Requirement of Congressional Consent to Compacts 两篇已在 law.cornell.edu 查证；Restatement (Third) of Foreign Relations Law § 302 cmt. f 凭记忆，未能查证；MBE 的实际命题口径无法查证。"}, {"quote": "这一标准很窄：当事人只要有办法同时满足两者，例如按较严的州标准去做，同时也就满足了较宽的联邦标准，就不属于无法同时遵守。", "problem": "漏了一个限制：“有办法”不包括干脆停止从事该项活动。Mutual Pharmaceutical Co. v. Bartlett（2013）明确否定了“停止销售”的说法：联邦法与州法对同一行为人提出相互抵触的要求时，不能以退出市场就两部法都不违反为由否定无法同时遵守，否则这一类型将名存实亡。同段引用的 PLIVA 如果按“只要有办法”来套，仿制药厂商停止销售就同时遵守了两部法，结论成了不被排除，与判决相反。后面取暖器例题的理由“公司不在甲州销售这两种型号就同时遵守了两部法”在该例的事实下没有错（联邦法对公司没有设定义务，也没有授予销售的权利，州法只是禁止销售，不存在相互抵触的义务），但与这句话连起来读，容易被推广成“停止经营总是一条出路”。", "fix": "在这句话后补一句：但“有办法”不包括退出市场。联邦法与州法对当事人提出相互抵触的要求时，不能以当事人停止销售即可两不违反为由否定冲突（Mutual Pharmaceutical Co. v. Bartlett）。取暖器例题的理由改为：联邦法既没有要求也没有授权公司销售名单上的型号，州禁止销售与联邦法之间不存在相互抵触的义务。", "severity": "low", "confidence": "likely", "basis": "Mutual Pharmaceutical Co. v. Bartlett, 570 U.S. 472 (2013)；PLIVA, Inc. v. Mensing (2011)；Barnett Bank of Marion County v. Nelson, 517 U.S. 25 (1996)（无法同时遵守要求 directly conflicting duties），均已在 law.cornell.edu 查证。"}, {"quote": "原研药厂商可以不经联邦机构事先批准就加强标签上的警示，州法上警示不足的侵权请求不被排除（*Wyeth v. Levine*）", "problem": "有条件的结论写成了无条件。Wyeth 的原话是 absent clear evidence that the FDA would not have approved a change 才不认定无法同时遵守；有明确证据表明 FDA 不会批准该项标签修改的，州法请求被排除。Merck Sharp & Dohme Corp. v. Albrecht（2019）进一步明确：“明确证据”指厂商已向 FDA 充分说明州法所要求警示的理由，而 FDA 告知不会批准；这一问题由法官而不是陪审团决定。", "fix": "句末加上：除非有明确证据表明联邦机构不会批准这一修改，此时请求被排除；是否如此由法官判断（Merck Sharp & Dohme Corp. v. Albrecht）。", "severity": "low", "confidence": "certain", "basis": "Wyeth v. Levine, 555 U.S. 555, 571 (2009)；Merck Sharp & Dohme Corp. v. Albrecht (2019)，均已在 law.cornell.edu 查证原文。属于细节，MBE 直接考到的可能性不大。"}, {"quote": "Under the Supremacy Clause, a state law that conflicts with the Constitution or with a valid federal statute, treaty, or regulation is without effect.", "problem": "英文规则与中文规则不一致。中文有“在冲突的范围内无效，不论制定在先还是在后”两项限定，英文都没有。is without effect 不带 to the extent of the conflict，会被理解为整部州法失效，而正文明确说“其余部分继续有效”；“不论先后”是本节反复强调的考点（陷阱框「以制定先后决定效力」），英文规则里也应当有。", "fix": "改为：... is without effect to the extent of the conflict, regardless of which was enacted first.", "severity": "low", "confidence": "certain", "basis": "与本节中文规则和正文对照；规则本身没有争议。"}], "missing": [{"topic": "州法许可、联邦法禁止的行为：州法不能作为联邦法上的抗辩", "rule": "联邦法禁止某一行为而州法只是允许或不处罚（例如州把医用大麻合法化）时，不存在无法同时遵守，但州法的许可不能成为联邦追诉或联邦执法的抗辩，联邦法照常适用（Gonzales v. Raich：以“符合州法”为限并不能使行为脱离联邦法的适用；United States v. Oakland Cannabis Buyers' Cooperative）。反过来，州没有义务把联邦法禁止的行为也规定为州罪或者协助联邦执法（反征用原则，见 F.1），州不处罚只意味着州自己不追究。笔记 C.1 讲 Raich 只讲了商业权力，G.3 只讲了“联邦禁止而州强制”，这一常见情形两处都没有给出结论。Raich 和 Oakland Cannabis 已在 law.cornell.edu 查证。", "where": "G.3「冲突优先适用」第一种形态之后，或「与相邻规则的分工」表中反征用一行"}, {"topic": "州法的立法目的不能使它免于冲突优先适用（Perez v. Campbell）", "rule": "判断冲突和障碍优先适用看州法的效果，不看州立法的目的。州法规定交通事故判决债务未清偿的吊销驾照，即使该债务已在联邦破产程序中免除；州的目的是道路安全和保护受害人，但它使联邦破产法让债务人重新开始的目的落空，因而无效（Perez v. Campbell, 1971）；Gade v. National Solid Wastes Management Ass'n (1992) 同旨。州的目的主要在划定被占据领域的边界时才被考虑（PG&E）。本节两处用“州是出于经济考虑”说明州法有效，不补这一条，读者容易把“目的不同”当成普遍的抗辩。两案已在 law.cornell.edu 查证。", "where": "G.3「冲突优先适用」障碍优先适用部分，或「领域优先适用」讲 PG&E 之后"}, {"topic": "选举条款下的联邦立法与优先适用", "rule": "国会依选举条款（Art. I, § 4, cl. 1）规定联邦国会选举的时间、地点和方式时，直接取代与之不一致的州法，并且不适用反对优先适用的推定，因为州对联邦选举的规制权本来就以国会可以随时更改为条件（Arizona v. Inter Tribal Council of Arizona, Inc., 2013，已查证）。选举条款只管选举如何举行，不管谁有资格投票，选民资格仍由州决定。宪法科笔记目前没有讲选举条款。重要性次于前两项。", "where": "G.3「反对优先适用的推定」列举不适用推定的情形处（或 C 章国会权力）"}, {"topic": "未经国会同意（也不需要同意）的协定的法律地位", "rule": "只有经国会同意、且事项属于国会立法范围的协定才成为联邦法（Cuyler）。不需要同意、也没有取得同意的协定不是联邦法：它是缔约州之间的合同和各州的州法，不依最高条款优先，其解释本身不是联邦问题；但州仍受契约条款约束，不得以立法损害协定义务（Green v. Biddle），州与州之间的争议仍可诉至最高法院的原审管辖。本节的研究委员会、学费互惠、多州税务委员会等例子都属于这一类，正文只讲了“成为联邦法”的后果。Cuyler 已查证；反面推论和 Green v. Biddle 凭通说。", "where": "G.4「国会同意的效力」"}, {"topic": "“条约、同盟、邦联”与“协定”的区分标准", "rule": "流程图第一步要求先判断安排是否属于绝对禁止的条约、同盟或邦联，正文没有给出标准。通说（Story 的观点，Virginia v. Tennessee 引述）：条约、同盟、邦联指政治性的安排，如军事同盟、为共同治理而结盟、割让主权或给予政治上的特权；协定指涉及边界、土地权益、相邻州之间内部管理事项的安排。最高法院承认两者的界线从未精确划定（U.S. Steel），考试中州与州之间的安排一般按“协定”处理。Virginia v. Tennessee 和 U.S. Steel 已查证。重要性较低。", "where": "G.4「协定条款的文义与限缩解释」"}, {"topic": "国会同意之后的立法权", "rule": "国会同意协定并不限制国会此后就同一事项立法的权力；协定不能约束国会行使宪法权力，国会事后的立法与协定抵触的，以国会立法为准（Pennsylvania v. Wheeling & Belmont Bridge Co., 59 U.S. 421 (1856)，已在 law.cornell.edu 查证）。重要性较低。", "where": "G.4「国会同意的效力」"}]}, "cover": {"missing": [{"source": "drills", "item": "CL-0005 的对比写明联邦法是《移民改革与控制法》（IRCA）。新稿第 97、102、108 行都只写“联邦移民法”，法名和缩写全文没有出现。", "where": "/home/user/mbe/bar-study-notes/content/conlaw/G-2.md 第 97 行第一次出现处，改为“联邦《移民改革与控制法》（Immigration Reform and Control Act，简称 IRCA）排除各州和地方……”；两个例题里的“联邦移民法”不必改。"}, {"source": "drills", "item": "CL-0014 的对比是“底线（Floor）与天花板（Ceiling）”。新稿正文里的“最低标准”“上限”都没有给英文：floor 只出现在图的副标题里，ceiling 全文没有。", "where": "第 219 行写成“联邦法只规定最低标准（floor）”，第 233 行写成“联邦标准也可能同时是上限（ceiling）”；第 191 行的图第二栏副标题同步改为 ceiling（见图表意见第 4 条）。"}, {"source": "old", "item": "旧稿易混点写明“写论文或选最有力抗辩时”都按四步逐一排除。新稿第 373 行只点了“选择题问州的最有力论据时”，论述题的用法被弱化。", "where": "第 373 行句首改为“在论述题中为州的健康、安全立法辩护，要把四项逐一排除”。"}], "style": [{"quote": "优先适用分为明示和默示两类，默示一类又分为几种，如下图。", "problem": "“又分为几种”没有信息量，读者要看图才知道分成什么。", "rewrite": "优先适用分为明示和默示两类；默示的一类再分为占据整个领域和与联邦法冲突两种，冲突又有两种形态，如下图。"}, {"quote": "没有明示条款时，法院从联邦法的条文、结构和立法史推断国会的意图，这称为**默示优先适用**（implied preemption）。", "problem": "容易读成只有在没有明示条款时才作默示分析，与第 99 行“法律里有明示条款……都不排除冲突优先适用的分析”不一致。“默示优先适用”在第 99 行已经用到，加粗的定义却落在“领域优先适用”小标题下。", "rewrite": "把定义提到第 99 行：“明示条款没有覆盖的州法并不因此当然有效，还要检查**默示优先适用**（implied preemption），即法院从联邦法的条文、结构和立法史推断出的排除意图；联邦法根本没有明示条款时也是如此。”第 115 行改为：“**领域优先适用**（field preemption）是默示优先适用的第一种，出现在两种情形（*Rice v. Santa Fe Elevator Corp.*）：”"}, {"quote": "第一种是无法同时遵守。当事人在事实上不可能同时遵守联邦法和州法时，州法无效……（*PLIVA, Inc. v. Mensing*）。（第 136 行整段）", "problem": "一段 316 字，讲了定义、标准之窄、判断方法三个意思，超出“一段只讲一个意思，一般不超过两百字”。", "rewrite": "在“就不属于无法同时遵守。”之后分段，第二段从“判断时看当事人依联邦法能否自行做到州法的要求。”起，文字不用改。"}, {"quote": "两种形态的区别在于联邦法的措辞。", "problem": "主题句含糊，读完后面两句才知道“措辞”指的是强制还是许可。", "rewrite": "区分两种形态，看当事人能否同时遵守两部法，这取决于联邦法是强制（或禁止）某一行为，还是仅仅允许。"}, {"quote": "选择题问州的最有力论据时，正确选项通常是同时排除领域、冲突和障碍三种默示优先适用的那一个。", "problem": "这里把“冲突”和“障碍”并列成三种，而第 134 至 144 行和开头的分类图把障碍优先适用列为冲突优先适用的一种形态，用语前后不一。", "rewrite": "选择题问州的最有力论据时，正确选项通常同时排除领域优先适用和冲突优先适用的两种形态（无法同时遵守、妨碍联邦法的目的）。"}, {"quote": "如劳资集体合同方面的 LMRA 第 301 条和雇员福利计划方面的 ERISA（*Caterpillar Inc. v. Williams*）", "problem": "两个缩写在本科目第一次出现，没有给全称（规范“术语、引注和强调”第一条）。这个易错点（第 392 行）一段 318 字，讲了抗辩不成立联邦问题管辖、完全优先适用的例外、移送只能由被告提出三件事。", "rewrite": "如《劳资关系法》（Labor Management Relations Act，简称 LMRA）第 301 条之于劳资集体合同、《雇员退休收入保障法》（Employee Retirement Income Security Act，简称 ERISA）之于雇员福利计划（*Caterpillar Inc. v. Williams*）。译名与民事诉讼法 A.2 一致；并在“移送只能由被告提出”之前分段。"}, {"quote": "没有明示条款不等于不被排除 / 不需要国会同意不等于合宪（第 383、582 行的易错点标题）", "problem": "两个标题是“甲不等于乙”的判断句，沿用了刷题要点里“≠”的口号写法；本文件其余易错点标题都是点出错误做法的短语，如“把推定当作州法优先”“用契约条款审查联邦法”。", "rewrite": "把没有明示条款当作不被排除 / 把不需要国会同意当作合宪"}, {"quote": "至于条约、同盟和邦联，州一概不得缔结。", "problem": "与第 451 行“同款第一项另有一条绝对的禁止”重复，也不属于第 529 行这一段“与外国政府的协定按条文作答”的意思。", "rewrite": "删去这一句。"}], "diagrams": [{"issue": "分析顺序流程图“州法是否被联邦法排除”（第 332 行）与开头的分类图、正文矛盾：分类图和第 134 至 144 行把“无法同时遵守”和“障碍优先适用”都列为冲突优先适用的形态，流程图第四步却把“冲突优先适用”专指无法同时遵守，第五步另列“障碍优先适用”，读起来成了四类并列。终点“州法有效”也说过头：通过优先适用分析的州法仍可能违反休眠商业条款，本节“与相邻规则的分工”表就是这样写的。", "suggestion": "第四步 side.text 改为“冲突优先适用（无法同时遵守），州法无效”，第五步 side.text 改为“冲突优先适用（障碍），州法无效”，终点 text 改为“州法不被联邦法排除”。本条和以下各条改后的完整 JSON 都用 tools/lib/diagram.mjs 的校验函数验过，存在 /tmp/claude-0/s/947319725202/scratchpad/conlaw-G2-editor-q7x4/cand-final.mjs，用 node 运行该文件可逐张打印。"}, {"issue": "分类图“联邦法优先适用的类型”（第 17 行）两处。一是根节点 note“preemption；依据是最高条款”过长：桌面宽度下根节点很窄，渲染成“preempti / on；依据 / 是最高条 / 款”四行，英文单词被拆开；“默示优先适用”的 note 也折成三行。二是叶节点写“妨碍联邦法的目的”，正文和流程图用的术语是“障碍优先适用”，图里找不到这个词，第 110 行的例题却已经在用。", "suggestion": "删去根节点的 note（英文和依据第 15 行已写；只留 preemption 一词仍会被拆行）；“默示优先适用”的 note 缩为“implied”；叶节点 text 改为“障碍优先适用”，note 改为“obstacle；能同时遵守，但州法妨碍联邦法目的的实现”。"}, {"issue": "关系图“停运案中的各方关系”（第 156 行）排在它所画的例题之前，读者先看到“客运公司”“度假村业主”，还不知道案情；样章的做法是图跟在事实后面。连线“联邦运输机构 到 州法：优先于州法”把优先效力归给了机构，正文说的是联邦法（经机构批准）优先。三列布局在手机上要横向滚动。", "suggestion": "把图移到例题“联邦批准停运的亏损线路”之后，删去第 154 行，在例题后写一句“上例各方的关系如下图。”。节点“联邦运输机构”改为 text“联邦法”、note“授权联邦机构审批停运”，两条连线的标签改为“机构批准停运”“优先适用”。改成两列：联邦法 (col 1,row 1)、州法 (2,1)、客运公司 (1,2)、度假村业主 (1,3)，校验通过，手机上不用滚动。"}, {"issue": "并列图“联邦标准给州留下的空间”（第 191 行）第二栏与小标题、正文对不上。小标题和第 233 行讲的是“上限”，有两种情形（联邦有意保留选择；国会追求全国统一标准），图里栏名却是“有意保留的选择”，漏了全国统一标准。三栏的副标题不平行（floor、一句中文说明、一句规则）。“州把其中一种定为违法”与正文说法相反：第 274 行说的是州侵权法要求所有厂商都采用其中一种（气囊），取消其余选择。", "suggestion": "第二栏改为 title“上限”、sub“ceiling”，items 依次为“联邦有意保留几种做法供选择，或追求全国统一”“州强制采用其中一种，妨碍联邦目的”“例：Geier 案的安全气囊”。第三栏 sub 改为“federal license”，把“许可授予从事某项活动的权利”移作第一条 item。"}, {"issue": "并列图“公司可以援引的宪法条款”（第 245 行）与正文不一致。图头和第 243 行的引导句都说标准是“公民还是人”，但“可以援引”一栏里的最高条款和休眠商业条款既不保护公民也不保护人，图用“结构性条款”一词带过，这个概念正文没有出现过。上一个例题刚说正当程序主张不成立，图又把正当程序条款列在“可以援引”之下，没有交代能够援引与主张成立是两回事。", "suggestion": "改成三栏：“只保护公民”（sub：公司不能援引；第四条特权与豁免条款、第十四修正案特权或豁免条款）、“保护‘人’”（sub：公司可以援引；正当程序条款、平等保护条款）、“限制州的权力”（sub：不问原告身份，公司可以援引；最高条款、休眠商业条款），head 改为“看条文保护谁、限制谁”。第 243 行扩写为：公司选择起诉依据时，先看条文保护谁、限制谁。两个特权条款只保护“公民”，公司不能援引（见 [[M.1]]、[[M.2]]）；正当程序条款和平等保护条款保护“人”，公司是法律上的人，可以援引；最高条款和休眠商业条款限制的是州的权力，不问原告的身份。能够援引只是第一步，主张能否成立另行判断，上例的正当程序主张就因为没有财产利益而失败。"}, {"issue": "关系图“人身保护令的方向”（第 281 行）连线标签“穷尽州救济后可审查”过长：标签超过 8 个汉字就折行，这里折成“穷尽州救济后可审 / 查”，又落在一条很短的竖线上，把连线几乎全部盖住。四个节点只有两列，却放在第 1、3 列，中间空一列，图宽按三列计算，手机上右半边要横向滚动才看得到。", "suggestion": "“联邦法院”“州羁押”改到 col 2；第三条连线的标签改为“可以审查”，条件写进“州羁押”的 note：“须先穷尽州救济”。校验通过，390 像素宽度下整张图可见。"}, {"issue": "流程图“协定是否需要国会同意”（第 413 行）把“与外国政府的协定，MBE 按需要同意作答”塞在第三步的 note 里。这是一条独立的分支，现在只能在小字里读到，第三步的 note 也因此成了两句话。第 411 行的引导句只说了两步（是不是协定、是否增强权力），图里有三个判断。", "suggestion": "在第二步之后加一个判断节点：text“对方是否为外国政府”，down“否”，side 为 label“是”、text“MBE 按条文作答：需要国会同意”、tone“warn”；第三步的 note 只留“看州相对于联邦政府的权力”。第 411 行改为：判断一项跨州安排是否需要国会同意，先排除州一概不得缔结的条约、同盟和邦联，再看各方之间有没有协定、对方是不是外国政府，最后看协定是否增强了州相对于联邦的权力。"}, {"issue": "并列图“需要与不需要国会同意的协定”（第 465 行）与紧挨着的上一段矛盾：第 463 行和流程图都说互惠立法“不构成协定”，图却把它列为一种不需要同意的“协定”。左栏“授予联合机构各州单独不能行使的权力”和“在州界设卡，对跨州货物征收通行费”是一回事（后者是前者的例子），却并列成两条。图前没有引出它的句子，上一段讲的是互惠立法。", "suggestion": "title 改为“需要与不需要国会同意的跨州安排”；右栏第一条改为“互惠立法（不构成协定），如公立大学学费互惠”；左栏两条并为“授予联合机构各州单独不能行使的权力，如在州界设卡征收通行费”；图前加一句“常见的跨州安排可以按是否需要国会同意分成两组。”"}, {"issue": "时间轴“州际协定从订立到退出”（第 558 行）用错了类型，也没有表达结构：五个“事件”是把前两个小标题下的列表和段落逐条装进时间轴。“国会同意”排在“订立”之后，节点自己却写着“事先或事后”；“发生争议”“退出”不是每个协定都经历的阶段；“各州议会批准协定”正文没有讲过。图前一段讲的是跨州机构的主权豁免，没有引出它的句子。", "suggestion": "删去这张图（G.4 已有流程图和并列图）。要保留一张图说明同意的效力，改用 elements，放在第 548 行之后：items 为“国会同意”（note：事先或事后，明示或默示，可以附条件）和“事项属于国会立法权限”（note：国会本来可以就该事项立法），op 为“+”，result 为“协定成为联邦法”（note：优先于缔约州的法律；解释是联邦问题）。这正是第 548 行 *Cuyler v. Adams* 的两个条件。"}, {"issue": "该有图表而没有：“明示优先适用”下的两个例题（第 101、107 行）是刷题要点点名的易混对比（*Kansas v. Garcia* 与 *Arizona v. United States*），两案的区别只靠第二个例题末尾一句话交代。两部州法在几项检查上逐项可比，属于“两个以上的对象在两个以上的维度上比较”。", "suggestion": "在两个例题之后加一张表（不用图）。表：两部涉及无证移民就业的州法。两列为“普遍适用的身份盗用罪（*Kansas v. Garcia*）”和“专门处罚无证移民打工的罪名（*Arizona v. United States*）”。行依次为：处罚对象（在税表上冒用他人身份的任何人；在本州求职或工作的无证移民）、是否落入明示条款（两格都是“✗ 条款只排除处罚雇主的州法”）、国会的取舍（从未决定不追究这种行为；考虑后决定不对打工者规定刑罚）、是否妨碍联邦法的目的（✗ 与联邦法的目的一致；✓ 打乱国会选定的处罚方案）、结论（不被排除；障碍优先适用，州法无效）。内容都在两个例题的分析里，表只做并排。"}], "structure": ["术语先用后定义。（1）第 95 行末句用到“反对优先适用的推定”，定义在第 183 行，而且与第 185 行“解释明示条款时，最高法院近年也不再援引它”重复。删去第 95 行末句，第 185 行该分句改为“解释明示条款时，最高法院不再援引它，直接看条文的通常含义（*Puerto Rico v. Franklin California Tax-Free Trust*，2016 年）”。（2）第 110 行（例题分析）用到“障碍优先适用”，加粗定义在第 144 行。改为“……打乱了国会选定的处罚方案，妨碍联邦法目的的实现，属于障碍优先适用（见下文“冲突优先适用”）”，并按图表意见第 2 条把分类图的叶节点改名为“障碍优先适用”，让这个词在例题之前先出现。（3）“默示优先适用”第 99 行已在用、定义在第 115 行，改法见文风意见第 2 条。", "“领域优先适用”下的例题“与联邦限值相同的州辐射标准”（第 126 行）说明的是第 120 行（内容相同的州法也无效）和第 122 行（领域的边界），却排在第 124 行“法院不轻易认定领域优先适用”之后。把例题移到第 122 行之后，第 124 行留作这个小标题的最后一段。", "G.4“协定条款的文义与限缩解释”一个小标题下有七段正文、一张图和四个例题，四个例题全部堆在最后（第 501 至 523 行），没有紧跟各自说明的规则。调整为：第 453 行（限缩解释）后接“五州水资源研究委员会”；第 455 至 461 行（三点考虑因素）另起小标题“#### 增强政治权力的判断标准”，后接“多州税务委员会”和“两州联合设卡收费”；第 463 行（互惠立法）另起小标题“#### 互惠立法、州界与交通安排”，后接“公立大学学费互惠”，再接并列图、第 497 行和第 499 行。“公立大学学费互惠”的分析（第 510 行）没有用到上一段给出的判断标准，改为：“不需要国会同意。两州各自立法，没有设立联合机构，也可以随时单方修改，本来就不构成协定；即使当作协定，两州也没有取得单独不能行使的权力，不侵及联邦的至上地位。”", "G.4“国会同意的效力”：例题“协定与缔约州的法律冲突”（第 572 行）说明的是第 548 至 552 行的三个后果，中间却隔着退出（第 554 行）、跨州机构的主权豁免（第 556 行）和一张图。把例题移到第 552 行之后。第 554、556 行讲的不是国会同意的效力：第 554 行另起小标题“#### 协定的解释与退出”；第 556 行是与 [[A.1]] 交叉的内容，放进 `:::note 跨州机构的主权豁免`。", "第 305 行讲州主权豁免，挂在“州法院与联邦羁押”下面，与小标题无关，靠一句过渡句“联邦与州在诉讼中的地位也不对称”接上去。删去这一段，内容并入“与相邻规则的分工”表，新增一行：规则“州主权豁免（见 [[A.1]]）”；处理的问题“私人能否在联邦法院起诉州”；第三格“挡住的是私人向州库索赔的诉讼；私人可依前瞻性救济例外请求禁止州官员继续违反联邦法，联邦政府起诉州不受限制”。", "“与相邻规则的分工”表（第 317 行）第一行是优先适用自己，第三列表头却是“与优先适用的区别”；第一行的“州法是否与一部有效的联邦法冲突”也只说了冲突一种，漏了明示和领域。表头改为“区分要点”，第一行第二格改为“州法是否被一部有效的联邦法排除”。"]}}}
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
