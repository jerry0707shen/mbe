---
subject: torts
chapter: E
part: 1
---

# E 过失造成精神痛苦 | Negligent Infliction of Emotional Distress

:::intro
**过失造成精神痛苦**（negligent infliction of emotional distress，简称 NIED）处理的问题很窄：原告没有因被告的过失受到身体伤害（bodily harm），能否单独就精神痛苦（emotional distress）请求赔偿。普通法的回答是原则上不能，例外只有三类：原告本人险些受害（near miss），原告同时目睹（contemporaneous perception）近亲属（immediate family）受到伤害，或者双方之间存在特别容易造成严重精神损害（serious emotional harm）的关系或事务。本章先说明这一限制的理由和三类请求共通的要求，再分三个小节逐一展开。伴随身体伤害的精神痛苦按过失之诉（negligence claim）的一般赔偿规则处理（见 [[C.22]]），故意或鲁莽（intentionally or recklessly）造成的精神痛苦见 [[A.4]]。
:::

下图是本章的结构。先看原告有没有受到身体伤害；没有的，再看请求属于三类中的哪一类。

```diagram
{
  "type": "tree",
  "title": "本章的结构 Chapter Overview",
  "root": {
    "text": "被告的过失使原告遭受精神痛苦",
    "note": "negligently inflicted emotional distress",
    "children": [
      {
        "text": "原告同时受到身体伤害",
        "note": "parasitic damages：精神痛苦是附带损害，一并赔偿，见 C.22",
        "tone": "muted"
      },
      {
        "text": "原告没有受到身体伤害",
        "note": "no bodily harm：原则上不赔，例外有三类",
        "children": [
          { "text": "险些受害 near miss", "note": "E.1(a) 原告本人处于危险区域 zone of danger" },
          { "text": "旁观者请求 bystander claim", "note": "E.1(b) 同时目睹近亲属受伤 contemporaneous perception" },
          { "text": "既有关系与特殊情形", "note": "E.1(c) preexisting relationships and special circumstances；误报死讯或重病、处理遗体" }
        ]
      }
    ]
  }
}
```

#### 适用范围 | Stand-Alone Emotional Distress and Parasitic Damages

本章的规则只适用于原告没有受到身体伤害的情形。被告的过失使原告受了身体伤害的，随伤害而来的疼痛、恐惧、焦虑和失眠是身体伤害的**附带损害**（parasitic damages），计入补偿性赔偿（compensatory damages），不需要满足本章的任何条件。

> A plaintiff who suffers bodily harm through the defendant's negligence recovers for the accompanying pain, fear, anxiety, and sleeplessness as parasitic damages, a component of compensatory damages. The limits on recovery for negligent infliction of emotional distress apply only when the plaintiff suffers no bodily harm.

:::example 撞伤之后的焦虑
乙开车时低头看手机，撞断了行人甲的两根肋骨（broke two of his ribs）。甲住院两周，出院后几个月不敢过马路，夜里反复惊醒。

分析：甲可以就这些精神痛苦获赔，不必证明自己属于本章的任何一类请求。甲受了身体伤害，精神痛苦是伤害的附带损害，与医疗费、误工损失（medical expenses and lost wages）一并计入补偿性赔偿。
:::

区分的依据是因果的先后。身体伤害在先、精神痛苦随之而来的，是附带损害。精神上的冲击在先、由此引发心脏病或流产（a heart attack or miscarriage）的，仍然属于本章；这些身体后果的作用，是满足传统规则对身体症状（physical symptoms）的要求（见 [[E.1]]）。

> The order of cause and effect controls: distress that follows bodily harm is parasitic. When emotional shock comes first and brings on a heart attack or miscarriage, the claim remains one for negligent infliction of emotional distress, and the bodily consequence satisfies the traditional physical-symptoms requirement.

#### 限制的理由 | Policy Reasons for Limiting Recovery

法院限制这类请求，出于三点顾虑，联邦最高法院在 *Consolidated Rail Corp. v. Gottshall* 中作过归纳：

- 精神痛苦没有看得见的伤口，容易伪装和夸大（fraudulent claims），法官和陪审团难以分辨真假。
- 生活中的不快随处可见，一旦放开，琐碎的诉讼会大量涌入（a flood of trivial suits）。
- 一次过失行为可以使数量不定的人感到痛苦，包括目击者、亲友和事后听说的人，被告的责任没有可以预见的边界（unlimited and unpredictable liability）。

> Courts limit recovery for negligently inflicted emotional distress for three reasons: the possibility of fraudulent claims that are difficult to detect, the potential for a flood of trivial suits, and the specter of unlimited and unpredictable liability.

因此，证明精神痛苦可以预见（foreseeable）还不够。法院用几条界限清楚的规则划定谁可以请求，即使这会把一部分真实的痛苦挡在外面。过失之诉对纯经济损失（pure economic loss）的处理出于同样的考虑：没有人身伤害或财产损害（personal injury or property damage）相伴的经济损失，原则上也不赔（见 [[C.22]]）。

> Foreseeability of emotional distress is therefore not enough: courts apply bright-line rules that define who may recover, even at the cost of excluding some genuine claims. The same concern underlies the rule that pure economic loss, unaccompanied by personal injury or property damage, is generally not recoverable in negligence.

这些规则先后有三种，一种比一种宽。

> Three limiting tests have developed, each broader than the last. The impact rule requires some physical impact on the plaintiff, however slight; the zone-of-danger rule requires immediate danger of bodily harm to the plaintiff; the bystander rule requires neither, but the plaintiff must contemporaneously perceive injury to a close family member.

```diagram
{
  "type": "ladder",
  "title": "限制纯粹精神痛苦的三种标准 Three Limiting Tests",
  "top": "限制最严",
  "bottom": "限制最宽",
  "levels": [
    { "label": "冲击规则", "text": "原告必须受到身体冲击，轻微的也算", "note": "impact rule；只有少数几个州保留" },
    { "label": "危险区域规则", "text": "不要求接触，原告本人须面临即时的身体伤害危险", "note": "zone-of-danger rule；险些受害一类的通行规则" },
    { "label": "旁观者规则", "text": "原告不必身处危险，但须同时目睹近亲属受伤", "note": "bystander rule；1968 年 *Dillon v. Legg* 首创，现为多数州采纳" }
  ]
}
```

在这三种标准之外，法院很早就允许就误发死讯（an erroneous report of a death）、错误处理遗体（mishandling of a corpse）造成的精神痛苦单独请求赔偿，这是第三类请求的来源。

> Apart from these tests, courts have long allowed recovery for emotional distress caused by an erroneous report of a death or the mishandling of a corpse; the third category of claims grew out of these cases.

#### 分析顺序 | Order of Analysis

1. 原告有没有因被告的过失受到身体伤害。有的，精神痛苦作为附带损害处理，不适用本章。
2. 没有身体伤害的，看精神痛苦来自哪一种经历：自己险些受伤，目睹他人受伤，还是双方之间的特殊关系或事务（a special relationship or undertaking）。
3. 逐项核对这一类请求的要件。三类请求的要件互不替代。
4. 精神痛苦是否严重；题目所设的法域（jurisdiction）是否要求身体症状。
5. 过失之诉的其余要件和抗辩：被告是否违反注意义务（breach of duty），因果关系（causation），原告自己的过失（the plaintiff's own negligence）。

> Ask first whether the plaintiff suffered bodily harm; if so, the distress is parasitic. If not, identify the category of claim and check each of its elements, then the severity of the distress, any physical-symptoms requirement, and the remaining elements of negligence and any defenses.

## E.1 过失造成精神痛苦 | Negligent Infliction of Emotional Distress

:::rule
原告没有受到身体伤害的，只有在三类情形下才可以就被告的过失所造成的严重精神痛苦获赔：被告的过失使原告本人面临即时的身体伤害危险；原告同时目睹被告因过失使其近亲属受到严重的身体伤害；或者过失发生在特别容易造成严重精神损害的关系或事务之中。传统规则还要求精神痛苦表现为身体症状。

