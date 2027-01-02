---
subject: torts
chapter: A
part: 1
---

# A 故意侵权 | Intentional Torts

:::intro
故意侵权（intentional torts）共七种，分别保护人身、精神安宁和财产占有。它们的共同前提是被告主观上有**故意**（intent）：要么以造成某种结果为目的，要么明知该结果实质上确定会发生。本章先逐一说明七种侵权的构成要件，再讲转移故意（transferred intent）、未成年人和精神障碍者的责任，最后是赔偿种类与禁令。同意（consent）、自卫（self-defense）等抗辩放在 [[B]]。
:::

```diagram
{
  "type": "columns",
  "title": "七种故意侵权及其保护的利益",
  "head": "共同前提：被告有故意 intent（目的，或明知结果实质上确定发生）",
  "cols": [
    {
      "title": "人身 Person",
      "sub": "不要求实际损害",
      "items": ["殴击 battery：身体不受有害或冒犯性接触", "威吓 assault：不受即将发生的接触的威胁", "非法拘禁 false imprisonment：行动自由不受限制"]
    },
    {
      "title": "精神安宁 Emotional Tranquility",
      "sub": "要求严重精神痛苦",
      "tone": "warn",
      "items": ["故意造成精神痛苦 intentional infliction of emotional distress（IIED）", "七种之中只有它接受鲁莽 recklessness"]
    },
    {
      "title": "财产 Property",
      "sub": "土地与动产的占有",
      "tone": "ok",
      "items": ["侵入土地 trespass to land：故意进入即成立", "侵害动产 trespass to chattels：要求实际损害", "侵占 conversion：干涉严重到应当照价买下"]
    }
  ]
}
```

#### 分析顺序 | Order of Analysis

遇到故意侵权的题目，按下面的顺序检查：

1. 被告对什么结果有故意。七种侵权中只有故意造成精神痛苦接受**鲁莽**（recklessness），其余六种都要求故意。
2. 原告受侵害的是哪一种利益，对应哪一种侵权。
3. 这种侵权是否要求**实际损害**（actual damages）。殴击、威吓、非法拘禁和故意侵入土地不要求，原告可以只请求**名义赔偿**（nominal damages）；侵害动产和故意造成精神痛苦则要求。
4. 被告有没有抗辩或**特权**（privilege），见 [[B]]。

> For each intentional tort, ask what the defendant intended, which interest was invaded, whether actual damages are an element, and whether a defense or privilege applies.

## A.1 殴击 | Battery

:::rule
被告故意造成对原告身体的有害或冒犯性接触，即构成殴击（battery）。原告不必受伤，也不必在接触发生时知情。

> A defendant commits battery when he acts intending to cause a harmful or offensive contact with the plaintiff's person, or an imminent apprehension of such a contact, and a harmful or offensive contact with the plaintiff's person results.
:::

```diagram
{
  "type": "elements",
  "title": "殴击的三个要件 Elements of Battery",
  "items": [
    { "text": "故意", "note": "intent：目的，或明知接触实质上确定发生" },
    { "text": "有害或冒犯性接触", "note": "harmful or offensive contact：冒犯性按合理人判断" },
    { "text": "接触原告的身体", "note": "plaintiff's person：包括与身体紧密相连的物品" }
  ],
  "op": "+",
  "result": { "text": "殴击成立", "note": "不要求实际损害，可请求名义赔偿 nominal damages" }
}
```

#### 故意 | Intent

故意有两种形态，具备其一即可：

- **目的**（purpose）：被告就是想造成这一接触。
- **实质上确定**（substantial certainty）：被告并不追求接触，但明知接触几乎必然发生。

> Intent exists when the defendant acts with the purpose of causing the contact, or knows that the contact is substantially certain to result.

故意指向的是接触本身（或者使对方预期即将被接触），不是伤害后果。被告不必想伤害原告，不必怀有**恶意**（malice），也不必知道自己的行为违法。开玩笑、出于好意，都不排除故意。

> The defendant need not intend to injure the plaintiff, act out of hostility, or know that the conduct is wrongful. A good motive or a practical joke does not negate intent.

:::example 抽走椅子
甲看见同事正要坐下，顺手把椅子抽走，只想开个玩笑（as a practical joke），并不希望同事受伤。同事摔在地上，没有受伤。

