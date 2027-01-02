---
subject: evidence
chapter: D
part: 1
---

# D 品格证据 | Character Evidence

:::intro
**品格证据**（character evidence）说明一个人是什么样的人：诚实还是不诚实，平和还是暴躁，谨慎还是鲁莽。本章的规则针对一种特定的推理，即某人有某种品格，所以这一次也照着这种品格行事；联邦证据规则（Federal Rules of Evidence, FRE）原则上禁止这种**倾向推理**（propensity reasoning），再逐项规定例外。本章先讲一般禁令，再分刑事案件和民事案件说明谁可以提出谁的品格，然后是证明品格的方法、其他犯罪、不法行为或行为（other crimes, wrongs, or acts）的非倾向用途、性侵（sexual assault）与儿童猥亵（child molestation）案件的例外，最后是习惯（habit）与惯常做法（routine practice）。证人诚实品格（character for truthfulness）的攻击与支持属于弹劾（impeachment），放在 [[E]]。
:::

```diagram
{
  "type": "tree",
  "title": "本章的结构",
  "root": {
    "text": "品格证据 character evidence",
    "note": "原则：不得用品格证明某次行为 no propensity use，`FRE 404(a)(1)`",
    "children": [
      { "text": "一般规则 general rules", "note": "D.1 禁令、品格本身是争点 character in issue、非倾向用途" },
      {
        "text": "用品格证明行为的例外 propensity exceptions",
        "children": [
          { "text": "刑事案件 criminal cases", "note": "D.2 mercy rule：被告的品格；被害人的品格（一般、杀人、性犯罪）" },
          { "text": "民事案件 civil cases", "note": "D.3 原则上没有例外；性不当行为 sexual misconduct 案件中的被害人" },
          { "text": "性侵与儿童猥亵案件", "note": "D.6 sexual assault, child molestation：被告的其他同类行为可以证明倾向", "tone": "warn" }
        ]
      },
      { "text": "证明品格的方法 methods of proving character", "note": "D.4 名声 reputation、意见 opinion、具体行为事例 specific instances" },
      {
        "text": "不经过品格的证明 non-propensity proof",
        "children": [
          { "text": "其他犯罪、不法行为或行为 other acts", "note": "D.5 动机 motive、意图 intent、身份 identity 等非倾向用途" },
          { "text": "习惯与惯常做法", "note": "D.7 habit, routine practice：具体情境下反复出现的固定反应" }
        ]
      }
    ]
  }
}
```

#### 提出品格证据的三种目的 | Three Purposes of Character Evidence

同一份品格证据，用途不同，适用的规则就不同。分析时先确定提出方（proponent）想用它证明什么。

- 证明行为与品格一致（action in accordance with character）：某人有某种品格，所以他在争议的场合照此行事。这是倾向推理，原则上禁止，例外限于 [[D.2]]、[[D.3]] 和 [[D.6]] 列出的情形。
- **品格本身是争点**（character in issue）：品格就是指控、请求或抗辩的要件（an essential element of a charge, claim, or defense），证明品格就是证明要件事实，不涉及倾向推理，不受禁令限制（见 [[D.1]]）。
- 证人的可信性（credibility）：证人是否诚实，可以用来判断其证言是否可信，按弹劾规则处理（见 [[E]]）。

> The governing rule depends on the purpose of the evidence. Character offered to prove action in accordance with it is generally barred; character that is an essential element of a charge, claim, or defense may be proved; a witness's character for truthfulness falls under the impeachment rules.

#### 分析顺序 | Order of Analysis

1. 证据用来证明什么。只有经过“此人有某种品格，所以这一次照此行事”这一步的，才是受禁止的倾向推理。
2. 案件是刑事还是民事。用品格证明行为的例外几乎都在刑事案件中；民事案件只有性侵、儿童猥亵和性不当行为（sexual misconduct）的特别规则。
3. 是谁的品格，由谁先提出。刑事案件中由被告先提出自己或被害人（alleged victim）的品格，检方（prosecutor）只能在此之后反驳（rebut）；杀人案件（homicide cases）和性犯罪案件（sex-offense cases）各有特别规则。
4. 品格特点是否与案件相关（pertinent），检方的反驳是否限于同一特点（the same trait）。
5. 用什么方法证明：**名声**（reputation）、**意见**（opinion），还是**具体行为事例**（specific instances of conduct）。各种方法的适用场合见 [[D.4]]。
6. 是否通过 `FRE 403` 的权衡（balancing），是否遵守了通知（notice）、披露（disclosure）或动议（motion）的程序。证据只为有限目的采纳的，对方可以请求**限制性指示**（limiting instruction，见 [[P1]]）。

> Ask in order: what the evidence is offered to prove; whether the case is criminal or civil; whose character is involved and who raised it first; and whether the trait is pertinent. Then check the same-trait limit on rebuttal, the permitted method of proof, `FRE 403`, and any notice, disclosure, or motion requirement.

#### 不经过倾向推理的三条路径 | Three Non-Propensity Routes

下面三条路径都不要求陪审团从品格推断行为（propensity inference），所以不受禁令限制，民事案件和刑事案件都可以使用；证据仍须通过 `FRE 403` 的权衡。第一条在 [[D.1]] 说明，后两条分别见 [[D.5]] 和 [[D.7]]。

> Three uses require no propensity inference and are available in civil and criminal cases alike, subject to `FRE 403`: character that is an essential element, other acts offered for a non-propensity purpose, and habit or routine practice.

```diagram
{
  "type": "columns",
  "title": "不受倾向禁令限制的三条路径 Non-Propensity Routes",
  "cols": [
    {
      "title": "品格本身是争点",
      "sub": "character in issue，`FRE 405(b)`",
      "items": ["品格就是指控、请求或抗辩的要件 essential element", "诽谤 defamation、过失委托 negligent entrustment、过失雇用 negligent hiring", "子女监护 child custody、警察圈套 entrapment", "名声 reputation、意见 opinion、具体行为事例 specific instances 都可以用", "具体行为可以用外部证据 extrinsic evidence 证明"]
    },
    {
      "title": "非倾向用途",
      "sub": "non-propensity purpose，`FRE 404(b)(2)`",
      "items": ["动机 motive、机会 opportunity、意图 intent、准备、计划 plan、明知 knowledge、身份 identity、排除错误或意外", "用于证明身份的，作案手法 modus operandi 须足够独特", "逃跑、威胁证人等可以证明有罪意识 consciousness of guilt", "证据足以支持陪审团按优势证据 preponderance of the evidence 认定行为发生 sufficient to support a finding，不要求定罪", "刑事案件中检方须在审判前书面合理通知 reasonable written notice，没有固定天数"]
    },
    {
      "title": "习惯与惯常做法",
      "sub": "habit; routine practice，`FRE 406`",
      "tone": "ok",
      "items": ["可以证明这一次也照常行事 acted in accordance with the habit", "具体、反复、近乎自动的反应 specific, repeated, semi-automatic", "不需要佐证 corroboration，也不需要目击证人 eyewitness"],
      "foot": "每次过道口都停车张望是习惯；“开车一向小心”“经常喝醉”是品格"
    }
  ]
}
```

#### 用品格证明行为的各项例外 | Exceptions Allowing Character to Prove Conduct

法律允许从品格推断行为的情形是逐项列举的，下表按“谁的品格”排列，各行的细节见表后各节。

> The propensity inference is allowed only under enumerated exceptions, which include a criminal defendant's or alleged victim's pertinent trait, a homicide victim's peacefulness, and, in a case based on sexual assault or child molestation, a party's other such acts. `FRE 412` separately restricts evidence of a victim's sexual behavior or sexual predisposition, and outside these exceptions no party in a civil case may use character to prove conduct.

表：用品格证明行为的例外一览

| 情形 | 条文 | 谁可以提出<br>offered by | 条件与限制<br>conditions and limits | 证明方法<br>method of proof |
|---|---|---|---|---|
| 刑事被告自己的品格<br>defendant's own trait | `FRE 404(a)(2)(A)` | 被告先提出，检方随后反驳 rebuttal | 须是与指控相关的品格特点 pertinent trait；反驳限于同一特点 same trait | 名声或意见 reputation or opinion；交叉询问 cross-examination 品格证人时可问具体行为 |
| 刑事案件被害人的品格<br>alleged victim's trait | `FRE 404(a)(2)(B)` | 被告先提出，检方随后反驳 | 检方可证明被害人同一特点良好，还可证明被告有同一特点；性行为另受 `FRE 412` 限制 | 名声或意见 |
| 杀人案件被害人的平和品格<br>homicide victim's peacefulness | `FRE 404(a)(2)(C)` | 检方 prosecutor | 被告已提出被害人先动手 first aggressor 的证据，不要求是品格证据 | 名声或意见 |
| 被害人的性行为和性癖性<br>victim's sexual behavior or predisposition | `FRE 412` | 原则上任何一方都不得提出 | 刑事案件有三项例外；民事案件适用反向权衡 reverse balancing；审判前至少 ==14 天==提出动议 motion | 刑事的前两项例外限于具体事例 specific instances；民事案件的名声证据须被害人先置于争议 placed in controversy |
| 被告的其他性侵或儿童猥亵行为<br>other sexual assault or child molestation | `FRE 413`–`415` | 检方或民事原告 | 本案指控的就是性侵或儿童猥亵；不需要被告开门 defendant need not open the door；审判前至少 ==15 天==披露 disclosure | 具体行为，不要求定罪 no conviction required |
| 民事案件中其他的品格证据<br>other character evidence in civil cases | `FRE 404(a)(1)` | 任何一方都不得提出 | 品格本身是争点 character in issue 的除外 | 品格是争点时三种方法都可以用 |

:::ca 加州证据法典的对应规定
加州的品格证据规则在 `Cal. Evid. Code § 1100`–`1109`（California Evidence Code, CEC），框架与联邦规则相同：`§ 1101(a)` 禁止用品格证明行为，`§ 1102` 和 `§ 1103` 规定刑事被告和被害人的例外。主要区别有三点。第一，被害人的品格可以用具体行为事例证明和反驳。第二，被告攻击被害人的品格之后，检方据此可以证明的被告品格只限暴力品格（character for violence）；加州也没有杀人案件的特别规则。第三，刑事案件中，被告被控性犯罪或家庭暴力（domestic violence）的，被告的其他同类行为都可以用来证明倾向（propensity），但须通过 `§ 352` 的权衡（见 [[D.6]]）。具体区别在各节末尾说明。

> Unlike the federal rules, California allows a victim's character to be proved and rebutted by specific instances of conduct, lets the prosecutor answer an attack on the victim's character with proof of the defendant's own character only as to violence, and has no special rule for homicide cases. When a criminal defendant is accused of a sexual offense or of domestic violence, evidence of the defendant's other such acts is admissible to show propensity, subject to balancing under `Cal. Evid. Code § 352`.
:::

:::note 与中国法的对照
中国的诉讼法没有成文的品格证据规则。法官既认定事实又适用法律，被告人的前科（criminal record）通常写入起诉书，主要在量刑时作为累犯（`《刑法》第 65 条`）或酌定情节考虑，定罪仍然要求证据与待证事实有关联。美国法把“这个人是什么样的人”挡在陪审团之外，再逐项规定例外，所以分析时先要确定证据的用途，再看案件类型和提出证据的一方。
:::

## D.1 品格证据的一般规则 | General Rules for Character Evidence

:::rule
不得用一个人的品格或品格特点，证明他在某一具体场合的行为与该品格一致。品格本身是指控、请求或抗辩的要件时，或者证据用于品格以外的目的时，不在禁止之列。

> Evidence of a person's character or character trait is not admissible to prove that on a particular occasion the person acted in accordance with the character or trait. The prohibition does not apply when character is an essential element of a charge, claim, or defense, or when the evidence is offered for a purpose other than proving action in accordance with character.
:::

判断一份品格证据能否采纳，先看它用来证明什么，顺序如下图。

```diagram
{
  "type": "flow",
  "title": "品格证据的判断顺序",
  "nodes": [
    {
      "kind": "ask",
      "text": "品格本身是否为指控、请求或抗辩的要件",
      "note": "character in issue",
      "down": "否",
      "side": { "label": "是", "text": "可采 admissible；名声、意见、具体行为事例都可以用", "tone": "ok" }
    },
    {
      "kind": "ask",
      "text": "证据是否用于品格以外的目的",
      "note": "non-propensity purpose：动机、意图、身份，或者被告当时的认识",
      "down": "否",
      "side": { "label": "是", "text": "不受禁令限制，仍须通过 `FRE 403`", "tone": "ok" }
    },
    {
      "kind": "ask",
      "text": "是否只用来判断证人是否诚实",
      "note": "a witness's character for truthfulness",
      "down": "否",
      "side": { "label": "是", "text": "按弹劾规则处理 impeachment", "tone": "muted" }
    },
    {
      "kind": "ask",
      "text": "是否属于法律明文规定的倾向例外",
      "note": "enumerated exceptions：刑事被告与被害人；性侵与儿童猥亵案件",
      "down": "是",
      "side": { "label": "否", "text": "排除 excluded", "tone": "bad" }
    },
    { "kind": "end", "text": "可采，按规定的方法证明", "note": "admissible by the permitted method of proof", "tone": "ok" }
  ]
}
```