> A plaintiff who suffers no bodily harm may recover for severe emotional distress caused by the defendant's negligence only if the negligence (1) placed the plaintiff in immediate danger of bodily harm, (2) inflicted serious bodily injury on a close family member in an event that the plaintiff contemporaneously perceived, or (3) occurred in a relationship or undertaking in which it is especially likely to cause serious emotional harm. Traditionally, the distress must also be manifested by physical symptoms.
:::

判断时按下图的顺序逐一排除。

```diagram
{
  "type": "flow",
  "title": "判断原告能否就精神痛苦获赔 Recovery for NIED",
  "note": "落入三类请求之一后，还要看精神痛苦是否严重 severe，以及所在法域是否要求身体症状 physical symptoms",
  "nodes": [
    {
      "kind": "ask",
      "text": "原告是否因被告的过失受到身体伤害",
      "note": "bodily harm caused by the defendant's negligence",
      "down": "否",
      "side": { "label": "是", "text": "精神痛苦作为附带损害获赔 parasitic damages", "tone": "ok" }
    },
    {
      "kind": "ask",
      "text": "原告本人是否面临即时的身体伤害危险",
      "note": "immediate danger of bodily harm；险些受害，E.1(a)",
      "down": "否",
      "side": { "label": "是", "text": "按危险区域规则请求 zone of danger", "tone": "ok" }
    },
    {
      "kind": "ask",
      "text": "原告是否同时目睹近亲属受到身体伤害",
      "note": "contemporaneous perception of injury to a close family member；旁观者请求，E.1(b)",
      "down": "否",
      "side": { "label": "是", "text": "按旁观者规则请求 bystander claim", "tone": "ok" }
    },
    {
      "kind": "ask",
      "text": "过失是否发生在特别容易造成严重精神损害的关系或事务中",
      "note": "especially likely to cause serious emotional harm；既有关系与特殊情形，E.1(c)",
      "down": "否",
      "side": { "label": "是", "text": "按特殊情形请求 special circumstances", "tone": "ok" }
    },
    { "kind": "end", "text": "不能就精神痛苦获赔", "note": "损害可以预见也不够 foreseeability is not enough", "tone": "bad" }
  ]
}
```

#### 过失之诉中的一类请求 | NIED as a Negligence Claim

过失造成精神痛苦仍然是过失之诉（negligence claim，见 [[C.1]]），只是在损害仅为精神痛苦时多了一层限制。三类请求回答的是注意义务（duty of care）的问题：被告对哪些人负有不因过失使其遭受精神痛苦的义务。损害可以预见（foreseeable harm）不足以产生这一义务。亲人遭遇不幸，家属会悲痛，这一点谁都能预见，法院并不因此让被告对所有悲痛的人负责。

> Negligent infliction of emotional distress is a negligence claim, and the three categories define its duty element: they identify the plaintiffs to whom the defendant owes a duty not to cause emotional distress negligently. Foreseeability of the distress alone does not create that duty.

原告落入三类之一以后，仍然要证明被告违反了注意义务（breach of duty），并且过失是精神痛苦的事实原因（actual cause）和近因（proximate cause）；比较过失（comparative negligence）等抗辩照常适用（见 [[D.1]]）。被告没有过失就没有责任，即使在处理遗体这样的情形，也不适用严格责任（strict liability）。

> A plaintiff within one of the categories must still prove breach of duty and actual and proximate cause, and defenses such as comparative negligence apply. Liability is never strict: a defendant who was not negligent is not liable, even for mishandling a corpse.

#### 三类请求 | Three Categories of Claims

三类请求对应三种不同的经历：

- **险些受害**（near miss）：被告的过失差一点伤到原告本人，原告处在**危险区域**（zone of danger）之内，见 [[E.1(a)]]。
- **旁观者请求**（bystander claim）：被告的过失伤到的是别人，原告是受害人的近亲属（immediate family member），并且同时目睹了伤害的发生（contemporaneously perceived the injury），见 [[E.1(b)]]。
- **既有关系**（preexisting relationship）与特殊情形（special circumstances）：双方之间的关系或事务一旦出错，就特别容易造成严重的精神损害（serious emotional harm），如通知死讯、处理遗体，见 [[E.1(c)]]。

表：三类请求的要件比较

| 请求<br>claim | 原告本人在危险区域内<br>zone of danger | 同时目睹他人受伤<br>contemporaneous<br>perception | 与受害人是近亲属<br>immediate family | 身体症状<br>physical symptoms |
|---|---|---|---|---|
| 险些受害<br>near miss | ✓ 必须 | ✗ 不要求 | ✗ 不要求 | △ 传统规则要求；第三次重述 Restatement (Third) 只要求严重的精神损害 serious emotional harm |
| 旁观者请求<br>bystander claim | △ 多数州不要求，少数州要求 | ✓ 必须，看到或听到 | ✓ 必须 | △ 传统规则要求；第三次重述不要求 |
| 既有关系与特殊情形<br>preexisting relationship or special circumstances | ✗ 不要求 | ✗ 不要求 | △ 视具体关系而定 | △ 各州不一；误报死讯、处理遗体两种情形多数不要求 |

三类请求各自独立。原告满足其中一类即可，但这一类的要件必须全部具备，不能用另一类的事实来弥补。

> The three categories are independent. A plaintiff need satisfy only one, but must satisfy every element of that one; facts that fit another category cannot fill the gap.

#### 严重的精神痛苦 | Severe Emotional Distress

三类请求都要求**严重的精神痛苦**（severe emotional distress）。一时的惊吓、难过、气愤不够。《侵权法第三次重述》（Restatement (Third) of Torts）的用语是“严重的精神损害”（serious emotional harm）。严重与否按客观标准（objective standard）判断：通常的人处在原告的位置，也难以承受这样的打击。

> Each category requires severe emotional distress, which the Restatement (Third) calls serious emotional harm; momentary fright, upset, or anger is not enough. The standard is objective: the distress must be such that a reasonable person, normally constituted, would be unable to cope with it under the circumstances.

#### 身体症状 | Physical Symptoms Requirement

传统规则还要求精神痛苦表现为**身体症状**（physical symptoms），也称身体表现（physical manifestation）。依 `Restatement (Second) of Torts § 436A`，过失行为只造成精神上的困扰（emotional disturbance）、没有由此造成身体伤害（bodily harm）的，行为人不负责任。设置这一要求，是为了筛掉难以查证的请求。

> Under the traditional rule, negligently inflicted emotional distress is compensable only if it is manifested by physical symptoms. Under `Restatement (Second) of Torts § 436A`, an actor whose negligent conduct results in emotional disturbance alone, with no resulting bodily harm, is not liable for that disturbance.

身体症状是指精神痛苦引起的身体后果。下图区分了足够与不够的两种情形。

> Physical symptoms are bodily consequences of the distress, such as a heart attack, a miscarriage, a stroke, an ulcer, or long-continued insomnia, nausea, or headaches. Transitory dizziness, palpitations, or vomiting, and purely emotional reactions such as grief, anger, and anxiety, do not suffice.

```diagram
{
  "type": "columns",
  "title": "传统规则下的身体症状 Physical Symptoms",
  "head": "精神痛苦必须引起身体上的后果 physical manifestation",
  "cols": [
    {
      "title": "足以满足",
      "sub": "sufficient",
      "tone": "ok",
      "items": ["心脏病发作 heart attack、流产 miscarriage、中风 stroke", "胃溃疡 ulcer 等因惊吓引发的疾病", "长期持续的失眠 insomnia、恶心 nausea、头痛 headaches"]
    },
    {
      "title": "不足以满足",
      "sub": "not sufficient",
      "tone": "bad",
      "items": ["一时的头晕、心慌或呕吐 transitory dizziness, palpitations, or vomiting", "只有难过、气愤、焦虑 grief, anger, or anxiety alone"],
      "foot": "第三次重述不设这一要求，只看精神损害是否严重 serious emotional harm"
    }
  ]
}
```

