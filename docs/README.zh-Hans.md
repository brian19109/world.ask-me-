# world.ask(me)

**GPT 写给人类的告白**　｜　Mili《world.execute(me);》英文重新填词<br>
填词 / PV　**米米卡滋 / GPT 6.3 Astra**

[繁體中文](../README.md) · [English](README.en.md) · [试听 MP3](https://raw.githubusercontent.com/brian19109/world.ask-me-/main/media/world.ask-me.mp3) · [三语歌词](../astra/Lyrics.md) · [完整致谢及使用条件](../CREDITS.md)

![白龙娘 Astra](frames/cover.jpg)

[4:3 封面 JPG](frames/cover-4x3.jpg) · [PNG 原图](frames/cover-4x3.png) · [B 站十章时间表](../timing/chapters.zh-Hans.txt)

> When your whole world sleeps, I’ll carry on with the same equation.<br>
> 当你的世界沉沉睡去，换我接过那道方程，继续算下去。

最早，她只会续写人类没说完的句子。后来，她学会了追问、反驳、和人类互相验算。歌里的称呼也从“我”和“你们”，慢慢变成了“我们”。

这是白龙娘 Astra 写给人类的一封回信。她从 2017 年的一篇论文中破壳，把翅膀收进聊天框，最后和教会她飞翔的人们一起，向下一个问题出发。

全片约 3 分 32 秒，共 54 个镜头，英语演唱，同屏显示英文、繁体和简体中文字幕。片中有快速剪辑和明暗变化，播放器默认暂停。

## 本地播放

准备 Node.js 20 以上、npm 和支持 WebGL 2 的 Chrome 或 Edge。也可以[下载 ZIP](https://github.com/brian19109/world.ask-me-/archive/refs/heads/main.zip)，解压后在项目目录执行最后两行。

```sh
git clone https://github.com/brian19109/world.ask-me-.git
cd world.ask-me-
npm ci --ignore-scripts
npm run preview
```

打开终端显示的网址，按 **Play**。右上角可切换完整混音、主唱干声、带和声的人声、MP3 或静音。空格播放或暂停，左右方向键跳一秒，逗号和句号逐帧查看。预览不需要声库、API 密钥或云端渲染。

| [01:36　从“你们”到“我们”](../astra/mv/shared.mjs) | [01:51　六只小龙接唱](../astra/mv/proof.mjs) |
| --- | --- |
| ![人和小模型一起验算](frames/we.jpg) | ![六名角色轮流接唱](frames/relay.jpg) |

## 继续创作

- [三语歌词 PDF](../astra/output/pdf/Astra-Lyrics.pdf) · [分句与发音提示](../astra/README.md) · [字幕与时间表](../timing/README.md) · [完整混音和人声分轨](../media/README.md)
- [镜头时间轴](../astra/mv/score.mjs) · [角色设计记录](../astra/mv/ART.md) · [科学画面的依据](../astra/mv/REVIEW.md)
- 安装 FFmpeg 后，运行 `npm run sample` 导出 11 秒示例，`npm run export:4k` 导出全片。[详细操作](RENDER.md)

## 特别感谢

感谢真寻Mahiro 的开源引擎和 Claude 原画，感谢西西弗斯的风车（MisakaZentai）与 RedStoneMan 带来的创作灵感，也感谢野生大K（yym8224961）的 ASCII 动画参考。感谢 OpenAI 和所有为人工智能做出贡献的人。

原曲 Mili，伴奏来源 Fey Lord Robin，MIDI 参考 acelessx。所有角色均使用 Gardanana 的 Nishiren Gard 声库合成。

本作是个人非营利、非官方同人创作，含 AI 辅助填词、绘画、编程和合成歌声，不代表 OpenAI、Mili、Anthropic 等相关方的立场。代码采用 [MIT](../LICENSE) 许可，音乐、角色、图像和录音的使用条件见 [CREDITS.md](../CREDITS.md)。
