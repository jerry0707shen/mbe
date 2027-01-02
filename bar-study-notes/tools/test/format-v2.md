---
subject: torts
chapter: A
part: 1
---

# A 格式 v2 的测试 | Format v2 Test

:::intro
__用途__：这份文件只给 tools/test/format-v2.mjs 用，不进入全书。开头的小标题（run-in head）的各种写法、小标题的编号和英文句的位置各写一遍，正确的和错误的都有；每一行应当得到什么结果，写在那个脚本里。
:::

#### 章首的第一个知识点 | First Topic before Any Section

章标题之后、第一节之前的小标题自成一组，从 1 编起。

#### 章首的第二个知识点 | Second Topic before Any Section

这一个是 2。

## A.1 正确的写法 | Valid Run-in Heads

:::rule
__规则__：一对双下划线标出列表项或段落开头的小标题，后面紧跟句号或冒号，中间可以有一个括号注释。

> A run-in head is marked with a pair of double underscores at the start of a list item or a paragraph.
:::

```diagram
{ "type": "elements", "title": "小标题的写法 run-in head", "op": "+",
  "items": [ { "text": "位置 position", "note": "列表项或段落的开头" }, { "text": "标点 punctuation", "note": "句号或冒号" } ] }
```

#### 列表项 | List Items

- __车主__。任何人经车主明示或默示的许可开车时有过失的，车主负责。
- __驾照申请的签署人__。在未成年人的驾照申请上签字的父母或监护人负连带责任。
- __**善意买受人**__（bona fide purchaser）。支付了对价、又不知道在先权益的买受人。
- __`FRE 403` 的权衡__：证明价值被不公平偏见的危险明显超过时，法院可以排除证据。
- __==21 天==的答辩期__：从送达传票和起诉状之日起算。
- __res ipsa loquitur and its elements__：纯英文的小标题最多 40 个字符。
- __在未成年人的驾照申请上签字的父母或监护人__：有中文的小标题最多 20 个字符，这一条刚好 20 个。

引注、条文号和括号的几种写法：

- __`two__marks` 的引注__：引注里的下划线不算标记，小标题到引注后面的那一对下划线为止。
- __**`FRE 404`**__。整个加粗的小标题里可以只有一个引注。
- __`FRE 801(d)(2)`__：引注以括号结尾，不算括号注释。
- __Rule 12(b)(6)__：条文号末尾的括号不是括号注释。
- __间接（旁系）禁反言__：括号在小标题的中间，不在末尾。
- __a plaintiff’s case under § 1983__：带撇号和分节号的纯英文小标题，31 个字符。

1. __第一步__：先看行为人本人是否构成侵权。
2. __第二步__（step two）：再看行为人与被告的关系。
   - __雇员__。看行为是否在受雇范围内。
   - __独立承揽人__。看是否落入例外。

#### 段落和提示框 | Paragraphs and Boxes

__举证责任__：由主张适用例外的一方承担。

:::note 提示框里的写法
__适用范围__（scope）：提示框里的段落和列表项也可以用小标题开头。

- __多数规则__。多数州这样处理。
- __少数规则__。少数州的做法相反。
:::

:::example 借车
甲把车借给乙，乙开车时因过失撞伤了丙。

分析：甲作为车主负责，数额以法定限额为上限。
:::

#### 不算标记的下划线 | Underscores That Are Not Marks

引注里的下划线原样保留，例如 `snake__case` 不是小标题的标记。

### A.1(a) 小节里重新编号 | Numbering Restarts in a Subsection

:::rule
小节之下的小标题重新从 1 编号。

> Topic numbers restart under every section and every subsection.
:::

```diagram
{ "type": "elements", "title": "编号的分组 numbering groups", "op": "或",
  "items": [ { "text": "节 section" }, { "text": "小节 subsection" } ] }
```

#### 小节的第一个知识点 | First Topic of the Subsection

这一个是 1。

#### 小节的第二个知识点 | Second Topic of the Subsection

这一个是 2。

### A.1(b) 下一个小节 | The Next Subsection

:::rule
下一个小节也重新编号。

> The numbers restart again under the next subsection.
:::

```diagram
{ "type": "elements", "title": "下一个小节的编号 next group", "op": "+",
  "items": [ { "text": "重新开始 restart" }, { "text": "从 1 编起 from one" } ] }
```

#### 又是第一个 | First Again

这一个又是 1。

## A.2 错误的写法 | Invalid Run-in Heads

:::rule
下面每一处都应当报错；同一个列表里有的项有小标题、有的没有时只提示。

> Each line below is an error, except the mixed lists, which only draw a warning.
:::

#### 位置不对 | Wrong Position

任何人经__车主甲__许可开车时有过失的，车主负责。

- 在驾照申请上签字的是__监护人甲__。

:::example 分析后面不算开头
事实写在前面。

分析：__结论甲__：车主负责。
:::

:::note __框标题甲__里的标记
提示框的标题里不能用，表格的单元格里也不能用。

| 责任人 | 依据 |
|---|---|
| __单元格甲__。 | 成文法 |
:::

表：__表题甲__里的标记

| 责任人 owner | 依据 basis |
|---|---|
| 车主 | 成文法 |

```diagram
{ "type": "elements", "title": "带__图题甲__的图 figure", "op": "+",
  "items": [ { "text": "甲 first" }, { "text": "乙 second" } ] }
```