分析：成立殴击。甲知道同事几乎必然摔倒（knew to a substantial certainty），这就是“实质上确定”。开玩笑的动机和没有受伤都不影响成立；当众摔倒冒犯合理人的尊严，同事可以请求名义赔偿。这是 *Garratt v. Dailey* 的事实模型。
:::

实质上确定的要求比“风险很高”严格得多。它要求被告明知某个特定的人，或者局限在一定范围内的少数人，几乎必然受到接触；统计意义上“迟早有人受伤”只是风险，不是故意。

> Awareness of a risk, even a high one, is not intent. Substantial certainty requires knowledge that a particular person, or someone within a small and localized group, is almost certain to be contacted.

:::example 万分之一的故障率
轮胎厂每年卖出上千万只轮胎，明知按万分之一的故障率，每年一定有人因爆胎受伤。一名车主爆胎受伤后，以殴击为由起诉轮胎厂。

分析：不成立殴击。轮胎厂知道的是一种分散在众多产品上的风险，并不知道某个特定的人几乎必然被伤到。这类案件按**过失**（negligence）或**严格产品责任**（strict products liability）处理。如果工厂把有毒浓烟直接排向紧邻的住宅，明知屋里的住户必然吸入，风险集中在特定的人身上，才可能达到实质上确定。
:::

被告根本不知道自己接触的是一个人时，没有殴击的故意。

:::example 幻觉中把人看成树
精神病人因幻觉把路人看成一棵树，朝“树”扔石头，砸中了路人。

分析：不成立殴击。被告不知道接触的对象是人，缺少故意。反过来，精神病人如果知道对方是人而有意去打，精神疾病本身不是抗辩（mental illness is not a defense），见 [[A.9]]。
:::

关于故意的内容，法院有两种说法。**单一故意说**（single intent）只要求被告有意造成接触，而这一接触在客观上有害或冒犯。**双重故意说**（dual intent）还要求被告有意使接触有害或冒犯。两说只在一种情形下结论不同：被告有意接触对方，却真诚地以为对方不会介意，例如不太熟的同事从背后拍肩表示亲热。MBE 的题目一般采用“意图造成有害或冒犯性接触”（intending to cause a harmful or offensive contact）这一通用表述，通常不要求在两说之间作选择。

> Under the single-intent rule, the defendant need only intend the contact, which must in fact be harmful or offensive. Under the dual-intent rule, the defendant must also intend that the contact be harmful or offensive.

#### 有害或冒犯性接触 | Harmful or Offensive Contact

- **有害接触**（harmful contact）：造成身体损伤、疼痛或疾病。未经同意的手术即使很成功，也改变了病人的身体，属于有害接触。
- **冒犯性接触**（offensive contact）：冒犯**合理人**（reasonable person）的人格尊严感。这是客观标准，不因原告本人格外敏感而降低。

> A contact is harmful if it causes physical impairment, pain, or illness. It is offensive if it would offend a reasonable person's sense of personal dignity.

接触不必由被告亲手完成。开枪打中、抽走椅子使人摔倒、埋设炸药、把液体泼到身上，都是接触。烟雾等微粒是否算接触，各法院看法不一。

> The contact may be direct or indirect; it is enough that the defendant sets in motion a force that reaches the plaintiff.

原告不必在接触当时知情。趁人熟睡时亲吻、在全身麻醉下实施未经同意的手术，都成立殴击。这一点与威吓正好相反（见 [[A.2]]）。

> The plaintiff need not be aware of the contact when it occurs.

#### 原告的身体及相连物品 | The Plaintiff's Person

接触的对象包括与原告身体紧密相连的物品（anything closely connected with the body）：身上的衣服、手里的杯子或盘子、牵着的狗、骑着的马、正坐着的椅子、原告正坐在里面的汽车。原告身旁关着的车门、停在院子里的空车，一般不算。

> The plaintiff's person includes anything closely connected with the body, such as clothing, an object held in the hand, or the horse the plaintiff is riding.

:::example 打翻手里的咖啡杯
甲在咖啡店排队。乙想捉弄甲，趁甲转身把甲手里的咖啡杯打落在地（knocked the cup out of his hand），始终没有碰到甲的手。

