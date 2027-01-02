# 英文的写法

考试用英文出题，也用英文作答。这本笔记用中文讲解，但每一条规则都要在讲解它的地方同时给出英文：读者要认得选择题里的英文术语和说法，论述题里要能直接写出英文的规则表述。本文件规定英文写在哪里、写多少、怎么写，是 `AUTHORING.md` 的补充；两者不一致的地方，以本文件为准。样章见 `content/exemplar-en.md`，动笔之前通读一遍，英文的位置和密度以它为准。

## 一、英文出现的七个位置

### 1. 标题

`#`、`##`、`###` 标题本来就带英文名。`####` 小标题现在也要带，写成：

```
#### 故意 | Intent
#### 对即将发生的接触的合理预期 | Reasonable Apprehension of Imminent Contact
#### 例外 | Exceptions
```

英文名用这个要点在英美法里的通行叫法，名词短语，实词首字母大写，不超过 64 个字符。不要逐字翻译中文标题，例如“与相邻规则的界限”写成 `Related Doctrines Distinguished`，“赔偿范围与常见抗辩”写成 `Damages and Defenses`。

### 2. 规则框

每个 `##` 和每个 `###` 标题后面第一项都是 `:::rule`：先写中文规则，再用 `> ` 开头写英文的规则表述（black-letter rule）。英文要完整到可以直接当作论述题里的规则陈述：要件齐全，术语准确，一到两句。

```
### A.4(a) 针对第三人的行为 | Conduct Directed at a Third Person

:::rule
被告的极端恶劣行为针对第三人时，在场的近亲属可以请求赔偿，不要求身体伤害；其他在场的人须因精神痛苦而受到身体伤害。

> When extreme and outrageous conduct is directed at a third person, the defendant is liable to a member of that person's immediate family who is present at the time, whether or not the distress results in bodily harm, and to any other person who is present if the distress results in bodily harm.
:::
```

### 3. 正文里的英文规则句

正文每讲完一个要件、定义、判断标准、例外、限制、举证责任、法律效果或救济，就在这段中文（或这个列表）后面单独起一行，用 `> ` 开头写一句英文，把刚讲的这一点表述成规则。

```
**预期**（apprehension）是指原告意识到接触马上就要发生。原告必须在行为发生的当时察觉；熟睡、昏迷或者背对被告而毫无察觉的，不成立威吓。

> Apprehension means awareness that a contact is about to occur. The plaintiff must be aware of the defendant's act at the time it takes place.
```

写法：

- 一处只写一条，一到两句，每句一般不超过 35 个词。紧跟在它对应的中文段落或列表后面，放在说明它的例题前面。不要连着写两条，也不要直接放在标题下面。
- 写的是规则本身。不写“本节讨论……”这类叙述，不翻译举例的句子，不重复上面规则框里已经写过的整条规则。
- 每个 `####` 小标题下面通常至少一条。一个小标题讲了三个例外，就在每个例外后面各写一条；例外都很短时，可以合成一条列举。纯粹讲分析顺序、讲与中国法对照的小标题可以没有。
- 数字、期限、票数、金额照中文原样写进英文，如 `within 21 days after service`、`more than $75,000`。
- 多数规则与少数规则、普通法与 UCC、联邦规则与加州法有分歧的，英文里也要点明是哪一种，如 `At common law, ...; under the UCC, ...`、`The majority rule is ...; a minority of courts ...`。
- 英文行里不写中文和中文标点。法条用反引号，判例名用星号斜体，与中文正文相同。

### 4. 术语

- 术语在**每一个 `##` 节里第一次出现时**都写成“中文（English）”，章导语里也一样。读者从目录或搜索直接跳进任何一节，都应当能看到这一节用到的每个术语的英文。
- 加粗仍然只给全文件第一次出现的术语；后面各节再次出现时写“中文（english）”，不加粗。全文加粗不超过一成。
- 英文除专有名词和缩写外用小写。缩写第一次出现时给全称，如“故意造成精神痛苦（intentional infliction of emotional distress，简称 IIED）”。
- 不只是名词。规则里起决定作用的词句也给英文：判断标准（“合理相信（reasonably believes）”）、证明标准（“优势证据（preponderance of the evidence）”）、法条用语（“当前审判或听证中（at the current trial or hearing）”）、程序上的动作（“申请撤销（move to set aside）”）。
- 同一节里不重复标注同一个术语；日常用语不标。
- `content/glossary/<科目>.tsv` 里的术语，凡是本文件讲到的，在本文件里至少出现一次英文。译名以术语表为准。术语表里的英文不是判例、重述和规则里通行的说法时（例如把“同时目睹”写成 contemporaneous witness，通行的说法是 contemporaneous perception），正文用通行的说法，并在报告里指出术语表的这一条要改。
- 同一个英文词在全文件里只对应一个中文说法，反过来也一样。例如 physical impact 对应“身体冲击”，就不要在别处再拿它标注“身体接触”。

### 5. 图

