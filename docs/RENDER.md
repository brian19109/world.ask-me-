# 修改與輸出 · Rendering guide

[回首頁](../README.md) · [聲部](../media/) · [字幕](../timing/) · [技術鏡頭](../astra/mv/REVIEW.md)

## 1　播放、切換聲軌

Node.js 20 以上，Chrome 或 Edge，硬體加速及 WebGL 2。預覽不需要 FFmpeg 或 Python。Windows PowerShell 若無法直接執行 npm，可改用 `npm.cmd`。

```sh
npm ci --ignore-scripts
npm run preview
```

打開終端顯示的網址。預設為本機的 5173 埠，若已使用則自動換埠。不要直接雙擊 index.html。伺服器只聆聽 127.0.0.1。按 Ctrl+C 停止。

| 在網址最後加上 | 效果 |
| --- | --- |
| `?t=51.48` | 由梯度反向傳遞開始 |
| `?track=lead&t=111.32` | 六個角色接唱，主唱乾聲 |
| `?track=vocals&t=176` | 以含和聲的人聲聽五音轉音 |
| `?silent&t=197.2` | 靜音查看片尾 |
| `?w=960&h=540` | 用較低的預覽解析度減少 GPU 負載 |

## 2　改詞與對時

1. 編輯 [phrases.txt](../astra/phrases.txt) 的英文與繁中，保留分句分隔線。簡中另存 [zh-Hans.txt](../astra/zh-Hans.txt)。執行 `npm run lyrics` 重建排練稿與 LRC。PDF 是定稿快照，這一步不會重排 PDF。
2. [成片對時檔](../timing/)獨立於排練稿。調整三行 SRT、對應的單語 SRT 及兩份 CSV。發音時長或換詞改變時，請一併修改 [prepare.py](../astra/mv/prepare.py) 裡每詞的落點數。重唱需要另外製作音訊。
3. 安裝下列選用的 Python 套件，再執行 `python astra/mv/prepare.py --words-only` 重建逐字資料。完整重建會讀取母帶，改寫 `words.json` 與 `bands.json`。自備的音訊請用 44.1 kHz 雙聲道。
4. [score.mjs](../astra/mv/score.mjs) 以四分音符編號排鏡，速度每分鐘 130 拍，第一拍在 0.344 秒。歌詞在 [intro.mjs](../astra/mv/intro.mjs) 繪製，時間來自實唱。改編成不同長度或其他歌曲時也要修改鏡頭時間、歌詞分組和針對本曲的驗證規則。

## 3　輸出

系統需可執行 FFmpeg，或用環境變數 `FFMPEG_PATH` 指向可執行檔。若要由 npm 安裝 ffmpeg-static，可用 `npm ci` 執行其安裝腳本。影片預設先試 NVIDIA NVENC，無法使用時自動改用 libx264。輸出位於忽略提交的 `out/`，重跑會寫入相同檔名。

```sh
npm run sample
npm run poster
npm run portrait
npm run wings
npm run export:4k
```

以上依序產生 00:45–00:56 的帶聲片段、封面、頭像、展翼圖及完整 MP4。成片採用 3840 × 2160、60 fps、H.264 High、BT.709、AAC-LC 48 kHz。另可指定時間、畫質與自備音訊。

```sh
node export/export.mjs --start 196 --end 202.5 --width 1920 --height 1080 --fps 60 --out out/credits.mp4
node export/export.mjs --sheet out/storyboard.png --times 11.45,45.1,51.9,99.2,112.4,197.5 --cols 3 --width 960 --height 540
node export/export.mjs --silent --start 96 --end 100 --out out/we-silent.mp4
node export/export.mjs --audio media/my-mix.wav --codec libx264 --out out/my-cut.mp4
```

`--start` 含該影格，`--end` 不含該影格。自備音訊需保持相同時長與起點。若要重新分析頻帶，請執行 `python astra/mv/prepare.py --audio media/my-mix.wav`。這只更新畫面資料，預覽的預設音訊路徑由 [config.json](../config.json) 決定。

## 4　驗證

```sh
npm run check
npm run smoke
```

第一行核對排練稿、三語字幕、鏡頭覆蓋與數學教學算例。第二行會在瀏覽器載入 15 張素材，逐鏡抽查 270 個時間點，測試定位、播放、暫停和聲部切換。`npm test` 會依序執行兩者。

**選用的 Python 工具**　建議在 Python 3.11 以上的獨立環境執行。

```sh
python -m pip install -r requirements.txt
python astra/mv/prepare.py
python astra/mv/math_evidence.py --check
python astra/mv/verify_master.py out/world-ask-me-4K60.mp4
python tools/check_flash.py out/world-ask-me-4K60.mp4
```

最後兩行要求已有完整成片。聲音檢查在 46 個時間點與無損母帶做相關性比對。閃爍檢查在縮小的畫面上估計亮暗變化。片中仍有快速切鏡，請留意自身對閃光的敏感程度。

## English quick reference

Run `npm ci --ignore-scripts` and `npm run preview` with Node.js 20+ and a WebGL 2 browser. Install FFmpeg for MP4 or still exports. The commands above demonstrate lyrics, timing data, track selection, image sheets, audio substitution and verification. Rendering is driven by song time. Use `--start` and `--end` in seconds. Replacing an audio file does not retime the animation.