#### __标题甲__里的标记 | Mark in a Heading

#### 英文名里的标记 | Mark in the __English__ Name

> An English line with __marks__ in it is wrong twice over under the new rule.

#### 没有配对 | Unpaired Marks

__车主乙。只有开头的一对下划线。

- __签署人乙_。结尾少了一个下划线。
- ____。两对下划线之间是空的。
- ___车主壬___。两边各多了一个下划线。
- ___车主癸__。开头多了一个下划线。
- __车主子___。结尾多了一个下划线。

#### 后面的标点不对 | Wrong Follower

__车主丙__，后面是逗号。

- __车主丁__后面直接接正文。
- __善意买受人丙__（bona fide purchaser）是指支付了对价的买受人。
- __车主戊__ 。下划线和句号之间有空格。
- __车主己__:后面是半角冒号。
- __车主庚__（owner）（bailor）：中间有两个括号注释。
- __车主辛__(owner)。括号是半角的。
- __车主寅__（）。括号注释是空的。
- __车主卯__（　）：括号里只有一个全角空格。

#### 内容不合规定 | Content of the Head

- __车主。签署人__：里面有句号。
- __车主；签署人__：里面有分号。
- __见 [[A.1]] 的车主__：里面有交叉引用。
- __**善意**买受人丁__：只加粗了一部分。
- __*Erie* 规则__：里面有斜体。
- __在未成年人的驾照申请上签字的父母或者监护人__：有中文的小标题超过 20 个字符。
- __the doctrine of res ipsa loquitur and its elements__：纯英文的小标题超过 40 个字符。
- __ __：里面只有空格。

两端的空格、写在标记里面的括号注释、不算英文的字符：

- __ 车主辰 __：两端有空格。
- __ 举证责任丙__：开头有空格。
- __车主巳 __：结尾有空格。
- __** 车主午 **__：加粗里面的两端有空格。
- __车主（owner）__。括号注释写在了标记里面。
- __善意买受人（BFP）__：缩写的括号注释也一样。
- __车主(lessor)__。半角括号的注释也一样。
- __**车主（bailor）**__。加粗里面的括号注释也一样。
- __ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ__：全角字母不算英文，上限是 20 个字符。
- __あいうえおかきくけこさしすせそたちつてとなにぬねの__：假名也不算英文。

#### 换行 | Line Break inside the Head

- __跨行的
  列表项小标题__：小标题中间换了行。

__跨行的
段落小标题__：小标题中间换了行。

__并段甲__：这一段的后面没有空行。
__并段乙__：这一行以小标题开头，却接在上一段的后面。

#### 同一个列表里有的有、有的没有 | Mixed Lists

- __混用甲__：这一项有小标题。
- 这一项没有小标题。
- __混用丙__：这一项有小标题。

只有一项的列表不提示：

- __只有一项__：这个列表只有这一项。

各层分别看。外层两项都没有小标题，不提示；内层第一个列表两项都有，也不提示；内层第二个列表一项有、一项没有，提示：

- 外层的第一项。
  - __内层甲__：这个内层列表的两项都有小标题。
  - __内层乙__：这个内层列表的两项都有小标题。
- 外层的第二项。
  - __内层丙__：这个内层列表只有这一项有小标题。
  - 这一项没有。

## A.3 英文句的位置 | Where English Sentences Go

:::rule
英文句只留在规则框里。

> English sentences stay in the rule boxes and nowhere else.
:::

#### 没有英文名的小标题

术语的英文写在中文后面的括号里，例如替代责任（vicarious liability）。

> An English sentence in the text is an error under the new rule.

:::trap 易错点里的英文句
易错点里也不留单独成段的英文句。

> An English sentence in a trap box is an error under the new rule.
:::

:::trap 没有英文的易错点
旧规范要求易错点里有英文，新规范不要求。
:::

:::ca 没有英文句的加州框
旧规范要求加州框以英文句结尾，新规范不要求。
:::

:::ca 加州框里的英文句
加州框里也不留。

> An English sentence in a California box is an error under the new rule.
:::

:::note 注里的英文句
注里也不留。

> An English sentence in a note is an error under the new rule.
:::

:::example 例题里的英文句
例题里也不留。

> An English sentence in an example is an error under the new rule.

分析：删除这一行。
:::

#### 紧跟标题的英文句 | English Right after a Heading

> Under the old rule an English sentence may not follow a heading directly.

> Under the old rule two English sentences may not follow each other either.

表：没有英文的表

| 责任人 | 依据 |
|---|---|
| 车主 | 成文法 |

```diagram
{ "type": "elements", "title": "没有英文的图", "op": "+",
  "items": [ { "text": "甲" }, { "text": "乙" } ] }
```

### A.3(a) 没有规则框的小节 | A Subsection without a Rule Box

小节标题后面没有规则框。

### A.3(b) 规则框里没有英文的小节 | A Rule Box without English

:::rule
规则框里只有中文。
:::

### A.3(c) 规则框里的英文太短 | An English Rule That Is Too Short

:::rule
英文规则句要是一个完整的句子。

> Too short.
:::

### A.3(d) 规则框里的英文夹着中文标点 | An English Rule with Chinese Punctuation

:::rule
英文规则句里不夹中文和中文标点。

> The English rule must be written in English，without any Chinese punctuation in it.
:::