现在的趋势是放弃这一要求。《侵权法第三次重述》对三类请求都只要求严重的精神损害（`Restatement (Third) of Torts §§ 47–48`），加州等不少法域（jurisdictions）也是如此。对错误通知死讯（erroneous report of a death）和过失处理遗体（negligent mishandling of a corpse）这两种情形，多数法院本来就不要求身体症状。

> The modern trend abandons the requirement: the Restatement (Third) and many jurisdictions, including California, require only serious emotional harm. Most courts have never required physical symptoms for an erroneous report of a death or the negligent mishandling of a corpse.

#### 三类请求之外的精神痛苦 | Emotional Distress Outside the Three Categories

不属于三类请求的，即使被告确有过失、原告确实痛苦，也不能获赔。常见的有：

- 工作和生活中的压力、挫折与不快。
- 财产受损（damage to property）带来的难过。汽车被撞坏、宠物因他人的过失死亡，多数法院只赔财产损失。
- 目睹陌生人或朋友受伤，或者事后得知亲人遭遇不幸（见 [[E.1(b)]]）。

> Stand-alone emotional distress that fits none of the three categories is not compensable, however negligent the defendant and however genuine the distress. Examples are everyday stress, distress over damaged property or a negligently killed pet (most courts award only property damages), and distress at seeing a stranger or friend injured or later learning of a relative's misfortune.

:::example 工作压力导致的精神崩溃
铁路公司裁员之后，一名调度员长期承担几个人的工作，连续数周每天工作十二到十五小时（12- to 15-hour shifts for weeks at a time），陆续出现失眠、头痛和抑郁，最终精神崩溃（a nervous breakdown）。他在工作中没有遇到过任何事故危险，以公司安排工作有过失为由请求赔偿。

分析：请求不成立。调度员不属于三类请求中的任何一类：他本人没有面临即时的身体伤害危险，没有目睹近亲属受伤，日常的工作安排也不是特别容易造成严重精神损害的事务。失眠、头痛这些症状不能代替这三类情形。这是 *Consolidated Rail Corp. v. Gottshall* 中的事实，联邦最高法院依《联邦雇主责任法》（Federal Employers' Liability Act, FELA）适用危险区域规则，判调度员败诉，理由是他承担的是“太多的工作”，不是“太危险的工作”（"too much—not too dangerous—work to do"）。改以故意造成精神痛苦（intentional infliction of emotional distress, IIED）起诉也难以成立，加班、批评、辞退之类的职场压力通常算不上极端恶劣的行为（extreme and outrageous conduct）。
:::

#### 与故意造成精神痛苦的区别 | Intentional Infliction of Emotional Distress Distinguished

精神痛苦可以通过三种途径获得赔偿，各自的条件不同。

```diagram
{
  "type": "columns",
  "title": "精神痛苦获得赔偿的三种途径 Three Routes to Recovery",
  "cols": [
    {
      "title": "附带损害",
      "sub": "parasitic damages；过失造成身体伤害",
      "items": ["以原告受到身体伤害为前提", "精神痛苦随伤害一并赔偿", "不问危险区域和亲属关系"]
    },
    {
      "title": "过失造成精神痛苦 NIED",
      "sub": "没有身体伤害 no bodily harm",
      "tone": "warn",
      "items": ["过失即可，行为不必极端恶劣", "原告限于三类请求", "传统规则要求身体症状 physical symptoms"]
    },
    {
      "title": "故意造成精神痛苦 IIED",
      "sub": "故意或鲁莽 intent or recklessness",
      "items": ["行为必须极端恶劣 extreme and outrageous", "不要求身体伤害或身体症状", "不要求身处危险区域"]
    }
  ]
}
```

后两种途径的宽严正好相反。过失造成精神痛苦不要求被告的行为极端恶劣，但把可以请求的原告限定在三类之内；故意造成精神痛苦（见 [[A.4]]）不限定原告的类别，却要求被告出于故意或鲁莽（intent or recklessness），并且行为极端恶劣。同一事实可以同时主张两种请求，分别判断。第三人受害时两套规则的比较见 [[E.1(b)]]。

> Negligent infliction requires no extreme and outrageous conduct but confines recovery to three categories of plaintiffs; intentional infliction has no such categories but requires intent or recklessness and extreme and outrageous conduct. Both claims may be asserted on the same facts and are analyzed separately.

:::trap 以损害可以预见为由支持请求
选择题中常见的错误选项是“被告应当预见到原告会因此痛苦，所以应当赔偿”（because it was foreseeable that the plaintiff would suffer emotional distress）。可预见性（foreseeability）是过失之诉的一般要求，但对纯粹的精神痛苦，它不足以产生注意义务。亲人出事后家属悲痛、目击惨祸的路人受到惊吓，都可以预见；这些原告仍然必须落入三类请求之一。

> Foreseeability of emotional distress does not by itself create a duty. A plaintiff who suffers no bodily harm must fit one of the three recognized categories, however foreseeable the distress.
:::

:::trap 用一类请求的事实弥补另一类的缺口
三类请求的要件不能互相替代。原告与受害人是近亲属（because the plaintiff is a close relative of the victim），不能代替同时目睹；原告亲眼看到了事故（because the plaintiff witnessed the accident），不能代替近亲属关系；原告出现了中风这样严重的身体症状（because the distress caused physical harm），既不能代替身处危险区域，也不能代替同时目睹。判断时先确定原告主张的是哪一类，再在这一类之内逐项核对。

> The elements of one category cannot substitute for those of another. A close family relationship does not replace contemporaneous perception, witnessing the accident does not replace the family relationship, and physical symptoms replace neither presence in the zone of danger nor contemporaneous perception.
:::

:::trap 题目强调原告没有身体症状
原告出现了心脏病发作、长期失眠等症状的，按传统规则和第三次重述都满足要求，不必区分。题目特意交代“原告没有任何身体症状”（suffered no physical symptoms），并且选项以此为分界时，要看题目采用哪一种表述：题目说明所在法域要求身体表现（requires physical manifestation of the distress）的，请求不成立；题目只要求严重的精神损害的，这一点不妨碍原告获赔。

> Where the jurisdiction requires physical manifestation, a plaintiff with no physical symptoms cannot recover. Where it requires only serious emotional harm, as the Restatement (Third) does, the absence of physical symptoms does not bar recovery.
:::

:::ca 加州的处理方式
加州最高法院反复说明，过失造成精神痛苦不是独立的侵权（not an independent tort），而是过失之诉，适用注意义务、违反义务、因果关系和损害（duty, breach of duty, causation, and damages）这几项通常的要件（*Burgess v. Superior Court*）。加州把这类案件分成两种：旁观者案件（bystander cases）适用 *Thing v. La Chusa* 的三项要件（见 [[E.1(b)]]）；**直接受害人**（direct victim）案件中，被告对原告本人负有注意义务（见 [[E.1(c)]]）。

自 *Molien v. Kaiser Foundation Hospitals* 起，加州不再要求身体伤害或身体症状，原告证明严重的精神痛苦即可。

> In California, negligent infliction of emotional distress is not an independent tort but the tort of negligence, governed by the ordinary elements of duty, breach of duty, causation, and damages. California divides the cases into bystander and direct-victim cases and, unlike the traditional rule, requires serious emotional distress but no physical injury or physical symptoms.
:::

:::note 接触致病物质后的恐惧
原告因被告的过失接触了石棉（asbestos）等致病物质，尚未发病，只是担心将来患病的，属于没有身体伤害的情形。联邦最高法院在 *Metro-North Commuter Railroad Co. v. Buckley* 中认定，单纯接触致病物质不是危险区域规则所说的身体冲击（physical impact），原告在出现症状之前不能就恐惧获赔。已经患上石棉肺（asbestosis）的工人则可以把对癌症的恐惧（fear of cancer）作为现有疾病的附带损害请求赔偿，条件是恐惧真实而且严重（*Norfolk & Western Railway Co. v. Ayers*）。两案都依《联邦雇主责任法》（FELA）作出，适用的是普通法的一般原则。