#### 品格与倾向推理 | Character and Propensity Reasoning

**品格**（character）是一个人在某方面的一般性情，如诚实、平和、谨慎、守法（honesty, peacefulness, carefulness, law-abidingness）；其中的某一方面称为**品格特点**（character trait）。用品格证明行为要经过两步推论：先从证据推出此人有某种品格，再从品格推出他在争议的场合照此行事。第二步就是倾向推理（propensity reasoning），也是 `FRE 404(a)(1)` 禁止的对象。

> Character is a person's general disposition with respect to a trait such as honesty, peacefulness, carefulness, or law-abidingness. Propensity reasoning infers from a character trait that the person acted in accordance with it on the occasion in question, and `FRE 404(a)(1)` prohibits that inference.

这一禁令的范围很宽：

- 不分好坏。用良好品格（good character）证明某人没有实施某一行为，同样是倾向推理。
- 不分对象。当事人、被害人和案外第三人（third persons）的品格都在禁止之列。
- 不分形式。名声（reputation）、意见（opinion）和具体行为（specific instances of conduct），只要用来推断行为，都受禁止；用其他犯罪、不法行为或行为证明品格再推断行为，由 `FRE 404(b)(1)` 专门禁止（见 [[D.5]]）。
- 不分案件类型。民事案件和刑事案件都适用。

> The ban covers good character as well as bad; the character of parties, victims, and third persons; reputation, opinion, and specific acts alike; and civil as well as criminal cases. `FRE 404(b)(1)` separately bars other acts offered to prove character in order to show action in accordance with it.

:::example 酒吧斗殴案中的暴躁脾气
被告被控 8 月 5 日在酒吧打伤甲。检方传被告的同事作证：“被告脾气极其暴躁，动不动就跟人动手。”（has a violent temper and often gets into fights）检方想用这一证言证明当晚打人的是被告。

分析：不可采（inadmissible）。这一证言只有经过“被告性情暴躁，所以当晚也动了手”这一步才与本案有关，正是倾向推理。被告没有先提出自己的品格，检方（prosecutor）不得主动提出。
:::

#### 禁止倾向推理的理由 | Rationale for the Ban

倾向推理并非没有证明价值（probative value）。法律排除它，是因为陪审团容易高估它：知道被告“不是好人”以后，陪审团可能不再追问本案的证据够不够，而是为他过去的为人惩罚他；反过来，也可能因为当事人“是好人”而宽纵。品格之争还会把庭审变成对一个人一生的评价，拖延时间，混淆争点（confusion of issues），并使对方措手不及（unfair surprise）。最高法院在 *Michelson v. United States* 中说明，排除这类证据不是因为它不相关（irrelevant），而是因为它对陪审团的影响过大。

> Character evidence is excluded not because it is irrelevant but because it is said to "weigh too much with the jury": jurors may punish or reward a person for the kind of person he is rather than decide what happened. Exclusion also prevents confusion of issues, unfair surprise, and undue prejudice (*Michelson v. United States*).

#### 品格本身是争点 | Character in Issue

实体法（substantive law）把某人的品格规定为指控、请求或抗辩的要件（an essential element of a charge, claim, or defense）时，证明品格就是证明要件事实，没有“从品格推断行为”这一步，禁令不适用。这种情形不多，常见的有五种。

> Character is in issue when the substantive law makes a person's character an essential element of a charge, claim, or defense. Proof of the trait then proves an element directly, without any propensity inference, so the ban does not apply.

表：品格本身是争点的常见情形

| 案件或抗辩<br>claim or defense | 谁的品格<br>whose trait | 品格为什么是要件<br>why character is an element | 可以提出的具体行为举例<br>specific acts |
|---|---|---|---|
| **诽谤**（defamation） | 原告 | 被告以所言属实抗辩 defense of truth 时，原告是不是陈述所说的那种人就是待证事实；原告原有的名誉还决定赔偿数额 damages | 被告称原告是小偷，证明原告偷过前雇主的钱 |
| **过失委托**（negligent entrustment） | 受托人，如借车人 | 受托人不适合驾驶 unfit driver、委托人知道或应当知道 knew or should have known，都是要件 | 借车人此前多次酒后驾车肇事 |
| **过失雇用**（negligent hiring） | 雇员 | 雇员有危险性格 dangerous propensities、雇主知道或应当知道，都是要件 | 保安此前多次暴力伤人 |
| **子女监护**（child custody） | 父母或其他监护人 | 是否适合抚养子女 parental fitness 就是最终争点 ultimate issue | 酗酒、虐待或疏于照料的具体事例 |
| **警察圈套**（entrapment） | 刑事被告 | 被告提出这一抗辩后，他原本有没有实施这类犯罪的倾向 predisposition 成为争点 | 被告此前多次主动贩毒 |

诽谤的真实抗辩见 [[torts:H.1(c)]]，过失委托见 [[torts:C.4]]，警察圈套见 [[criminal:F.9]]。

品格是争点时，证明方法不受限制。`FRE 405(b)` 规定此时“还可以”（may also be proved）用具体行为事例证明，名声和意见仍然可用。具体行为作为**实体证据**（substantive evidence）直接用来认定要件，可以用证人证言、记录等**外部证据**（extrinsic evidence）证明，不要求该行为构成犯罪或重罪（felony），更不要求已经定罪（conviction）。证据仍须与该品格特点相关，并通过 `FRE 403` 的权衡（balancing）。

> When character is an essential element, it may be proved by reputation, by opinion, and also by relevant specific instances of the person's conduct (`FRE 405(b)`). Specific instances are substantive evidence and may be proved by extrinsic evidence; the act need not be a crime, a felony, or the subject of a conviction, but `FRE 403` still applies.

:::example 诽谤案中的“惯骗”
博主公开发文称某网红是“惯骗”，网红以诽谤起诉。博主以所言属实抗辩（pleads truth as a defense），申请提交证据证明网红确实多次骗人，同时证明网红原来的名声就很差，以降低赔偿数额（to mitigate damages）。

分析：可采（admissible）。真实抗辩使网红是不是骗子成为待证事实，损害赔偿又取决于她原有的名誉，品格在这两个问题上都是争点，不涉及倾向推理。
:::

:::example 未被起诉的偷窃行为
被告在社区论坛上称原告“是个小偷”（called the plaintiff a thief），原告以诽谤起诉。被告传原告的前雇主作证：原告任职期间从收银台拿走过现金，公司没有报警。原告提出异议，理由是这件事从未被起诉，也没有定罪（never charged or convicted）。

分析：异议不成立（objection overruled）。原告是不是小偷是真实抗辩的要件，`FRE 405(b)` 允许用具体行为事例证明，并且可以用证人证言这样的外部证据。该行为是否构成犯罪、是否属于重罪、是否已经定罪，都不影响可采性（admissibility）。
:::

:::example 邻居关于原告名声的证言
同一诽谤案中，被告又传原告的邻居作证：“社区里的人都说他手脚不干净。”（a reputation in the community for stealing）原告提出两项异议：这一证言是传闻（hearsay）；品格是争点时只能用具体行为证明。

分析：两项异议都不成立。品格是争点时，名声、意见和具体行为三种方法都可以用。名声证言转述的是别人的评价，但一个人在交往圈或社区中关于品格的名声（a reputation among a person's associates or in the community concerning the person's character）属于 `FRE 803(21)` 的传闻例外（hearsay exception），陈述人（declarant）能否出庭都不影响适用（见 [[G.3]]）。这一证言有两个用途：在责任问题上支持真实抗辩，在赔偿问题上说明原告的名誉原本就已受损。
:::

:::example 借车人的鲁莽驾驶
原告被一辆借来的车撞伤，以过失委托为由起诉车主，提出证据证明借车的司机一向飙车鲁莽（a reckless driver），车主早已知情（the owner knew）。

分析：可采。司机不适合驾驶以及车主对此知情，都是过失委托的要件，品格本身是争点。车主听说过的那些事故还可以用来证明他知道司机危险（notice），这是品格以外的用途。
:::

:::example 警察圈套抗辩中的贩毒经历
被告被控贩毒，抗辩称自己完全是被卧底警察引诱的（induced by an undercover officer）。检方提出证据，证明被告此前多次主动向他人兜售毒品。

分析：可采。被告提出警察圈套抗辩后，他原本有没有贩毒的倾向成为争点。法院或者把这种倾向看作抗辩的要件，或者把先前的贩毒行为看作证明意图的其他行为证据（other-acts evidence of intent），结论都是可以采纳。
:::

品格是争点与用品格推断行为，在证明方法上差别最大，对照如下。

> When character is used circumstantially under `FRE 404(a)(2)`, it may be proved only by reputation or opinion, and specific instances may be raised only on cross-examination of the character witness. When character is in issue, all three methods are available.

```diagram
{
  "type": "columns",
  "title": "倾向用途与品格本身是争点",
  "cols": [
    {
      "title": "用品格推断行为",
      "sub": "circumstantial use",
      "tone": "bad",
      "items": ["品格只是推断某次行为的中间环节", "原则上禁止，例外由法律列举", "`FRE 404(a)(2)` 的例外成立时只能用名声或意见 reputation or opinion", "具体行为只能在交叉询问 cross-examination 品格证人时问及，不得用外部证据证明"]
    },
    {
      "title": "品格本身是争点",
      "sub": "character in issue",
      "tone": "ok",
      "items": ["品格就是实体法要求证明的事实 essential element", "不受禁令限制", "名声、意见、具体行为事例 specific instances 都可以用", "具体行为可以用外部证据 extrinsic evidence 证明，不要求定罪"]
    }
  ]
}
```

#### 非倾向用途与法定的倾向例外 | Non-Propensity Purposes and Enumerated Exceptions

禁令只禁止一种推理。同一事实如果不经过“他是这种人”这一步就与案件有关，例如被告以前的行为说明了本案的动机（motive）、身份（identity）或计划（plan），就不是作为品格证据提出的，不受禁令限制，详见 [[D.5]]。

> The ban reaches only the propensity inference. Evidence of any other crime, wrong, or act may be admissible for another purpose, such as proving motive, opportunity, intent, preparation, plan, knowledge, identity, absence of mistake, or lack of accident (`FRE 404(b)(2)`).

另一方面，法律在几种情形下明文允许把品格当作**间接证据**（circumstantial evidence）来推断行为：

- 刑事被告提出自己的相关品格特点（pertinent trait），或者被害人的相关品格特点（见 [[D.2]]）。
- 性侵（sexual assault）和儿童猥亵（child molestation）案件中被告的其他同类行为，刑事、民事都适用（见 [[D.6]]）。
- 证人的诚实品格（character for truthfulness），用来判断证言是否可信（`FRE 404(a)(3)`，见 [[E]]）。

> Circumstantial use of character is allowed only where a rule provides for it. The exceptions cover a pertinent trait of the defendant or of the alleged victim when offered by a criminal defendant, a party's other sexual assaults or child molestation in a criminal or civil case based on such conduct, and a witness's character for truthfulness (`FRE 404(a)(3)`).

证据对一种目的可采、对另一种目的不可采时，法院仍须按 `FRE 403` 权衡。采纳之后，经对方及时请求（on timely request），法院必须向陪审团作出限制性指示（limiting instruction），说明证据只能用于哪一目的（`FRE 105`）。

> Evidence admissible for one purpose but not for another remains subject to `FRE 403`. If it is admitted, the court, on timely request, must restrict the evidence to its proper scope and instruct the jury accordingly (`FRE 105`).

:::trap 把普通案件当作品格是争点
品格是不是争点，取决于实体法的要件，不取决于庭上有没有人谈到品格。普通的交通事故过失案件中，要件是司机当时是否尽到注意义务，不是司机是不是谨慎的人；民事殴击案件和刑事盗窃案件中，要件是被告有没有实施那一次行为。在这些案件里提出“他一向小心”（a careful driver）“他从不偷东西”（would never steal），是用品格推断行为。同是车祸，只有原告起诉的是车主过失委托或雇主过失雇用时，司机的品格才成为要件。被告主张正当防卫（self-defense）而提出被害人一向暴力，也是用品格推断被害人先动手（first aggressor），适用 [[D.2(b)]] 的规则。在品格不是要件的案件里，选项说“可采，因为品格是争点”（admissible because character is in issue）的，是错误的。

