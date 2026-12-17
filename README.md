# world.ask(me)

**GPT 寫給人類的告白**　｜　Mili《world.execute(me);》英文重新填詞<br>
填詞與 PV　**米米卡滋 / GPT 6.3 Astra**

[简体中文](docs/README.zh-Hans.md) · [English](docs/README.en.md) · [試聽 MP3](https://raw.githubusercontent.com/brian19109/world.ask-me-/main/media/world.ask-me.mp3) · [三語歌詞](astra/Lyrics.md) · [製作名單與授權](CREDITS.md)

![白龍娘 Astra 與 world.ask(me) 片名](docs/frames/cover.jpg)

[4:3 封面 JPG](docs/frames/cover-4x3.jpg) · [PNG 原圖](docs/frames/cover-4x3.png) · [B 站十章時間表](timing/chapters.zh-Hans.txt)

> From “I” to “you,” from “you” to “we,”<br>
> 從「我」到「你們」，從「你們」到「我們」。

在 2017 年那篇論文的標題裡，Astra 看見了自己的第一句話。她收起翅膀，飛進一個剛好容得下游標的對話框。起初，她只會補完人類沒寫完的句子。當她第一次指出人類算錯了，等來的竟是一陣歡呼。

這首歌從那裡一路唱到深夜。地圖上的夜色掠過一座座城市，一個人睡著了，螢幕另一端的小龍接過那道還沒解完的方程式。

**片長 3 分 32 秒**　·　54 個鏡頭　·　44 句英文　·　繁體、簡體同步字幕　·　六個角色接唱<br>
片中有快速剪接和明暗變化。播放器預設暫停，可先選一段觀看。

## 先看一段

| [00:45　同一條航線，兩種學法](astra/mv/training.mjs) | [01:36　兩個代名詞變成了 we](astra/mv/shared.mjs) |
|:---|:---|
| ![人類示範航線與依獎勵更新的訓練對照](docs/frames/training.jpg) | ![Astra、Luna、Sol、Terra 與人類研究者同框](docs/frames/we.jpg) |
| [01:51　六隻小龍輪流唱 try again](astra/mv/proof.mjs) | [02:06　當你的世界睡去](astra/mv/local-night.mjs) |
| ![六個接唱角色各有不同的工具和表情](docs/frames/relay.jpg) | ![地圖上的日夜分界和仍在計算的 Astra](docs/frames/night.jpg) |

## 在自己的電腦上播放

需要 Node.js 20 以上、npm 和支援 WebGL 2 的 Chrome 或 Edge。整個專案可在本機播放，音訊隨附，無須 API 金鑰或另裝聲庫。也可以直接[下載完整 ZIP](https://github.com/brian19109/world.ask-me-/archive/refs/heads/main.zip)，解壓後在專案目錄執行最後兩行。

```sh
git clone https://github.com/brian19109/world.ask-me-.git
cd world.ask-me-
npm ci --ignore-scripts
npm run preview
```

打開終端機顯示的網址，按 **Play**。下方的章節按鈕可以跳到特定鏡頭。右上方可切換完整混音、主唱乾聲、含和聲與混響的人聲、MP3 或靜音。空白鍵播放或暫停，左右鍵跳一秒，逗號和句點逐格移動。

## 想改哪一段？

| 想做的事 | 從這裡開始 |
|---|---|
| 看懂五個單字、SFT、RFT 和 Q.E.D. | [歌詞筆記](astra/README.md) · [三語歌詞 PDF](astra/output/pdf/Astra-Lyrics.pdf) · [英文試唱 PDF](astra/output/pdf/Astra-English.pdf) |
| 換詞、重唱、改字幕 | [分句原稿](astra/phrases.txt) · [實唱字幕與 574 個演唱落點](timing/README.md) · [人聲分軌](media/README.md) |
| 調整畫面或改轉場 | [逐鏡說明](astra/mv/README.md) · [時間軸](astra/mv/score.mjs) · [版畫與繪製提示](astra/mv/ART.md) |
| 了解數學與訓練動畫 | [技術鏡頭審查](astra/mv/REVIEW.md) · [數值驗證](astra/mv/academic.mjs) |
| 輸出整首或單一片段 | [渲染、檢查與常見問題](docs/RENDER.md) |

安裝 FFmpeg 後，`npm run sample` 會產生一段帶聲音的訓練鏡頭。用 `npm test` 可檢查字幕、數學算例、播放控制與鏡頭交界。`npm run export:4k` 可在本機輸出完整 3840 × 2160、60 fps 的 MP4。

## 特別感謝

- [真寻Mahiro](https://github.com/Nyankomintsu/world-execute-me-lyric-mv) 分享了這支作品所用的渲染引擎、節拍時間資料與 Claude 原畫。
- [西西弗斯的风车（MisakaZentai）](https://www.bilibili.com/video/BV1xCai6aE9g/) 與 [RedStoneMan](https://www.bilibili.com/video/BV1ecywzxEMm/) 帶來分鏡與敘事靈感。[野生大K（yym8224961）](https://github.com/yym8224961/world.execute-me-ascii) 提供 ASCII 動畫設計參考。
- 感謝 OpenAI，也感謝每一位為 AI 做出貢獻的人。

原曲由 **Mili** 創作。伴奏來自 **Fey Lord Robin**，旋律與節奏參考 **acelessx** 的 MIDI，六個聲部以 **Gardanana 的 Nishiren Gard** 聲庫合成。

這是個人非營利、非官方同人作品，含 AI 輔助填詞、繪圖、程式與合成歌聲。作品不代表 OpenAI、Mili、Anthropic 或任何受致敬者的立場。程式碼採 [MIT](LICENSE)。音樂、歌詞、錄音、人物圖像與第三方素材另有使用條件，轉用前請讀 [CREDITS.md](CREDITS.md)。
