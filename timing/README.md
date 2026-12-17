# 成片字幕與演唱時間 · Timing

[回首頁](../README.md) · [音軌](../media/README.md) · [換詞與對時](../docs/RENDER.md)

這裡的零點是完整混音的第一個取樣。三行字幕以演唱時序切換，各行可在第一個子音前預先出現。影片已內嵌三行字幕，若替其他版本掛上字幕，可從下表選一份。

| 檔案 | 內容 |
| --- | --- |
| [三行 SRT](world.ask%28me%29.srt) | 44 句，英文、繁體中文、简体中文 |
| [English](world.ask%28me%29.en.srt) · [繁體中文](world.ask%28me%29.zh-Hant.srt) · [简体中文](world.ask%28me%29.zh-Hans.srt) | 三份單語 SRT，使用相同的起訖時間 |
| [英文 LRC](world.ask%28me%29.lrc) | 逐句顯示英文，播放器若自動配對檔名，可複製後改為與音檔同名 |
| [Vocal cues.csv](Vocal%20cues.csv) | 128 個分句，含聲部、起音、收音、演唱落點數 |
| [Vocal timing.csv](Vocal%20timing.csv) | 574 個演唱落點，含子音提示與母音位置 |
| [words.json](../astra/mv/words.json) | 動畫使用的 413 個英文詞、三語字幕與段落資料 |
| [bands.json](../astra/mv/bands.json) | 每秒 60 格的能量與頻帶、節拍及瞬態資料 |

上傳用的[簡體中文十章時間表](chapters.zh-Hans.txt)從 00:00 起算。這份時間表合併了相近的段落，最短一章為 14 秒。片中 02:57 的飛機與 03:01 的星圖同屬「从双翼到星空」。內部繪製仍使用原有的 54 個鏡頭。

CSV 的 `line` 為句子編號，`cue` 為分句編號，兩者從 1 起算。`onset_s` 是開始發音的秒數，`vowel_s` 是母音進拍時間，`release_s` 是這個音結束的時間。這些欄位記錄聲音合成的設定。連唱時相鄰子音和前一個音的尾巴可能交疊。

歌曲最後的 *fly* 在字幕只寫一個詞，時間表則有三個音。若要看標出延音與換拍點的排練稿，請用[逐句歌詞](../astra/Lyrics.md)。排練時間來自原工程，與這裡的實唱時間有些微差異。

The trilingual and single-language SRTs share all 44 intervals. The CSVs distinguish consonant onsets, vowel anchors and note releases in seconds. Use the lyric sheets under `astra/` for rehearsal and this folder for picture sync.