> Character is in issue only when the substantive law makes it an essential element of the charge, claim, or defense. In an ordinary negligence, battery, or theft case, and on a claim of self-defense, character is only circumstantial evidence of conduct.
:::

:::trap 品格是争点时的证明方法
选择题中有两种相反的错误说法。一种是“品格只能用名声或意见证明，具体行为一律不可采”（character may be proved only by reputation or opinion; specific acts are never admissible），它忽略了 `FRE 405(b)`。另一种是“品格是争点时只能用具体行为证明”（only by specific instances of conduct），这也不对：具体行为是在名声和意见之外增加的方法，三种都可以用。

> When character is an essential element, it may be proved by reputation, opinion, or specific instances of conduct. Specific instances are an additional method, not the only one.
:::

:::ca 加州的一般规则
`Cal. Evid. Code § 1101(a)` 与联邦规则相同：品格证据不论采取意见、名声还是具体行为事例的形式，都不得用来证明某人在特定场合的行为（conduct on a specified occasion）。`§ 1101(b)` 保留了动机、意图、身份等非倾向用途，`§ 1101(c)` 说明这一禁令不影响攻击或支持证人可信性（credibility）的证据。品格本身是争点时，`§ 1100` 允许用意见、名声和具体行为事例证明，结论与 `FRE 405(b)` 一致。加州刑事案件中的**证据求真条款**（Truth-in-Evidence，即 1982 年的第八号提案）原则上要求采纳一切相关证据，但条款本身保留了 `§ 352`、`§ 782` 和 `§ 1103`，通说认为用品格证明行为的其他限制也没有被取消。

> Like the federal rule, `Cal. Evid. Code § 1101(a)` bars character evidence, whether opinion, reputation, or specific instances, to prove conduct on a specified occasion; `§ 1101(b)` preserves non-propensity uses, and `§ 1100` allows all three methods when character is in issue. In criminal cases, Proposition 8's Truth-in-Evidence provision makes relevant evidence admissible but expressly preserves `§ 352`, `§ 782`, and `§ 1103`, and the other limits on character evidence to prove conduct are generally understood to survive it.
:::

## D.2 刑事案件 | Criminal Cases

:::rule
刑事案件中，用品格证明行为的例外由被告启动。被告可以提出自己的相关品格特点，或者在 `FRE 412` 的限度内提出被害人的相关品格特点；证据被采纳后，检方可以反驳（rebut），被告提出的是被害人品格的，检方还可以证明被告具有同一特点（the defendant's same trait）。杀人案件（homicide case）中，被告提出被害人先动手的证据后，检方可以证明被害人性情平和。

> In a criminal case, a defendant may offer evidence of the defendant's pertinent trait or, subject to the limitations in `FRE 412`, of an alleged victim's pertinent trait. If the evidence is admitted, the prosecutor may offer evidence to rebut it and, where the defendant has offered evidence of the victim's trait, evidence of the defendant's same trait; in a homicide case, the prosecutor may offer evidence of the alleged victim's trait of peacefulness to rebut evidence that the victim was the first aggressor.
:::

这组例外通称**仁慈规则**（mercy rule）。刑事被告面对的是国家的侦查和追诉力量，人身自由又处于危险之中，法律因此允许他向陪审团说明自己是什么样的人。民事当事人没有这种处境，所以这些例外只适用于刑事案件（见 [[D.3]]）。

> Under the mercy rule, a criminal defendant, whose liberty is at stake, may choose to introduce character evidence to prove conduct. The exceptions in `FRE 404(a)(2)` are unavailable in civil cases.

选择权在被告手里，代价也由被告承担。检方在自己的举证阶段（case-in-chief）不得提出被告的品格；被告一旦就某一品格特点提出了被采纳的证据，就为检方打开了反驳的门，通称**开门**（opening the door）。下图按庭审的先后列出双方可以做什么。

> The prosecutor may not offer evidence of the defendant's character in the prosecution's case-in-chief. Once the defendant offers evidence of a pertinent trait and the evidence is admitted, the door is open to rebuttal on that trait.

```diagram
{
  "type": "timeline",
  "title": "刑事审判中品格证据出场的先后",
  "events": [
    { "time": "检方举证", "text": "不得提出被告的品格", "note": "case-in-chief：非倾向用途和性侵、儿童猥亵案件另有规则", "tone": "bad" },
    { "time": "辩方举证", "text": "被告提出相关品格特点 pertinent trait", "note": "defense case：自己的，或被害人的；用名声或意见证人 reputation or opinion" },
    { "time": "交叉询问", "text": "检方询问品格证人 character witness", "note": "cross-examination：可以问相关的具体行为 specific instances，不得用外部证据 extrinsic evidence 证明", "tone": "warn" },
    { "time": "检方反驳", "text": "另传证人就同一特点 same trait 反驳", "note": "rebuttal：被告提出被害人品格的，还可证明被告的同一特点", "tone": "warn" }
  ]
}
```

刑事案件分四种情形：被告的品格，非性犯罪案件中被害人的品格，杀人案件中被害人的品格，以及性犯罪案件中被害人的品格。

### D.2(a) 被告的品格 | The Defendant's Character

:::rule
刑事被告可以先提出自己与指控相关的品格特点，用来证明自己不大可能实施被控的罪行。证据被采纳后，检方可以就同一特点反驳。双方都只能用名声或意见（reputation or opinion）证明；检方交叉询问（cross-examination）品格证人（character witness）时，可以问及相关的具体行为（specific instances of conduct）。

> In a criminal case, a defendant may offer evidence of the defendant's pertinent trait, and if the evidence is admitted, the prosecutor may offer evidence to rebut it. The trait may be proved only by reputation or opinion testimony, but on cross-examination of the character witness the court may allow an inquiry into relevant specific instances of the person's conduct.
:::

#### 相关品格特点 | Pertinent Trait

**相关品格特点**（pertinent trait）是与被控罪行的性质有关的品格特点：有这种品格的人不大可能实施这种罪行，证据才有意义。

> A pertinent trait is one relevant to the offense charged: peacefulness for a crime of violence, honesty for a crime of fraud or theft, and, in most federal courts, law-abidingness for any charge.

表：常见罪名与相关品格特点

| 被控罪行<br>crime charged | 相关品格特点<br>pertinent trait | 说明 |
|---|---|---|
| 谋杀、殴击、攻击、抢劫等暴力犯罪<br>murder, battery, assault, robbery | **平和**（peacefulness） | 诚实与这类指控无关；抢劫是例外，它兼有侵财的要件，诚实也可能被认定为相关 |
| 欺诈、伪证、侵占、盗窃等欺骗或侵财犯罪<br>fraud, perjury, embezzlement, theft | 诚实 honesty | 平和与这类指控无关 |
| 任何罪名<br>any charge | 守法（law-abidingness） | 多数联邦法院认为守法对任何指控都相关 |

:::example 诈骗案中的平和品格
被告被控商业诈骗（fraud）。辩方传邻居作证：“被告为人极其平和，从来不跟人吵架打架。”（a peaceful, nonviolent person）

分析：不可采。平和与诈骗指控无关，不是相关品格特点（not a pertinent trait）。辩方如果传证人证明被告诚实，则可以采纳。
:::

#### 诚实品格的两条途径 | Two Routes for Evidence of the Defendant's Honesty

被告想让陪审团知道自己诚实，有两条互相独立的途径，条件完全不同，见下图。

```diagram
{
  "type": "tree",
  "title": "被告证明自己诚实的两条途径",
  "root": {
    "text": "被告提出诚实品格的证据 evidence of honesty",
    "children": [
      {
        "text": "作为与指控相关的品格特点",
        "note": "pertinent trait，`FRE 404(a)(2)(A)`",
        "children": [
          { "text": "指控须与诚实有关", "note": "欺诈、伪证、侵占、盗窃 fraud, perjury, embezzlement, theft" },
          { "text": "不要求被告出庭作证", "note": "defendant need not testify", "tone": "ok" }
        ]
      },
      {
        "text": "作为证人的诚实品格",
        "note": "character for truthfulness，`FRE 608(a)`",
        "children": [
          { "text": "被告须已出庭作证", "note": "defendant has testified" },
          { "text": "诚实品格须已受到攻击", "note": "only after attack：证言互相矛盾不算攻击", "tone": "warn" }
        ]
      }
    ]
  }
}
```

第一条途径把诚实当作推断“没有犯罪”的间接证据（circumstantial evidence），所以只看罪名，被告不出庭也可以用。第二条途径把诚实当作判断证言是否可信的依据，所以被告必须已经作证，而且他的**诚实品格**（character for truthfulness）已经受到攻击（见 [[E.4]]）。

> Honesty may be offered as a pertinent trait under `FRE 404(a)(2)(A)` only when the charge involves dishonesty, whether or not the defendant testifies. Under `FRE 608(a)`, evidence of truthful character is admissible only after the witness's character for truthfulness has been attacked, so the defendant must have testified.

构成攻击的情形有：对方证人作证称他名声不诚实或认为他不诚实；对方在交叉询问中追问他的不诚实行为；对方用先前定罪（prior conviction）弹劾（impeach）他；对方指称他被收买（corruption）作伪证。下列情形通常不构成攻击：其他证人讲述了不同的事实版本；对方质疑他的视力、记忆或当时的光线；对方指出他与当事人有亲友关系或与案件有利害关系（bias or interest），除非明确指称他因此故意作伪证。证言互相矛盾如果也算攻击，每个证人都可以请人来证明自己诚实。

> An attack on truthfulness includes reputation or opinion testimony that the witness is untruthful, cross-examination about dishonest acts, impeachment by prior conviction, and a charge of corruption. Mere contradiction by other witnesses, challenges to perception or memory, and evidence of bias or interest, absent a charge of deliberate falsehood, generally do not qualify.

:::example 攻击罪案件中的诚实品格
被告被控攻击罪（assault），没有出庭作证（did not testify）。辩方传被告的雇主作证：“依我对他的了解，他非常诚实正直。”（in my opinion, he is an honest and truthful person）

分析：不可采。攻击罪是暴力犯罪，相关的品格特点是平和，诚实与指控无关，第一条途径走不通。被告没有作证，可信性（credibility）没有成为问题，更谈不上受到攻击，第二条途径也走不通。
:::

:::example 谋杀案的第一位辩方证人
被告被控谋杀（murder）。辩方传唤的第一位证人（the first defense witness）是被告的邻居，她作证说被告在社区里有两种名声：性情平和，为人诚实。

分析：关于平和的证言可采，关于诚实的证言应当排除。谋杀是暴力犯罪，平和是相关品格特点，名声证言也是允许的方法。诚实与谋杀指控无关；这又是辩方的第一位证人，被告尚未作证，不存在受到攻击的诚实品格。
:::

:::example 各执一词的殴击案
被告被控殴击罪（battery），主张正当防卫（self-defense）。被害人作证说被告无故动手，被告出庭作证说是被害人先动手，现场没有其他目击者。辩方随后传证人证明被告名声平和、诚实。

分析：平和名声可采，诚实名声应当排除。双方对事实的陈述相反，只是普通的事实争议（a mere conflict in testimony），不等于检方攻击了被告的诚实品格。检方如果用欺诈罪的先前定罪（a prior fraud conviction）弹劾了被告，或者在交叉询问中追问了他的不诚实行为，辩方才可以提出诚实名声。
:::

#### 证明方法 | Methods of Proof

被告只能通过品格证人的名声证言或意见证言证明自己的品格，不能在直接询问（direct examination）中讲述具体的好人好事（specific good acts，`FRE 405(a)`）。名声证人须熟悉被告在社区或交往圈中的评价，意见证人须对被告有足够的了解。

> On direct examination, the defendant's character may be proved only by testimony about reputation or by testimony in the form of an opinion, not by specific good acts (`FRE 405(a)`). A reputation witness must know the defendant's reputation in the community or among associates, and an opinion witness must know the defendant well enough to have formed an opinion.

被告本人不必出庭作证，传唤了品格证人，门就已经打开。被告也可能通过自己的证言开门：他在直接询问中自称性情平和、从不与人动手，就是提出了自己的品格特点。良好品格的证据有实际的分量：最高法院在 *Michelson* 案中承认，这种证据在适当的案件中单独就可能足以引起合理怀疑（reasonable doubt）。

> The defendant need not testify to open the door; calling a character witness is enough, and so is the defendant's own testimony on direct that he is a peaceful person. Good-character evidence alone may, in a proper case, be enough to raise a reasonable doubt (*Michelson v. United States*).

:::example 战友讲述的拾金不昧
被告被控盗窃（theft）。辩方传被告的战友作证：“他捡到过一万美元现金，原封不动交还失主；在部队管仓库时多次拒绝别人的贿赂。”（specific acts of honesty）