分析：成立殴击。杯子握在手里，与身体紧密相连，打落杯子就是接触甲的身体；乙是有意为之，这种接触冒犯合理人的尊严。这是 *Fisher v. Carrousel Motor Hotel* 的事实模型。
:::

#### 不要求实际损害 | No Actual Damages Required

三个要件齐备，殴击即成立。原告没有受伤、没有经济损失，仍然可以请求名义赔偿；有实际损害的，可以请求**补偿性赔偿**（compensatory damages）；被告出于恶意的，还可以请求**惩罚性赔偿**（punitive damages）。赔偿种类见 [[A.10]]。

> Actual damages are not an element of battery. A plaintiff who suffers no injury may still recover nominal damages.

:::ca 惩罚性赔偿的证明标准
加州 `Cal. Civ. Code § 3294` 规定，原告必须以**清楚而有说服力的证据**（clear and convincing evidence）证明被告有压迫、欺诈或恶意，才能获得惩罚性赔偿。多数州同样要求高于优势证据的证明标准。

> In California, punitive damages require clear and convincing evidence that the defendant acted with oppression, fraud, or malice.
:::

#### 故意、鲁莽与过失 | Intent, Recklessness, and Negligence

殴击只接受故意。被告仅仅鲁莽或者有过失的，不成立殴击，原告只能在有实际损害时按过失起诉。

> Recklessness or negligence will not support battery. Without intent, the plaintiff must sue in negligence and prove actual harm.

```diagram
{
  "type": "ladder",
  "title": "三种过错程度与殴击",
  "top": "过错最重",
  "bottom": "过错最轻",
  "levels": [
    { "label": "故意 Intent", "text": "以接触为目的，或明知接触实质上确定发生", "note": "可以成立殴击" },
    { "label": "鲁莽 Recklessness", "text": "有意漠视一个明显的高度风险", "note": "conscious disregard of a high risk；不能成立殴击" },
    { "label": "过失 Negligence", "text": "没有尽到合理人的注意", "note": "failure to use reasonable care；有实际损害时按过失起诉" }
  ]
}
```

:::example 挥手碰翻杯子
乙在店里挥手招呼朋友，没有看见身后的甲，手背碰翻了甲手里的杯子。

分析：不成立殴击。乙对这一接触既没有目的，也不是明知其必然发生。甲如果有实际损失，可以按过失起诉。
:::

:::example 猎人误伤徒步者
猎人朝一头鹿开枪，子弹打中了他不知道在场的徒步者。

分析：不成立殴击。猎人对徒步者既无目的，也无实质上确定的认识。**转移故意**（transferred intent，见 [[A.8]]）也帮不上原告：它要求被告原本就有对某个人实施侵权的故意，而合法地射击一头鹿不是对任何人的侵权故意。本案只能按过失分析。
:::

:::trap 用过失的措辞支持殴击
选项说被告“本应注意到原告在场”（should have known the plaintiff was there）、“行为在当时情形下不合理”（acted unreasonably under the circumstances）或者“违反了比赛规则”，至多说明被告有过失，不能代替故意。殴击不问行为是否合理，也不问损害是否可以预见（foreseeable）。“合理”一词在殴击中只出现在两处：判断接触是否冒犯时看合理人的尊严感，判断自卫等特权时看武力是否合理。

> An answer choice saying that the defendant "should have known" or "acted unreasonably" describes negligence, not the intent that battery requires.
:::

:::trap 体育比赛中的犯规
运动员的犯规动作或鲁莽动作不等于殴击。只有当他以造成超出比赛通常范围的接触为目的，或明知这种接触实质上确定发生时，才有殴击的故意。此时被告通常主张的抗辩是**同意**（consent，见 [[B.1]]），不是**自甘风险**（assumption of risk）；自甘风险是过失侵权中的抗辩。

> Participants consent to contacts within the ordinary scope of the game. Consent, not assumption of risk, is the defense to an intentional tort.
:::

## A.2 威吓 | Assault

:::rule
被告故意使原告合理地预期有害或冒犯性接触即将发生，即构成威吓（assault）。不要求发生接触，不要求原告感到害怕，也不要求实际损害。

> A defendant commits assault when he acts intending to cause a harmful or offensive contact, or an imminent apprehension of such a contact, and the plaintiff is thereby placed in reasonable apprehension of an imminent harmful or offensive contact.
:::

