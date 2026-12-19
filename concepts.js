'use strict';
// Display legal concepts in place of citations. Keep the original question,
// explanation cache, answer key, and source document intact.
window.MBEConcepts = (() => {
  const terms = new Map();
  for (const line of `
3 诉讼的开始 Commencement of an Action
4 传票送达 Service of Process
4b 传票签发 Issuing a Summons
4c 送达人的资格 Who May Serve
4d 放弃正式送达 Waiver of Service
4e 境内个人送达 Serving an Individual
4e1 依州法送达 Service Under State Law
4e2a 当面送达 Personal Service
4e2b 住所留置送达 Dwelling Service
4e2c 向代理人送达 Service on an Agent
4f 境外个人送达 Service Abroad
4g 向未成年人或无行为能力人送达 Service on a Minor or Incompetent Person
4h 向公司或其他组织送达 Service on an Organization
4i 向联邦政府及其机构或官员送达 Service on the United States
4j 向外国或州及地方政府送达 Service on Governments
4k 送达与对人管辖 Territorial Limits of Service
4k1b 百英里送达例外 100-Mile Bulge Rule
4k2 联邦请求的全国联系管辖 Nationwide Contacts
4l 送达证明 Proof of Service
4m 送达期限 Time Limit for Service
5 后续文书的送达与提交 Serving and Filing Papers
6 期限计算与延长 Computing and Extending Time
6b2 不得延长的期限 Nonextendable Deadlines
6d 特定送达方式的额外期限 Additional Time After Service
7 诉状和动议 Pleadings and Motions
7a 允许的诉状 Permitted Pleadings
8 一般诉答要求 Pleading Standards
8a 诉请的陈述 Claim for Relief
8b 承认和否认 Admissions and Denials
8c 积极抗辩 Affirmative Defenses
8d 备选或不一致的主张 Alternative Pleading
9 特别事项的诉答 Pleading Special Matters
9b 欺诈与错误的具体陈述 Pleading Fraud or Mistake
9c 先决条件 Conditions Precedent
9g 特别损害 Special Damages
10 诉状形式 Form of Pleadings
11 诉讼文书的签署与制裁 Certifications and Sanctions
11a 文书签字 Signature
11b 向法院作出的保证 Representations to the Court
11b1 不正当目的 Improper Purpose
11b2 法律主张的依据 Legal Contentions
11b3 事实主张的依据 Factual Contentions
11b4 否认的依据 Denials
11c 诉讼文书制裁 Sanctions
11c2 制裁动议与纠正期限 Sanctions Safe Harbor
11c3 法院主动制裁 Court-Initiated Sanctions
11c4 制裁的范围 Nature of Sanctions
11c5 金钱制裁的限制 Limits on Monetary Sanctions
11d 取证文书的制裁例外 Discovery Exclusion
12 诉答阶段的抗辩与动议 Defenses and Motions
12a 答辩期限 Time to Respond
12b 先行提出的抗辩 Preliminary Defenses
12b1 欠缺事物管辖权 Lack of Subject-Matter Jurisdiction
12b2 欠缺对人管辖权 Lack of Personal Jurisdiction
12b3 审判地区不当 Improper Venue
12b4 传票本身有瑕疵 Insufficient Process
12b5 送达方式不合规定 Insufficient Service of Process
12b6 未陈述可获救济的请求 Failure to State a Claim
12b7 未合并必要当事人 Failure to Join a Required Party
12c 诉答判决 Judgment on the Pleadings
12d 转为简易判决 Conversion to Summary Judgment
12e 要求明确陈述的动议 Motion for a More Definite Statement
12f 删除动议 Motion to Strike
12g 动议合并 Consolidation of Motions
12h 抗辩的保留与放弃 Waiver and Preservation of Defenses
12h1 未及时提出即放弃的抗辩 Waivable Defenses
12h2 可留至庭审的抗辩 Preserved Defenses
12h3 欠缺事物管辖权时的驳回 Dismissal for Lack of Subject-Matter Jurisdiction
13 反诉与交叉请求 Counterclaims and Crossclaims
13a 强制反诉 Compulsory Counterclaim
13b 任意反诉 Permissive Counterclaim
13g 交叉请求 Crossclaim
13h 追加当事人 Joining Additional Parties
14 第三方诉讼 Impleader
14a1 提出第三方诉讼的期限 Timing of Impleader
14a3 原告对第三方被告的请求 Claim Against a Third-Party Defendant
15 诉状的修改和补充 Amended and Supplemental Pleadings
15a 审前修改诉状 Pretrial Amendments
15a1 当然修改 Amendment as of Course
15a2 经同意或许可修改 Amendment by Consent or Leave
15a3 回应修改后诉状 Time to Respond
15b 庭审中及庭审后修改 Trial Amendments
15c 修改诉状的溯及效力 Relation Back
15c1a 时效准据法允许的溯及 Relation Back Under Applicable Law
15c1b 新增请求的溯及 Relation Back of Claims
15c1c 更换当事人的溯及 Relation Back When Changing Parties
15d 补充诉状 Supplemental Pleadings
16 审前管理 Pretrial Management
16b 日程令 Scheduling Order
16b4 修改日程令 Modifying a Scheduling Order
16e 最终审前令 Final Pretrial Order
16f 违反审前命令的制裁 Pretrial Sanctions
17 真正权利人与诉讼能力 Real Party in Interest and Capacity
18 请求合并 Joinder of Claims
19 必要当事人的合并 Required Joinder
19a 必要当事人 Required Party
19b 无法合并时的衡平判断 Joinder Not Feasible
20 任意合并当事人 Permissive Joinder
21 错误合并及分离 Misjoinder and Severance
22 规则型互争权利诉讼 Rule Interpleader
23 集团诉讼 Class Action
23a 集团认证的共同要件 Class Action Prerequisites
23b 集团诉讼类型 Types of Class Actions
23b1 避免裁判冲突的集团诉讼 Risk of Inconsistent Adjudications
23b2 禁令或宣告救济型集团诉讼 Injunctive or Declaratory Class Action
23b3 共同问题占主导的集团诉讼 Predominance and Superiority
23c 集团认证与通知 Certification and Notice
23c2 集团成员通知 Class Notice
23c3 集团判决的拘束范围 Class Judgment
23e 集团诉讼和解 Class Settlement
23f 集团认证裁定的上诉 Class Certification Appeal
23g 集团律师 Class Counsel
24 参加诉讼 Intervention
24a 有权参加诉讼 Intervention of Right
24b 经许可参加诉讼 Permissive Intervention
25 当事人替换 Substitution of Parties
26 证据披露与发现 Disclosure and Discovery
26a 强制披露 Required Disclosures
26a1 初始披露 Initial Disclosures
26a2 专家披露 Expert Disclosures
26a3 审前披露 Pretrial Disclosures
26b 取证范围与限制 Discovery Scope and Limits
26b1 相关性与比例原则 Relevance and Proportionality
26b2 取证限制 Limits on Discovery
26b2b 难以调取的电子资料 Inaccessible Electronic Information
26b3 律师工作成果 Work Product
26b4 专家取证 Expert Discovery
26b4b 专家报告草稿 Draft Expert Reports
26b4c 律师与专家之间的沟通 Attorney–Expert Communications
26b4d 不出庭的咨询专家 Non-Testifying Experts
26b5 特权主张 Claiming Privilege
26b5a 特权清单 Privilege Log
26b5b 误披露后的处理 Clawback Procedure
26c 保护令 Protective Order
26d 取证时点与顺序 Timing and Sequence of Discovery
26e 补充披露与答复 Supplementing Disclosures
26f 取证计划会议 Discovery Planning Conference
26g 取证文件的签署与制裁 Discovery Certifications
27 证言保全 Perpetuating Testimony
28 证言录取的主持人 Deposition Officers
29 取证协议 Discovery Stipulations
30 口头证言录取 Oral Deposition
30a 录取证言的许可 Leave to Depose
30b 录证通知 Deposition Notice
30b6 组织代表作证 Organizational Deposition
30c2 录证异议与拒答 Deposition Objections
30d 录证时长与限制 Deposition Duration and Limits
30g 录证未能进行时的费用 Failure to Attend a Deposition
31 书面问题录证 Deposition by Written Questions
32 庭审中使用录证笔录 Use of Depositions
33 书面质询 Interrogatories
34 文件提交与场所勘验 Production and Inspection
35 身体或精神检查 Physical and Mental Examinations
36 自认请求 Requests for Admission
36b 自认的效力与撤回 Effect and Withdrawal of Admissions
37 强制取证与制裁 Discovery Enforcement and Sanctions
37a 强制取证动议 Motion to Compel
37a2 受理强制取证动议的法院 Appropriate Court for a Motion to Compel
37b 违反取证命令的制裁 Failure to Obey a Discovery Order
37c1 未披露证据的后果 Failure to Disclose
37c2 无正当理由拒绝自认 Failure to Admit
37d 不参加录证或不答复取证请求 Failure to Participate in Discovery
37e 电子证据灭失 Loss of Electronically Stored Information
38 民事陪审权 Jury Trial Right
38b 陪审请求 Jury Demand
38d 陪审权的放弃与请求的撤回 Waiver and Withdrawal
39 陪审或法官审判 Jury or Bench Trial
39b 逾期请求陪审的酌情许可 Discretionary Jury Trial
39c 咨询性陪审团 Advisory Jury
41 诉讼的驳回和撤回 Dismissal of Actions
41a 自愿撤诉 Voluntary Dismissal
41a1 依法自行撤诉 Dismissal Without a Court Order
41a1ai 单方通知撤诉 Notice of Dismissal
41a1aii 协议撤诉 Stipulated Dismissal
41a1b 两次撤诉规则 Two-Dismissal Rule
41a2 法院批准的撤诉 Court-Ordered Dismissal
41b 非自愿驳回 Involuntary Dismissal
42 合并审理与分别审理 Consolidation and Separate Trials
45 传唤令 Subpoena
45b 传唤令的送达 Service of a Subpoena
45c 遵守传唤令的地点 Place of Compliance
45d 传唤令异议与保护 Subpoena Objections and Protection
45d3 撤销或修改传唤令 Quashing or Modifying a Subpoena
45g 藐视法庭 Contempt
46 保留异议 Preserving Objections
47 陪审员选任 Selecting Jurors
48 陪审团人数和表决 Jury Size and Verdict
48a 陪审员人数 Number of Jurors
48b 裁决的一致性 Unanimity
48c 逐一询问陪审员 Polling the Jury
49 陪审团裁决形式 Forms of Jury Verdict
49a 特别裁决 Special Verdict
49b 附书面问题的一般裁决 General Verdict with Answers to Written Questions
49b3 答案一致但与一般裁决冲突 Answers Inconsistent with the Verdict
49b4 书面答案相互矛盾 Inconsistent Answers
50 法律上判决 Judgment as a Matter of Law
50a 庭审中的法律上判决动议 Motion for Judgment as a Matter of Law
50b 续提法律上判决动议 Renewed Motion for Judgment as a Matter of Law
50c 对新审动议的附条件裁定 Conditional Ruling on a New Trial
51 陪审团指示 Jury Instructions
51a 提交陪审团指示请求 Requests for Instructions
51b 陪审团指示的告知与异议机会 Notice of Instructions
51c 对陪审团指示的异议 Objections to Instructions
51d1 陪审团指示错误的保留 Preserving Instructional Error
51d2 显见错误 Plain Error
52 法官的事实认定与法律结论 Findings and Conclusions
52a6 明显错误审查 Clear Error Review
52b 修改或补充事实认定 Amended Findings
52c 部分事实认定后的判决 Judgment on Partial Findings
54 判决与诉讼费用 Judgment and Costs
54b 部分终局判决 Partial Final Judgment
54c 救济范围 Scope of Relief
55 缺席登记与缺席判决 Default and Default Judgment
55a 缺席登记 Entry of Default
55b 缺席判决 Default Judgment
55b1 书记官作出的缺席判决 Default Judgment by the Clerk
55b2 法官作出的缺席判决 Default Judgment by the Court
55c 撤销缺席登记或缺席判决 Setting Aside Default
56 简易判决 Summary Judgment
56b 简易判决的申请期限 Timing of Summary Judgment
56c 简易判决的举证要求 Summary Judgment Evidence
56d 未能取得必要证据时的救济 Unavailable Facts
56f 法院主动判决 Judgment on the Court’s Initiative
58 判决登记 Entry of Judgment
59 新审与变更判决 New Trial and Amendment of Judgment
59a 新审 New Trial
59b 申请新审的期限 Time to Move for a New Trial
59d 法院主动命令新审 Court-Ordered New Trial
59e 变更判决动议 Motion to Alter or Amend Judgment
60 判决救济 Relief from Judgment
60a 笔误更正 Clerical Corrections
60b 撤销终局判决 Relief from a Final Judgment
60b1 错误或可原谅的疏忽 Mistake or Excusable Neglect
60b2 新发现的证据 Newly Discovered Evidence
60b3 欺诈或不当行为 Fraud or Misconduct
60b4 无效判决 Void Judgment
60b5 判决已获履行或继续执行有失公平 Satisfaction or Inequitable Prospective Relief
60b6 其他特殊救济理由 Extraordinary Circumstances
60c 申请判决救济的期限 Time to Seek Relief
60d3 欺诈法院 Fraud on the Court
61 无害错误 Harmless Error
62 判决执行的暂缓 Stay of Enforcement
62a 自动暂缓执行 Automatic Stay
62b 提供担保暂缓执行 Stay by Bond or Security
62c 特定裁定不自动暂缓的例外 Exceptions to Automatic Stay
63 继任法官 Successor Judge
64 诉前财产保全 Provisional Remedies
65 禁令与临时限制令 Injunctions and Restraining Orders
65a 初步禁令 Preliminary Injunction
65b 临时限制令 Temporary Restraining Order
65b1 未经通知的临时限制令 Ex Parte Temporary Restraining Order
65b2 临时限制令的期限 Duration of a Temporary Restraining Order
65c 禁令担保 Security for an Injunction
65d 禁令内容与拘束范围 Scope of an Injunction
65d2 受禁令约束的人 Persons Bound by an Injunction
66 财产接管人 Receivers
68 和解要约 Offer of Judgment
81 移送后的程序 Procedure After Removal
81c3 移送后的陪审请求 Jury Demand After Removal
AP3 提起上诉 Taking an Appeal
AP4 上诉通知期限 Time to Appeal
AP4a4 影响上诉期限的判后动议 Postjudgment Motions and Appeal Time
AP38 轻率上诉的制裁 Frivolous Appeal
CR11 认罪答辩 Pleas
CR16 刑事证据披露 Criminal Discovery
CR17 刑事传唤令 Criminal Subpoena
CR23 刑事审判的陪审团组成 Criminal Jury
CR31 较轻包含罪的裁决 Lesser Included Offense
CR52 刑事审判错误 Trial Error
CR52a 无害错误 Harmless Error
CR52b 显见错误 Plain Error
1.6 律师保密义务 Duty of Confidentiality
103 证据裁定与异议 Evidentiary Rulings
103a 保留证据异议 Preserving Error
103d 避免陪审团接触不可采证据 Shielding the Jury
103e 显见错误 Plain Error
104 证据采纳的前提问题 Preliminary Questions
104a 法官裁定的前提问题 Preliminary Questions for the Judge
104b 附条件相关性 Conditional Relevance
104c 陪审团退庭后的听证 Hearing Outside the Jury’s Presence
104d 被告就前提问题作证 Testimony by the Accused
105 限制用途指示 Limiting Instruction
106 完整性规则 Rule of Completeness
107 示意材料 Illustrative Aids
201 司法认知 Judicial Notice
201b 可司法认知的事实 Judicially Noticeable Facts
201c 采取司法认知的方式 Taking Judicial Notice
201e 就司法认知陈述意见的机会 Opportunity to Be Heard
201f 司法认知对陪审团的效力 Jury Instructions on Judicial Notice
301 民事推定 Civil Presumptions
302 州法对推定的影响 State Law on Presumptions
401 相关性 Relevance
402 相关证据的可采性 Admissibility of Relevant Evidence
403 证明价值与不公平偏见等风险的权衡 Balancing Probative Value and Unfair Prejudice
404 品格与其他行为证据 Character and Other Acts
404a 品格证据 Character Evidence
404a1 禁止用性格推断行为 Propensity Ban
404a2 刑事案件的品格例外 Criminal Character Exceptions
404a2a 被告的品格 Defendant’s Character
404a2b 被害人的品格 Victim’s Character
404a2c 杀人案中被害人的平和品格 Victim’s Peacefulness
404a3 证人品格 Witness Character
404b 其他行为证据 Other-Acts Evidence
404b1 禁止以其他行为证明倾向 Forbidden Propensity Use
404b2 其他行为的非倾向用途 Permitted Non-Propensity Uses
404b3 检方的事先通知义务 Prosecution Notice
405 品格的证明方法 Methods of Proving Character
405a 名声或意见 Reputation or Opinion
405b 品格为要件时的具体行为 Specific Instances of Conduct
406 习惯与惯例 Habit and Routine Practice
407 事后补救措施 Subsequent Remedial Measures
408 和解要约与谈判 Compromise Offers and Negotiations
408a 和解证据的禁止用途 Prohibited Uses of Settlement Evidence
408b 和解证据的其他用途 Other Uses of Settlement Evidence
409 支付或承诺支付医疗费 Offers to Pay Medical Expenses
410 认罪答辩与认罪协商 Pleas and Plea Discussions
411 责任保险 Liability Insurance
412 被害人性行为证据的限制 Rape Shield Rule
412b1 刑事案件的性行为证据例外 Criminal Rape Shield Exceptions
412b2 民事案件的性行为证据例外 Civil Rape Shield Exception
413 刑事性侵案的既往性侵行为 Prior Sexual Assaults
414 儿童猥亵案的既往猥亵行为 Prior Child Molestation
415 民事性侵与儿童猥亵案的既往行为 Prior Sexual Misconduct in Civil Cases
501 特权的适用法律 Governing Law of Privilege
502 特权与工作成果保护的放弃 Waiver of Privilege and Work Product
502a 同一事项的特权放弃 Subject-Matter Waiver
502b 无意披露 Inadvertent Disclosure
502d 法院的不放弃特权命令 Nonwaiver Order
601 证人资格 Witness Competency
602 亲身知识 Personal Knowledge
603 作证宣誓或郑重承诺 Oath or Affirmation
604 口译员 Interpreters
605 主审法官作证的限制 Judge as a Witness
606 陪审员作证的限制 Juror as a Witness
606b 陪审员对裁决的质疑 No-Impeachment Rule
607 弹劾证人的主体 Who May Impeach
608 证人的诚实品格 Witness’s Character for Truthfulness
608a 诚实品格的名声与意见证据 Reputation or Opinion for Truthfulness
608b 涉及诚信的具体行为 Specific Acts Bearing on Truthfulness
609 以定罪记录弹劾 Impeachment by Conviction
609a1 重罪定罪弹劾 Felony Impeachment
609a1b 被告本人重罪记录的权衡 Felony Impeachment of the Accused
609a2 不诚实或虚假陈述罪的定罪 Crimes of Dishonesty or False Statement
609b 超过十年的定罪记录 Old Convictions
609c 赦免等措施对定罪弹劾的影响 Pardons and Annulments
609d 少年裁判记录 Juvenile Adjudications
609e 上诉中的定罪 Pending Appeal
610 宗教信仰与可信度 Religious Beliefs
611 询问证人的方式与顺序 Mode and Order of Examination
611a 法官对询问的管理 Court Control of Examination
611b 交叉询问范围 Scope of Cross-Examination
611c 诱导性问题 Leading Questions
612 唤起记忆 Refreshing Recollection
613 证人的先前陈述 Prior Statements of Witnesses
613b 先前不一致陈述的外部证据 Extrinsic Evidence of a Prior Inconsistent Statement
614 法官传唤或询问证人 Court Examination of Witnesses
615 证人隔离 Sequestration of Witnesses
701 普通证人的意见 Lay Opinion
702 专家证言 Expert Testimony
703 专家意见的依据 Bases of Expert Opinion
704 最终争点意见 Ultimate Issue
704b 专家对刑事被告心理状态发表意见的限制 Mental-State Testimony
705 专家意见基础的披露 Disclosure of Underlying Facts
801 传闻的定义与排除 Hearsay Definitions and Exclusions
801a 陈述 Statement
801b 陈述人 Declarant
801c 传闻的定义 Hearsay
801d 依法不属于传闻的陈述 Hearsay Exclusions
801d1 作证者的先前陈述 Witness’s Prior Statement
801d1a 宣誓作出的先前不一致陈述 Prior Inconsistent Statement Under Oath
801d1b 先前一致陈述 Prior Consistent Statement
801d1c 先前辨认 Prior Identification
801d2 对方当事人的陈述 Opposing Party’s Statement
801d2a 对方当事人本人的陈述 Party’s Own Statement
801d2b 对方采纳的陈述 Adoptive Admission
801d2c 获授权者的陈述 Authorized Statement
801d2d 代理人或雇员的陈述 Agent or Employee Statement
801d2e 共谋者的陈述 Coconspirator Statement
802 传闻排除原则 Rule Against Hearsay
803 无须证明陈述人不能出庭的传闻例外 Hearsay Exceptions Regardless of Availability
8031 即时感知陈述 Present Sense Impression
8032 激动陈述 Excited Utterance
8033 当时的心理、情绪或身体状态 Then-Existing State of Mind or Condition
8034 为医疗诊断或治疗所作的陈述 Statements for Medical Diagnosis or Treatment
8035 记录的过去回忆 Recorded Recollection
8036 业务记录 Business Records
8037 业务记录中没有记载 Absence of a Business Record
8038 公共记录 Public Records
8038aii 执法人员观察记录的限制 Law Enforcement Observations
8038aiii 依法调查的事实认定 Investigative Findings
8039 生命事件登记记录 Public Records of Vital Statistics
80310 公共记录中没有记载 Absence of a Public Record
80311 宗教组织的家族史记录 Religious Organization Records
80312 婚姻、洗礼等证明 Certificates of Marriage or Baptism
80313 家庭记录 Family Records
80314 影响财产权的文书记录 Records Affecting Property
80315 影响财产权的文书陈述 Statements Affecting Property
80316 古旧文书中的陈述 Ancient Documents
80317 市场报告与商业出版物 Market Reports
80318 专业论著 Learned Treatises
80319 个人或家族史的名声证据 Family History Reputation
80320 边界或历史的名声证据 Reputation Concerning Boundaries or History
80321 品格名声 Reputation as to Character
80322 先前的定罪判决 Judgment of Conviction
80323 身份、历史或边界判决 Judgments on History or Boundaries
804 须证明陈述人不能出庭的传闻例外 Hearsay Exceptions for Unavailable Declarants
804a 陈述人不能出庭 Unavailability
804a1 因特权免于作证 Privilege
804a2 经命令仍拒绝作证 Refusal to Testify
804a3 丧失记忆 Lack of Memory
804a4 死亡或身心疾病 Death or Infirmity
804a5 无法促使到场或作证 Absence Despite Reasonable Efforts
804b1 先前证言 Former Testimony
804b2 临终陈述 Dying Declaration
804b3 违背自身利益的陈述 Statement Against Interest
804b3b 不利于己的刑事陈述须有佐证 Corroborating Circumstances
804b4 个人或家族史陈述 Personal or Family History
804b6 因不当行为丧失异议权 Forfeiture by Wrongdoing
805 多重传闻 Hearsay Within Hearsay
806 攻击或支持陈述人的可信度 Declarant Credibility
807 传闻的剩余例外 Residual Exception
901 鉴真 Authentication
901b1 知情证人鉴真 Witness with Knowledge
901b2 非专家辨认笔迹 Lay Handwriting Identification
901b3 专家或事实裁判者比对鉴真 Comparison with an Authenticated Specimen
901b4 独特特征鉴真 Distinctive Characteristics
901b5 声音辨认 Voice Identification
901b6 电话通话鉴真 Telephone Conversations
901b7 公共文件鉴真 Public Records
901b8 古旧文书鉴真 Ancient Documents
901b9 程序或系统鉴真 Process or System
902 自我鉴真 Self-Authentication
9021 盖章签字的国内公文 Sealed Domestic Public Documents
9022 未盖章的国内公文 Unsealed Domestic Public Documents
9023 外国公文 Foreign Public Documents
9024 公共记录的认证副本 Certified Copies of Public Records
9025 官方出版物 Official Publications
9026 报刊 Newspapers and Periodicals
9027 商业标识 Trade Inscriptions
9028 公证文书 Acknowledged Documents
9029 商业票据 Commercial Paper
90211 经认证的国内业务记录 Certified Domestic Records
90212 经认证的境外业务记录 Certified Foreign Records
90213 经认证的电子记录 Certified Electronic Records
90214 经认证的电子数据副本 Certified Data Copies
1001 原件与复制件的定义 Originals and Duplicates
1001d 原件 Original
1001e 复制件 Duplicate
1002 最佳证据规则 Best Evidence Rule
1003 复制件的可采性 Admissibility of Duplicates
1004 无须原件的例外 Exceptions to the Original Requirement
1004a 原件遗失或毁损 Lost or Destroyed Originals
1004b 无法以司法程序取得原件 Unobtainable Original
1004c 对方控制原件而不提交 Original Controlled by the Opponent
1004d 枝节事项 Collateral Matters
1005 公共记录副本 Copies of Public Records
1006 大量材料的摘要 Summaries of Voluminous Materials
1007 以对方证言或书面陈述证明内容 Opponent’s Testimony or Statement
1008 原件争议中的裁判分工 Functions of Court and Jury
1101 证据规则的适用范围 Applicability of the Evidence Rules
1101c 特权规则的适用 Scope of Privileges
1101d 证据规则通常不适用的程序 Exempt Proceedings
1101d2 大陪审团程序 Grand Jury Proceedings
CR12.1 不在场抗辩的通知 Alibi Notice
S1251 最高法院的原审管辖 Supreme Court Original Jurisdiction
S1257 最高法院复审州法院判决 Review of State Judgments
S1291 终局判决上诉 Final Judgment Rule
S1292 中间裁定上诉 Interlocutory Appeal
S1292a 法定中间上诉 Interlocutory Appeal as of Right
S1292a1 禁令裁定的上诉 Injunction Appeal
S1292b 经认证的许可上诉 Certified Interlocutory Appeal
S1331 联邦问题管辖 Federal Question Jurisdiction
S1332 分散管辖 Diversity Jurisdiction
S1332a2 涉外分散管辖 Alienage Jurisdiction
S1332a3 两侧均有外国人的分散管辖 Additional Foreign Parties
S1332c1 公司公民身份 Corporate Citizenship
S1332c2 法定代理人的州籍 Representative Citizenship
S1332d 大型集团诉讼管辖 Class Action Fairness Act
S1335 成文法型互争权利诉讼 Statutory Interpleader
S1338 专利与版权管辖 Patent and Copyright Jurisdiction
S1367 补充管辖 Supplemental Jurisdiction
S1367b 分散管辖中对原告的限制 Diversity Restrictions
S1367c 酌情拒绝补充管辖 Discretion to Decline Jurisdiction
S1367d 诉讼时效中止 Tolling
S1369 多方多地事故管辖 Multiparty Accident Jurisdiction
S1391 审判地区 Venue
S1391b1 依被告住所确定审判地区 Residence-Based Venue
S1391b2 依关键事件或财产所在地确定审判地区 Events or Property Venue
S1391b3 兜底审判地区 Fallback Venue
S1391c 被告居住地认定 Residence for Venue
S1391d 多司法区州内的公司住所 Corporate Residence in Multidistrict States
S1397 互争权利诉讼的审判地区 Interpleader Venue
S1402 针对美国政府的诉讼地点 Venue Against the United States
S1404 为便利而移转案件 Transfer for Convenience
S1406 审判地区不当时的移转或驳回 Improper Venue
S1407 多地区诉讼合并审前程序 Multidistrict Litigation
S1441 移送联邦法院 Removal
S1441b2 法院地被告规则 Forum-Defendant Rule
S1441c 移送后分离无关请求 Severance on Removal
S1442 联邦官员移送 Federal Officer Removal
S1443 民权案件移送 Civil Rights Removal
S1446 移送程序 Removal Procedure
S1447 发回州法院 Remand
S1447c 发回动议 Motion to Remand
S1447d 发回裁定的复审 Review of Remand Orders
S1447e 移送后追加被告 Post-Removal Joinder
S1453 集团诉讼移送 Class Action Removal
S1454 专利与版权案件移送 Patent and Copyright Removal
S1651 非常令状 Extraordinary Writs
S1652 州法作为裁判依据 Rules of Decision Act
S1701j 转让即到期条款 Due-on-Sale Clause
S1738 充分信任与尊重 Full Faith and Credit
S1746 未经宣誓的书面声明 Unsworn Declarations
S1783 海外美国人的传唤 Overseas Subpoenas
S1832 盗窃商业秘密 Theft of Trade Secrets
S1870 无因回避 Peremptory Challenges
S1981 订约中的种族平等 Equal Contract Rights
S1982 财产交易中的种族平等 Equal Property Rights
S1983 以州权力侵害联邦权利的民事救济 Civil Rights Action
S2072 联邦程序规则的制定权限 Rules Enabling Act
S2101 向最高法院申请复审的期限 Time for Supreme Court Review
S2107 民事上诉期限 Civil Appeal Deadline
S2254 联邦人身保护令 Federal Habeas Corpus
S2361 互争权利诉讼中的送达与禁令 Interpleader Process and Injunctions
S2703 政府调取电子通信 Government Access to Stored Communications
S3601 公平住房 Fair Housing
S3604 住房买卖与出租中的歧视 Housing Discrimination
S14706 承运人的货损责任 Carrier Liability
S1-103 普通法的补充适用 Supplementary Common Law
S1-201 商法术语 Commercial Definitions
S1-303 履行过程、交易习惯与行业惯例 Course of Performance, Dealing and Trade Usage
S1-304 诚信义务 Good Faith
S1-306 违约请求权的放弃 Waiver After Breach
S1-308 权利保留 Reservation of Rights
S2-103 买卖合同术语 Sales Definitions
S2-104 商人身份 Merchant Status
S2-105 货物的定义 Goods
S2-107 与土地分离的货物 Goods Severed from Realty
S2-201 货物买卖的书面要求 Statute of Frauds
S2-2012 商人确认函 Merchant Confirmation
S2-2013 书面要求的例外 Statute of Frauds Exceptions
S2-202 口头证据规则 Parol Evidence Rule
S2-204 买卖合同的成立 Formation of a Sales Contract
S2-205 商人的确定要约 Firm Offer
S2-206 要约与承诺 Offer and Acceptance
S2-207 格式之争 Battle of the Forms
S2-209 合同修改与权利放弃 Modification and Waiver
S2-210 权利转让与履行委托 Assignment and Delegation
S2-302 显失公平 Unconscionability
S2-304 价款的支付形式 Price Payable in Money or Otherwise
S2-305 价格未定的合同 Open Price Term
S2-306 产量合同、需求合同与独家交易 Output, Requirements and Exclusive Dealing
S2-3061 产量合同与需求合同 Output and Requirements Contracts
S2-3062 独家交易的最大努力义务 Best Efforts in Exclusive Dealing
S2-307 一次交付与分批交付 Single or Multiple Deliveries
S2-308 交货地点 Place of Delivery
S2-309 履行时间与终止通知 Time and Termination Notice
S2-310 付款期限 Time for Payment
S2-311 指定履行细节 Specification of Performance
S2-312 所有权担保 Warranty of Title
S2-313 明示担保 Express Warranty
S2-314 适销性默示担保 Implied Warranty of Merchantability
S2-315 特定用途适合性担保 Fitness for a Particular Purpose
S2-316 担保的排除与限制 Warranty Disclaimers
S2-318 担保的第三人受益人 Third-Party Warranty Beneficiaries
S2-401 所有权移转 Passing of Title
S2-501 货物特定化 Identification of Goods
S2-503 提交货物 Tender of Delivery
S2-504 装运合同 Shipment Contract
S2-507 交货与付款条件 Effect of Tender
S2-509 无违约时的风险转移 Risk of Loss Without Breach
S2-510 违约对风险转移的影响 Risk of Loss After Breach
S2-511 提交付款 Tender of Payment
S2-601 完美交付规则 Perfect Tender Rule
S2-602 拒收的方式和效力 Rejection of Goods
S2-603 商人买方拒收后的义务 Merchant Buyer’s Duties
S2-604 拒收后的处置 Disposition of Rejected Goods
S2-605 未说明拒收理由的后果 Waiver of Objections
S2-606 受领货物 Acceptance of Goods
S2-607 受领后的义务与违约通知 Notice of Breach After Acceptance
S2-608 撤销受领 Revocation of Acceptance
S2-609 要求充分履约保证 Adequate Assurance of Performance
S2-610 预期违约 Anticipatory Repudiation
S2-611 撤回预期违约 Retraction of Repudiation
S2-612 分期交付合同 Installment Contract
S2-613 特定货物意外灭失 Casualty to Identified Goods
S2-615 商业履行不可行 Commercial Impracticability
S2-702 买方无力偿债时的救济 Seller’s Remedies on Insolvency
S2-704 未完工货物的处理 Unfinished Goods
S2-706 卖方转售救济 Seller’s Resale
S2-708 卖方损害赔偿 Seller’s Damages
S2-7082 卖方的利润损失 Lost Profits
S2-709 价款之诉 Action for the Price
S2-710 卖方附带损害 Seller’s Incidental Damages
S2-711 买方的一般救济 Buyer’s Remedies
S2-712 替代购买 Cover
S2-713 买方的市价差额赔偿 Market Damages
S2-714 受领货物后的损害赔偿 Damages for Accepted Goods
S2-715 买方附带与间接损害 Incidental and Consequential Damages
S2-716 实际履行与取回货物 Specific Performance and Replevin
S2-717 从价款中扣除损失 Deduction of Damages
S2-718 约定损害赔偿与预付款返还 Liquidated Damages and Restitution
S2-719 约定救济的限制 Contractual Limitation of Remedies
S2-721 欺诈救济 Remedies for Fraud
S2-725 买卖合同诉讼时效 Statute of Limitations
S2a-401 租赁履约保证 Adequate Assurance in Leases
S2a-402 租赁预期违约 Lease Repudiation
S3-311 以票据和解清偿 Accord and Satisfaction by Instrument
S8-113 证券买卖书面要求 Securities Contracts
S9-334 附着物担保的优先权 Fixture Priority
S9-406 债权转让通知 Notification of Assignment
S9-609 违约后取回担保物 Repossession
S1 直接适用的宪法保障 Constitutional Guarantee
S2 宪法授权 Constitutional Authority
S3 参议院的弹劾审判 Impeachment Trial
S4 共和政体保障 Guarantee Clause
S5 国会执行修正案的权力 Congressional Enforcement Power
S6 议员立法豁免 Legislative Immunity
S7 两院通过与呈送总统 Bicameralism and Presentment
S8 国会列举权力 Enumerated Powers
S9 国会权力的限制 Limits on Congress
S10 国家权力的限制 Constitutional Limits
S13 联邦飞地刑法适用 Assimilative Crimes Act
S16 醉酒与缔约能力 Intoxication
S17 精神失常抗辩 Insanity Defense
S19 以行为表示合意 Conduct as Manifestation of Assent
S20 合同误解 Misunderstanding
S23 双方意思表示的相互关联 Mutual Assent
S27 拟另签正式文书 Written Memorial
S32 承诺方式的选择 Acceptance by Promise or Performance
S33 条款确定性 Certainty
S41 要约因时间经过而失效 Lapse of Time
S45 单务合同开始履行后的选择权 Option Created by Part Performance
S46 公开要约的撤销 Revocation of a Public Offer
S51 知悉要约后完成履行 Completing Performance with Knowledge
S54 履行承诺的通知 Notice of Acceptance by Performance
S62 以开始履行作出承诺 Acceptance by Beginning Performance
S69 沉默构成承诺 Acceptance by Silence
S71 对价中的交换 Bargained-for Exchange
S73 既存义务规则 Preexisting Duty
S74 放弃争议请求 Settlement of Claims
S76 附条件允诺 Conditional Promise
S77 虚幻允诺 Illusory Promise
S81 对价与动机 Consideration and Motive
S82 超过时效的债务承诺 Time-Barred Debt
S83 破产免责债务的新允诺 Discharged Debt
S84 对条件的放弃 Waiver of a Condition
S85 对可撤销义务的追认 Ratification
S86 既往利益与承诺 Material Benefit Rule
S87 选择权合同 Option Contract
S89 待履行合同的修改 Modification of an Executory Contract
S90 允诺禁反言 Promissory Estoppel
S116 主要目的例外 Main Purpose Rule
S130 一年内无法履行的合同 One-Year Provision
S133 书面凭证的用途 Memorandum
S139 信赖与书面要求 Reliance and the Statute of Frauds
S151 错误的定义 Mistake
S152 共同错误 Mutual Mistake
S153 单方错误 Unilateral Mistake
S154 错误风险的承担 Allocation of Risk
S155 因错误而更正文书 Reformation for Mistake
S157 过失与错误救济 Fault in Mistake
S159 虚假陈述 Misrepresentation
S160 积极隐瞒 Concealment
S161 不披露重要事实 Nondisclosure
S162 欺诈或重大虚假陈述 Fraudulent or Material Misrepresentation
S163 欺诈导致未形成合意 Fraud in the Execution
S164 因虚假陈述撤销合同 Avoidance for Misrepresentation
S165 纠正虚假陈述 Cure of Misrepresentation
S166 虚假陈述与文书更正 Reformation for Misrepresentation
S174 身体强制 Physical Compulsion
S175 胁迫 Duress
S176 不当威胁 Improper Threat
S177 不当影响 Undue Influence
S179 公共政策 Public Policy
S181 违反许可要求 Licensing Requirements
S182 不当履行目的 Improper Purpose
S198 违法合同中的返还 Restitution for Unenforceable Agreements
S203 合同解释的顺序 Standards of Interpretation
S204 补充未约定的必要条款 Supplying an Omitted Term
S205 诚信与公平交易 Good Faith and Fair Dealing
S206 对起草方不利的解释 Contra Proferentem
S208 显失公平 Unconscionability
S217 书面合同的口头先决条件 Oral Condition Precedent
S227 有利于避免权利丧失的解释 Preference Against Forfeiture
S228 满意条件 Satisfaction Clause
S229 避免不成比例的权利丧失 Excuse to Avoid Forfeiture
S230 第三方网络内容责任限制 Online Platform Immunity
S234 履行顺序 Order of Performance
S236 全部违约与部分违约 Total and Partial Breach
S240 可分合同 Divisible Contract
S241 重大违约 Material Breach
S243 完全违约的救济 Damages for Total Breach
S245 阻碍条件成就 Prevention of a Condition
S250 预期违约 Repudiation
S251 充分履约保证 Adequate Assurance
S256 撤回预期违约 Retraction of Repudiation
S257 要求继续履行 Urging Performance
S261 履行不可行 Impracticability
S262 履行人死亡或丧失能力 Death or Incapacity
S264 政府禁令导致无法履行 Government Regulation
S265 合同目的落空 Frustration of Purpose
S267 履行不能对相互义务的影响 Effect of Excused Nonperformance
S269 暂时无法履行或目的落空 Temporary Impracticability or Frustration
S272 免责后的救济 Relief After Discharge
S281 和解与清偿 Accord and Satisfaction
S301 集体谈判协议的联邦救济 Collective Bargaining Agreements
S302 意定与附带受益人 Intended and Incidental Beneficiaries
S307 实际履行救济 Specific Performance
S309 对第三人受益人的抗辩 Defenses Against a Beneficiary
S311 受益人权利的变更和消灭 Modification of Beneficiary Rights
S318 履行义务的委托 Delegation of Duties
S322 限制转让条款 Prohibition of Assignment
S324 债权转让的意思表示 Intent to Assign
S328 合同的概括转让 Assignment of a Contract
S332 无偿转让的撤销 Revocation of Gratuitous Assignments
S347 期待利益赔偿 Expectation Damages
S348 损失难以确定时的计算 Alternative Measures of Loss
S350 减损义务 Mitigation
S351 损害可预见性 Foreseeability
S352 损害确定性 Certainty of Damages
S356 约定赔偿与罚金 Liquidated Damages and Penalties
S362 破产自动中止 Bankruptcy Stay
S373 非违约方的返还请求 Restitution for the Injured Party
S374 违约方的返还请求 Restitution for the Breaching Party
S377 免责后的返还 Restitution After Discharge
S381 撤销权的行使期限 Time to Avoid a Contract
S726 先行处置担保物 One-Action Rule
S922 非法持枪 Unlawful Firearm Possession
S1.07 同一行为涉及多罪 Multiple Offenses
S2.01 自愿行为与不作为 Voluntary Act and Omission
S2.02 犯意的四个层级 Levels of Culpability
S2.03 刑法因果关系 Criminal Causation
S2.04 事实或法律认识错误 Mistake of Fact or Law
S2.05 严格责任 Strict Liability
S2.06 共犯责任 Accomplice Liability
S2.08 醉酒抗辩 Intoxication
S2.09 胁迫抗辩 Duress
S2.11 同意抗辩 Consent
S3.02 紧急避险 Necessity
S3.04 正当防卫 Self-Defense
S3.09 错误判断防卫必要性 Mistaken Justification
S4.01 精神失常抗辩 Insanity
S4.03 精神失常抗辩的程序 Insanity Procedure
S5.01 犯罪未遂 Attempt
S5.02 教唆 Solicitation
S5.03 共谋 Conspiracy
S5.04 未完成罪的责任限制 Inchoate Liability
S5.05 未完成罪的分级与合并 Grading and Merger
S5.4 本票与按揭的转让 Transfer of Note and Mortgage
S5.5 按揭转让后的付款 Payments After Assignment
S210.2 谋杀 Murder
S210.3 非预谋杀人 Manslaughter
S211.1 轻微与加重攻击 Simple and Aggravated Assault
S212.1 绑架 Kidnapping
S212.2 非法限制人身自由 Felonious Restraint
S212.3 非法拘禁 False Imprisonment
S213.1 强奸 Rape
S213.6 性犯罪的特别规定 Sexual Offense Provisions
S220.1 放火 Arson
S221.1 入室盗窃 Burglary
S222.1 抢劫 Robbery
S223 统一盗窃罪 Consolidated Theft
S223.0 剥夺财产的含义 Intent to Deprive
S223.1 盗窃罪的合并 Consolidation of Theft
S223.2 非法取得财物 Theft by Unlawful Taking
S223.3 欺骗取得财物 Theft by Deception
S223.5 侵占遗失或误交财物 Theft of Lost or Misdelivered Property
S223.6 收受赃物 Receiving Stolen Property
S223.7 盗取服务 Theft of Services
S223.8 未按约定处分财物 Failure to Make Required Disposition
S224.2 制作赝品 Criminal Simulation
S242.3 妨碍逮捕或起诉 Hindering Apprehension or Prosecution
T1 故意 Intent
T5 零部件供应商责任 Component Supplier Liability
T16 故意转移 Transferred Intent
T20 异常危险活动 Abnormally Dangerous Activities
T46 故意造成精神痛苦 Intentional Infliction of Emotional Distress
T76 为他人防卫 Defense of Others
S218 侵害动产 Trespass to Chattels
S283a 儿童的注意标准 Child Standard of Care
S316 父母的监督义务 Parental Duty to Control
S319 管控危险人员的义务 Duty to Control a Dangerous Person
S339 吸引性妨害 Attractive Nuisance
S402a 严格产品责任 Strict Products Liability
S402b 产品虚假陈述 Product Misrepresentation
S414 保留控制权的责任 Retained Control
S460 后续人身伤害 Subsequent Bodily Harm
S519 异常危险活动的严格责任 Strict Liability for Abnormally Dangerous Activities
S520 异常危险活动的判断因素 Abnormally Dangerous Activities
S520b 异常危险活动与非法侵入者 Trespassers and Abnormally Dangerous Activities
S523 自愿承担风险 Assumption of Risk
S552 过失虚假陈述 Negligent Misrepresentation
S652b 侵扰独处 Intrusion Upon Seclusion
S766 故意干扰合同 Intentional Interference with Contract
S892b 因错误或胁迫作出的同意 Consent Under Mistake or Duress
A1 言论、宗教、新闻与集会自由 Freedom of Expression and Religion
A2 持有和携带武器的权利 Right to Keep and Bear Arms
A3 禁止强制士兵驻扎民宅 Quartering of Soldiers
A4 禁止不合理搜查与扣押 Search and Seizure
A5 联邦正当程序及刑事被告保障 Federal Due Process and Criminal Safeguards
A6 刑事审判权利 Criminal Trial Rights
A7 民事陪审权 Civil Jury Trial
A8 禁止过度保释金、罚金与残酷刑罚 Excessive Bail, Fines and Cruel Punishments
A9 未列举权利 Unenumerated Rights
A10 州与人民的保留权力 Reserved Powers
A11 州主权豁免 State Sovereign Immunity
A12 总统和副总统选举程序 Presidential Elections
A13 废除奴隶制与强迫劳役 Abolition of Slavery
A14 各州的正当程序与平等保护 Due Process and Equal Protection
A15 禁止投票权上的种族歧视 Voting Rights and Race
A16 联邦所得税权 Federal Income Tax
A18 全国禁酒 Prohibition
A19 禁止投票权上的性别歧视 Women’s Suffrage
A21 废除禁酒令与州酒类监管 Repeal of Prohibition
A24 联邦选举中的人头税禁令 Poll Tax Ban
A26 年满十八岁的选举权 Voting Age
A132 国会执行废奴禁令的权力 Enforcement of the Abolition of Slavery
A145 国会纠正各州侵犯公民权利的权力 Civil Rights Enforcement Power
A152 国会执行平等投票权的权力 Voting Rights Enforcement Power
C1 国会立法权 Legislative Power
C2 总统行政权 Executive Power
C3 联邦司法权 Federal Judicial Power
C4 州际关系 Interstate Relations
C5 修宪程序 Constitutional Amendment Process
C6 联邦法的最高效力 Federal Supremacy
C12 众议院组成与选举 House Representation
C13 参议院的组成和职权 Senate Powers
C16 议员立法豁免 Legislative Immunity
C17 立法程序和总统否决权 Presentment and Veto
C18 国会列举权力 Enumerated Powers
C181 征税与开支权 Taxing and Spending Power
C183 商业条款 Commerce Clause
C188 专利与版权授权 Patent and Copyright Power
C1818 必要且适当条款 Necessary and Proper Clause
C19 联邦立法权的限制 Limits on Congress
C110 各州立法权的限制 Limits on States
C1103 州际协定条款 Compact Clause
C21 总统选举与任期 Presidential Election and Term
C22 总统的任命、军事与外交权 Presidential Powers
C31 联邦法院与法官的任职保障 Federal Judges
C32 联邦法院的管辖范围 Federal Jurisdiction
C41 充分信任与尊重 Full Faith and Credit
C42 州际特权与豁免 Privileges and Immunities
C43 新州与联邦领地 New States and Territories
C44 共和政体保障 Guarantee Clause
C62 最高条款 Supremacy Clause
S2a 租赁合同 Leases
S9-10 禁止追溯刑事立法与剥夺公权法案 Ex Post Facto Laws and Bills of Attainder
S2-508 卖方补救权 Seller’s Right to Cure
S2-5081 履行期内的补救 Cure Before the Deadline
S2-5082 履行期后的补救 Cure After the Deadline
37e1 减轻电子证据灭失损害的措施 Curative Measures
37e2 故意毁灭电子证据的制裁 Intentional Spoliation Sanctions
`.trim().split('\n')) {
    const [key, zh, ...en] = line.split(' ');
    terms.set(key, {zh, en:en.join(' ')});
  }

  const sourceNames = {CIV:'civpro', CL:'conlaw', CON:'contracts', CRIM:'criminal', EVI:'evidence', RP:'property', TOR:'torts'};
  const names = '零 一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 二十一 二十二 二十三 二十四 二十五 二十六'.split(' ');
  const ordinals = 'zero first second third fourth fifth sixth seventh eighth ninth tenth eleventh twelfth thirteenth fourteenth fifteenth sixteenth seventeenth eighteenth nineteenth twentieth twenty-first twenty-second twenty-third twenty-fourth twenty-fifth twenty-sixth'.split(' ');
  const number = s => Number(s) || names.indexOf(s);
  const amendment = new RegExp('(?:' + ordinals.slice(1).reverse().join('|') + '|[0-9]+(?:st|th|rd|nd))\\s+Am(?:endment)?s?\\b\\.?','gi');
  const code = String.raw`(?:\d[Aa]?[-‑–−]\d{3}|\d+(?:\.\d+)?(?:[a-zA-Z](?![a-zA-Z]))?)(?:\([a-zA-Z0-9]{1,4}\))*`;
  const lead = String.raw`(?:(?:FRCrP|FRCP|FRAP|FRE|Rules?|Fed\.\s*R\.\s*(?:Civ|Crim|App)\.\s*P\.)|(?:\d+\s*U\.?\s*S\.?\s*C\.?|UCC|MPC|CCP|CDA|LMRA|Restatement(?:\s*\((?:Second|Third)\))?(?: of (?:Contracts|Torts))?|Rest\.\s*3d)?\s*§+|UCC(?=\s*[1-9][aA]?-\d)|MPC(?=\s*\d+\.\d))`;
  const list = String.raw`(?:\s*(?:[，、,/&–—~至和及与或]|[-](?!\d{3})|and\b|or\b)\s*(?:\([a-zA-Z0-9]{1,4}\)(?:\([a-zA-Z0-9]{1,4}\))*|${code})(?![.\d]|\s*(?:U\.?S\.?C|天|年|日|美元|名|项|人|月|小时|分钟|周|%|万|个)))`;
  const cite = new RegExp(String.raw`(?:${lead}\s*\*{0,2}\s*(?:第\s*)?|(?<![a-zA-Z0-9-])(?=(?:\d{1,4}\([a-zA-Z]\)|[89]0[234]\(\d+\)|[12389]-\d{3}\b)))${code}(?:\s*条)?(?:${list})*`,'gi');
  const fragments = new RegExp(code,'gi');
  const direct = new RegExp('^'+code,'i');
  const isSource = /FRCP|FRE\b|FRCrP|FRAP|Fed\.\s*R\.|Rule[s]?\s*\d|U\.?S\.?C\.?|§|\d\([a-z\d]+\)|\d-\d{3}|第\s*[一二三四五六七八九十\d]|Amendment|Art(?:icle|\.)|\d(?:th|nd|rd|st) Am|UCC|MPC|Section\s*\d/i;
  function lookup(prefix, raw, subject) {
    const [id,...parts]=raw.toLowerCase().split('(');
    const base=id.replace(/[‑–−]/g,'-');
    if (/^[12389]a?-\d{3}$/.test(base)) prefix='S';
    if (prefix==='S' && subject==='TOR' && terms.has('T'+base)) prefix='T';
    if (prefix==='S' && subject==='CRIM' && base==='17') prefix='S';
    let key=prefix+base;
    let result = terms.get(key);
    for (const p of parts) {
      key+=p.replace(')','');
      if(terms.has(key))result=terms.get(key);
    }
    return result;
  }
  function constitutional(s, subject, context, put) {
    // A right can be protected by several amendments. Keep the distinction
    // between state and federal conduct, and between interrogation and trial.
    const am = (n, section, after, before) => {
      if(n===5 && /^(?:联邦)?[的* ]*正当程序/.test(after))return '联邦';
      if(n===5 && /律师权|律师帮助/.test(context) && !/正当程序|平等保护|自证|沉默|一事不再理/.test(after.slice(0,10)))return /^律师/.test(after)?'羁押讯问中的':'羁押讯问中的律师权';
      if (section && terms.has('A'+n+section)) return put(terms.get('A'+n+section));
      const next=after.replace(/^[的\s*]*(?:宪法上的?)?/,'');
      const nearby=next.slice(0,20)+' '+before.slice(-12)+' '+context;
      if(n===5 || n===14) {
        const type=n===5?'联邦':'州';
        if (/^(?:程序性|实体性)?正当程序|^平等保护/.test(next))return type;
        if (n===14 && /^特权/.test(next))return '全国公民的';
        if(n===14 && /^纳入/.test(next))return '对各州的';
        if(n===5 && /^(?:反对|禁止|不|免于|反|拒绝|免受|反对强迫)?(?:强迫)?自证|^双重|^一事|^征收|^大陪审/.test(next))return '';
        if(n===5 && /^(?:联邦)?[的* ]*正当程序/.test(after))return '联邦';
      if(n===5 && /律师权|律师帮助|律师在场|获得律师/.test(next.slice(0,8)))return '羁押讯问中的';
        if (n===14 && /州行为|私人行为|政府行为|私人主体|政府介入|State Action/i.test(nearby)) return '针对各州的公民权利保障';
        if (n===14 && /三项条款/.test(next.slice(0,10))) return '公民权利保障';
        if (n===14 && /迁徙|州际旅行/.test(nearby)) return '州际迁徙权保障';
        if (n===14 && /等保|Batson/.test(nearby)) return '州平等保护';
        if (n===5 && /(^[“”‘’]?征收|^征用)/.test(next)) return '';
        if (n===5 && /(?:双重危险|一事不再理|双重追诉|同一罪行|附着|包含罪|Blockburger)/i.test(nearby)) return '一事不再理保障';
        if (n===5 && /不作证|作证|拒答|不回答|拒证|强迫证言|出庭|私人文件|私人日记|自证|自我归罪|提交行为|交出行为|免证|Hubbell|Griffin|不利推论|刑事被告|登记例外|免于强迫/i.test(nearby)) return '不自证其罪保障';
        if (n===5 && /^(?:“|：)?大陪审/.test(next)) return '联邦';
        if (n===5 && /大陪审团|选择性纳入/.test(nearby) && !/正当程序/.test(nearby)) return '大陪审团起诉保障';
        if (n===5 && subject==='EVI' && !/正当程序|双重危险|一事不再理|征收/.test(nearby)) return '不自证其罪保障';
        if(/平等保护|歧视/.test(nearby))return type+'平等保护';
        if(n===5 && /米兰达|讯问|自证|自我归罪|沉默|Miranda|证言性/i.test(nearby))return '不自证其罪保障';
        if(n===5 && /危险|再理|重诉|二次|追诉|Double Jeopardy/i.test(nearby))return '一事不再理保障';
        if(n===5 && /征收|征用|补偿|Takings/i.test(nearby))return '征收补偿保障';
        if(n===5 && /大陪审/.test(nearby))return '大陪审团保障';
        if(n===14 && /纳入|吸收|并入/.test(nearby))return '权利纳入原则';
        if(n===14 && /特权或豁免/.test(nearby))return '全国公民的特权或豁免';
        if (n===5 && /不作证|供述|特权|日记|拒答|沉默|自证|\bMiranda\b|刑事豁免/.test(nearby)) return '不自证其罪保障';
        if (n===14 && !/正当程序|适用|纳入|基本权|程序保护|程序性|实体性|自愿性|豁免条款/.test(nearby))return put(terms.get('A14'));
        return type+'正当程序保障';
      }
      if(n===1) {
        const freedoms=[['宗教|信仰|政教|教会','宗教自由'],['新闻|媒体','新闻自由'],['结社','结社自由'],['集会','集会自由'],['言论|表达|演讲','言论自由']];
        if(/^(?:言论|宗教|表达|集会|结社|信仰|新闻|禁止确立|禁止设立|政教|自由行使)/.test(next))return '';
        return (freedoms.find(([p])=>new RegExp(p).test(nearby))?.[1] || '表达与信仰自由')+'保障';
      }
      if(n===6) {
        if(/^(?:律师|辩护|对质|陪审|交叉询问|迅速|快速|公开审判)/.test(next))return /^陪审|^律师/.test(next)?'刑事审判中的':'';
        if (/Crawford|证言性|对质|执法访谈/.test(nearby)) return '对质权';
        if (/Massiah|起诉后|已起诉|正式指控/.test(nearby)) return '起诉后的律师帮助权';
        if (/Peña|Pena|种族偏见|陪审员偏见|公平横截面|公正陪审/.test(nearby)) return '公正陪审权';
        if(/辨认|律师|辩护|起诉后|律师权|counsel/i.test(nearby))return '刑事诉讼中的律师帮助权';
        if(/对质|传闻|质询|交叉询问/.test(nearby))return '对质权';
        if(/陪审/.test(nearby))return '刑事陪审权';
      }
      if(n===7 && /^陪审/.test(next))return '民事';
      if(n===4 && /^(?:禁止|不合理|搜查|搜捕|隐私|扣押)/.test(next))return '';
      if(n===8 && /^(?:禁止|残酷|死刑|过度)/.test(next))return '';
      if(n===11 && /^(?:州)?(?:主权)?豁免/.test(next))return '';
      if(n===13 && /^(?:禁止|废除)/.test(next))return '';
      return put(terms.get('A'+n));
    };
    s=s.replace(/第\s*([\d一二三四五六七八九十]+)\s*(?:与|、|和|及)\s*第?\s*(?=[\d一二三四五六七八九十]+\s*修正案)/g,'第$1修正案与第')
      .replace(amendment,(m,i,t)=>{const n=parseInt(m)||ordinals.indexOf(m.split(/\s/)[0].toLowerCase());return '第'+n+'修正案';})
      .replace(/第\s*([\d一二三四五六七八九十]+)\s*修正案(?:\s*(?:第\s*([一二三四五六七八九十\d]+)款|§\s*(\d+)))?/g,(m,a,b,c,i,t)=>am(number(a),number(b||c),t.slice(i+m.length),t.slice(0,i)));
    const art = (n,sub,clause,after) => {
      if (/^的?(?:最高条款|商业条款|征税权|任命条款|充分信任|必要且适当|例外条款|州际协定|合同条款|特权与豁免|案件与争议|案件或争议)/.test(after))return '';
      if (n===3 && /^法院/.test(after))return '宪法设立的联邦';
      if (n===1 && /^法院/.test(after))return '国会依立法权设立的';
      return put(terms.get('C'+n+sub+clause)||terms.get('C'+n+sub)||terms.get('C'+n));
    };
    s=s.replace(/(?:UCC\s*(?:Art(?:icle|\.)?\s*)?|(?:统一商法典》?\s*)?第\s*)([一二八九1289])\s*编/g,(m,n)=>({1:'商法通则',2:'货物买卖规则',8:'证券交易规则',9:'担保交易规则'})[number(n)])
      .replace(/(?:UCC\s*)?Art(?:icle|\.)\s*(2a|[1289])\b/gi,(_,n)=>({'2a':'租赁规则',1:'商法通则',2:'货物买卖规则',8:'证券交易规则',9:'担保交易规则'})[n.toLowerCase()])
      .replace(/Art(?:icle|\.)\s*([IVX]+)\b(?:\s*[,]?\s*(?:§|Sec(?:tion|\.)?)\s*(\d+)(?:\s*,?\s*cl\.\s*(\d+))?)?/gi,(m,n,b,c,i,t)=>art(['','I','II','III','IV','V','VI'].indexOf(n.toUpperCase()),b||'',c||'',t.slice(i+m.length)))
      .replace(/第\s*([一二三四五六\d]+)\s*条(?:第([一二三四五六七八九十\d]+)款)?(?:第([一二三四五六七八九十\d]+)项)?/g,(m,a,b,c,i,t)=>{
        const n=number(a), before=t.slice(0,i), after=t.slice(i+m.length);
        if(n===2 && /投票权法》$/.test(before))return '的反歧视规定';
        if(n===13 && /司法法》$/.test(before))return '的令状管辖规定';
        if(n>=7 || /(?<!宪)法》$|重述》$/.test(before))return put(lookup(n===403||n===501?'':n===11?'CR':'S',String(n),subject));
        if (/^(?:路|线|理由|理由|路径|途径|要件|（(?:对方同意|正当理由))/.test(after))return m;
        return art(n,b?number(b):'',c?number(c):'',after);
      });
    return s;
  }

  // Convert a complete list before resolving typography, so abbreviations such
  // as "and (b)" cannot become orphaned subsection numbers.
  function clean(value, subject='', context='', seen=new Set(), compact=false, title=false) {
    let s=String(value??'').replace(/\bF2CP(?=\s*\d)/gi,'FRCP');
    if (s==='法条' || s==='核心适用条文') return '适用规则';
    if (s==='UCC 条文') return '货物买卖规则';
    if (s==='移转类型与法条') return '移转类型与依据';
    if (!isSource.test(s) && !/修正案|\b\d+(?:th|st|rd|nd)\b/.test(s) && !/(?:\bR\d+|第.{1,12}修正案|\b\d+th|第\s*\d+\s*款|\([a-h]\)\(\d+\))/.test(s) &&
        !(subject==='EVI' && /\d{3}/.test(s)))return s;
    const refs=[];
    function put(term) {
      if(!term)return '相关法律规定';
      refs.push(term);
      return '\uE000'+(refs.length-1)+'\uE001';
    }
    s=s.replace(/第\s*1、4、5、6、8\s*修正案/g,'言论自由、禁止不合理搜查、反对强迫自证其罪、公正审判与刑罚限制等保障')
      .replace(/第\s*13、14、15\s*修正案/g,'废奴、公民权及投票权保障')
      .replace(/第\s*13、15\s*修正案/g,'废奴和投票权保障')
      .replace(/第一\/第十四修正案/g,'适用于各州的表达与结社自由保障')
      .replace(/第五\/第十四修正案/g,'联邦与州的').replace(/第六\s*\/\s*第八修正案/g,'刑事审判权利与刑罚限制')
      .replace('第一/三条','国会立法权和联邦司法权的相关规定').replace('第一、二条','关于国会和总统职权的条款')
      .replace(/第\s*4、5（性别就业歧视）、8（医疗救治）修正案/g,'不合理搜查与扣押、联邦雇佣性别歧视和漠视在押人员严重医疗需求')
      .replace(/(?:第\s*)?13(?:\/14\/|–)15\s*(?:内战)?修正案/g,'废奴、公民权和投票权保障')
      .replace(/第\s*14\/15\s*修正案/g,'平等保护和投票权保障')
      .replace(/14th P&I/g,'全国公民的特权或豁免条款').replace(/14th DP/g,'州正当程序条款')
      .replace(/14th 正当程序/g,'州正当程序（Due Process）').replace(/5th \*Miranda\*/g,'米兰达权利（Miranda Rights）')
      .replace(/6th 律师权/g,'起诉后的律师权（Right to Counsel）')
      .replace('4th/5th 全管不了','不适用不合理搜查与扣押禁令或米兰达规则')
      .replace('13th 管奴隶制','废奴条款针对奴隶制')
      .replace('3rd、5th 大陪审团、7th 民事陪审团','禁止强制士兵驻扎民宅、联邦大陪审团起诉和民事陪审权')
      .replace('民事陪审团（7th）vs. 刑事陪审团（6th）','民事陪审团（Civil Jury）与刑事陪审团（Criminal Jury）')
      .replace('修正案编号记串了！','').replace('搞错了“纳入桥梁”的修正案编号！','')
      .replace('州主权豁免（主权豁免）','州主权豁免（State Sovereign Immunity）')
      .replace(/Vote?ing Rights Act\s*§\s*2/gi,'Voting Rights Act')
      .replace(/第\s*402B\s*条/g,'关于产品重大事实不实陈述的规则（Misrepresentation of a Material Fact）')
      .replace(/第\s*6\.7\s*条/g,'关于业主协会管理权限的规则（Association Rulemaking Power）')
      .replace(/第\s*223\.1\(3\)\s*条/g,'诚实权利主张规则（Claim of Right）')
      .replace(/第\s*2\.08\(2\)\s*条/g,'自愿醉酒与轻率的认定规则（Self-Induced Intoxication and Recklessness）')
      .replace(/第\s*(210\.2|210\.3|2\.04|212\.1|223\.3)\s*条/g,(_,n)=>'中的'+put(terms.get('S'+n))+'规定')
      .replace('5th 大陪审团','大陪审团起诉').replace('，也别把 14th 错看成 5th！','。');
    if (/五大投票权修正案/.test(s)) return '投票权的五项保障包括平等保护（Equal Protection，涵盖一人一票及州选举人头税问题）、不得因种族或性别剥夺投票权、联邦选举不得征收人头税，以及年满18岁的公民不得因年龄被剥夺投票权。';
    s=s.replace(/(FRCP|FRE|Rules?|MPC|UCC)\s*\*\*\s*\*\*(?=\d)/gi,'$1 ')
      .replace(/(?:12\s*U\.S\.C\.\s*)?§\s*1701j-3/gi,()=>put(terms.get('S1701j')))
      .replace(/(?:2A-401\/402)/gi,'2A-401、2A-402')
      .replace(/MPC Article 223/gi,'MPC § 223')
      .replace(/(?:第\s*)?([一二三四五六七八九十0-9]{1,3})、(\d+)\s*修正案/g,'第$1修正案及第$2修正案')
      .replace(/UCC\s+第\s*([一二八九1289])\s*编/g,'UCC第$1编');
    s=s.replace(/第\s*(\d+)\s*([项款节])/g,'第$1$2')
      .replace(/第\s*([一二三四五六七八九十\d]+)\s*条\s*第\s*(\d+)\s*款/g,'第$1条第$2款')
      .replace(/第\s*([一二三四五六七八九十\d]+)\s*条\s*第\s*(\d+)\s*款/g,'第$1条第$2款')
      .replace(/第\s*([一二三四五六七八九十\d]+)\s*条\s*第(\d+)款/g,'第$1条第$2款')
      .replace(/第([一二三四五六七八九十\d]+)款第(\d+)项/g,(_,n,c)=>'第'+n+'款第'+names[c]+'项')
      .replace(/第(\d+)款/g,(_,n)=>'第'+names[n]+'款')
      .replace(/(?:第\s*)?(?:十三、十四、十五|13\/14\/15)\s*修正案/g,'废奴、公民权及投票权保障')
      .replace(/第四、五、六修正案/g,'搜查与扣押、自证其罪和刑事审判保障')
      .replace(/第四\/六修正案/g,'搜查与刑事审判方面的')
      .replace(/14th 与 15th 修正案/g,'平等保护和投票权保障')
      .replace(/(\d+)th\s*§/g,'第$1修正案§')
      .replace(/\*\*第(五|六)\*\*修正案/g,'第$1修正案')
      .replace(/\*\*First\*\* Amendment/g,'言论自由')
      .replace(/第\s*402A\s*条/g,'严格产品责任规则')
      .replace(/第\s*2\(c\)\s*条/g,'警示缺陷规则')
      .replace(/第\s*407\s*至\s*411\s*条/g,'基于公共政策的五类证据限制')
      .replace(/Rule 10b-5/g,'证券欺诈禁令（Securities Fraud）')
      .replace(/Rest\. 3d §/g,'§')
      .replace(/UCC\s*500\s*美元/g,'货物买卖的500美元')
      .replace(/(?<![a-zA-Z0-9])R(?=\d{1,2}(?:\(|\b))/g,subject==='CIV'?'Rule ':'R')
      .replace(/第\s*5\s*条\s*第\s*1\s*款/g,'正当程序');
    s=constitutional(s,subject,context,put);
    if(subject==='EVI') s=s.replace(/(?<![0-9a-zA-Z\uE000$-])(?:10[0-9]{2}|1101|[1-9]\d{2})(?![0-9a-zA-Z\uE001]|\s*(?:年|月|日|万|美元|名|人|%|元|块|英尺|英里|天|岁|小时|磅|周|页|次|个|\d|[,，.]\d))/g,(n,i,t)=>{
      if(!terms.has(n)||/(?:FR[E]|Rule[s]?|§|U\.S\.C\.)\s*\**$/i.test(t.slice(0,i)))return n;
      return 'FRE '+n;
    });
    s=s.replace(cite, (m, i, t) => {
      const body=m.replace(/^\s+/,'').replace(/^\d+\s*U\.?\s*S\.?\s*C\.?\s*/i,'');
      const prefix=/^(?:FRAP|Fed\. R\. App)/i.test(body)?'AP':
        /^(?:FRCrP|Fed\. R\. Crim)/i.test(body)?'CR':/§|^UCC|^MPC/i.test(body)?'S':'';
      const parts=body.replace(/\s*[,]?\s*cl\.\s*\d+$/i,'').replace(/(\d+(?:\([a-z0-9]+\))+)(?:\s*(?:[-–—、,，/]|与|和|或)\s*(?:\([a-z0-9]+\))+)+/gi,(whole,first)=>{
        const more=whole.slice(first.length).match(/(?:\([a-z0-9]+\))+/gi);
        return [first,...more.map(x=>{
          let base=first;
          for(let i=0;i<(x.match(/\(/g)||[]).length;i++)base=base.replace(/\(\w+\)$/,'');
          return base+x;
        })].join('、');
      });
      const items=parts.match(fragments);
      if (!items?.length)return m;
      const choices=[];
      for (const raw of items) {
        const term=lookup(prefix,raw,subject);
        if(!term) {
          if(!prefix && !/rule|^FR|^Fed/i.test(body) && direct.test(body) && items.length===1)return m;
          if(!choices.length)choices.push({zh:'相关法律规定', en:''});
          continue;
        }
        if (!choices.includes(term))choices.push(term);
      }
      const tail=t.slice(i+m.length);
      if(choices.length===1 && /^\s*(?:天|个月|日内|小时|年内|周内)/.test(tail) && /[、,，]/.test(m))return m;
      return choices.map(put).join('、');
    });
    if (/[（(][a-z]\)\(\d+\)/i.test(s)) {
      const ref=subject==='EVI'?'901':/电子|ESI/.test(context)?'37':/分散管辖/.test(context)?'S1332':/判决|救济|新证据|欺诈|错误/.test(context)?'60':'S1391';
      s=s.replace(/(?<!\w)\([a-z]\)\(\d+\)(?:[–-]\(\d+\))?/gi,x=>put(lookup(ref[0]==='S'?'S':'',ref.replace('S','')+x.split(/[–-]/)[0],subject)));
    }
    s=s.replace(/(?:第[一二三四五六七八九十\d]+款|Section\s*\d+|cl\.\s*\d+)/gi, (m)=> subject==='CL' && /五|5/.test(m)?'国会执行权':'相关条款');
    const token=/\uE000(\d+)\uE001/g;
    const bare=x=>x.replace(/\*/g,'').trim();
    const same=(text,term)=>!!term.en && (text.includes(term.zh) || text.toLowerCase().includes(term.en.toLowerCase()));
    // A parenthesis that only cites authority should not repeat the label.
    s=s.replace(/([（(])\s*\*{0,2}\uE000(\d+)\uE001\*{0,2}\s*[）)]/g,(m,open,id,i,t)=>{
      const term=refs[id], prev=bare(t.slice(Math.max(0,i-45),i));
      if (!prev||/[与或和及含、，。；：！？/（(]$/.test(prev))return m;
      if (same(prev,term) && !compact && !seen.has(term.en) && !prev.toLowerCase().includes(term.en.toLowerCase())) {
        seen.add(term.en);return '（'+term.en+'）';
      }
      if (/[\u3400-\u9fffA-Za-z）”」》)✓！。？]$/.test(prev))return '';
      return m;
    });
    s=s.replace(/([（(])([^（）()\n]{1,86}?)\s*[,，/；·]\s*\uE000(\d+)\uE001\s*([）)])/g,(m,l,a,id,r)=>{
      if(!a.includes('\uE000') && (/[a-z]{3}/i.test(a)||same(a,refs[id])))return l+a.trim()+r;
      return m;
    });
    s=s.replace(token,(m,id,i,t)=>{
      const term=refs[id],prev=bare(t.slice(0,i)),next=bare(t.slice(i+m.length));
      if(!term)return '';
      if(next.startsWith(term.zh) || prev.endsWith(term.zh))return '';
      const immediate=next.split(/[，。；、！？：()（）或与]/)[0].slice(0,22);
      const english=term.en && term.en.toLowerCase();
      if (title && (!prev || /[：:、]|vs\.$/i.test(prev.slice(-3))) && immediate && !/^(?:的|和|及|或|与|vs\.|下|在|中|及其|[+&/—-])/.test(immediate)) {
        const words=immediate.replace(/\s+/g,'');
        // A title often already spells out the concept immediately after the citation.
        const common=Array.from(term.zh).filter(ch=>words.includes(ch));
        if (new Set(common).size>=3 || (/格式之战/.test(words) && /格式之争/.test(term.zh)) ||
            (/强奸盾牌/.test(words) && /Rape Shield/.test(term.en))) return '';
        if (words.length>3 && !/^\uE000/.test(words)) return term.zh+' · ';
      }
      if (next.startsWith('规则') && term.zh.endsWith('规则'))return term.zh.slice(0,-2);
      if (/^(?:制裁|管辖|程序|请求|条件|救济|开示|审查|期限|例外|指示|动议|送达|证据|条款|责任|合同|抗辩|合并)/.test(next) && term.zh.endsWith(next.slice(0,2))) return term.zh.slice(0,-2);
      if (/^(?:规范|规定了|确立了|设下了严厉的|适用于|是)\s*/.test(next) && next.slice(0,13+term.zh.length).includes(term.zh))return '该规则';
      if (/^(?:（|\()/.test(next) && english && next.toLowerCase().includes(english))return term.zh;
      for (let overlap=term.zh.length-1;overlap>=3;overlap--) {
        if(next.startsWith(term.zh.slice(-overlap)))return term.zh.slice(0,-overlap);
        if(prev.endsWith(term.zh.slice(0,overlap)))return term.zh.slice(overlap);
      }
      const en=term.en;
      if (compact || !en || seen.has(en) || s.toLowerCase().includes(en.toLowerCase()) || next.startsWith('（') || /[（(]$/.test(prev))return term.zh;
      seen.add(en);
      return term.zh+'（'+en+'）';
    });
    return s.replace(/([一-龥]{3,})（\1）/g,'$1').replace(/([一-龥]{3,})（\1[， ]/g,'$1（')
      .replace(/([一-龥]{4,})的\1/g,'$1')
      .replace(/(全国公民的|刑事审判中的|羁押讯问中的)的/g,'$1')
      .replace(/尤其是(\**)(?:的)(新闻自由|宗教自由|言论自由)/g,'尤其是$1$2')
      .replace(/州正当程序保障(\s*\**)(实质正当程序|程序性正当程序)/g,'约束各州的$1$2')
      .replace(/不自证其罪保障特权/g,'不自证其罪特权').replace(/州正当程序保障实质正当程序/g,'州法应遵守的实质正当程序').replace(/联邦正当程序保障实质正当程序/g,'联邦实质正当程序').replace(/州平等保护等保/g,'州平等保护').replace(/被告不出庭作证的联邦正当程序保障/g,'被告不自证其罪的权利').replace(/在废除全国禁酒令的同时，相关条款/g,'在废除全国禁酒令的同时，也').replace(/其相关条款授权/g,'其执行条款授权').replace(/其相关条款直接禁止/g,'该禁令直接禁止').replace(/国会依相关条款/g,'国会依废奴条款').replace(/可依其相关条款/g,'可依其执行条款').replace(/Supremacy）, 相关条款/g,'Supremacy）')
      .replace(/(?:依据|根据)\s*([一-龥]{2,20})(（[A-Za-z][^（）]{1,75}）)?，/g,(m,name,en)=> !en || /(?:法|原则|规则|条款|规定|标准|要求|权利|程序|制度|责任|例外|保障|限制|抗辩|义务|条约|判例|解释|要件|理论|条件|权)$/.test(name)?m:'根据有关'+name+en+'的规定，')
      .replace(/(根据|依照|依据)([一-龥]{2,18})（\2）/g,'$1$2')
      .replace(/(移送联邦法院|法律上判决|简易判决|撤销终局判决|特别裁决|当事人合并|强制反诉|抗辩放弃)项下/g,'$1规则下')
      .replace(/适用法条：移送案件\*\*不适用审判地区\*\*，专属适用 \*\*移送联邦法院\*\*/g,'规则。案件从州法院移送到联邦法院时，由移送规则决定受理的联邦法院')
      .replace(/执行权执行权/g,'执行权').replace(/无违约时无违约时/g,'无违约时')
      .replace(/\bFRCP\b/g,'联邦民事诉讼规则').replace(/\bFRE\b/g,'联邦证据规则').replace(/\bFRAP\b/g,'联邦上诉程序规则')
      .replace(/(联邦民事诉讼规则|联邦证据规则|联邦上诉程序规则)（\1）/g,'$1')
      .replace(/(联邦)?宪法的?民事陪审权/g,'民事陪审权')
      .replace(/(民事陪审权|正当程序|平等保护|言论自由|羁押讯问中的律师权|对质权|刑事陪审权|律师权|特权与豁免条款)（\1）/g,'$1')
      .replace(/(完美交付规则)完美提交规则/g,'$1')
      .replace(/(?:(?:联邦)?宪法)?(州际关系|联邦司法权|国会立法权|总统行政权)\s*\1/g,'$1')
      .replace(/(权利|条款|规则)的的/g,'$1的')
      .replace(/(?:美国)?宪法宪法/g,'宪法').replace(/(条款|规则|特权|原则|民事|保障|权利|州主权豁免|认定|陪审权)\s*\1/g,'$1')
      .replace(/\*\*\*\*(?!\*)/g,'').replace(/([（(])\s*[,，、；/]\s*/g,'$1')
      .replace(/[（(]\s*[）)]/g,'').replace(/([，。、：；（]) +/g,'$1').replace(/ +([，。；：）])/g,'$1')
      .replace(/([\u3400-\u9fff）]) +(?=[\u3400-\u9fff（])/g,'$1').trim();
  }
  const english=new Map(Array.from(terms.values(),t=>[t.zh,t.en]));
  for (const [name,term] of Object.entries({'针对各州的公民权利保障':'Civil Rights and State Action','公正陪审权':'Right to an Impartial Jury','起诉后的律师帮助权':'Right to Counsel After Formal Charges','大陪审团起诉保障':'Grand Jury Indictment','言论自由保障':'Freedom of Speech','宗教自由保障':'Freedom of Religion','结社自由保障':'Freedom of Association','联邦正当程序保障':'Federal Due Process','州正当程序保障':'State Due Process','州平等保护':'Equal Protection','对质权':'Right of Confrontation','刑事陪审权':'Right to a Jury Trial','不自证其罪保障':'Privilege Against Self-Incrimination','一事不再理保障':'Double Jeopardy','刑事诉讼中的律师帮助权':'Right to Counsel','羁押讯问中的律师权':'Right to Counsel During Custodial Interrogation'})) english.set(name,term);
  const structural = new Set(['kind','tone','id','to','from','style','depth']);
  function mapped(data, fn) {
    if(typeof data==='string')return fn(data);
    if(Array.isArray(data))return data.map(d=>mapped(d,fn));
    if(!data || typeof data!=='object')return data;
    return Object.fromEntries(Object.entries(data).map(([key,v])=>[key,structural.has(key)?v:mapped(v,fn)]));
  }
  function explain(body, id='') {
    const k=body.knowledge, subject=(k.chapter_id||'').split('.')[0];
    const context=(k.concepts||[]).join(' ');
    const focus={
      'CL-0144':'征收补偿','CL-0199':'大陪审团起诉','CIV-0231':'不自证其罪','CRP-0015':'不作证',
      'NCBE-037':'双重危险','NCBE-117':'不作证','EVI-0085':'公正陪审','NCBE-197':'对质'
    }[id] || '';
    const labels=new Map();
    for (const raw of k.concepts || []) {
      let label=clean(raw,subject,focus+context);
      if (!label) continue;
      const name=label.replace(/（[A-Za-z][^（）]*）$/,'').trim();
      const term=english.get(name);
      if (term && name===label && isSource.test(raw)) label=name+'（'+term+'）';
      if (!labels.has(name) || labels.get(name)===name) labels.set(name,label);
    }
    const concepts=Array.from(labels.values());
    const seen=new Set();
    const zh={};
    for(const [key,v] of Object.entries(body.zh)) {
      const panel=key==='diagram'||key==='compare';
      const local=panel?new Set():seen;
      zh[key]=mapped(v,x=>clean(x,subject,focus+context,local,key==='diagram' && x.length<25,panel && v?.title===x));
    }
    // The form of the verdict and the timing of a motion are different issues.
    if (id==='CIV-0179' && zh.diagram?.kind==='matrix' && zh.diagram.rows.length===3) {
      zh.summary='法官可以选择特别裁决（Special Verdict），让陪审团逐项书面认定事实，再由法官根据这些事实适用法律、判定胜负。';
      zh.rule=[
        '联邦民事案件中，法官通常可以在三种裁决形式中作出选择，无须双方同意。',
        '**一般裁决（General Verdict）**由陪审团直接决定哪一方胜诉，并在必要时确定赔偿额。',
        '**附书面问题的一般裁决（General Verdict with Answers to Written Questions）**要求陪审团既决定胜负，又书面回答指定的事实问题，法官会核对两者是否一致。',
        '**特别裁决（Special Verdict）**只要求陪审团书面回答事实问题。法官受这些事实认定的约束，负责适用法律并作出判决。',
        '民事陪审权保障当事人有权让陪审团认定事实。特别裁决保留了这项权利，和只向法官提供参考意见的咨询性陪审团（Advisory Jury）有区别。'
      ];
      zh.application=['父母起诉饮料制造商，主张制造商没有披露心脏病风险。法官要求陪审团逐项书面回答事实问题，把胜负留给法官判断，这就是特别裁决。','即使制造商反对，法官也可以这样安排。陪审团仍然负责认定饮料是否导致损害、制造商是否知道相关风险等事实，法官必须依据这些认定作出判决。'];
      const d=zh.diagram;
      d.title='三种陪审团裁决形式对照';
      d.subtitle='关键区别在于谁认定事实、谁决定胜负，以及陪审团是否要逐项作答。';
      d.headers=['裁决形式','陪审团的任务','法官的任务','如何理解裁决'];
      d.rows[0].cells=['一般裁决（General Verdict）','决定胜负，必要时确定赔偿额','依据裁决作出判决','通常看不到陪审团对每个事实问题的单独判断。'];
      d.rows[1].cells[0]='附书面问题的一般裁决（General Verdict with Answers to Written Questions）';
      d.rows[1].cells[3]='书面答案彼此一致却与一般裁决冲突时，法官可以按答案判决、让陪审团再议或下令重审。答案彼此矛盾且与一般裁决冲突时，只能再议或重审。';
      d.rows[2].cells=['特别裁决（Special Verdict）','逐项书面认定事实','依据事实认定适用法律、决定胜负','陪审团的事实认定对法官有约束力。'];
      zh.takeaway='看到陪审团只书面回答事实问题、由法官决定胜负，就可以判断这是特别裁决（Special Verdict）。';
    }
    if(id==='CIV-0085'){
      zh.summary='制造商等到陪审团作出特别裁决（Special Verdict）后，才首次申请法律上判决（Judgment as a Matter of Law，JMOL），已经错过了提出动议的期限。';
      zh.rule[1]='首次提出这项动议有两个时间限制。对方必须已经有充分机会就该争点举证和陈述，案件也必须尚未交给陪审团评议。';
    }
    if(id==='CL-0144') zh.takeaway='在Timbs v. Indiana一案中，最高法院认定，禁止过高罚金条款（Excessive Fines Clause）通过正当程序条款约束各州，州政府实施的惩罚性民事没收也受此限制。';
    if(id==='CL-0225') zh.rule[0]='美国宪法禁止国会和各州制定褫夺公权法案（Bill of Attainder），也就是立法机关绕过司法审判，直接立法处罚特定个人或群体。';
    if(id==='CIV-0155') zh.summary='主审法官在审理途中去世，继任法官（Successor Judge）只要确认自己熟悉案卷，并认定继续审理不会损害任何一方的利益，就可以接手案件。';
    if(id==='NCBE-104') {
      zh.summary='在这起分散管辖案件中，州法决定相关请求或抗辩能否成立，所以联邦法院也要按州法判断证据是否受特权保护（Privilege）。';
      if(zh.compare) zh.compare.title='联邦法院何时按州法判断特权、证人资格与推定？';
    }
    if (id==='CIV-0179' && zh.compare) {
      zh.compare.points=[
        '**特别裁决（Special Verdict）**中，陪审团对事实的书面认定约束法官。如果法院漏问了有争议的事实，当事人又没有在陪审团退庭评议前要求补问，就视为放弃由陪审团决定该问题的权利，法官可以自行认定。',
        '**咨询性陪审团（Advisory Jury）**可以在当事人无权要求陪审团审理的案件中提供意见，例如只请求衡平法禁令的案件。法官可以不采纳其意见，须自行认定事实并作出法律结论。'
      ];
    }
    if (id==='CIV-0202' && zh.diagram?.kind==='matrix') {
      zh.diagram.subtitle='先核对书面答案，再把答案和一般裁决对照。';
      zh.diagram.headers=['书面答案之间','与一般裁决的关系','法院可以怎么做'];
      zh.diagram.rows=[
        {cells:['一致','一致','法院应当按照书面答案和一般裁决作出判决。'],tone:'muted'},
        {cells:['一致','至少一项答案与一般裁决冲突','法院可以按书面答案判决、让陪审团再议或下令重审。'],tone:'flag'},
        {cells:['相互矛盾','至少一项答案与一般裁决冲突','法院只能让陪审团再议或下令重审，不能直接作出判决。'],tone:'ok'}
      ];
    }
    if (id==='CIV-0202' || id==='CIV-0206') {
      const consistent=id==='CIV-0206';
      zh.summary=consistent
        ? '陪审团的书面答案都支持房东，却在一般裁决中判给租客10,000美元。法官可以按书面答案判房东胜诉、让陪审团再议或下令重审，不能照一般裁决判租客胜诉。'
        : '陪审团既认定死者有共同过失，又把他的过失比例写成0%，并判给全额300万美元。书面答案彼此矛盾，也与一般裁决冲突，法院只能让陪审团再议或下令重审。';
      zh.rule=[
        '采用**附书面问题的一般裁决（General Verdict with Answers to Written Questions）**时，陪审团既要决定谁胜诉及赔偿额，也要书面回答法官提出的事实问题。',
        '先看各项书面答案是否一致，再看这些答案是否支持一般裁决。如果两者都一致，法院应当依此作出判决。',
        '如果书面答案彼此一致，却与一般裁决冲突，法院可以按书面答案判决、让陪审团再议或下令重审。如果书面答案本身就相互矛盾，且至少一项与一般裁决冲突，法院只能让陪审团再议或下令重审。'
      ];
      zh.diagram.title=consistent?'书面答案一致，却与一般裁决冲突，法官有哪些选择？':'附书面问题的一般裁决中，如何处理三种答复结果？';
      if (consistent) {
        zh.diagram.items[0].detail='租客提出了初步证据，房东说明了与歧视无关的理由，租客却未能证明这一理由只是借口。因此，书面答案支持房东胜诉。';
        zh.compare.title='书面答案彼此矛盾，还是仅与一般裁决冲突？';
        zh.compare.points=['房屋歧视案中，书面答案都指向房东胜诉，只有一般裁决与之冲突，法院仍可按答案直接作出判决。','跳伞案中，书面答案一方面认定死者有过失，另一方面又认定其过失比例为0%，还与一般裁决冲突。法院必须让陪审团再议或下令重审。'];
        zh.takeaway='书面答案一致且与一般裁决冲突时，法官可以按书面答案作出判决，但不能照一般裁决作出判决。';
      }
    }
    if(id==='CIV-0012') {
      zh.rule[1]='附带请求与联邦法院本来就能审理的请求如果共享同一组核心事实（Common Nucleus of Operative Fact），法院原则上可以行使补充管辖权（Supplemental Jurisdiction）。但如果原案仅靠分散管辖进入联邦法院，原告不能借此绕开完全异籍和争议金额要求。这项限制涉及两类请求。一类是原告向通过第三方诉讼、必要合并、任意合并或诉讼参加加入案件的人提出的请求。另一类是拟作为必要当事人加入或申请参加诉讼的原告提出的请求。';
    }
    if (id==='CL-0144') {
      zh.application[2]='提出没收请求的是州政府。禁止过高罚金条款通过约束各州的正当程序条款适用于本案，这就是选择性纳入（Selective Incorporation）。';
      zh.options.C='本案中，没收犯罪工具的目的在于惩罚违法行为，应当审查罚金是否过高。征收条款（Takings Clause）处理的是政府为公共用途征用私人财产时的补偿问题。';
    }
    return {knowledge:{...k,concepts},zh,answer:body.answer};
  }
  function heading(s,group) {
    s=s.replace('第五与第六修正案律师权','羁押讯问与刑事起诉后的律师权').replace('相关性与第403条排除','相关性与不公平偏见等风险的权衡');
    const short=s.replace(/（(?:[\d ]+U\.S\.C\.|Rules?|FRCP|FRE|FRAP|§|UCC §|Restatement|第[一二三四五六七八九十]+修正案)[^（）]*）/gi,'')
      .replace(/Rule 11[：:]?\s*/g,'').replace('Rule 26(g)签署证明','取证文书的签署证明').replace('26(f)会议','取证计划会议')
      .replace('违约登记与缺席判决程序','缺席登记与缺席判决程序');
    return clean(short,group,'',new Set(),true);
  }
  return {explain, heading, clean, sourceNames};
})();