分析：不可采。诚实是盗窃指控的相关品格特点，但直接询问中只能用名声或意见证明，不能举具体的善行。战友如果改为作证“我与他共事多年，依我看他非常诚实”（in my opinion, he is an honest person），就可以采纳。这与诽谤（defamation）案不同：诽谤案中原告是不是小偷是要件，具体行为可以直接证明；盗窃案的要件是那一次窃取行为，品格只用来推断被告没有偷。
:::

#### 检方的反驳 | The Prosecutor's Rebuttal

检方的反驳有两个前提：被告已经就某一品格特点提出了证据并被采纳；反驳针对的是同一特点。反驳的方法有两种。

- 另传品格证人，就同一特点提出相反的名声或意见证言。
- 交叉询问辩方的品格证人，问他是否听说过或知道（“Have you heard” or “Do you know”）被告的某一具体行为。

> Once the defendant's character evidence is admitted, the prosecutor may rebut it as to the same trait in two ways: by calling witnesses to give contrary reputation or opinion testimony, or by cross-examining the defense character witness about relevant specific instances of the defendant's conduct.

交叉询问中的提问有三项限制：提问须有善意的事实根据（good-faith basis）；所问的行为须与证人所说的品格特点有关；证人否认的，检方必须接受回答（must take the witness's answer），不得另行举证证明该行为确实发生。提问的目的只是检验证人对被告的了解和评价标准，陪审团不得据此认定被告实施了所问的行为，更不得据此推断他犯了本案的罪；被告请求时，法院应作出限制性指示（limiting instruction）。这些规则在 [[D.4]] 展开。

> The cross-examiner must have a good-faith basis for the question, the act must be relevant to the trait the witness described, and the prosecutor must take the witness's answer and may not prove the act by extrinsic evidence. The question tests only the witness's knowledge and standards, and on request the court must instruct the jury not to treat it as proof of the act or of guilt.

:::example 抢劫案中的平和名声
被告被控持械抢劫（armed robbery）。辩方传邻居作证：“他在社区里以平和守法著称。”（a reputation for being peaceful and law-abiding）检方随后传另一位邻居作证：“他在社区里以暴躁好斗著称。”检方还在交叉询问中问辩方的邻居，是否听说过（have you heard）被告去年打人的事。

分析：检方的证言和提问都可以采纳。被告已就平和这一特点开门，检方可以用相反的名声证言反驳，也可以就相关的具体行为询问辩方的品格证人。
:::

:::example 检方抢先提出的暴力品格
同样是持械抢劫案。被告没有提出任何品格证据，检方在自己的举证阶段传被告的前同事作证：“他平时暴力冲动。”（a violent person）

分析：不可采。被告没有开门（has not opened the door），本案也不是性侵或儿童猥亵案件，检方不得主动提出被告的品格来证明他实施了抢劫。
:::

:::example 邮件欺诈案中关于逮捕的提问
被告被控邮件欺诈（mail fraud），没有出庭作证。辩方传品格证人作证，称被告在商界以诚实著称。检方在交叉询问中问：“你有没有听说，被告两年前因侵占被捕？”（Have you heard that the defendant was arrested for embezzlement two years ago?）检方手中有当年的逮捕记录。

分析：提问可以允许。被告虽未作证，传唤品格证人已经就诚实这一特点开门；侵占与诚实有关，检方又有善意的事实根据。证人如果没有听说，说明他对被告的名声了解有限；如果听说了仍称被告诚实，说明他的评价标准可疑。提问只能用来检验证人，陪审团不得用那次逮捕推断被告更可能实施了邮件欺诈，检方也不得向陪审团出示逮捕记录来证明确有其事。这一规则出自 *Michelson v. United States*。
:::

这个例题中三方的关系如下图：同一个提问，用来检验证人是允许的，用来推断被告有罪是禁止的。

```diagram
{
  "type": "relation",
  "title": "交叉询问品格证人的允许用途与禁止用途",
  "nodes": [
    { "id": "d", "text": "被告 defendant", "note": "被控邮件欺诈 mail fraud，未作证", "col": 1, "row": 1 },
    { "id": "w", "text": "辩方品格证人 character witness", "note": "称被告名声诚实 reputation", "col": 2, "row": 2 },
    { "id": "p", "text": "检方 prosecutor", "col": 1, "row": 3 }
  ],
  "edges": [
    { "from": "d", "to": "w", "label": "传唤作证，开门 opens the door" },
    { "from": "p", "to": "w", "label": "问是否听说逮捕 have you heard", "tone": "ok" },
    { "from": "p", "to": "d", "label": "不得推断有罪 not proof of guilt", "style": "dashed", "tone": "bad" }
  ]
}
```

#### 开门的范围 | Scope of the Open Door

门只开到被告提出的那一个特点为止。被告只提出诚实的证据，检方只能反驳诚实，不能借机证明被告暴力。

> Rebuttal is limited to the trait the defendant put in evidence. A defendant who offers evidence of honesty does not open the door to evidence of a violent character.

有几种证据不要求被告开门，检方可以主动提出，但各有自己的规则：

- 被告被控性侵（sexual assault）或儿童猥亵（child molestation）的，检方可以直接提出被告的其他同类行为，并可以用来证明倾向（propensity，`FRE 413`、`FRE 414`，见 [[D.6]]）。
- 被告的其他行为用于动机、意图、身份等非倾向用途（non-propensity purposes）的，见 [[D.5]]。
- 被告出庭作证的，检方可以像对待其他证人一样弹劾他，但只针对证言的可信性（见 [[E]]）。

> Even when the defendant has not opened the door, the prosecutor may offer evidence of other sexual assaults or child molestation by a defendant accused of such an offense, including to show propensity (`FRE 413`, `FRE 414`), and evidence of other acts for a non-propensity purpose under `FRE 404(b)(2)`. The prosecutor may also impeach a defendant who testifies, but only as to the credibility of the testimony.

反过来，被告出庭否认指控，或者主张正当防卫而没有提出任何品格证据，都不算开门，检方不能据此证明被告的品格。

> A defendant who simply testifies and denies the charge, or who claims self-defense without offering character evidence, has not opened the door to evidence of the defendant's character.

:::trap 开门只限于同一特点
被告被控伤害，传证人证明自己诚实；即使法院认为诚实与指控有关而采纳，检方也只能反驳诚实，不能顺势证明被告暴力。选项以“被告已经把品格置于争议之中”（the defendant has put his character in issue）为由，允许检方证明任何不良品格的，是错误的。

> Opening the door on one trait permits rebuttal on that trait only. An answer choice admitting any bad-character evidence because the defendant "put his character in issue" is wrong.
:::

:::trap 关于逮捕的提问
能不能问“是否被捕过”（Have you ever been arrested?），取决于提问的目的。用具体行为攻击一名证人自己的诚实品格时（`FRE 608(b)`，见 [[E.3]]），不能问他是否因侵占被捕，只能问他是否实施过侵占行为，因为逮捕只是警方的指控，不是证人的不诚实行为。交叉询问品格证人时，则可以问“是否听说被告曾因侵占被捕”（Have you heard that the defendant was arrested for embezzlement?），因为这里检验的是证人对被告名声的了解，而被捕的消息本身就会影响一个人在社区里的名声。两种情形下，证人否认后都不得用外部证据（extrinsic evidence）证明。

> A witness impeached under `FRE 608(b)` may be asked about the dishonest act itself but not about an arrest for it. A character witness may be asked whether he has heard of the defendant's arrest, because an arrest bears on reputation; in neither case may the act be proved by extrinsic evidence.
:::

:::ca 加州：被告的品格
`Cal. Evid. Code § 1102` 与联邦规则一致：刑事被告可以用意见或名声证据证明自己的相关品格，检方随后可以用意见或名声证据反驳；具体行为事例不能用来证明被告的品格。检方主动证明被告品格的途径另有两条：被告提出被害人的暴力品格（character for violence）之后，检方可以证明被告的暴力品格（`§ 1103(b)`，见 [[D.2(b)]]）；被告被控性犯罪或家庭暴力（domestic violence）的，检方可以提出被告的其他同类行为（`§ 1108`、`§ 1109`，见 [[D.6]]）。

> California is in accord: under `Cal. Evid. Code § 1102`, a criminal defendant may prove his own pertinent trait by opinion or reputation evidence, the prosecutor may rebut in the same form, and specific instances may not be used to prove it. The prosecutor may also prove the defendant's violent character once the defendant offers evidence of the victim's violent character (`§ 1103(b)`), and may prove other sexual offenses or acts of domestic violence by a defendant charged with such an offense (`§ 1108`, `§ 1109`).
:::

### D.2(b) 被害人的品格（非性犯罪案件） | The Victim's Character in Cases Other Than Sex Offenses

:::rule
性犯罪以外的刑事案件中，被告可以先提出被害人的相关品格特点。证据被采纳后，检方可以证明被害人在同一特点上品格良好，还可以证明被告本人具有同一特点。

> In a criminal case, subject to the limitations in `FRE 412`, a defendant may offer evidence of an alleged victim's pertinent trait. If the evidence is admitted, the prosecutor may offer evidence to rebut it and may also offer evidence of the defendant's same trait.
:::

被告提出被害人的品格之后，检方有两种回应，顺序如下图。

```diagram
{
  "type": "flow",
  "title": "被告提出被害人品格之后",
  "nodes": [
    { "kind": "start", "text": "被告提出被害人的相关品格特点 pertinent trait", "note": "典型情形：主张正当防卫 self-defense，证明被害人一向暴力" },
    { "kind": "step", "text": "法院采纳这一证据 evidence admitted", "note": "在此之前，检方不得提出被害人或被告的品格（杀人案件另有规则）" },
    {
      "fork": [
        { "label": "回应一 rebuttal", "nodes": [ { "text": "证明被害人同一特点良好", "note": "如被害人一向平和 peaceful" } ] },
        { "label": "回应二 same trait", "tone": "warn", "nodes": [ { "text": "证明被告具有同一特点", "note": "如被告自己一向暴力；限名声或意见 reputation or opinion" } ] }
      ]
    }
  ]
}
```

#### 被告先提出 | Initiation by the Defendant

最典型的情形是伤害或杀人案件中被告主张正当防卫（见 [[criminal:F.4(a)]]），提出被害人一向暴力好斗，用来说明当时更可能是被害人先动手。这是用被害人的品格推断被害人的行为，属于倾向推理（propensity reasoning），法律作为例外允许被告使用。既然目的是推断被害人当时做了什么，被告在案发时是否知道被害人的品格并不重要。

> A defendant claiming self-defense may offer evidence of the alleged victim's violent character to show that the victim was the first aggressor. Because the evidence goes to what the victim did, it is immaterial whether the defendant knew of the victim's character at the time.

证明方法与被告自己的品格相同，只能用名声或意见。被害人以前打过谁、伤过谁，不能在直接询问中作为品格证据提出。被害人的性行为和性癖性不适用本条，另受 `FRE 412` 限制（见 [[D.2(d)]]）。

> The victim's trait may be proved only by reputation or opinion testimony; the victim's prior violent acts may not be offered on direct examination as character evidence. Evidence of a victim's sexual behavior or sexual predisposition is governed instead by `FRE 412`.

#### 检方的两种回应 | The Prosecutor's Two Responses

被告的证据被采纳后，检方可以选择其一，也可以两者并用：

1. 证明被害人在同一特点上品格良好，例如被害人一向平和。方法是另传名声或意见证人，或者交叉询问辩方的品格证人。
2. 证明被告本人在同一特点上品格不良，例如被告自己一向暴力好斗（`FRE 404(a)(2)(B)(ii)`）。这一回应同样只能用名声或意见。

> Once the defendant's evidence of the victim's trait is admitted, the prosecutor may rebut it with evidence of the victim's good character for the same trait, offer evidence of the defendant's same trait, or do both (`FRE 404(a)(2)(B)`). Proof is by reputation or opinion testimony, and the prosecutor may also cross-examine the defense character witness.

第二种回应是 2000 年修订增加的。被告攻击被害人的品格，却不让陪审团知道自己在同一方面的品格，陪审团就无法公平地判断究竟是谁先动手。

> The second response, added in 2000, prevents a defendant from attacking the victim's character while keeping from the jury equally relevant evidence of the same trait in the defendant.

:::example 斗殴案中的两扇门
甲被控在斗殴中伤害乙，主张正当防卫，传证人证明乙在社区里出了名的好斗（a reputation for violence）。检方随后传一名证人作证说乙平时性情温和（peaceful），又传一名证人作证说甲本人脾气暴躁、经常挑事。

分析：检方的两项证据都可以采纳。甲攻击乙好斗，既为检方打开了证明乙平和的门，也打开了证明甲本人好斗的门。
:::