> Applying common-law principles under FELA, the Supreme Court has held that mere exposure to a disease-causing substance is not a physical impact, so a plaintiff without symptoms cannot recover for fear of future disease. A plaintiff who has already developed asbestosis may recover for a genuine and serious fear of cancer as part of the pain and suffering caused by that disease.
:::

:::note 与中国法的对照
中国法没有与之对应的独立诉因（independent cause of action），精神损害赔偿是侵权责任中的一个赔偿项目。依 `《民法典》第 1183 条`，侵害自然人人身权益造成严重精神损害的，被侵权人可以请求精神损害赔偿；条文不区分故意与过失，也不要求身体症状，但以请求人本人的人身权益受到侵害为前提。近亲属只在法律列明的情形下可以请求，如被侵权人死亡（`第 1181 条`）和遗体受到侵害（`第 994 条`）。目睹亲人受伤而本人没有受伤的人能否请求，法律没有明文规定。
:::

### E.1(a) 险些受害 | Near Misses and the Zone of Danger

:::rule
被告的过失使原告本人面临即时的身体伤害危险，原告因这一危险遭受严重精神痛苦的，即使没有被碰到，也可以请求赔偿。传统的多数规则还要求精神痛苦表现为身体症状。

> A defendant whose negligence places the plaintiff in immediate danger of bodily harm is subject to liability for severe emotional distress resulting from that danger, even though no physical impact occurs. Under the traditional majority rule, the distress must also be manifested by physical symptoms.
:::

这一类请求适用危险区域规则（zone-of-danger rule），要件如下图。

```diagram
{
  "type": "elements",
  "title": "险些受害的四个要件 Zone-of-Danger Elements",
  "op": "+",
  "items": [
    { "text": "被告有过失", "note": "negligence：造成可预见的身体伤害危险" },
    { "text": "原告在危险区域内", "note": "zone of danger：本人面临即时的身体伤害危险" },
    { "text": "痛苦源于这一危险", "note": "fear for one's own safety：对自身安全的恐惧；不要求被碰到" },
    { "text": "痛苦严重", "note": "severe distress：传统规则还要求身体症状 physical symptoms", "tone": "warn" }
  ],
  "result": { "text": "可以获赔", "note": "与其他受害人有无亲属关系无关" }
}
```

身体症状的含义和各法域的分歧见 [[E.1]]。

#### 危险区域 | The Zone of Danger

危险区域是被告的过失所造成的身体伤害危险实际波及的范围。原告必须本人身处其中，面临即时的身体伤害危险（immediate danger of bodily harm）。汽车失控冲上人行道，站在它行进路线上的行人在危险区域之内，隔着一条马路观看的人不在其内。

> The zone of danger is the area within which the defendant's negligence actually threatens bodily harm. The plaintiff must personally have been within it, in immediate danger of bodily harm.

判断的依据是原告当时所处的位置和险情的走向，不是原告受惊的程度。只是看到、听说或者事后到场的人，惊吓再大也不在危险区域之内。

> Presence in the zone depends on where the plaintiff was in relation to the path of the danger, not on how frightened the plaintiff was. A person who merely sees the event, hears of it, or arrives afterward is outside the zone.

```diagram
{
  "type": "columns",
  "title": "原告是否在危险区域之内 Zone of Danger",
  "cols": [
    {
      "title": "在危险区域内",
      "sub": "within the zone；本人险些受伤",
      "tone": "ok",
      "items": ["站在失控汽车的行进路线上 in the path of the car", "扑倒或跳开才躲过碰撞 jumped out of the way", "车身擦着衣角驶过 narrowly missed"]
    },
    {
      "title": "不在危险区域内",
      "sub": "outside the zone；只是看到、听说或事后到场",
      "tone": "bad",
      "items": ["在街对面或屋内目击 watched from a place of safety", "事故结束后赶到现场 arrived after the accident", "事后听别人说起 learned of it later", "施救时险情已经过去 rescue after the danger had passed"]
    }
  ]
}
```

:::example 扑倒躲开闯红灯的汽车
甲走在斑马线上，乙开车闯红灯（ran a red light）冲过来。甲向旁边扑倒，汽车擦着甲的衣角驶过，没有碰到甲（narrowly missed him）。此后几周甲失眠、心悸，被诊断为急性应激反应。

分析：甲可以获赔。乙闯红灯有过失；甲就在汽车的行进路线上，处于危险区域之内；甲的痛苦来自对自身安全的恐惧（fear for his own safety），持续数周并伴有身体症状。没有发生碰撞（no physical impact）不影响请求成立。
:::

:::example 咖啡馆里的朋友
上例中，甲的朋友丙坐在离车道十几米的咖啡馆里，目睹了这一幕，同样受到惊吓，此后长期失眠。

分析：丙不能获赔。丙坐在安全的位置（a place of safety），汽车危及不到丙，丙不在危险区域之内。旁观者请求（bystander claim）也不成立：甲没有受伤，丙又只是甲的朋友，不是近亲属（见 [[E.1(b)]]）。
:::

#### 冲击规则与危险区域规则 | The Impact Rule and the Zone-of-Danger Rule

危险区域规则不要求原告被碰到，跳开躲过、擦身而过都可以。少数州仍然采用**冲击规则**（impact rule），要求原告在事故中受到某种身体冲击（physical impact）才能就精神痛苦获赔，冲击可以很轻微。在这些州，险些被撞而毫发无伤的原告不能获赔。多数州早已放弃冲击规则，理由是险些被撞和真的被撞同样吓人。MBE 的题目没有特别说明时，按危险区域规则作答。

> The zone-of-danger rule requires no physical impact; most states have abandoned the impact rule because a near miss may be as frightening as a direct hit. A minority of states retain the impact rule, which allows recovery for emotional distress only if the plaintiff sustained some physical impact, however slight.

原告被撞到并且受伤的，属于有身体伤害的情形，精神痛苦作为附带损害（parasitic damages）赔偿，不需要借助这两种规则。

> A plaintiff who is struck and injured needs neither rule, because the emotional distress is recoverable as parasitic damages.

#### 痛苦的来源 | Fear for One's Own Safety

可以获赔的是原告因自己面临危险而产生的精神痛苦，也就是对自身安全的恐惧。同一事故中有没有别人伤亡、伤亡的人与原告是什么关系，都不影响这一请求。

> The compensable distress is the distress caused by the danger to the plaintiff, that is, fear for the plaintiff's own safety. It is irrelevant to a zone-of-danger claim whether anyone else was hurt or how that person was related to the plaintiff.

:::example 躲开汽车，陌生人被撞
甲在人行道上等红灯。一辆超速的汽车失控冲上人行道，甲猛地向后跳开（jumped back），汽车从甲身前半米处冲过，撞死了站在旁边的一名陌生人（a stranger）。甲没有受伤，此后数月反复做噩梦，并因惊吓患上胃溃疡。

分析：甲可以依危险区域规则获赔。死者是陌生人，旁观者请求不成立，但这不妨碍甲的请求：甲本人就在汽车冲撞的范围之内，险些被撞，由此产生的痛苦严重并有身体症状。危险区域规则不问原告与其他受害人的关系。
:::

#### 施救者 | Rescuers

事故发生后上前施救的人（rescuer），如果施救时险情已经过去，本人没有面临身体伤害的危险，就不在危险区域之内。施救中满身是血、事后精神崩溃，说明的是场面惨烈，不说明施救者曾经身处危险。施救者冲进着火的汽车救人，本人也面临危险的，才可以依危险区域规则请求。

> A rescuer who comes to the victim's aid after the danger has passed, and who was never personally in danger of bodily harm, is outside the zone of danger. A rescuer may recover under the zone-of-danger rule only if personally placed in immediate danger of bodily harm, as when the rescuer enters a burning car.

救助原则（rescue doctrine，见 [[C.19]]）不能使只有精神痛苦的施救者获赔。它解决的是被告对救助者有没有注意义务（duty of care），保护的是救助者在施救中受到的身体伤害，没有放宽对纯粹精神痛苦的限制。

> The rescue doctrine does not allow a rescuer to recover for emotional distress alone. It establishes that the defendant owes a duty to the rescuer and protects against bodily harm suffered in the rescue; it does not relax the limits on recovery for stand-alone emotional distress.