```diagram
{
  "type": "flow",
  "title": "判断威吓是否成立 Elements of Assault",
  "nodes": [
    {
      "kind": "ask",
      "text": "被告是否故意使原告预期即将被接触",
      "note": "intent；故意造成接触本身也满足",
      "down": "是",
      "side": { "label": "否", "text": "不成立；只有过失的，按过失分析", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "原告当时是否察觉",
      "note": "awareness at the time of the act",
      "down": "是",
      "side": { "label": "否", "text": "不成立；事后才得知不算", "tone": "bad" }
    },
    {
      "kind": "ask",
      "text": "原告是否合理相信接触马上就会发生",
      "note": "reasonable apprehension of imminent contact；按原告当时的合理认识判断",
      "down": "是",
      "side": { "label": "否", "text": "不成立；将来的威胁、被言词否定的威胁都不够", "tone": "bad" }
    },
    { "kind": "end", "text": "威吓成立", "note": "可以只请求名义赔偿 nominal damages", "tone": "ok" }
  ]
}
```

#### 故意 | Intent

被告要么以使原告产生这种预期为目的，要么明知原告实质上确定（substantially certain）会产生这种预期。被告意图造成接触本身而没有打中的，同样满足。被告不必真的打算接触原告。

> The intent for assault is satisfied by intent to cause either the apprehension or the contact itself. The defendant need not intend to carry out the contact.

:::example 骑车冲向同学
一名学生骑车径直冲向路边的同学，在最后一刻猛拐避开。他并不想撞人，只想吓唬对方（only to frighten him）。

分析：成立威吓。学生明知同学几乎必然以为自己马上要被撞到，这就是故意；是否真想撞、是否撞上，都不影响成立。
:::

#### 对即将发生的接触的合理预期 | Reasonable Apprehension of Imminent Contact

**预期**（apprehension）是指原告意识到接触马上就要发生。它包含两层要求。

第一，原告必须在行为发生的当时察觉（aware of the act）。原告熟睡、昏迷或者背对被告而毫无察觉的，不成立威吓；事后听说而感到后怕，也不算。

> Apprehension means awareness that a contact is about to occur. The plaintiff must be aware of the defendant's act at the time it takes place.

第二，原告合理地相信被告能够马上实施接触。判断的依据是原告当时的合理认识，不是事后查明的事实，所以被告只需有**表面上的能力**（apparent ability）。

> Apparent ability is enough. The question is what the plaintiff reasonably believed, not whether the defendant could in fact complete the contact.

:::example 空枪指人
被告用一支没有装子弹的手枪（an unloaded gun）指着原告。原告不知道枪是空的。

分析：成立威吓。原告有理由相信被告马上可以开枪。如果原告明知枪里没有子弹，而且子弹锁在楼下的柜子里、一时装不上，就不成立威吓。
:::

预期不等于**害怕**（fear）。原告确信自己马上会被碰到就够了，不必感到恐惧。身材魁梧的拳击手看见瘦弱的对方挥拳打来，心里并不害怕，仍然有预期。

> Apprehension is not fear. A plaintiff who expects the contact but is not frightened has still been assaulted.

#### 即时性 | Imminence

接触必须是**即将发生的**（imminent），中间没有明显的时间间隔。威胁在将来某个时候动手（a threat of future harm），不构成威吓。

> The threatened contact must be imminent. A threat of future harm is not an assault.

:::example 十分钟后赶人
老板对刚被解雇的员工说：“十分钟之内不走，我就叫保安把你扔出去。”另一案中，乙隔着马路空着手朝甲喊：“明天我到你家门口打断你的腿。”

分析：两案都不成立威吓。接触发生在将来，不满足即时性；况且只有言词，没有使接触显得迫在眉睫的动作。
:::

#### 言词与动作 | Words and Conduct

仅有言词（words alone）通常不构成威吓，必须配合使接触显得迫在眉睫的动作（overt act）或情境，如挥拳、举枪、逼近、堵住去路。

> Words alone are generally not enough. They must be accompanied by an overt act or circumstances that make the contact appear imminent.

言词也可以反过来消除动作造成的预期。被告的话如果清楚地表明他此刻不会动手，就不成立威吓。

> Words can negate an assault by making clear that no contact is about to occur.

:::example 按着刀柄说的话
被告一手按着刀柄，对原告说：“要不是警察就在旁边，我现在就砍了你。”

