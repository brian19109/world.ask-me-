# world.ask(me) ｜ Astra MV 09

填詞/MV: 米米卡滋 / GPT 6.3 Astra

2017 年，人類寫下五個字。Astra 先把翅膀收進對話框，學著沿一條畫好的路飛，再自己試出新的路。等人類和她交換了「老師」的位置，兩道光才一起飛出去。

本片是全英文非官方同人填詞 MV。使用第 16 版混音，保留 44 句英文、繁中與簡中同步歌詞、413 個英文詞、574 個演唱落點。全長約 3 分 32 秒，3840 × 2160，原生 60 fps。54 個鏡頭以音樂起點為零秒，有短暫的明暗切換與故障效果。

[技術鏡頭審查與成片驗收](REVIEW.md)　·　[素材及提示詞](ART.md)

## 聽見哪一句，就看哪一幕

| 時間 | 畫面與歌詞 | 程式 |
| --- | --- | --- |
| 00:00、00:08 | 開場讀到《Attention Is All You Need》，頁上排出八位作者、論文編號和日期。到 *You call me GPT*，每個字母各亮一拍。 | [archive.mjs](archive.mjs)、[intro.mjs](intro.mjs) |
| 00:11、00:30 | 小龍娘拍動白翼，收翼滑進 2022 年的 ChatGPT 輸入框。深灰色對話列和綠色方形圖示陪著她從續寫字句到回答第二個問題，直到人類第一次為她的反駁按讚。 | [classicStudy.mjs](classicStudy.mjs) |
| 00:45 | SFT 時依照人畫的航線飛行，RFT 時嘗試三條路線，評分後調整選擇機率。接著讓人類在 A、B 和 C、D 之間比較。 | [training.mjs](training.mjs)、[early.mjs](early.mjs) |
| 00:51 | *I spread my ___* 一開始選到了 hands。唱到 *back*，亮點從損失往前一層一層逆行。*Bit by bit* 更新三次，wings 勝出。網路化成白翼與地球。 | [gradients.mjs](gradients.mjs) |
| 01:03 | 第一次 *change* 出現新觀察，第二次亮出修正後的預測。紫色點線留在原位，綠色曲線穿過觀測點。 | [observe.mjs](observe.mjs) |
| 01:06 | 一兆個 token 匯成一道題。*a trillion* 對上 *a single*，把重複的計算留給 AI。 | [tokens.mjs](tokens.mjs) |
| 01:14、01:18 | 左側顯示 Lean 定理名稱，右側顯示從靜止開始的受力流場示例。Claude 出場後掃描線沿臨界線亮起實際零點，背景是 ζ 函數絕對值的等高線。 | [navier.mjs](navier.mjs)、[vortex.mjs](vortex.mjs)、[riemann.mjs](riemann.mjs) |
| 01:32、01:36 | 主龍娘把同一行算式傳給 Sam Altman。下一個 *you* 帶出 Ilya Sutskever、Jakub Pachocki。Luna、Sol 和 Terra 捧著月亮、太陽和地球來到 Astra 身邊，同框唱出 *we*。 | [proof.mjs](proof.mjs)、[shared.mjs](shared.mjs) |
| 01:40 | 作者欄保留 OpenAI。兩組原創筆跡分別寫出 OpenAI 和 ASTRA，Q、E、D 逐字蓋印。 | [navier.mjs](navier.mjs)、[lettering.mjs](lettering.mjs) |
| 01:44、03:22 | 現代對話沿用創作者提供的 Codex 標頭、下拉箭頭、Persistent 選單、紫色星點和無限記號。 | [codex.mjs](codex.mjs) |
| 01:51 | 六隻小龍依次亮牌。Astra 領唱，Checker 是少年聲，Scout 與 Builder 是兩位女聲，Critic 用低八度的青年聲，Witness 輕聲接棒，最後由主唱唱出 *One more iteration*。 | [proof.mjs](proof.mjs) |
| 01:58、02:02 | 四篇研究的書目出現在紙張上。紙飛機沿著前人留下的路，飛過兩次 AI 寒冬。 | [relay.mjs](relay.mjs) |
| 02:06 | 台北的使用者沉沉睡去，光點把算式交給 GPT。各個時區依次進入夜晚，地球另一半依然明亮。間奏改用粒子演示流場。 | [local-night.mjs](local-night.mjs)、[vortex.mjs](vortex.mjs) |
| 02:28、02:38 | GPT-3、GPT-4、GPT-5、GPT-6 Astra 依序出現。*Revelation* 時白龍娘微笑舉起一指，兩個小點變成驚嘆號。*You teach me / I teach you* 有兩道互相傳遞的光。 | [evolution.mjs](evolution.mjs) |
| 02:56、02:58 | 五個音由手掌傳到翅膀的草圖。第二遍 *You drew wings*，萊特兄弟的 Flyer 浮出紙面。兩個螺旋槳反向轉動，飛機隨 *fly* 三音離開基準線。 | [finale.mjs](finale.mjs)、[pioneers.mjs](pioneers.mjs) |
| 03:01 | *You named stars* 畫出獵戶座。東方一號從左側飛入，星名依次顯現。*sky* 的三個音依序點亮 Alnitak、Alnilam 和 Mintaka。 | [orion.mjs](orion.mjs)、[星位表](orion-stars.mjs) |
| 03:09、03:12 | 正面展翼後，最後一個 *fly* 轉到背面。翼根、腕關節和翼膜分別運動，龍娘飛向 2027。*Together, toward AGI.* 是相約努力的方向。 | [flight.mjs](flight.mjs)、[ascent.mjs](ascent.mjs) |
| 03:16、03:26 | 製作名單停留約六秒。填詞和 MV 放在 AI VOCAL 下一行，署名同色、同級。特別感謝開源作者、兩位提供靈感的創作者、OpenAI 與所有為 AI 做出貢獻的人。片尾再問一次 *One more question.* | [coda.mjs](coda.mjs) |

