# one-app-100-looks：给编程智能体用的 100 个外观，每个都是一份 DESIGN.md

本中文版由编程智能体（coding agent）翻译，欢迎指正。

**你的应用界面很整洁，但它是不是和别人的长得一样？自己从 100 个外观里挑一个，编程智能体就会照着它给你的应用换上新外观。**

[English](README.md) | 简体中文 | [看全部 100 个外观](https://vanthienha199.github.io/one-app-100-looks/) | [不用安装就能试用](#不用安装就能试用)

<p>
<a href="https://github.com/vanthienha199/one-app-100-looks/tree/main/examples/dashboard"><picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="assets/dashboard-steps.png">
  <img src="assets/dashboard.webp" alt="同一个仪表盘的六个页面循环播放。原来的样子：紫色渐变和表情符号。第一步，用 unslop 清理之后：深色页面，柱状图变成收银小票。第二步，四个外观：木版画、渡轮时刻表、蓝图和翻页显示牌。">
</picture></a>
</p>

**给你的应用准备的 100 个外观，每个都是一份编程智能体能照着做的 DESIGN.md。** 每个外观都从一件真实物品或一种老式屏幕出发，比如渡轮时刻表、种子袋或图文电视的页面。它们画的都是同一个小小的待办应用，可以[在一个页面上全部看到](https://vanthienha199.github.io/one-app-100-looks/)。文件采用 [Google 的 DESIGN.md 格式](https://github.com/google-labs-code/design.md)：先把颜色、字体、间距和组件写成数据，再用平实的语言写出规则。

上面的图里是一个仪表盘，它分两步换上了新外观。

**第一步是 [unslop](https://github.com/heydamir/unslop)，这是另一位作者 Damir Sokolovsky 的另一个项目。** 如果你的页面一看就是 AI 做的，先用它。它会清理页面，再为页面找到一个自己的点子：在这个例子里，一周七天变成了七张收银小票。

**第二步才是本仓库，而且是可选的。** 如果你想自己挑外观，它就适合你。每个外观都自带颜色和字体。当时的请求原文如下，另外三个外观只是换了名字：

> This dashboard is clean now, but it has no character. Restyle it with the woodblock look.

意思是：这个仪表盘现在很整洁，但没有个性，请用 woodblock 外观重新设计它的样式。

四个页面都检查了五项：

1. 对比度：文字至少 4.5:1，大号文字至少 3:1。
2. 尺寸：每个按钮、链接和输入框至少 24×24 像素。
3. 手机：390 像素宽时，页面不会横向滚动。
4. 键盘：按 Tab 键时，每个控件都会显示焦点框。
5. 内容不变：58 个单词和数字不多也不少，脚本没有改动。

<sub>有一处例外：在手机宽度下，木纹里有几个像素的对比度是 4.4:1。这些页面由编程智能体（Claude Code，Opus 模型）根据一份更长的说明制作，看过截图后又做了修改。两位 AI 评委都认为第二天还能认出每一个外观，但如果每天都要看数字，四组里有三组他们更愿意用没有换外观的页面。全部记录在 [examples/dashboard](examples/dashboard)（英文）。</sub>

如果它对你有用，点一个 star 可以帮助别人找到它。

## 不用安装就能试用

在你的应用所在的文件夹里打开编程智能体，粘贴下面这段话。它会挑出三个合适的外观，在你选定之前什么都不会改。点方框角上的按钮可以复制全文。

```text
Read https://raw.githubusercontent.com/vanthienha199/one-app-100-looks/main/plugins/100-looks/skills/100-looks/INDEX.md,
a list of looks for apps.
Pick the three that fit this app best and show me each in one line,
with the address of its page: https://vanthienha199.github.io/one-app-100-looks/looks/<name>/.
Change nothing until I choose one.
Then download
https://raw.githubusercontent.com/vanthienha199/one-app-100-looks/main/looks/<name>/DESIGN.md
into this project as DESIGN.md. If a DESIGN.md is already there, ask me first.
Read the whole file, then restyle this app with it. Change how it looks, not what it does.
Keep every word and number visible, also on a phone. Add no words, no numbers and no scripts.
Then open it in a browser at 390 and 1200 pixels, press a few things and fix what looks wrong.
```

这段英文的意思是：先读一份外观清单，挑出最适合这个应用的三个，每个用一行介绍，并附上它的页面地址；在我选定之前什么都不要改。然后把选定外观的 DESIGN.md 下载到项目里，如果已经有一份，先问我。通读整个文件，再照着它重做应用的样式。只改外观，不改功能；每一个文字和数字都要看得见，在手机上也一样；不添加文字、数字或脚本。最后在浏览器里用 390 和 1200 像素的宽度打开它，按几个地方，把看起来不对的修好。想让它用中文回答，可以在末尾加一句“请用中文回答。”

2027 年 1 月 1 日，这段提示词在还没有最后一行的时候，在 Claude Code 里用三个页面试了五次。五次的结果里，文字一个没少也一个没多，脚本没有改动，手机宽度下也没有横向滚动。其中两次有小毛病：一次是标题“Ticket”在单词中间断开了，另一次是有一行字碰到了深色的横条。最后一行就是因此加上的。

外观页面上的按钮会复制一段较短的提示词，最后一行是一样的。**如果智能体问能不能打开浏览器，请同意。**这段较短的提示词一共试了 13 次：有五次智能体能看到自己做的页面，这五个页面都没有这样的毛病；另外八次它打不开浏览器，其中两个页面有一眼就能看出的毛病。所以请自己也看一眼结果，在手机上也看一看。

[![同一个 React 应用的四个版本：原来的样子、果酱罐、车站翻页显示牌和金星表](examples/habit-tracker/habit-tracker.jpg)](examples/habit-tracker)

图片是这个 React 应用在其中三次运行之前和之后的样子。[四个版本都可以直接使用，也可以看改了什么](examples/habit-tracker)（英文）。

## 作为 skill 安装

在 Claude Code 里：

    /plugin marketplace add vanthienha199/one-app-100-looks
    /plugin install 100-looks@one-app-100-looks

其他能读取 skill 的编程智能体：

    npx skills add vanthienha199/one-app-100-looks

然后用你自己的话提要求，例如“用 seed-packet 外观重做这个页面的样式”，或者“这个应用看起来很普通，给它一个适合面包店的外观”。这个 skill 还会检查上面的五项，没有通过的就修，最多三轮。

[![前后对比：一个列出面包店订单的朴素 HTML 页面，以及同一个页面变成用红白棉线系好的蛋糕盒](assets/skill-demo.png)](examples/bakery)

2027 年 1 月 1 日，这个 skill 在同一个页面上试了三次，页面是一家自行车店的维修单：

- Claude Code 2.1.358，模型 claude-sonnet-5-6：两次，外观是 luggage-tag 和 carbon-copy
- Codex 0.160.1，模型 gpt-6.1-terra：一次，外观是 time-card

三个页面都通过了五项检查，每次运行后都在浏览器里测量过。在这之前，用 skill 的早期草稿试过三次，都没有通过，哪里出了错写在 [examples/bike-shop](examples/bike-shop)（英文）里。没有试过其他智能体。上面的图片来自更早的一次运行，见 [examples/bakery](examples/bakery)（英文）。

## 看全部 100 个外观

[打开在线展示墙](https://vanthienha199.github.io/one-app-100-looks/)，点任意一格，就能以完整大小看到这个外观，还有它的名字、一个复制提示词的按钮，以及它的 DESIGN.md。点下面的图也会打开展示墙。

[![待办应用的 100 个外观，每个都是一张带名字的小截图](assets/wall.jpg)](https://vanthienha199.github.io/one-app-100-looks/)

同一个应用动起来的样子：

[![同一个待办应用不断更换外观：一卷门票、航空信封、历书的一页、面包店的盒子，等等](assets/looks.webp)](https://vanthienha199.github.io/one-app-100-looks/)

短片长 25 秒。开头的机器人只是片头。之后待办应用不断更换外观，最后用一句请求让一个列着面包店订单的页面换上了新外观。

https://github.com/user-attachments/assets/0e02d1d1-515b-4486-be28-f727dc832cc6

## 常见问题

**这些外观测试过吗，还是随便挑的？** 不是随便挑的，也没有找用户测试过。每个外观都从一件真实物品或一种老式屏幕出发，而且必须改变布局、字体和间距。编程智能体在同一个应用上画出了它们。脚本会用两种尺寸打开每个外观，只要出现横向滚动、文字看不见或控件太小，就判为不合格。页面上的对比度和焦点框是用眼睛检查的。没有一个是照抄公司网站的。

**它能代替设计师吗？** 不能。它能把一个朴素的页面带到一个像样的起点。什么适合一个品牌，仍然要由设计师来判断。

## 添加一个外观

挑一件 `looks/` 里还没有的真实物品，读一遍 [CONTRACT.md](CONTRACT.md)（英文），写两个文件：`looks/<name>/look.css` 和 `looks/<name>/DESIGN.md`。剩下的交给两行命令，需要先装好 Node 和 Google Chrome：

    npm ci
    npm run look -- <name>

第二行会检查这个外观，并用平实的语言告诉你哪里不对。没有问题时，它会写好这个外观的页面、展示墙和展示墙的图片，以及 skill 里的副本，数一遍外观，并更新 README、文档和 skill 里的数字。设计外观的方法也可以用在你自己的应用上，见 [docs/how-a-look-is-made.md](docs/how-a-look-is-made.md)（英文）。如果你想向别人介绍这个项目，[docs/share.md](docs/share.md)（英文）里有可以直接用的图片和事实。

## 许可证

MIT，见 [LICENSE](LICENSE)。

`examples/dashboard` 里的页面，以及用它们做成的两张图片 `assets/dashboard.webp` 和 `assets/dashboard-steps.png`，不适用 MIT。它们来自 Damir Sokolovsky 的 unslop 示例页面，采用 CC BY 4.0 许可，见 [examples/dashboard/LICENSE.md](examples/dashboard/LICENSE.md)。