:::example 施救的路人
丁站在马路对面，看见一辆超速的汽车撞倒了一名素不相识的行人（a pedestrian he did not know）。丁立刻跑过去为伤者止血（rushed over to stop the bleeding），双手和衣服沾满鲜血，伤者仍然当场死亡。丁没有受伤，此后长期失眠，反复想起当时的场面。丁起诉司机，请求赔偿精神痛苦。

分析：丁不能获赔，四种理由都不能成立。第一，事故发生时丁在马路对面，本人没有面临身体伤害的危险；他赶到时险情已经结束，满身是血不说明他曾身处危险区域。第二，丁同时目睹了事故，但死者是陌生人，旁观者请求不成立。第三，丁与司机之间没有任何既有关系（preexisting relationship）。第四，救助原则只保护救助者在施救中受到的身体伤害，不及于单纯的精神痛苦。
:::

:::trap 受害人是陌生人时的两类请求
题目交代被撞的是陌生人时，旁观者请求可以直接排除，但不能就此认定原告败诉（No, because the plaintiff was not related to the victim）。还要回头看原告本人有没有躲闪、险些被撞的事实（jumped out of the way; was nearly struck）：有的，原告依危险区域规则请求，与死者有没有亲属关系无关。原告只是在安全的位置目击的，两类请求都不成立。

> A plaintiff who was personally within the zone of danger may recover even though the person actually struck was a stranger. The lack of a family relationship defeats only the bystander claim.
:::

### E.1(b) 旁观者请求 | Bystander Claims

:::rule
被告因过失使他人受到身体伤害，原告是受害人的近亲属，事发时在场并同时目睹了伤害的发生，因此遭受严重精神痛苦的，可以请求赔偿。多数州不要求原告本人处于危险区域。

> In most states, a bystander outside the zone of danger may recover for severe emotional distress caused by the defendant's negligent infliction of bodily injury on another if the bystander (1) is closely related to the injured person, (2) was present at the scene when the injury occurred, and (3) personally observed or otherwise contemporaneously perceived the injury-producing event.
:::

旁观者（bystander）自己没有面临危险，他的痛苦来自目睹亲人受伤。这一规则出自加州 1968 年的 *Dillon v. Legg*，现在为多数州采纳，判断顺序如下图。

```diagram
{
  "type": "flow",
  "title": "判断旁观者请求是否成立 Bystander Claim",
  "note": "少数州另外要求原告本人也在危险区域之内 zone of danger",
  "nodes": [
    {
      "kind": "ask",
      "text": "被告是否因过失使他人受到身体伤害",
      "note": "negligent injury to a third person；多数法院要求死亡或严重伤害",
      "down": "是",
      "side": { "label": "否", "text": "不成立；他人有惊无险的不算", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "原告是否是受害人的近亲属",
      "note": "immediate family；配偶、父母、子女等",
      "down": "是",
      "side": { "label": "否", "text": "不成立；朋友和路人不能请求", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "原告是否在场并同时目睹伤害发生",
      "note": "presence and contemporaneous perception；看到或听到都算",
      "down": "是",
      "side": { "label": "否", "text": "不成立；事后赶到或得知不算", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "原告的精神痛苦是否严重",
      "note": "severe emotional distress；传统规则还要求身体症状",
      "down": "是",
      "side": { "label": "否", "text": "不成立", "tone": "bad" }
    },
    { "kind": "end", "text": "旁观者请求成立", "tone": "ok" }
  ]
}
```

#### 被告对受害人的过失 | Negligent Injury to a Third Person

旁观者请求以被告因过失使另一个人受到身体伤害为前提。多数法院要求受害人死亡或者受到严重的身体伤害，`Restatement (Third) of Torts § 48` 的表述是“突然发生的严重身体伤害”（sudden serious bodily injury）。受害人有惊无险的，近亲属的旁观者请求不成立。

> A bystander claim presupposes that the defendant negligently caused bodily injury to a third person. Most courts require death or serious bodily injury; if the third person escapes unharmed, a family member who watched has no bystander claim.

旁观者请求赔偿的是旁观者自己的精神痛苦，与受害人就身体伤害提出的请求并行，但它依附于被告对受害人的过失。被告对受害人没有过失的，旁观者的请求无从成立；受害人自己也有过失的，多数法院把旁观者请求当作派生请求（derivative claim），相应减少赔偿（见 [[D.1]]）。

> The bystander recovers for the bystander's own distress, but the claim depends on the defendant's negligence toward the victim. If the defendant was not negligent toward the victim, the bystander has no claim; if the victim was also negligent, most courts treat the claim as derivative and reduce the bystander's recovery accordingly.

#### 近亲属 | Close Family Relationship

**近亲属**（immediate family）通常指配偶、父母和子女（spouse, parents, and children），多数州也包括兄弟姐妹（siblings）；第三次重述的用语是 close family member。各州的界定不完全一致：有的州列举亲属的种类，有的州只要求双方关系密切，按共同生活和感情的实际情况判断。未婚同居的伴侣和未婚夫妻（unmarried cohabitants and fiancés）能否请求，多数州持否定态度，新泽西等少数州予以承认（*Dunphy v. Gregor*）。

> Immediate family ordinarily means a spouse, parent, or child, and in most states a sibling; some states list the qualifying relatives, while others ask whether the relationship was in fact close. Most states deny recovery to unmarried cohabitants and fiancés, although a minority, including New Jersey, allow it.

朋友、同事和素不相识的路人按通行规则不能请求，即使亲眼目睹了惨状，还参与了救助。

> Under the prevailing rule, a friend, co-worker, or stranger cannot recover as a bystander, even if that person witnessed the injury and helped in the rescue.

:::example 目睹陌生孩子被撞
甲在路边亲眼看见一辆汽车撞伤了一个素不相识的孩子（a child he did not know），难过得当场呕吐。

分析：甲不能获赔。甲同时目睹了事故，但与受害人没有亲属关系，旁观者请求不成立。甲站在路边安全的位置，本人没有面临危险，险些受害（near miss）一类也不成立。
:::

#### 同时目睹 | Contemporaneous Perception

**同时目睹**（contemporaneous perception）要求原告在伤害发生时就在现场（present at the scene when the injury occurs），并且通过自己的感官当场感知到伤害正在发生（sensory and contemporaneous perception）。通常是亲眼看到，亲耳听到也算：母亲在厨房里听到院子里的撞击声和孩子的惨叫，知道孩子正在院子里玩，就属于同时目睹。

> Contemporaneous perception requires that the plaintiff be present at the scene when the injury occurs and perceive it through the plaintiff's own senses as it happens. Seeing the event is typical, but hearing it is enough.

事后才感知的不算。原告在事故结束后赶到现场看见受伤的亲人、在医院见到亲人、接到电话或者听别人转述，都不满足这一要件。少数州把规则放宽到事故刚刚结束的时候（the immediate aftermath），允许在现场原状未变时赶到的近亲属请求；MBE 的题目按严格的规则作答。

> Perception after the fact is not enough: a plaintiff who arrives after the accident, sees the victim at the hospital, or is told of the injury has no bystander claim. A minority of states extend the rule to a close family member who arrives in the immediate aftermath, before the scene has materially changed.

```diagram
{
  "type": "timeline",
  "title": "原告何时感知亲人受伤 Timing of Perception",
  "events": [
    { "time": "伤害发生时", "text": "在场看到或听到", "note": "满足同时目睹 contemporaneous perception", "tone": "ok" },
    { "time": "事故刚结束", "text": "赶到现场，看见受伤的亲人", "note": "immediate aftermath：通行规则不满足；少数州放宽到这一步", "tone": "warn" },
    { "time": "之后", "text": "在医院见到，或接到通知", "note": "learned of it afterward：不满足，症状再重也一样", "tone": "bad" }
  ]
}
```

:::example 超市门口目睹女儿被撞
甲带 5 岁的女儿在超市门口等车。乙倒车时不看后视镜（backed up without looking），撞倒了离甲只有 1 米远的女儿。甲当场目睹（witnessed the accident），此后长期失眠，并患上胃溃疡。