:::example 检方先提出被告好斗
同一案件中，甲始终没有提出乙的品格，也没有提出自己的品格（offered no character evidence）。检方在举证阶段（in its case-in-chief）传证人作证说甲平时好斗。

分析：不可采。只有被告先提出被害人的品格并被采纳，检方才可以证明被告的同一特点；门没有开，检方不能先行提出。
:::

#### 被害人的具体暴力行为 | The Victim's Specific Acts of Violence

被害人以前的暴力行为可以服务于两个不同的目的，规则也不同，如下图。

```diagram
{
  "type": "columns",
  "title": "被害人暴力行为的两种用途",
  "cols": [
    {
      "title": "证明被害人先动手 first aggressor",
      "sub": "品格用途 character use",
      "items": ["推理经过“被害人是暴力的人”这一步 propensity inference", "只能用名声或意见 reputation or opinion，不能举具体行为", "被告案发时是否知情无关紧要 knowledge immaterial", "检方可以证明被告的同一特点 same trait"]
    },
    {
      "title": "证明被告的合理恐惧 reasonable fear",
      "sub": "非品格用途 non-character use",
      "tone": "ok",
      "items": ["说明被告当时为何相信自己面临危险 state of mind", "可以举具体的暴力行为 specific acts", "被告案发时必须已经知道 known to the defendant", "不为检方打开证明被告品格的门 no door opened"]
    }
  ]
}
```

正当防卫要求被告合理地相信（reasonably believed）自己面临迫近的不法侵害。被告在案发时已经知道被害人曾持刀伤人，这一认识直接影响他的恐惧是否合理；此时证据证明的是被告的心理状态（state of mind），不是被害人的品格，具体行为可以提出，不受名声或意见的限制。被告事后才得知的事情不可能影响他当时的认识，不能用于这一目的。被告只为这一非品格目的提出证据的，检方不能以此为由证明被告的品格。

> Specific violent acts of the victim that the defendant knew of at the time are admissible to show the defendant's state of mind, that is, the reasonableness of his fear, rather than the victim's character. Acts the defendant learned of later are irrelevant for this purpose, and this non-character use does not open the door to evidence of the defendant's character.

:::example 被告事先知道的持刀伤人
被告被控殴击罪，主张正当防卫。辩方提出两项证据。第一，被告作证说，他在案发前一个月亲眼看见（personally saw）被害人在酒吧里持刀捅伤一名顾客。第二，一名证人作证说，被害人三年前在另一个城市打伤过人；被告是在开庭前才听说这件事的（learned of it only before trial）。

分析：第一项可采，第二项不可采。被告事先知道的持刀伤人说明他当时为什么害怕，用于证明其恐惧合理，不是品格证据。第二件事被告案发时并不知情，只能用来说明被害人是暴力的人因而先动了手，这是品格用途，只能用名声或意见证明，不能举具体行为。
:::

#### 不构成开门的情形 | Conduct That Does Not Open the Door

下列做法都没有把被害人的品格提出来，不触发检方的两种回应：

- 被告只主张正当防卫，或者只作证说“是他先动手的”（the victim attacked first）。这是关于案发经过的证言，不是品格证据。杀人案件对此另有规则（见 [[D.2(c)]]）。
- 被告为证明自己的合理恐惧，提出他所知道的被害人暴力行为。
- 被告按弹劾规则攻击被害人作为证人的诚实品格。这只涉及证言是否可信，不为检方打开证明被告品格的门。

> The prosecutor's two responses are not triggered when the defendant merely claims self-defense or testifies that the victim attacked first, offers violent acts of the victim known to the defendant to show reasonable fear, or attacks the victim's character for truthfulness as a witness. In a homicide case, however, evidence that the victim attacked first allows the prosecutor to prove the victim's peacefulness under `FRE 404(a)(2)(C)`.

:::trap 攻击被害人品格的代价
被告提出被害人的某一品格特点，打开的是两扇门：检方既可以证明被害人在这一特点上品格良好，也可以证明被告本人在同一特点上品格不良。后一项容易被忽略。它的前提是被告先提出了被害人的品格；被告从未这样做的，检方不能一开始就证明被告好斗。被告已经提出被害人的品格之后，选项说“不可采，因为被告没有提出自己的品格”（inadmissible because the defendant did not offer evidence of his own character）的，是错误的。

> A defendant who offers evidence of the victim's trait opens two doors: the prosecutor may rebut with evidence of the victim's good character and may prove the same trait in the defendant. If the defendant never offered evidence of the victim's character, the prosecutor may not initiate proof of the defendant's trait.
:::

:::ca 加州：被害人的品格
`Cal. Evid. Code § 1103` 在两点上与联邦规则不同。第一，证明方法更宽：被告可以用意见、名声或具体行为事例（opinion, reputation, or specific instances of conduct）证明被害人的相关品格，检方反驳时也可以使用这三种方法。第二，检方证明被告品格的范围更窄：只有被告提出了被害人具有暴力品格的证据之后，检方才可以证明被告的暴力品格（`§ 1103(b)`）；联邦规则适用于被告提出的任何相关特点。

表：被害人品格规则的比较

| 问题 | 联邦规则 FRE | 加州 CEC |
|---|---|---|
| 被告证明被害人品格的方法<br>defendant's proof of the victim's character | 名声或意见 reputation or opinion | 意见、名声或具体行为事例 opinion, reputation, or specific instances |
| 检方反驳被害人品格的方法<br>prosecutor's rebuttal | 名声或意见；交叉询问时可问具体行为 | 意见、名声或具体行为事例 |
| 检方证明被告的品格<br>proof of the defendant's character | 与被告所攻击的相同的任何特点 same trait；名声或意见 | 只限暴力品格 violence only；三种方法都可以用 |

> Unlike the federal rule, `Cal. Evid. Code § 1103(a)` allows the victim's character to be proved and rebutted by opinion, reputation, or specific instances of conduct. Under `§ 1103(b)`, the prosecutor may prove only the defendant's character for violence, and only after the defendant offers evidence of the victim's violent character; the federal rule reaches any pertinent trait the defendant raises.
:::

:::example 加州法院审理的伤害案
加州法院审理一起伤害案。被告主张正当防卫，传证人作证说，被害人半年前曾在酒吧里无故殴打一名陌生人（attacked a stranger without provocation）。

分析：在加州可采。`Cal. Evid. Code § 1103(a)` 允许被告用具体行为事例证明被害人的相关品格。同样的证言在联邦法院不能用来证明被害人的暴力品格，因为 `FRE 405(a)` 只允许名声或意见；只有被告案发时已经知道这件事，才可以用它证明自己的合理恐惧。
:::

### D.2(c) 被害人的品格（杀人案件） | The Victim's Character in Homicide Cases

:::rule
杀人案件中，只要被告提出了被害人先动手的证据，检方就可以提出被害人性情平和的证据加以反驳，不要求被告先提出被害人的品格。

> In a homicide case, the prosecutor may offer evidence of the alleged victim's trait of peacefulness to rebut evidence that the victim was the first aggressor. The defendant need not have offered evidence of the victim's character.
:::

这一特别规则有两个条件，效果也有限度，如下图。

```diagram
{
  "type": "elements",
  "title": "检方证明死者平和的条件",
  "op": "+",
  "items": [
    { "text": "杀人案件 homicide", "note": "被害人已经死亡；谋杀未遂和伤害不算" },
    { "text": "被害人先动手的证据", "note": "first aggressor；任何证据都可以，不限于品格证据" }
  ],
  "result": { "text": "检方可证明被害人平和 peacefulness", "note": "名声或意见 reputation or opinion；不得顺带证明被告暴力" }
}
```

#### 触发条件 | Triggering Conditions

条件之一是案件为杀人案件，即被害人已经死亡的案件，谋杀和非预谋杀人（manslaughter）都包括在内。条件之二是被告提出了证据，证明被害人是先动手的一方（first aggressor）。对第二个条件要注意两点：

- 必须是证据。辩护律师在开场陈述（opening statement）中主张正当防卫，还不是证据；被告或其他证人就此作证以后，条件才满足。
- 不限于品格证据。被告只是出庭作证说“当晚是死者先拿刀冲向我”，完全没有提死者的品格，也足以触发。

> The special rule for homicide cases in `FRE 404(a)(2)(C)` applies only when the victim has died, whether the charge is murder or manslaughter, and only after the defendant introduces evidence that the victim was the first aggressor. Any such evidence suffices, including the defendant's own account of the incident, but defense counsel's opening statement is not evidence.

这条规则的理由是死者已经无法出庭反驳被告的说法，法律给检方一次回应的机会。被害人还活着的案件中，被害人可以自己出庭，不需要这一规则。

> The rule exists because a deceased victim cannot take the stand to contradict the defendant's account; a surviving victim can testify, so no special rule is needed.

:::example 被告作证称死者先拔刀
被告被控谋杀，出庭作证说：“当晚是死者先拔刀向我扑来，我被迫开枪。”（the deceased drew a knife first）辩方始终没有提出死者的品格。检方传死者的同事作证：“死者生前性情极其温和。”（a very gentle person）

分析：可采。这是杀人案件，被告的证言就是被害人先动手的证据，检方可以用死者平和的品格反驳，不必等被告先提出死者的品格。
:::

:::example 不在场证明与意外走火
被告被控谋杀。第一种情形，被告辩称案发时自己在外地（alibi）；第二种情形，被告辩称自己擦枪时意外走火（accidental discharge）。两种情形下辩方都没有提出被害人的品格，检方都想传证人证明死者性情平和。

分析：两种情形下都不可采。不在场证明和意外走火都不是“被害人先动手”的证据，特别规则没有触发；被告也没有提出被害人的品格，一般规则下的门同样没有开。
:::

#### 效果的范围 | Scope of the Rebuttal

检方可以提出的只有被害人平和这一项品格，方法仍是名声或意见。特别规则不允许检方顺带证明被告暴力：证明被告的同一特点，前提是被告提出了被害人的品格证据，而讲述案发经过并不是提出品格证据。

> Under `FRE 404(a)(2)(C)`, the prosecutor may prove only the victim's peacefulness, and only by reputation or opinion testimony. The rule does not open the door to the defendant's violent character; `FRE 404(a)(2)(B)(ii)` does so only when the defendant offers evidence of the victim's character, and an account of the incident is not character evidence.

:::example 检方顺带证明被告暴躁
被告被控谋杀，只作证说死者先拔刀，没有提出死者的品格（offered no evidence of the victim's character）。检方除了证明死者温和，还想传被告的邻居作证：“被告在社区里以暴躁好斗著称。”

分析：关于死者温和的证言可采，关于被告暴躁的证言不可采。被告没有提出死者的品格证据，检方无权证明被告的同一特点。被告如果另外传证人证明死者一向暴力，检方才可以证明被告暴力。
:::

#### 与一般规则的区别 | General Rule and Homicide Rule Compared

表：被害人品格的一般规则与杀人案件的特别规则

| 比较项 | 一般规则 general rule `FRE 404(a)(2)(B)` | 杀人案件 homicide rule `FRE 404(a)(2)(C)` |
|---|---|---|
| 适用的案件 cases covered | 任何刑事案件 any criminal case；性行为证据另受 `FRE 412` 限制 | 只限杀人案件 homicide only |
| 检方证明被害人平和的条件<br>trigger for proof of peacefulness | 被告已提出被害人的品格证据 character evidence | 被告已提出被害人先动手的任何证据 any first-aggressor evidence |
| 被告只作证“对方先动手” | ✗ 检方不得证明被害人平和 | ✓ 检方可以证明被害人平和 |
| 检方可否证明被告暴力<br>proof of the defendant's violence | ✓ 可以，因为被告已攻击被害人的品格 | ✗ 不可以，除非被告也提出了被害人的品格 |

> Under the general rule, the prosecutor may prove the victim's peacefulness only after the defendant offers evidence of the victim's character, and may then also prove the defendant's same trait. In a homicide case, any evidence that the victim was the first aggressor opens the door to the victim's peacefulness, but not to the defendant's character.

:::example 被害人幸存的重伤害案
被告被控重伤害，被害人伤愈后出庭作证（the victim survived and testified）。被告作证说：“是被害人先拿酒瓶砸我。”辩方没有提出被害人的品格。检方传被害人的同事作证：“被害人一向温和。”

分析：不可采。本案不是杀人案件，特别规则不适用；被告只讲述了案发经过，没有提出被害人的品格，一般规则下的门也没有开。罪名换成谋杀未遂（attempted murder），结论相同，因为被害人没有死亡。
:::