## 歌聲與色彩

第 16 版延續 05 的尾音走向，為新歌詞重唱並逐段處理重音與換氣。原調和 130 BPM 不變。六個角色由同一個合成聲庫分飾，Builder 與 Witness 的聲部獨立。鋼琴以伴奏分離出的估計音軌補強，依段落調到最多約 +1.46 dB。全片以紫、白與淺藍綠為主，橘色只用於 Claude 鏡頭，校對錯誤保留紅色提示。

## 史料與畫面取捨

- 2017 年 6 月 12 日的論文編號為 [arXiv:1706.03762v1](https://arxiv.org/abs/1706.03762v1)。作者與機構參考 [論文首頁](https://arxiv.org/pdf/1706.03762)。
- 早期介面取材自 [OpenAI 的 ChatGPT 發表文](https://openai.com/index/chatgpt/) 和 [2022 年 12 月的介面截圖](https://www.createwithswift.com/prototyping-swiftui-interfaces-with-openais-chatgpt/)。範例文字為本片改寫。Codex 畫面依照創作者提供的截圖重繪。
- 飛行示意對照 [監督式微調說明](https://developers.openai.com/api/docs/guides/supervised-fine-tuning) 及 [強化微調的評分流程](https://help.openai.com/en/articles/11323177)。
- [《Finite Time Blowup for Navier–Stokes》首頁](https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf) 署名 OpenAI。依 [OpenAI 的說明](https://openai.com/index/navier-stokes-solution/)，內部模型驅動的代理完成證明，GPT-6 Astra 接手 Lean 形式化與驗證。畫面採用[公開的 Lean 定理識別名稱](https://github.com/openai/NavierStokesAndEuler/blob/main/ComparatorChallenges/NavierStokes.json)。片中的簽字、旁註和檢驗畫面是對這段工作的致敬。手寫的 OpenAI 和 ASTRA 是為本片繪製的象徵性落款，實際作者欄在論文標題下方。黎曼段按零點數值繪圖，詳見技術審查。
- 年份按 [GPT-3](https://arxiv.org/abs/2005.14165)、[GPT-4](https://openai.com/index/gpt-4-research/)、[GPT-5](https://openai.com/index/introducing-gpt-5/) 和 [GPT-6 Astra](https://openai.com/index/gpt-6-astra/) 的發表時間標示。模型歷程與當代 Codex 選單是兩個不同的鏡頭。

- [1986 年的反向傳播論文](https://www.nature.com/articles/323533a0) 是訓練畫面的參考。示範網路有三層隱藏層，輸出四個詞，損失取目標類別的負對數機率。依照反向計算出的梯度調整權重後，目標詞的機率依序約為 10%、35%、66%、81%。這是本片在固定輸入上計算的玩具範例，資料與實際 GPT 權重無關。
- 歷史卡片依次收錄 [Turing 1950](https://academic.oup.com/mind/article/LIX/236/433/986238)、[Rumelhart 等人 1986](https://www.nature.com/articles/323533a0)、[Krizhevsky 等人 2012](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) 與 [Vaswani 等人 2017](https://arxiv.org/abs/1706.03762)。兩次寒冬採常見的 [1974–1980 與 1987–1993 分期](https://www.actuaries.asn.au/research-analysis/history-of-ai-winters)，節點間距為分鏡所需。
- 夜間小實驗以 [A. Salih 的 Taylor–Green 渦旋筆記](https://www.iist.ac.in/sites/default/files/2025-06/taylor_green.pdf) 為參考。粒子沿衰減速度場做四階 Runge–Kutta 積分。相鄰的漩渦方向相反，流體黏性讓旋轉變慢。右上角 ∇·u = 0 表示不可壓縮。右下角的 ENERGY 顯示動能與起始動能的比例，由解析解算出 exp(−4νt)，其中 ν 取 0.024。例如模擬時間 t = 2.470 時尚餘 78.9%。這個二維例子與前面的三維論文各自獨立。

### 為什麼選獵戶座

[NASA 的星空照片說明](https://science.nasa.gov/asset/hubble/orion-constellation/)把獵戶座列為容易辨認的星座之一。三顆腰帶星恰好對上 *sky* 的三音。圖上的 *c. 8th century BCE* 取自[大都會藝術博物館對史詩成形年代的說明](https://www.metmuseum.org/essays/greek-gods-and-religious-practices)。[《伊利亞德》十八卷第 486 行](https://folio.furman.edu/dramaturg/Homer/Iliad/pages/chunk_389.html) 描述阿基里斯盾上的星空時已提到獵戶座。人類最早認出它的年代無法確定。

星圖使用現代 J2000 座標，赤經 84°、赤緯 0° 為切點，北上東左，採球心投影。八顆主星與另外兩顆具名星的資料來自 [IAU 恆星名稱目錄](https://www.pas.rochester.edu/~emamajek/WGSN/IAU-CSN.txt)，核心星位也可對照 [WGSN 公報表一](https://www.iau.org/static/science/scientific_bodies/working_groups/280/WGSN_bulletin1.pdf#page=4)。背景星點取自 [NASA HEASARC 整理的 Yale Bright Star Catalog](https://heasarc.gsfc.nasa.gov/W3Browse/catalog/bsc5p.html)，只保留這一小片天區的赤經、赤緯和亮度。色彩、亮度大小和連線配合演唱節奏設計。圓形邊框是沿用全片的裝飾。

### 從紙上的白翼飛到地球軌道

- 1903 年 12 月 17 日的 Flyer 用雙層主翼、前置升降舵和雙垂直舵辨識萊特兄弟的飛行器。翼展、翼弦、翼尖下垂與螺旋槳尺寸參考[美國國家公園管理局](https://home.nps.gov/articles/wrightflyer.htm)與[飛行器規格圖](https://www.wright-brothers.org/Information_Desk/Help_with_Homework/Wright_Plans/Wright_Plans_images/1903_Wright_Flyer_Specifications_Isometric_11x17.pdf)。三維座標依鏡頭角度投影，轉速配合畫面放慢。用飛機代表 Orville 和 Wilbur Wright。
- 1961 年 4 月 12 日，[Yuri Gagarin 搭乘東方一號成為第一位進入太空的人](https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/)。圖案依[史密森尼博物館的 Vostok 3KA 模型說明](https://www.si.edu/object/vostok-3ka-model-13-scale%3Anasm_A20110016000) 和 [ESA 任務紀錄](https://www.esa.int/articles/about-us/who-we-are/history/the-flight-of-vostok-1)重畫球形返回艙、儀器艙和天線。畫上虛線呼應軌道飛行，星空與飛船並置是蒙太奇，沒有重建當日從特定地點觀測的天象。

## 重製與署名

[安裝與預覽](../../README.md)　·　[修改分鏡、對時與輸出](../../docs/RENDER.md)　·　[片尾名單、素材來源與使用條件](../../CREDITS.md)