分析：甲的旁观者请求成立。甲与受害人是父母子女，事发时就在旁边，亲眼看到女儿被撞，精神痛苦严重并有身体症状。甲离女儿只有 1 米，本人很可能也在倒车的危险范围之内，所以在要求旁观者身处危险区域（within the zone of danger）的少数州，请求同样可能成立。
:::

:::example 十分钟后才走出店门
上例中，假设事发时甲正在店里结账，10 分钟后走出店门，才看见受伤倒地的女儿。

分析：旁观者请求不成立。甲是近亲属，但伤害发生时不在场，没有看到也没有听到事故，见到的只是事故的后果（saw only the aftermath）。*Thing v. La Chusa* 的事实与此相近：母亲听说儿子被车撞了，赶到现场看见儿子倒在血泊中，加州最高法院驳回了她的请求。
:::

:::example 事后得知儿子自杀的父亲
精神科医生（psychiatrist）没有诊断出一名成年患者的自杀倾向，患者次日在自己的住处自杀。患者的父亲接到通知后悲痛过度，当场中风（suffered a stroke）。父亲起诉医生，请求赔偿自己的精神痛苦。

分析：父亲的请求不成立。他是近亲属，中风也是严重的身体症状，但儿子自杀时他不在场，是事后才得知的，不满足同时目睹。他本人没有面临任何身体危险，险些受害一类也不成立。医患关系能否使医生对父亲负有义务，见 [[E.1(c)]]。
:::

#### 严重程度与身体症状 | Severity and Physical Symptoms

旁观者的精神痛苦必须严重，超出一般目击者看到事故时的难过。传统规则还要求身体症状（physical symptoms）；第三次重述和加州等法域不要求（见 [[E.1]]）。

> The bystander's distress must be severe, beyond the upset that an ordinary witness to the accident would feel. The traditional rule also requires physical symptoms; the Restatement (Third) and jurisdictions such as California do not.

#### 要求旁观者身处危险区域的少数规则 | Minority Rule: Bystander Within the Zone of Danger

纽约等少数州不承认危险区域之外的旁观者请求。在这些州，近亲属只有本人也面临身体伤害危险时，才能就目睹亲人受伤的痛苦获赔，旁观者请求实际上并入了危险区域规则。`Restatement (Second) of Torts §§ 313(2), 436(3)` 采取的也是这一立场，《联邦雇主责任法》（FELA）下的请求同样只适用危险区域规则（*Consolidated Rail Corp. v. Gottshall*）。

> A minority of states, including New York, allow no bystander recovery outside the zone of danger. There, a family member recovers for witnessing the injury only if personally in immediate danger of bodily harm; the Restatement (Second) takes the same position, and the Supreme Court applies the zone-of-danger test to claims under FELA.

MBE 的题目没有特别说明时，按多数规则（majority rule）作答，不要求旁观者身处危险区域。

#### 与故意侵权中第三人规则的比较 | IIED Third-Person Rule Compared

被告故意或鲁莽地（intentionally or recklessly）伤害第三人（third person）时，在场者依故意造成精神痛苦（IIED）的专门规则请求（见 [[A.4(a)]]）。两套规则都允许在场的近亲属请求，其余各项都不同。

> When the defendant intentionally or recklessly harms a third person, a person present at the scene may seek recovery under the third-person rule for intentional infliction of emotional distress. Both that rule and the bystander rule allow a close family member who is present to recover; they differ in every other respect.

表：第三人受害时的两套规则

| 比较项 | 故意造成精神痛苦<br>IIED (intentional tort) | 过失造成精神痛苦的旁观者请求<br>NIED bystander claim (negligence) |
|---|---|---|
| 被告对第三人的行为<br>conduct toward the third person | 故意或鲁莽，并且极端恶劣<br>intentional or reckless; extreme and outrageous | 过失 negligence |
| 在场的近亲属<br>family member present | ✓ 可以获赔，不要求身体伤害 bodily harm | ✓ 可以获赔；传统规则要求身体症状 physical symptoms |
| 其他在场者<br>other persons present | △ 精神痛苦导致身体伤害的，可以获赔 | ✗ 不能获赔 |
| 不在场的近亲属<br>family member not present | ✗ 不能获赔，除非被告的目的就是使其痛苦 | ✗ 不能获赔，没有目的例外 |

:::trap 套用故意侵权的其他在场者规则
故意造成精神痛苦的规则允许近亲属以外的在场者（any other person who is present）在精神痛苦导致身体伤害（if such distress results in bodily harm）时获赔。过失案件没有对应的规则，目睹陌生人受伤的路人即使当场心脏病发作（suffered a heart attack at the scene），也不能依旁观者请求获赔。

> The rule allowing any person present to recover if the distress results in bodily harm belongs to intentional infliction of emotional distress. In negligence, a witness who is not a close family member of the injured person has no bystander claim, even if the shock results in bodily harm.
:::

:::note 近亲属的其他请求
不满足旁观者请求的近亲属可以依别的规则获得救济。亲人死亡的，法定受益人（statutory beneficiaries）可以提起不法致死之诉（wrongful death action），请求赔偿失去的扶养和陪伴（见 [[C.23]]）；配偶受伤的，另一方可以就配偶权损失（loss of consortium）请求赔偿。这两种请求都不要求原告在场，赔偿的也不是目睹事故所受的惊吓。

> A family member who cannot recover as a bystander may still bring a wrongful death action as a statutory beneficiary for lost support and companionship, or recover for loss of consortium when a spouse is injured. Neither claim requires presence at the scene, and neither compensates for the shock of witnessing the accident.
:::

旁观者规则出自加州，加州的规则几经变化，见下图和其后的说明。

```diagram
{
  "type": "timeline",
  "title": "加州规则的演变 California NIED Cases",
  "events": [
    { "time": "1963 年", "text": "*Amaya* 案", "note": "旁观者须身处危险区域 zone of danger" },
    { "time": "1968 年", "text": "*Dillon v. Legg*", "note": "改以可预见性 foreseeability 为准，列出三项参考因素", "tone": "ca" },
    { "time": "1980 年", "text": "*Molien* 案", "note": "不再要求身体伤害；承认直接受害人 direct victim", "tone": "ca" },
    { "time": "1989 年", "text": "*Thing v. La Chusa*", "note": "三项因素成为必须满足的要件 mandatory requirements", "tone": "ca" },
    { "time": "2024 年", "text": "*Downey* 案", "note": "不必当时知道被告的过失", "tone": "ca" }
  ]
}
```

:::ca 加州的旁观者规则
*Dillon v. Legg* 推翻了要求旁观者身处危险区域的 *Amaya v. Home Ice, Fuel & Supply Co.*，改以精神痛苦是否可以预见（reasonably foreseeable）为标准，并列出三项参考因素：原告是否在事故现场附近（located near the scene of the accident），是否亲身感知事故的发生（sensory and contemporaneous observance of the accident），与受害人是否关系密切（closely related）。*Thing v. La Chusa* 为了防止责任无限扩张，把它们改成必须全部满足的三项要件：

1. 原告与受害人有密切的亲属关系（closely related to the injury victim）；
2. 造成伤害的事件发生时原告在场（present at the scene of the injury-producing event at the time it occurs），并且当时意识到该事件正在使受害人受伤（then aware that it is causing injury to the victim）；
3. 原告因此遭受严重的精神痛苦（serious emotional distress），其反应超出无利害关系的旁观者（disinterested witness）通常会有的反应，又不是对当时情形的异常反应（an abnormal response to the circumstances）。

> In California, a plaintiff may recover as a bystander only if the plaintiff (1) is closely related to the injury victim, (2) is present at the scene of the injury-producing event at the time it occurs and is then aware that it is causing injury to the victim, and (3) as a result suffers serious emotional distress. That distress must be a reaction beyond that which would be anticipated in a disinterested witness and must not be an abnormal response to the circumstances.