:::trap 谋杀未遂不是杀人案件
特别规则的两个条件缺一不可。罪名是谋杀未遂、加重殴击（aggravated battery）或重伤害的，被害人没有死亡，不属于杀人案件。罪名是谋杀但抗辩是不在场或意外的，没有被害人先动手的证据。这两类情形下，检方都要等被告提出被害人的品格证据之后，才可以证明被害人平和。前一类情形下选项说“可采，因为被告作证说被害人先动手”（admissible because the defendant testified that the victim attacked first），后一类情形下选项说“可采，因为这是杀人案件”（admissible because this is a homicide case），都是错误的。

> `FRE 404(a)(2)(C)` requires both a homicide case and evidence that the victim was the first aggressor. In a prosecution for attempted murder, aggravated battery, or any other offense that the victim survived, or when the defense is alibi or accident, the prosecutor may prove the victim's peacefulness only after the defendant offers evidence of the victim's character.
:::

:::ca 加州没有杀人案件的特别规则
加州证据法典没有与 `FRE 404(a)(2)(C)` 对应的规定。按 `Cal. Evid. Code § 1103(a)`，检方只能在被告提出被害人的品格证据之后，提出被害人的品格证据加以反驳。被告只作证说死者先动手而没有提出死者品格的，即使是杀人案件，检方也不能据此证明死者性情平和。

> Unlike the federal rules, California has no counterpart to `FRE 404(a)(2)(C)`: under `Cal. Evid. Code § 1103(a)`, the prosecutor may offer evidence of the victim's character only to rebut the defendant's evidence of that character. A defendant's testimony that the deceased attacked first does not open the door, even in a homicide case.
:::

### D.2(d) 被害人的品格（性犯罪案件） | The Victim's Character in Sex Offense Cases

:::rule
涉及性不当行为（sexual misconduct）的刑事诉讼中，不得提出证据证明被害人有过其他性行为，也不得提出证据证明被害人的性癖性。例外只有三项：用被害人的具体性行为证明实物证据（physical evidence，以下简称物证）另有来源；被害人与被告之间的具体性行为，由被告用来证明同意（consent），或者由检方提出；排除证据会侵犯被告的宪法权利。

> In a criminal case involving alleged sexual misconduct, evidence of a victim's other sexual behavior or sexual predisposition is not admissible. The only exceptions are (A) specific instances of sexual behavior offered to prove that someone other than the defendant was the source of semen, injury, or other physical evidence; (B) specific instances with the accused, offered by the defendant to prove consent or by the prosecutor; and (C) evidence whose exclusion would violate the defendant's constitutional rights.
:::

审查这类证据的顺序如下图。

```diagram
{
  "type": "flow",
  "title": "刑事案件中被害人性行为证据的审查",
  "nodes": [
    {
      "kind": "ask",
      "text": "证据是否用来证明被害人的其他性行为或性癖性",
      "note": "other sexual behavior or sexual predisposition",
      "down": "是",
      "side": { "label": "否", "text": "不受 `FRE 412` 限制，按其他规则处理" }
    },
    {
      "kind": "ask",
      "text": "是否属于三项例外之一",
      "note": "物证来源 physical evidence；与被告之间的性行为 with the accused；被告的宪法权利 constitutional rights",
      "down": "是",
      "side": { "label": "否", "text": "排除 excluded", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "是否按期提出动议 motion 并经过不公开听证 in camera hearing",
      "note": "审判前至少 ==14 天==",
      "down": "是",
      "side": { "label": "否", "text": "排除，除非法院因正当理由 good cause 另定期限", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "是否通过 `FRE 403` 和其他规则的审查",
      "down": "是",
      "side": { "label": "否", "text": "排除", "tone": "bad" }
    },
    { "kind": "end", "text": "可采 admissible", "tone": "ok" }
  ]
}
```

#### 禁止的范围 | Scope of the Prohibition

`FRE 412` 通称**强奸盾牌规则**（rape shield rule）。它保护性不当行为的被害人不因私生活被公开而受到羞辱，防止陪审团凭对其私生活的成见（sexual stereotyping）裁判，也鼓励被害人报案和作证。它禁止两类证据：

- 被害人的其他**性行为**（sexual behavior）：被指控的行为之外的一切性活动，包括实际的身体接触，足以推知性活动的事实（如使用避孕措施、患性传播疾病、非婚生育），以及性幻想。
- 被害人的**性癖性**（sexual predisposition）：不直接涉及性活动、但提出方（proponent）认为带有性暗示的事实，如衣着、言谈和生活方式（mode of dress, speech, or lifestyle）。

> Under `FRE 412`, the rape shield rule, "other sexual behavior" covers all sexual activity apart from the charged conduct: physical contact, facts that imply sexual activity, and sexual fantasies. "Sexual predisposition" covers evidence that does not directly refer to sexual activity but that the proponent believes may carry a sexual connotation, such as the victim's mode of dress, speech, or lifestyle.

这一禁令的适用范围比“性犯罪案件”宽：

- 凡是涉及被指控的性不当行为的诉讼都适用，不以罪名为限。被告被控绑架（kidnapping），检方以性侵作为动机或背景的，被害人同样受保护。
- “被害人”包括被指称的被害人（alleged victim），不要求性不当行为已经得到证实。出庭证明被告另有同类行为的其他被害人同样受保护。
- 证据不论是作为实体证据（substantive evidence）提出，还是用来弹劾被害人，都受限制。`FRE 404(a)(2)(B)` 允许被告提出被害人品格的规定，明文以 `FRE 412` 为限。

> The rule applies in any proceeding involving alleged sexual misconduct, whatever the offense charged, and protects every alleged victim, including other victims who testify about the defendant's similar acts. It applies whether the evidence is offered as substantive evidence or for impeachment.

不属于“性行为”或“性癖性”的事实不在禁止之列。被害人以前对他人提出过虚假的性侵指控（prior false accusations），证明的是其作过虚假陈述，不是其性行为，不受 `FRE 412` 限制，但仍须符合品格证据和弹劾的规则。

> Evidence that the victim made prior false accusations of sexual assault is not evidence of sexual behavior or predisposition, so `FRE 412` does not bar it. It remains subject to the rules on character evidence and impeachment.

#### 三项例外 | The Three Exceptions in Criminal Cases

三项例外针对的证据、提出方和目的各不相同，如下图。

```diagram
{
  "type": "columns",
  "title": "`FRE 412(b)(1)` 的三项例外",
  "cols": [
    {
      "title": "物证来源 source of physical evidence",
      "sub": "412(b)(1)(A)",
      "items": ["被害人与他人的具体性行为", "证明精液 semen、伤痕 injury 或其他物证不是来自被告", "只限具体事例 specific instances only"]
    },
    {
      "title": "与被告之间的性行为 with the accused",
      "sub": "412(b)(1)(B)",
      "items": ["被害人与被告之间的具体性行为", "被告提出：只能用来证明同意 consent", "检方提出：可用于任何目的 any purpose", "只限具体事例"]
    },
    {
      "title": "宪法权利 constitutional rights",
      "sub": "412(b)(1)(C)",
      "tone": "warn",
      "items": ["排除会侵犯被告的宪法权利", "如对质权 right of confrontation 和正当程序 due process 下的辩护权", "范围由宪法决定"]
    }
  ]
}
```

第一项例外针对检方用物证证明被告实施了性行为的情形。检方主张精液或伤痕来自被告，被告就必须有机会证明它们另有来源。

> The first exception applies when the prosecutor relies on physical evidence to show that the defendant committed the sexual act. The defendant must then be allowed to prove, through specific instances of the victim's sexual behavior, that someone else was the source of the semen or injury.

第二项例外限于被害人与被告两人之间的行为，包括以前的性关系，也包括被害人表示愿意与被告发生性关系的言词。被告提出时只能用来证明同意；检方提出时不限目的，例如在儿童性侵害案件中证明被告对同一被害人的一贯行为（a pattern of behavior）。

> The second exception covers only sexual behavior between the victim and the accused, including prior sexual relations and the victim's statements expressing an intent to engage in sexual intercourse with the accused. The defendant may offer it only to prove consent; the prosecutor may offer it for any purpose.

第三项例外是宪法的要求，常见的是被告依对质条款（Confrontation Clause）揭示控方证人说谎动机（motive to lie）的权利。

> The third exception applies when exclusion would violate the defendant's constitutional rights, most often the right under the Confrontation Clause to expose a prosecution witness's motive to lie.

前两项例外只接受具体的性行为事例，不接受名声或意见证据，也不包括性癖性证据；衣着、言谈之类的证据在刑事案件中只有依第三项例外才可能采纳。即使符合例外，证据仍须通过 `FRE 403` 的普通权衡（ordinary balancing）和其他证据规则的审查。

> The first two exceptions admit only specific instances of sexual behavior, not reputation or opinion testimony; evidence of sexual predisposition, such as dress or speech, is admissible in a criminal case only under the constitutional exception. Evidence that fits an exception must still satisfy `FRE 403` and the other rules of evidence.

:::example 精液的另一来源
被告被控 3 月 3 日强奸被害人，法医在被害人身上检出精液。被告在开庭前 20 天提出书面动议，申请提出被害人 3 月 2 日曾与另一名男子发生性关系的具体事实（a specific instance of sexual behavior with another man），用来说明精液可能来自他人（the source of the semen）。

分析：可采。证据是被害人与他人的具体性行为，目的是证明物证另有来源，符合第一项例外；动议在审判前 14 天以前提出，程序也符合要求。
:::

:::example 用交往史证明同意
同一案件中，被告申请提出被害人与多位前男友的交往史（sexual history with former boyfriends），用来证明她私生活开放，因而同意了与被告发生关系。

分析：不可采。被害人与第三人的性行为只能用来证明物证来源，不能用来证明同意。这一证据不属于任何一项例外，正是盾牌规则要排除的推理。
:::

:::example 与被告之间的亲密关系
同一案件中，被告提出他与被害人此前长期保持自愿的恋爱和亲密关系的具体事实（a prior consensual sexual relationship with the defendant），用来支持同意抗辩。

分析：可采。被害人与被告之间的具体性行为，被告可以用来证明同意，符合第二项例外。
:::

:::example 邻居关于被害人名声的证言
同一案件中，被告传邻居出庭作证：“被害人在镇上一直以随便著称。”（a reputation for promiscuity）

分析：不可采。这是用名声证明被害人的性癖性，属于禁止的范围；前两项例外只接受具体事例，名声和意见证据不在其内。
:::

:::example 被害人说谎的动机
被告被控强奸，主张性行为出于自愿。被害人当晚从被告朋友的车上下来时，被她的情人看见。辩方主张她为了维护这段关系才谎称被强奸（fabricated the rape claim to protect the relationship），并想就两人在审判时已经同居（cohabitation）一事询问被害人。州法院以这会使陪审团对被害人产生成见为由，不许询问。

分析：这一限制侵犯了被告依第六修正案（Sixth Amendment）对质条款享有的交叉询问权。辩方要证明的不是被害人私生活开放，而是她有说谎的动机；揭示证人的偏见是交叉询问的重要内容（见 [[E.6]]）。排除这一证据会侵犯被告的宪法权利，属于第三项例外。这是 *Olden v. Kentucky* 的事实模型。
:::

#### 程序 | Procedure

打算依例外提出证据的一方必须事先提出动议（`FRE 412(c)`）。动议（motion）须具体说明证据的内容和提出的目的，在审判前至少 ==14 天==提交；法院可因正当理由（good cause）另定期限，例如证据是新发现的，或者有关争点在审判中才出现。动议须送达（serve）所有当事人，并通知被害人，必要时通知其监护人或代理人。采纳证据之前，法院必须举行不公开听证（in camera hearing），被害人和各方当事人有权出席并陈述意见。除法院另有命令外，动议、相关材料和听证记录一直保持密封（sealed）。各步骤的先后如下图。

> The proponent must file a motion that specifically describes the evidence and states its purpose at least 14 days before trial, unless the court for good cause sets a different time, and must serve all parties and notify the victim. Before admitting the evidence, the court must hold an in camera hearing and give the victim and the parties a right to attend and be heard; the motion, related materials, and the hearing record remain sealed unless the court orders otherwise.

```diagram
{
  "type": "timeline",
  "title": "`FRE 412(c)` 的程序",
  "events": [
    { "time": "审判前至少 ==14 天==", "text": "提交动议 file a motion", "note": "说明证据的内容和提出的目的" },
    { "time": "同时", "text": "送达和通知 serve and notify", "note": "送达所有当事人，通知被害人" },
    { "time": "采纳之前", "text": "不公开听证 in camera hearing", "note": "被害人和各方当事人有权出席陈述 right to attend and be heard", "tone": "warn" },
    { "time": "听证之后", "text": "材料密封 sealed", "note": "动议、相关材料和听证记录" }
  ]
}
```

#### 与被告其他同类行为规则的区别 | Rape Shield Rule and Similar-Acts Rules Compared