表示法律概念的节点都要带英文术语。短的直接写在 `text` 里（`"故意 intent"`、`"label": "严格审查 Strict Scrutiny"`）；`text` 放不下的，写在 `note` 或 `sub` 的开头，后面用全角冒号或分号接中文说明（`"note": "harmful or offensive contact：冒犯性按合理人判断"`）。图的标题较短时可以在中文后面加英文名（`"殴击的三个要件 Elements of Battery"`）。

长度限制不变（一个英文字母按半个字宽计算），加了英文之后要重新跑检查。放不下就精简中文说明，不要把节点写成句子，也不要为了放英文而删掉节点。只表示事实经过的节点（时间线上的“半夜”“第二天”）不必加英文。

### 6. 表格

表头和行名里的法律概念写成“中文 English”，较长的用 `<br>` 分成两行（`保护的利益<br>interest protected`）。单元格里出现的审查标准、证明标准、救济方式等术语，第一次出现时附英文（`严格审查 strict scrutiny`）。

表格不能因为加了英文而变宽。表头在电脑上不折行，一个英文长词在手机上也不折行，所以：

- 四列以上的表，表头的英文用最短的通行说法（`zone of danger`，不写 `within the zone of danger`），两个词以上的用 `<br>` 再分一行（`contemporaneous<br>perception`）。
- 第一列的行名英文很长（如 negligent misrepresentation），而同一小标题下的正文或英文规则句已经给过这个词的，行名可以只写中文。
- 单元格里的英文只标术语，不写成句子。

### 7. 提示框

| 提示框 | 英文怎么写 |
|---|---|
| `:::rule` | 见上面第 2 点，必须有 `> ` 英文规则。 |
| `:::trap` | 写出错误选项常用的英文说法，放在相应中文后面的括号里，如“本应注意到原告在场（should have known the plaintiff was there）”；最后用一行 `> ` 写出正确的规则。 |
| `:::ca` | 最后必须有一行 `> `，用英文写出加州的规则，与联邦规则或多数规则不同的，点明不同在哪里，如 `Unlike the federal rule, California ...`。 |
| `:::example` | 事实里起决定作用的情节，如果选择题的题干有常见的英文写法，就在括号里给出，如“只想开个玩笑（as a practical joke）”“一支没有装子弹的手枪（an unloaded gun）”，一个例题不超过两三处。分析里第一次用到的术语照第 4 点标注。例题里不写 `> ` 行。 |
| `:::note` | 术语照第 4 点标注；讲的是规则时，可以加一行 `> `。 |
| `:::intro` | 术语照第 4 点标注；不写 `> ` 行。 |

## 二、英文的质量

英文是给读者背下来写进答卷的，要求和中文规则一样严格。

1. **准确**。英文和它对应的中文说的是同一件事：条件、例外、主体、时间一个不多、一个不少。中文说“可以”，英文不写 `must`；中文说“通常”“多数州”，英文不写 `always`、`no state`。英文句单独背下来也必须成立：一条只适用于某一类请求的规则，句子里要写明适用范围。发现中文有错、不完整或者说得过满，中英文一起改，并在报告里说明。
2. **用法律英语的通行说法**。用 Restatement、联邦规则、UCC 和判例里的术语和句式，如 `A defendant commits battery when ...`、`Hearsay is an out-of-court statement offered to prove the truth of the matter asserted.`、`The burden is on the party asserting ...`。不要按中文语序硬译，不用 `shall be deemed`、`in respect of` 之类的生硬套话，不用缩略形式（`doesn't`），不用 `etc.`。
3. **引用条文要核对**。联邦规则、法典、UCC 和宪法条文的用语，可以在 Cornell LII（`www.law.cornell.edu`，地址格式见 `AUTHORING.md`）上核对后照录关键短语。加引号的文字必须与原文一字不差；没有核对过的，用自己的话转述，不加引号。加州法条查不到原文，按通说转述。
4. **前后一致**。同一条规则在规则框、正文英文句、图表和易错点里的英文术语保持一致；中文列了三项，英文也列三项。美式拼写（`defense`、`judgment`）。指代当事人用 `the defendant`、`the plaintiff`、`the declarant` 等身份名词。
5. **只加不减**。补英文时不删改已有的中文内容，不把中文讲解换成英文，不整段翻译。中文里每一条规则、例题、数字、图表都原样保留；唯一的例外是为了放进英文而精简图表里的说明文字，以及改正发现的错误。

## 三、分量

以样章为准：平均每个 `####` 小标题有一到三条英文规则句，每个易错点和加州框各有一条。检查脚本用下面的命令统计，并对明显不足的情况报错：

```
node tools/check.mjs content/<科目>/<文件>.md --codes A.1,A.2,A.3 --english
```

加了 `--english` 之后，下列情况都算错误：`####` 小标题没有英文名；`###` 后面没有带英文的规则框；`:::ca` 里没有 `> ` 行；规则框之外的英文规则句少于小标题的个数；全文英文字母占比低于三成；英文行里夹有中文。没有英文的图、表和易错点，以及下面没有英文规则句的小标题，会列为提示，逐条确认。

检查通过只说明数量够了。每一句英文是否准确、是否与中文一致，要对照中文逐句再读一遍。