分析：不成立威吓。这句话否定了即时动手的可能，原告没有理由预期接触马上发生。这是 *Tuberville v. Savage* 的事实模型。
:::

**附条件的威胁**（conditional threat）则不同。被告举着凶器说“把钱交出来，否则我就动手”，他无权提出这个条件，原告面对的仍然是即将发生的接触，成立威吓。

> A conditional threat is an assault when the defendant has no privilege to impose the condition.

:::example 抡着扳手逼近
甲乙在停车场争吵。乙抡起扳手朝甲走了两步，两人相距不到一臂，随后乙把扳手扔在地上，没有碰到甲。

分析：成立威吓。动作加上距离，使甲有理由相信自己马上要挨打；不需要真的打中。
:::

#### 殴击与威吓的关系 | Battery and Assault Compared

两种侵权保护的利益不同，同一行为可以同时构成两者。原告可以就不同的损害分别获得赔偿，但同一损害不能重复获赔。

> The same act may be both an assault and a battery. The plaintiff may recover for each, but not twice for the same harm.

表：殴击与威吓的区别

| 比较项 | 殴击 Battery | 威吓 Assault |
|---|---|---|
| 保护的利益<br>interest protected | 身体不受有害或冒犯性接触 | 不受即将发生的接触的威胁 |
| 发生接触<br>contact | 要求 | 不要求 |
| 原告当时知情<br>awareness | 不要求，熟睡时被打也成立 | 要求，熟睡时受到威胁不成立 |
| 实际损害<br>actual damages | 不要求，可请求名义赔偿 | 不要求，可请求名义赔偿 |

:::example 棍打原告所骑的马
被告用棍子抽打原告正骑着的马。马没有受伤，但受惊后前蹄腾空，原告以为自己要摔下去，最后没有摔下，也没有受伤。原告以殴击、威吓和**侵害动产**（trespass to chattels）三个理由起诉。

分析：殴击和威吓成立，侵害动产不成立。马与骑手的身体紧密相连，打马就是接触原告的身体；马受惊使原告预期自己马上要摔下去。侵害动产要求动产受到实际损害或者原告丧失对它的使用（见 [[A.7]]），而马安然无恙。
:::

:::trap 睡梦中的威胁
室友半夜拿着冰锥站在原告床边，电话铃响后离开。原告一直熟睡，第二天听别人说起才知道，从此失眠。这不成立威吓，因为原告在行为发生时没有察觉，事后的恐惧不是对即将发生的接触的预期。同样的事实如果发生了接触，则成立殴击，因为殴击不要求原告当时知情。

> Assault requires awareness at the time of the act; battery does not. A plaintiff who learns of the threat only afterward has no claim for assault.
:::

```diagram
{
  "type": "timeline",
  "title": "冰锥案：原告何时知情",
  "events": [
    { "time": "半夜", "text": "室友持冰锥站在床边", "note": "原告熟睡，没有察觉 unaware" },
    { "time": "电话铃响", "text": "室友离开", "note": "没有发生接触 no contact", "tone": "muted" },
    { "time": "第二天", "text": "原告听说此事", "note": "事后的恐惧不算预期 apprehension，威吓不成立", "tone": "bad" }
  ]
}
```

:::trap 侵权法的威吓与刑法的攻击罪
刑法上的攻击罪（criminal assault）有两种形态：使人预期即将被接触，或者殴击未遂（attempted battery）。后一种不要求被害人察觉，所以室友持冰锥潜入的行为可能构成犯罪（见 [[criminal:C.8]]）。侵权法上的威吓没有“未遂”这一形态，原告没有察觉就不成立。

> Criminal assault includes attempted battery, which requires no awareness by the victim. The tort of assault has no attempt form.
:::

:::trap 与故意造成精神痛苦混淆
威吓不要求被告的行为“极端恶劣”（extreme and outrageous），也不要求原告遭受严重的精神痛苦（severe emotional distress），这两项是故意造成精神痛苦的要件（见 [[A.4]]）。反过来，针对将来的威胁或单纯的言语羞辱（mere insults）不构成威吓，但在足够极端时可能构成故意造成精神痛苦。

> Assault requires neither extreme and outrageous conduct nor severe emotional distress. Those are elements of intentional infliction of emotional distress.
:::