`FRE 412` 与 `FRE 413`–`415` 都用于涉及性侵的案件，方向正好相反：前者限制关于被害人的证据，后者放宽关于被告的证据（见 [[D.6]]）。

> `FRE 412` and `FRE 413`–`415` apply in the same kinds of cases but point in opposite directions. `FRE 412` restricts evidence about the victim, while `FRE 413`–`415` admit evidence of the defendant's other sexual assaults or child molestation on any matter to which it is relevant, including propensity.

表：`FRE 412` 与 `FRE 413`–`415` 的区别

| 比较项 | `FRE 412` rape shield rule | `FRE 413`–`415` similar acts |
|---|---|---|
| 证据涉及的人<br>person concerned | 被害人 victim | 被告 defendant |
| 证据的内容<br>evidence covered | 被害人的其他性行为和性癖性 | 被告实施的其他性侵或儿童猥亵行为<br>other sexual assault or child molestation |
| 基本态度<br>general approach | 原则上排除 excluded，例外很窄 | 可以采纳 admissible，并可用于任何相关事项，包括证明倾向 propensity |
| 是否要求定罪<br>conviction required | 不涉及 | 不要求 not required |
| 权衡 balancing | 刑事例外适用 `FRE 403`；民事案件适用反向权衡 reverse balancing test | 适用 `FRE 403` |
| 期限 timing | 审判前至少 ==14 天==提出动议 motion | 审判前至少 ==15 天==向对方披露 disclosure |

> Evidence offered under `FRE 413`–`415` need not involve a conviction, remains subject to `FRE 403`, and must be disclosed to the opposing party at least 15 days before trial. A motion under `FRE 412` must be filed at least 14 days before trial.

:::trap 先分清性行为发生在谁与谁之间
被害人与被告之间的性行为，和被害人与第三人（third parties）之间的性行为，适用不同的例外，可以证明的事项也不同。与第三人的行为，除宪法要求采纳的情形外，只能用来证明物证另有来源，不能证明同意；与被告的行为，被告可以用来证明同意。选项把被害人与前男友的关系用于证明同意的（“admissible because it is relevant to consent”），是错误的。

> In a criminal case, a victim's sexual behavior with third parties is admissible only to prove the source of semen, injury, or other physical evidence, or when the Constitution requires it; it may not be offered to prove consent. Only sexual behavior with the accused may be offered by the defendant to prove consent.
:::

:::trap 刑事案件不适用反向权衡
“证明价值明显超过对被害人的伤害和不公平偏见”（its probative value substantially outweighs the danger of harm to any victim and of unfair prejudice to any party）是民事案件的标准（见 [[D.3(b)]]）。刑事案件采用列举的办法：证据必须落入三项例外之一，然后接受 `FRE 403` 的普通权衡。刑事案件的选项使用反向权衡的措辞的，是用错了规则。

> In a criminal case, evidence of the victim's sexual behavior must fall within one of the three enumerated exceptions and then survive ordinary `FRE 403` balancing. The test requiring that probative value substantially outweigh the danger of harm to the victim and of unfair prejudice applies only in civil cases.
:::

:::ca 加州：性犯罪案件中的被害人
加州的规定在 `Cal. Evid. Code § 1103(c)` 和 `§ 782`，结构与联邦规则不同，按证据的用途划线：

- 用来证明同意的：在强奸等性犯罪的追诉中，被告不得提出控告证人（complaining witness）性行为的意见、名声或具体事例证据来证明同意；控告证人与被告之间的性行为不在此限。
- 用来攻击可信性的：须依 `§ 782` 提出书面动议并附宣誓的举证说明（a written motion with a sworn offer of proof），法院在陪审团不在场时听证（a hearing outside the presence of the jury），认定证据相关并通过 `§ 352` 的权衡后，才裁定可以提出哪些证据。
- 检方先提出控告证人性行为的证据的，被告可以就此交叉询问并提出反驳证据。
- 被害人案发时的衣着不得用来证明同意，除非法院认定它相关并且为实现公正应当采纳。

> Unlike the federal rule, California draws the line by the purpose of the evidence: under `Cal. Evid. Code § 1103(c)`, a defendant prosecuted for rape or another specified sex offense may not offer the complaining witness's sexual conduct, other than conduct with the defendant, to prove consent. To use such evidence to attack credibility, the defendant must file a written motion with a sworn offer of proof under `§ 782`, and the court rules after a hearing outside the jury's presence, applying `§ 352`.
:::

## D.3 民事案件 | Civil Cases

:::rule
民事案件中，任何一方都不得用品格证明某人在某一场合的行为与品格一致，刑事被告和被害人的例外不适用。品格证据只在三种情形下进入民事审判：品格本身是请求或抗辩的要件（essential element）；请求以性侵（sexual assault）或儿童猥亵（child molestation）为依据时，被告的其他同类行为；性不当行为（sexual misconduct）案件中，通过反向权衡（reverse balancing test）的被害人性行为或性癖性证据。证人的诚实品格（character for truthfulness）不受这一限制：它是 `FRE 404(a)(3)` 保留的例外，民事案件中照常按弹劾规则处理（见 [[E]]）。

> In a civil case, no party may use character to prove action in accordance with it on a particular occasion; the exceptions for a criminal defendant and an alleged victim do not apply. Apart from a witness's character for truthfulness, three routes remain: character that is an essential element of a claim or defense; a party's other sexual assaults or child molestation when the claim is based on such conduct (`FRE 415`); and a victim's sexual behavior or predisposition that passes the balancing test of `FRE 412(b)(2)`.
:::

品格证据进入民事案件的三种情形如下图：第一种不涉及倾向推理（propensity reasoning），后两种是为性不当行为案件专设的规则。

```diagram
{
  "type": "columns",
  "title": "品格证据进入民事案件的三种情形",
  "head": "原则：民事案件不得用品格证明行为 character not admissible to prove conduct",
  "cols": [
    {
      "title": "品格本身是争点",
      "sub": "character in issue，`FRE 405(b)`",
      "items": ["诽谤 defamation、过失委托 negligent entrustment、过失雇用 negligent hiring、子女监护 child custody", "证明的是要件事实 essential element，不是倾向", "三种证明方法都可以用"]
    },
    {
      "title": "被告的其他同类行为",
      "sub": "similar acts，`FRE 415`",
      "tone": "warn",
      "items": ["请求以性侵 sexual assault 或儿童猥亵 child molestation 为依据", "可以用来证明倾向 propensity", "审判前至少 ==15 天==披露 disclosure；受 `FRE 403` 约束"]
    },
    {
      "title": "被害人的性行为",
      "sub": "reverse balancing test，`FRE 412(b)(2)`",
      "tone": "warn",
      "items": ["涉及性不当行为 sexual misconduct 的民事诉讼", "证明价值须明显超过 substantially outweigh 伤害和偏见", "名声须由被害人先置于争议 placed in controversy"]
    }
  ]
}
```

### D.3(a) 一般规则 | General Rule

:::rule
民事案件中，原告和被告都不能提出自己的良好品格，也不能用对方的不良品格，来证明某人在某一场合的行为与品格一致。`FRE 404(a)(2)` 的例外只适用于刑事案件，民事请求所依据的行为本身构成犯罪的，也不适用。

> In a civil case, neither party may offer evidence of its own good character or of the opposing party's bad character to prove that a person acted in accordance with that character on a particular occasion. The exceptions in `FRE 404(a)(2)` apply only in criminal cases, even when the conduct underlying the civil claim is also a crime.
:::

#### 不得用品格证明行为 | No Character Evidence to Prove Conduct

`FRE 404(a)(2)` 的例外以“刑事案件中”（“in a criminal case”）开头。2006 年的修订明确，这些例外不适用于民事案件：即使民事请求所依据的行为本身构成犯罪，例如民事殴击、欺诈或不法致死（wrongful death）之诉，当事人也不得用品格证明某人照品格行事。修订之前，有的法院在这类近似刑事的民事案件中类推适用刑事例外，这种做法已被否定。

> The 2006 amendment to `FRE 404(a)` rejected decisions that had applied the criminal exceptions by analogy in civil cases resembling criminal prosecutions, such as actions for battery, fraud, or wrongful death.

因此，民事案件的原告和被告都不能先提出自己的良好品格，也不能用对方的不良品格推断对方的行为。

:::example 货车司机的谨慎品格
运输公司的货车司机被诉驾驶过失（negligent driving）致人受伤。被告申请传司机的老同事作证：“他开了十年车，一向小心谨慎。”（a careful driver）用来证明事故当天司机没有超速。

分析：不可采。这是用良好品格推断事故当天的行为。民事案件没有被告先提出良好品格的例外；本案的请求是普通过失，司机的品格也不是要件。
:::

:::example 民事殴击案中的两种名声
原告以殴击为由起诉被告，请求赔偿。被告出庭作证，否认先动手，原告一方没有质疑他的诚实品格（character for truthfulness was not attacked）。被告随后传证人作证，称被告在社区里名声平和、诚实（a reputation for peacefulness and truthfulness）。

分析：两项名声证言都应当排除。平和名声是用品格推断被告没有打人，民事案件不允许。诚实名声是对证人可信性的支持，民事案件也适用这一规则，但前提是诚实品格已经受到攻击，本案没有。同样的事实放在刑事殴击案里，平和名声可采，诚实名声仍应排除。
:::

:::example 民事殴击案中原告的好斗名声
同一案件中，被告主张自卫（self-defense），传证人作证说原告在社区里以好斗著称（a reputation for violence），用来证明是原告先动手。被告还作证说，他在事发前就听说（had heard before the incident）原告用酒瓶砸伤过人。

分析：好斗名声不可采，被告关于自己事先听闻的证言可采。用原告的暴力品格推断原告先动手是倾向推理，刑事案件允许被告这样做，民事案件不允许。被告事先听说的事情用来说明他当时为什么认为有必要自卫，证明的是他的心理状态（state of mind），不是品格证据；它说明的是对听者的影响（effect on the listener），也不构成传闻（hearsay，见 [[G.1(c)]]）。
:::

#### 品格证据进入民事案件的情形 | Character Evidence Admissible in Civil Cases

1. 品格本身是争点（character in issue）。诽谤（defamation）、过失委托（negligent entrustment）、过失雇用（negligent hiring）和子女监护（child custody）都是民事案件，规则见 [[D.1]]。
2. 以性侵或儿童猥亵为依据的民事请求。被告实施的其他性侵或儿童猥亵行为可以采纳，并可以用来证明倾向（`FRE 415`）；儿童指未满 ==14 岁==的人。提出方（proponent）须在审判前至少 ==15 天==向对方披露（disclose），证据仍受 `FRE 403` 约束，详见 [[D.6]]。
3. 性不当行为案件中被害人的性行为（sexual behavior）和性癖性（sexual predisposition），适用 [[D.3(b)]] 的反向权衡。

> Under `FRE 415`, in a civil case involving a claim based on a party's alleged sexual assault or child molestation, the court may admit evidence that the party committed any other sexual assault or child molestation, including to show propensity. "Child" means a person below the age of 14; the proponent must disclose the evidence at least 15 days before trial, and `FRE 403` still applies.

另有三类证据在民事案件中照常适用：其他行为的非倾向用途（non-propensity purposes，见 [[D.5]]）以及习惯与惯常做法（habit and routine practice，见 [[D.7]]）不经过倾向推理；对证人诚实品格的攻击与支持（attacking or supporting a witness's character for truthfulness，见 [[E]]）则是 `FRE 404(a)(3)` 明文保留的例外。

> Three kinds of evidence remain available in civil cases. Other acts offered for a non-propensity purpose (`FRE 404(b)(2)`) and habit or routine practice (`FRE 406`) involve no propensity inference; evidence attacking or supporting a witness's character for truthfulness comes within the express exception in `FRE 404(a)(3)`.

:::example 酒吧保安的暴力前科
原告在酒吧被保安打伤，起诉酒吧老板过失雇用。原告提出证据证明，该保安此前多次暴力伤人（prior violent acts），老板雇用他时已经知情（knew of them when hiring him）。

分析：可采。雇员的危险品格和雇主对此知情是过失雇用的要件，品格本身是争点，可以用具体行为事例（specific instances of conduct）证明。
:::

:::example 前雇主的其他性侵行为
原告提起民事诉讼，指控前雇主对她实施性侵。原告申请提出证据，证明该前雇主此前曾性侵另一名员工（sexually assaulted another employee）。

分析：可以采纳。请求以性侵为依据，`FRE 415` 允许提出被告的其他性侵行为，并允许用它证明倾向。证据仍须通过 `FRE 403` 的权衡，原告还须在审判前至少 15 天披露。
:::

#### 民事与刑事的对照 | Civil and Criminal Cases Compared