加州不要求原告本人处于危险区域，也不要求身体症状。密切的亲属关系原则上限于同住的亲属（relatives residing in the same household），以及受害人的父母、子女、兄弟姐妹和祖父母（grandparents）；未婚同居的伴侣不在其内（*Elden v. Sheldon*），登记的家庭伴侣（registered domestic partners）依 `Cal. Civ. Code § 1714.01` 与配偶同等对待。

> California does not require that a bystander be within the zone of danger and, unlike the traditional rule, does not require physical symptoms. Absent exceptional circumstances, recovery is limited to relatives residing in the same household and to the victim's parents, siblings, children, and grandparents; unmarried cohabitants are excluded, but registered domestic partners recover to the same extent as spouses.

第二项要件要求原告当时知道亲人正在受伤。家属在手术室外等候，事后才知道手术出了差错的，不满足（*Bird v. Saenz*）。原告不必当时就知道伤害出于被告的过失：母亲在电话里实时听到女儿遭遇车祸，不知道道路的缺陷与事故有关，不妨碍她的请求（*Downey v. City of Riverside*）。

> In California, the plaintiff must be aware, while the injury-producing event is occurring, that it is causing injury to the victim; a plaintiff who learns only afterward what happened cannot recover as a bystander. The plaintiff need not know at that time that the defendant's negligence caused the injury.
:::

### E.1(c) 既有关系与特殊情形 | Preexisting Relationships and Special Circumstances

:::rule
被告的过失发生在特别容易造成严重精神损害的关系、事务或活动之中的，原告即使没有面临身体危险，也没有目睹任何人受伤，仍可以就严重的精神痛苦获赔。典型情形是错误通知死讯或重病，以及过失处理遗体。

> A defendant is subject to liability for severe emotional distress caused by negligent conduct that occurs in the course of specified categories of activities, undertakings, or relationships in which negligent conduct is especially likely to cause serious emotional harm. The plaintiff need not have been in danger of bodily harm or have witnessed injury to another; the typical cases are an erroneous report of a death or serious illness and the negligent mishandling of a corpse.
:::

这一类请求的根据是双方之间的关系（relationship）或被告所承担的事务（undertaking）。有些事务一旦出错，几乎必然给特定的人带来严重的精神痛苦，情形本身就足以说明痛苦是真实的。`Restatement (Third) of Torts § 47(b)` 把它概括为“过失特别容易造成严重精神损害的活动、事务或关系”，实务中也称特殊情形（special situations）。下图列出它的范围。

> This category rests on the relationship between the parties or on an undertaking by the defendant. Some undertakings, if performed negligently, are almost certain to cause severe distress to a particular person, so the circumstances themselves show that the distress is genuine.

```diagram
{
  "type": "tree",
  "title": "特殊情形的范围 Special Situations",
  "root": {
    "text": "原告主张存在既有关系或特殊情形",
    "note": "preexisting relationship or special situation",
    "children": [
      {
        "text": "可以成立",
        "tone": "ok",
        "children": [
          { "text": "错误通知死讯", "note": "erroneous report of a death：电报误发，医院通知错了家属" },
          { "text": "误诊重病", "note": "erroneous report of a serious illness：弄混化验单，误告患有绝症" },
          { "text": "过失处理遗体", "note": "negligent mishandling of a corpse：认错遗体、错误火化、弄丢骨灰" },
          { "text": "食品中的异物", "note": "foreign object in food：部分法院承认", "tone": "warn" }
        ]
      },
      {
        "text": "不能成立",
        "tone": "bad",
        "children": [
          { "text": "普通的合同或服务差错", "note": "ordinary contract or service errors：账单多收、履行有瑕疵" },
          { "text": "义务不及于原告", "note": "no duty owed to the plaintiff：患者自杀后，家属起诉精神科医生" }
        ]
      }
    ]
  }
}
```

#### 典型情形 | Recognized Special Situations

公认的情形有两种，另有一种为部分法院承认：

1. 错误通知死讯或重病（erroneous report of a death or serious illness）。电报公司（telegraph company）误发亲属去世的电报，医院弄混化验单、误告原告患有绝症，都属于这一种。
2. 过失处理遗体或遗骸（negligent mishandling of a corpse or bodily remains）。医院认错遗体并送去火化，殡仪馆（funeral home）弄丢骨灰。原告是死者的近亲属，不必亲眼看到遗体被错误处理。
3. 食品中混入令人厌恶的异物（a repulsive foreign object），例如饮料瓶里有一只用过的避孕套。消费者已经吃下或喝下一部分的，不少法院允许就由此产生的精神痛苦获赔，各州的做法不如前两种一致。

> Courts generally recognize two special situations: an erroneous report of a death or serious illness, and the negligent mishandling of a corpse or remains, which the decedent's close family members need not have witnessed. Some courts also allow recovery by a consumer who has eaten or drunk part of a product containing a repulsive foreign object.

是否还要求身体症状（physical symptoms），各州做法不一；对前两种情形，多数法院不要求。

> Jurisdictions are divided on whether special-situation claims also require physical symptoms; for the two generally recognized situations, the erroneous report and the mishandled corpse, most courts do not require them.

:::example 婚检样本弄混
甲做婚前体检。检验科把甲的样本和别人的弄混（mixed up his sample with another patient's），医生据此告知甲患有不治的重病（told him he had an incurable disease）。甲当晚晕倒住院，一个月后复查，才知道那份结果是别人的。

分析：甲的请求成立。医院与受检者之间有医疗关系，向受检者误报重病特别容易造成严重的精神损害，属于特殊情形。甲没有面临身体危险，也没有目睹谁受伤，这两点都不影响请求。
:::

:::example 认错遗体提前火化
甲的母亲在医院去世。医院的工作人员没有核对标签（failed to check the identification tag），把她的遗体当成另一名死者的遗体送去火化。甲和家人得知后精神崩溃。

分析：甲和家人的请求成立。过失处理遗体是公认的特殊情形，家属不必在场目睹，也不必身处危险区域。责任的基础仍然是过失：工作人员没有核对标签，没有尽到合理注意（reasonable care）。
:::

#### 适用的限度 | Limits on Recovery

这类请求很少成功，法院只在情节恶劣（egregious）、关系本身极易造成严重精神损害的情形下支持。既有关系（preexisting relationship）本身不产生对精神痛苦的赔偿责任：合同履行有瑕疵、账单算错、服务态度不好，都会使人生气，但这些事务出错时通常不会造成严重的精神损害，原告只能就经济损失（economic loss）请求。判断时看的是这类关系或事务的性质，不是原告事后有多痛苦。

> These claims rarely succeed: courts allow them only in egregious cases, and the test is the nature of the relationship or undertaking, not the degree of the plaintiff's distress. A preexisting relationship does not by itself create liability for emotional distress; for defective performance of a contract, a billing error, or poor service, the plaintiff may recover only economic loss.

:::example 账单多收 200 美元
上例中的医院在甲的账单上多收了 200 美元（overcharged him by $200）。甲非常生气，焦虑得睡不着觉。

分析：甲不能就精神痛苦获赔，只能要回多收的 200 美元。计费出错是普通的服务差错，算不上情节恶劣，也不是特别容易造成严重精神损害的事务。
:::

#### 关系所生义务的边界 | Scope of the Duty Arising from the Relationship

既有关系产生的注意义务（duty of care）有明确的边界。被告对谁负义务、防范的是哪一种损害，都以这种关系的内容为限。精神科医生（psychiatrist）与患者的关系是常见的例子。

> A duty of care arising from a preexisting relationship has definite limits: the relationship determines both the persons to whom the duty is owed and the kind of harm it guards against.

```diagram
{
  "type": "relation",
  "title": "精神科医生的义务对象",
  "nodes": [
    { "id": "d", "text": "精神科医生", "note": "psychiatrist", "col": 2, "row": 1 },
    { "id": "v", "text": "可识别的第三人", "note": "identifiable person；患者威胁对其施暴", "col": 1, "row": 2 },
    { "id": "s", "text": "患者 patient", "col": 2, "row": 2 },
    { "id": "f", "text": "患者的家属", "note": "patient's family；事后得知患者自杀", "col": 3, "row": 2, "tone": "bad" }
  ],
  "edges": [
    { "from": "d", "to": "v", "label": "保护义务 Tarasoff duty" },
    { "from": "d", "to": "s", "label": "诊疗上的注意义务 duty of care" },
    { "from": "d", "to": "f", "label": "不负义务", "style": "dashed", "tone": "bad" }
  ]
}
```