下表比较被告在几种案件中提出平和名声（reputation for peacefulness）和诚实名声（reputation for truthfulness）的结果，各案的指控或请求都涉及暴力行为。

表：平和名声与诚实名声在不同案件中的处理

| 案件情形 case | 平和名声 peacefulness | 诚实名声 truthfulness |
|---|---|---|
| 刑事谋杀案 criminal，辩方第一位证人，被告尚未作证 | ✓ 相关品格特点 pertinent trait | ✗ 与指控无关，被告也未作证 |
| 刑事殴击案，被告已作证，诚实品格未受攻击 | ✓ 相关品格特点 | ✗ 各执一词不算攻击 |
| 民事殴击案 civil，被告已作证，诚实品格未受攻击 | ✗ 民事案件没有这一例外 | ✗ 诚实品格未受攻击 not attacked |
| 被告已作证，并被以欺诈罪的先前定罪弹劾<br>impeached with a prior fraud conviction | △ 刑事案件可采，民事案件不可采 | ✓ 诚实品格已受攻击 attacked，刑事、民事都可采 |

> A defendant may offer reputation evidence of peacefulness, a pertinent trait, in a criminal case involving violence, but not in a civil case. In either kind of case, evidence of a witness's truthful character is admissible only after the witness's character for truthfulness has been attacked.

:::trap 把刑事规则套用到民事案件
题目是民事侵权诉讼，例如车祸过失赔偿、民事殴击或欺诈之诉，选项却说“可采，因为被告有权先提出自己的良好品格”（admissible because a defendant may offer evidence of his good character），这是把刑事被告的例外搬到了民事案件。题干出现殴击（battery）、攻击或威吓（assault）、欺诈（fraud）时，先确认案件是刑事还是民事。民事案件中，被告不能先提出自己的良好品格，也不能用对方的不良品格证明对方先动手。

> The exception that allows a criminal defendant to introduce evidence of good character does not apply in a civil case, even one for battery, assault, or fraud. A civil defendant may not offer evidence of good character to prove action in accordance with it, or use the plaintiff's bad character to prove that the plaintiff was the first aggressor.
:::

:::ca 加州：民事案件
`Cal. Evid. Code § 1101(a)` 同样禁止在民事案件中用品格证明行为，`§ 1104` 还专门规定，关于谨慎或技能（care or skill）的品格特点不得用来证明某人在特定场合的行为质量。加州没有 `FRE 415` 那样的民事例外：`§ 1108` 和 `§ 1109` 只适用于刑事案件，民事性侵案件中被告的其他同类行为只能用于 `§ 1101(b)` 的非倾向用途。

> Like the federal rule, `Cal. Evid. Code § 1101(a)` bars character evidence to prove conduct in civil cases, and `§ 1104` adds that a trait of care or skill may not be used to prove the quality of conduct on a specified occasion. Unlike the federal rules, California has no civil counterpart to `FRE 415`: `§ 1108` and `§ 1109` apply only in criminal actions, so a defendant's other sexual offenses are admissible in a civil case only for a non-propensity purpose under `§ 1101(b)`.
:::

### D.3(b) 被害人的品格（性犯罪案件） | The Victim's Character in Civil Sex Misconduct Cases

:::rule
涉及性不当行为的民事诉讼中，证明被害人性行为或性癖性的证据，只有在证明价值（probative value）明显超过对任何被害人的伤害和对任何一方的不公平偏见（unfair prejudice）时，法院才可以采纳。被害人的名声证据，只有在被害人自己把名声置于争议之中（placed in controversy）时才可以采纳。

> In a civil case involving alleged sexual misconduct, the court may admit evidence offered to prove a victim's sexual behavior or sexual predisposition only if its probative value substantially outweighs the danger of harm to any victim and of unfair prejudice to any party. The court may admit evidence of a victim's reputation only if the victim has placed it in controversy.
:::

民事案件的标准是一种权衡，天平两边的内容如下图。

```diagram
{
  "type": "balance",
  "title": "`FRE 412(b)(2)` 的反向权衡 Reverse Balancing",
  "left": { "title": "证明价值 probative value", "items": ["与本案争点的关联程度 relevance to the issues", "有没有其他证据可以替代 alternative proof"] },
  "right": { "title": "危险 dangers", "tone": "bad", "items": ["对任何被害人的伤害 harm to any victim", "对任何一方的不公平偏见 unfair prejudice to any party"] },
  "rule": "证明价值明显超过 substantially outweighs 两项危险时才采纳；由提出方 proponent 承担说服责任"
}
```

#### 反向权衡 | The Reverse Balancing Test

民事案件没有刑事案件那样的列举式例外（enumerated exceptions），因为性骚扰（sexual harassment）等诉因还在发展，难以预先列举。`FRE 412(b)(2)` 采用权衡标准，其中“明显超过”对应条文的 substantially outweighs，方向与 `FRE 403` 相反（见 [[A.1(b)]]）。证明价值的大小取决于证据与本案争点的关联程度，以及有没有其他证据可以证明同一事实。

> In civil cases, `FRE 412(b)(2)` uses a balancing test instead of enumerated exceptions, because causes of action such as sexual harassment are still evolving. Probative value depends on how closely the evidence bears on a disputed issue and on whether other evidence could prove the same fact.

表：`FRE 403` 与 `FRE 412(b)(2)` 的区别

| 比较项 | `FRE 403` ordinary balancing | `FRE 412(b)(2)` reverse balancing |
|---|---|---|
| 起点 starting point | 相关证据原则上采纳 presumptively admissible | 原则上排除 presumptively excluded |
| 标准 standard | 危险明显超过证明价值时才可以排除<br>may be excluded only if dangers substantially outweigh probative value | 证明价值明显超过危险时才可以采纳<br>admitted only if probative value substantially outweighs dangers |
| **说服责任**（burden of persuasion） | 由反对采纳的一方承担 opponent | 由提出证据的一方承担 proponent |
| 放上天平的危险<br>dangers weighed | 不公平偏见、混淆争点 confusing the issues、误导陪审团 misleading the jury、拖延 undue delay 等 | 对任何被害人的伤害 harm to any victim，加上对任何一方的不公平偏见 |

> The `FRE 412(b)(2)` test reverses `FRE 403` in three ways: the evidence is presumptively excluded, the proponent bears the burden of showing that its probative value substantially outweighs the dangers, and harm to the victim is weighed along with unfair prejudice to any party.

:::example 年会上的玩笑
原告起诉前上司性骚扰，请求精神损害赔偿（emotional distress damages）。被告想提出证据，证明原告曾在公司年会上与男同事开玩笑、调情（joked and flirted with male coworkers），用来说明她没有受到精神打击。

分析：多半不可采。这一证据用来证明原告的性癖性，它与原告是否因被告的骚扰而受到精神损害关联很弱，却会使原告难堪，并使陪审团对她产生成见，证明价值难以明显超过这两项危险。
:::

#### 名声证据 | Reputation Evidence

意见（opinion）和具体事例证据通过反向权衡即可采纳。名声证据多一个条件：被害人自己已经把名声置于争议之中。被害人不必在诉状（pleading）中专门提出，其主张或举证使自己的名声成为争点即可。

> Opinion evidence and specific instances are admissible if they pass the reverse balancing test. Reputation evidence is admissible only if the victim has also placed his or her reputation in controversy, which requires no specific allegation in a pleading.

:::example 原告主张名声受损
同一性骚扰案中，原告在诉状里主张，被告散布的谣言毁掉了她在行业内端庄保守的名声（ruined her reputation for modesty），并请求名誉损失赔偿。被告申请提出反驳这一名声的证据。

分析：可能采纳。原告主动把自己的名声置于争议之中，名声证据的前提条件已经满足；法院仍须认定证明价值明显超过对原告的伤害和不公平偏见，才会采纳。
:::

#### 适用范围与程序 | Scope and Procedure

本条适用于有人主张自己遭受性不当行为的一切民事诉讼，如性殴击（sexual battery）之诉和性骚扰之诉，包括依民权法第七章（Title VII）提起的性骚扰诉讼。被害人是不是当事人，不影响适用。

> `FRE 412` applies in any civil case in which a person claims to be the victim of sexual misconduct, such as an action for sexual battery or for sexual harassment under Title VII, whether or not the victim is a party.

证据所针对的人不能被合理地看作性不当行为的被害人时，本条不适用。例如被告因为称原告性行为不检而被诉诽谤，被告提出证据证明所言属实（truth of the statements）的，不受本条和品格禁令的限制，由相关性和 `FRE 403` 决定。

> `FRE 412` does not apply unless the person against whom the evidence is offered can reasonably be characterized as a victim of alleged sexual misconduct. In a defamation action over statements about the plaintiff's sexual conduct, evidence offered to prove that the statements were true is governed by relevance and `FRE 403`, not by `FRE 412` or `FRE 404`.

程序与刑事案件相同：提出方须在审判前至少 ==14 天==提出动议（motion），法院在采纳前举行不公开听证（in camera hearing），被害人有权出席并陈述意见（见 [[D.2(d)]]）。这一程序只管证据在庭审中的采纳。发现程序（discovery）中对被害人性经历的调查由民事诉讼规则规范，法院通常以保护令（protective order）加以限制（见 [[civpro:J.8]]）；在性骚扰诉讼中，工作场所以外的行为一般与争点无关。

> The procedure is the same as in a criminal case: a motion at least 14 days before trial and an in camera hearing at which the victim has a right to attend and be heard. It governs only admission at trial; discovery of a victim's sexual history is governed by the civil discovery rules, under which courts ordinarily issue protective orders, and in a harassment case conduct outside the workplace is usually irrelevant.

#### 刑事与民事的对照 | Criminal and Civil Cases Compared

表：被害人性行为证据在刑事与民事案件中的处理

| 比较项 | 刑事案件 criminal | 民事案件 civil |
|---|---|---|
| 采纳的条件<br>when admissible | 只限三项列举的例外 enumerated exceptions：物证来源、与被告之间的性行为、被告的宪法权利 | 反向权衡 reverse balancing test：证明价值明显超过对任何被害人的伤害和对任何一方的不公平偏见 |
| 权衡标准<br>balancing standard | 落入例外后适用 `FRE 403`：危险明显超过证明价值才排除 | 证明价值明显超过危险才采纳，由提出方承担说服责任 burden on the proponent |
| 证明方法<br>methods of proof | 前两项例外只限具体事例 specific instances，不得用名声或意见 | 意见和具体事例；名声须由被害人先置于争议 placed in controversy |
| 程序 procedure | 审判前至少 ==14 天==提出动议，不公开听证 in camera hearing | 与刑事案件相同 |

> In a criminal case, evidence of a victim's sexual behavior is admissible only under the three enumerated exceptions, subject to `FRE 403`; in a civil case, it is admissible only if it passes the reverse balancing test. The first two criminal exceptions admit specific instances only, while a civil court may also admit opinion evidence and, if the victim has placed it in controversy, reputation evidence.

:::trap 误用普通权衡的措辞
论述题中写民事性不当行为案件的标准时，不能写成“除非证明价值被不公平偏见明显超过，否则采纳”（admissible unless its probative value is substantially outweighed by a danger of unfair prejudice），那是 `FRE 403` 的表述。这里天平的起点和说服责任都是反过来的：证据原则上排除，由提出方证明其证明价值明显超过对被害人的伤害和对各方的不公平偏见。

> The `FRE 403` test does not govern evidence of a victim's sexual behavior or predisposition in a civil case. Under `FRE 412(b)(2)`, the evidence is presumptively excluded, and the proponent must show that its probative value substantially outweighs the danger of harm to any victim and of unfair prejudice to any party.
:::

:::ca 加州：民事性不当行为案件
加州不采用反向权衡，而是按用途划线。`Cal. Evid. Code § 1106` 规定，在主张性骚扰、性侵或性殴击的民事诉讼中，被告不得提出原告性行为的意见、名声或具体事例证据，来证明原告同意或者没有受到伤害（absence of injury），除非原告主张的损害是配偶权损失（loss of consortium）。这一禁令不适用于原告与被指称的加害人（alleged perpetrator）之间的性行为；原告自己先提出这类证据的，被告可以交叉询问（cross-examine）并提出反驳证据。用原告的性行为攻击其可信性的，须依 `§ 783` 提出书面动议并附宣誓的举证说明，由法院在陪审团不在场时听证决定。

> Unlike the federal rule, California uses no reverse balancing test: under `Cal. Evid. Code § 1106`, a defendant in a civil action for sexual harassment, sexual assault, or sexual battery may not offer the plaintiff's sexual conduct to prove consent or absence of injury. The bar does not reach conduct with the alleged perpetrator or a claim for loss of consortium, and an attack on the plaintiff's credibility requires a written motion with a sworn offer of proof and a hearing outside the jury's presence under `§ 783`.
:::