- 对患者：医生负有诊疗上的注意义务，包括合理防范患者自杀。医生违反义务致患者死亡的，由遗产代理人（personal representative）和法定受益人依生存之诉和不法致死之诉（survival action and wrongful death action）请求（见 [[C.23]]）。
- 对患者可能伤害的第三人：患者对可识别的人构成严重的暴力危险（a serious danger of violence to an identifiable person）时，医生负有保护义务（*Tarasoff v. Regents of the University of California*，见 [[C.8(a)]]）。这一义务防范的是可预见的身体伤害（foreseeable bodily harm）。
- 对患者的家属：患者只有自杀倾向的，医生对家属因患者死亡而遭受的精神痛苦不负义务（owes no duty）。

> A psychiatrist owes the patient a duty of care in treatment, including reasonable care to prevent suicide, and owes a duty to protect an identifiable person to whom the patient poses a serious danger of violence. When the patient is suicidal but threatens no one else, the psychiatrist owes the patient's family no duty with respect to their distress at the patient's death.

前面父亲起诉精神科医生一例（见 [[E.1(b)]]）中，父亲可以主张的四种理由都不能成立：保护义务（duty to protect）只针对患者对他人的暴力，而患者危及的只是自己；父亲本人不在危险区域（zone of danger）之内；父亲没有同时目睹（contemporaneously perceive）儿子死亡；医生固然可以预见家属会悲痛，但可预见性（foreseeability）不足以把医生的义务扩大到患者的家属。

> Foreseeability of emotional distress alone does not create a duty: although a psychiatrist can foresee that the patient's family will grieve, the duty owed to the patient does not extend to the family.

#### 与其他诉因的区别 | Related Causes of Action Distinguished

误报病情的事实还容易让人想到过失虚假陈述（negligent misrepresentation）和侵害隐私（invasion of privacy），这些诉因的要件与本类请求不同。

> An erroneous report of illness may also suggest negligent misrepresentation or invasion of privacy, but those torts have different elements. Negligent misrepresentation requires false information supplied in a business setting, justifiable reliance, and pecuniary loss; public disclosure of private facts and false light require publicity.

:::example 体检档案弄混，误告患艾滋病
甲按公司的要求到诊所做入职体检（pre-employment physical examination），并同意诊所把结果告知公司。诊所的职员弄混了两份档案（mixed up two files），通知甲和公司的人事主管：甲的艾滋病病毒检测呈阳性（had tested positive for HIV）。甲惊恐万分，当晚心脏病发作住院。十天后复查，诊所才发现弄错了人。甲起诉诊所。

分析：甲依过失造成精神痛苦请求，可以成立。诊所与受检者之间有医疗检验关系，误报重病属于特殊情形；甲的精神痛苦严重，并引发了心脏病。过失虚假陈述和侵害隐私都不成立，各诉因的结论见下表。
:::

表：误告患艾滋病一例中的各个诉因

| 诉因<br>cause of action | 核心条件<br>key requirement | 本例的事实 | 结论 |
|---|---|---|---|
| 过失造成精神痛苦：特殊情形<br>NIED: special situation | 误报死讯或重病、处理遗体等 | 弄混档案，误告患艾滋病，甲心脏病发作 | ✓ 成立 |
| 过失造成精神痛苦：险些受害<br>NIED: near miss | 原告本人面临即时的身体伤害危险 | 没有任何碰撞的危险 | ✗ 不适用 |
| 过失造成精神痛苦：旁观者请求<br>NIED: bystander claim | 近亲属在场并同时目睹 | 受惊的是甲本人，没有第三人受伤 | ✗ 不适用 |
| 侵害隐私<br>invasion of privacy（见 [[H.3]]） | 公开私人事实 public disclosure of private facts 和虚假形象 false light 要求向公众传播 publicity；侵扰独处 intrusion upon seclusion 要求侵入私人领域；盗用姓名或肖像 appropriation of name or likeness 要求为自己的利益使用 | 体检经甲同意，结果只告知甲和公司 | ✗ 不成立 |
| 过失虚假陈述（见 [[H.5(b)]]） | 商业场合的不实信息，原告正当信赖 justifiable reliance 并受到金钱损失 pecuniary loss | 甲没有据此从事交易，损害来自惊吓 | ✗ 不成立 |
| 诽谤<br>defamation（见 [[H.1]]） | 向原告以外的一人传播 publication 即可 | 诊所告知了公司 | △ 传播要件满足，诊所可主张有条件特权 qualified privilege |

:::trap 把处理遗体的责任当作严格责任
医院认错遗体、殡仪馆弄丢骨灰的题目，正确的依据是过失造成精神痛苦。选项说医院无论是否尽到注意都要负责（liable regardless of whether it exercised reasonable care），或者说适用严格责任（strictly liable）的，是错误的：原告仍须证明被告没有尽到合理注意，例如没有核对标签。这一类请求免除的只是身处危险区域和同时目睹两项要求。

> Liability for mishandling a corpse rests on negligence, not strict liability: the plaintiff must still prove that the defendant failed to exercise reasonable care. This category dispenses only with the zone-of-danger and contemporaneous-perception requirements.
:::

:::trap 传播与公开
诽谤所要求的传播（publication），把陈述告知原告以外的一个人就够了。公开私人事实和虚假形象所要求的公开（publicity），是向公众或相当多的人传播，只告诉雇主一人不够。误报病情的题目中，选项以诊所把结果告诉了雇主为由（because the clinic disclosed the result to his employer）主张侵害隐私的，混淆了这两个概念。

> Publication, for defamation, is satisfied by communication to a single person other than the plaintiff. Publicity, for public disclosure of private facts and false light, requires communication to the public at large or to a large number of persons; disclosure to the plaintiff's employer alone is not enough.
:::

:::ca 加州的直接受害人
加州把被告对原告本人负有注意义务的案件称为直接受害人（direct victim）案件。义务有三种来源（a duty assumed by the defendant, imposed on the defendant as a matter of law, or arising out of a relationship between the two）：被告自己承担的义务，法律规定的义务，以及双方之间的关系所产生的义务（*Marlene F. v. Affiliated Psychiatric Medical Clinic*）。被告违反义务造成严重精神痛苦的，原告不必受到身体伤害，也不受旁观者规则三项要件的限制。

- *Molien v. Kaiser Foundation Hospitals*：医生误诊妻子患有梅毒（syphilis），并要她通知丈夫接受检查。丈夫是这一过失行为直接指向的人（the negligent conduct was directed at him），可以就自己的精神痛苦请求赔偿。
- *Burgess v. Superior Court*：产科医生（obstetrician）在分娩中（during delivery）因过失使婴儿受伤。产妇本人也是医生的病人，属于直接受害人。
- *Christensen v. Superior Court*：殡仪馆和火葬场（mortuaries and crematories）错误处理遗体。知道后事正在办理、服务是为其利益而提供的近亲属（close family members who knew the services were being performed and for whose benefit they were rendered）可以请求，不必目睹处理过程。

仅仅因为得知亲人受伤而难过，不能使原告成为直接受害人。药房配错了婴儿的药（a pharmacy filled an infant's prescription incorrectly），父母不是药房的服务对象，不能以直接受害人的身份请求（*Huggins v. Longs Drug Stores California, Inc.*）。

> In California, a plaintiff may recover as a direct victim for serious emotional distress caused by the breach of a duty owed to the plaintiff that is assumed by the defendant or imposed on the defendant as a matter of law, or that arises out of a relationship between the two. Unlike the traditional rule, California requires no physical injury, and the bystander requirements do not apply; but merely learning of a relative's injury does not make the plaintiff a direct victim.
:::
