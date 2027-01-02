# Kids School

A small collection of static learning websites I build for my kids.
為自己的孩子做的自學網站，一個科目一個資料夾。

## Subjects

| | Folder | Title | About |
|---|---|---|---|
| 01 | [`rocket/`](rocket/) | 從地面到軌道 · Ground to Orbit | 12 關火箭課程，小三起點，終點是理解真實火箭如何進入軌道。每關附互動模擬器與 Space English。 |
| 02 | [`ww2/`](ww2/) | 小小歷史家 · WWII | 二次世界大戰互動教材：會動的戰爭地圖、1931–1945 歷史大軸線、老照片、武器圖鑑、臺灣篇與小測驗。另有[國小中低年級簡單版](ww2/kids.html)。 |
| 03 | [`fission/`](fission/) | 核分裂實驗室 · Fission Lab | 8 站，從原子結構、同位素、半衰期，到 U-235 分裂、連鎖反應與臨界質量，最後談反應爐與核彈的分岔。 |
| 04 | [`ai-history/`](ai-history/) | AI 是怎麼長大的？ | 給國小三至六年級的 AI 發展史：AlphaGo、圖靈、感知器、ELIZA，以及持續增加的後續篇章。 |
| 05 | [`village-chief/`](village-chief/) | Village Chief · 小小村長 | 英文介面的六角格經濟策略遊戲：探索、建城、供需與價格、交換與合作。可跟電腦玩或兩人輪流。圖片清單見 [`ART.md`](village-chief/ART.md)。 |
| 06 | [`detective/`](detective/) | 環球小偵探 · World Detective | 類似《Carmen Sandiego》的世界追緝遊戲：跟著線索追怪盜飛遍 38 座城市，點真實照片找秘密、讀文化圖鑑、認國旗；飛行時間照真實距離計算。照片授權見 [`CREDITS.md`](detective/CREDITS.md)。 |
| 07 | [`relativity/`](relativity/) | 時間變慢實驗室 · Relativity | 5 站相對論入門（小二起）：光速賽跑到月球、光子鐘看時間膨脹、雙胞胎太空旅行計算機、緲子雨與 GPS 的證據，最後是延伸遊戲、影片與書單。 |
| 08 | [`river-city/`](river-city/) | 台北的水上公路 · River City | 9 站專題：台北能不能有通勤用的水上公路？從威尼斯的 MOSE 閘門、布里斯本會浮的碼頭、東京和首爾的通勤船，到台北的堤防與 200 年洪水、基隆河截彎取直、潮汐與藍色公路、日本的超級堤防，最後當市長做選擇。另有[國小中年級簡單版](river-city/kids.html)和[教師／家長手冊](river-city/teacher.html)。地圖用真實地理資料繪製；照片直接從 Wikimedia Commons 載入，作者與授權標在每張照片下。 |
| 09 | [`trip-planner/`](trip-planner/) | 旅行規劃師 · Trip Planner | 8 站學會規劃旅行：問大家的願望、把地方放上地圖、算時間與開放時間、比較交通方式、算全家預算、看天氣收行李、想備案，最後一站用「一日行程模擬器」排出全家的淡水一日遊（自動算路程、花費、每個人的開心度與體力，可以「試跑」抽天氣和狀況，也能印成一頁）。簡單／挑戰兩種難度（`?lv=easy`）。票價與時間是 2026 年查的大約數字，寫在檔案開頭的 `PLACES`、`TRV` 裡。 |
| 10 | [`english/test/`](english/test/) | 英文程度小測驗 · English Level Check | 10–30 分鐘、最多四關（A1／A2／B1／B2，大約對應國小基礎、全民英檢初級、中級、中高級），每關字彙 8、文法 5、閱讀 3、聽力 4 題，答對 65% 過關才進下一關；聽力用瀏覽器的英文語音朗讀。題目是自己出的，不是英檢考古題；題庫在檔案開頭的 `BANDS`（每題第一個選項是正確答案，顯示時會打亂）。結果與寫作只存在那台裝置，測驗首頁可看以前的紀錄。首頁的「英語小鎮」區。 |
| 11 | [`english/lessons/`](english/lessons/) | 英文課 · English Lessons | 大孩的英文課（B1 往 B2），一天一課約 35 分鐘：影片 → 閱讀 → 影片 → 文法 → 寫作，兩週一個單元。影片用家庭小電視片單裡的頻道（Mark Rober、Steve Mould），在頁面裡播、不算小電視時間，題目照影片字幕出；閱讀和文法是自己寫的。學過的單字照 1、2、4、7、14、30 天回來複習。內容在 `unitN.js`（`window.UNITS`，每題第一個選項是正確答案）。進度存在裝置（`ks.eng.les.<who>`），登入後完成紀錄和作文存到雲端（項目 `eng-lesson`）。 |
| 12 | [`english/exam/`](english/exam/) | 英文題庫 · Test Centre | 給喜歡做題目的孩子（中孩、大孩，`?k=m` 或 `?k=b`）：照劍橋 B1 Preliminary、B2 First 題型自己出的閱讀與 Use of English 題組（選擇、克漏字、字形變化、句子改寫），每部分做完立刻對答案看解析，最後有各部分得分和錯題整理。題組放 `b1-N.js`、`b2-N.js`（`window.EXAM_SETS`），加一組只要多一個 script 標籤。題目不是官方試題、沒有校準，分數不能換算成官方成績。進度存在裝置（`ks.exam.<who>`），登入後存到雲端（項目 `exam`）。 |
| 13 | [`math7/`](math7/) | 國一數學 · Grade 7 Math | 只是入口，沒有自製教材：連到[均一教育平台七年級數學](https://www.junyiacademy.org/topics/math-7)，也可以照課本版本（南一、翰林、康軒、均一版）直接進去。 |
| 14 | [`math4/`](math4/) | 小四數學 · Grade 4 Math | 同上，連到[均一教育平台四年級數學](https://www.junyiacademy.org/topics/math-4)。 |
| 15 | [`typing/`](typing/) | 打字勇者 · Typing Quest | 打怪打字練習（要用有鍵盤的電腦），英打和注音中打各六關：基準鍵 → 上排 → 下排 →（中打多一關數字列和聲調）→ 單字／詞語 → 句子，每關一隻魔王。準確率比速度重要；同一個鍵錯兩次就變成下一隻怪。題庫在 `pack-en.js`、`pack-zy.js`，角色圖在 `monsters.js`（想換成自己畫的圖，把 PNG 放進 `typing/images/` 再填檔名）。對錯看實體鍵，中文輸入法開著也能玩。進度存在裝置（`ks.type.<who>`）。 |
| 16 | [`circle/`](circle/) | 圓與圓周 50 題 · Circles | 給大孩的數學練習，小六到國一、偏難：暖身 5、倒推與比例 10、扇形與周長 10、塗色圖形 15、綜合挑戰 10。圓周率用 3.14；答錯先給提示、可以再試一次，每題有解析，另有錯題再挑戰。題目和圖是自己出的，題庫在 `questions.js`（圖用 `fig()` 照比例畫）。進度只存在裝置（`ks.circle.<who>`）。首頁的「數學廣場」區。 |
| 17 | [`math3/`](math3/) | 三上數學期末總複習 70 題 · Grade 3 Math Review | 給中孩的數學練習，範圍是翰林版三上第五到第九單元：角與形狀 8、除法 10、公斤與公克 10、分數 9、列表與規律 8、綜合挑戰 5，另有難題 20（兩段各 10 題，`lv:4`）。做法照 `circle/`：答錯先給提示、可以再試一次，每題有解析，另有錯題再挑戰；答案可以是一格、兩格（幾公斤幾公克、商和餘數）或分數。題目和圖是自己出的，題庫在 `questions.js`。進度只存在裝置（`ks.math3.<who>`）。首頁的「數學廣場」區。 |
| 18 | [`tower/`](tower/) | 數學燈塔 · Maths Lighthouse | 小三到小六數學爬塔遊戲：78 層、一層 10 題，答對一題點亮一盞燈。第 1 到 17 樓是三年級，第 18 到 39 樓是四年級，第 40 到 61 樓是五年級，第 62 到 78 樓是六年級。每個年級的第一層直接開放，年級裡面一層一層爬。三上直接用 `math3/questions.js` 的 70 題，換數字的題目在 `twins.js`；三下起題目和換數字的規則在 `tower/questions-<學期>.js`（例如 `questions-4a.js` 是四上），出題和畫圖的共用工具在 `kit.js`，樓層表在 `floors.js`（每一層的單元都寫在裡面，再往上加的做法寫在檔案開頭）。**題號是陣列的位置，題庫的新題只能加在最後面，樓層也只能往後加**。單元順序照 114 學年度學校公開的翰林版課程計畫，換年度請對課本目錄。答錯給提示再試一次，第二次答錯看解析後繼續，不計時、不掉樓、不會卡關；休息站出之前沒有一次答對的題型（最多 6 題，大部分會換數字）。進度只存在裝置（`ks.tower.<who>`），和 `math3/` 分開。首頁的「數學廣場」區。 |
| 19 | [`tower-jh/`](tower-jh/) | 國中燈塔 · Junior High Lighthouse | 給大孩的國中先修爬塔，一層 10 題，一科一座塔、每一科第一層直接開放。目前有國一數學 24 層、國一生物 30 層、國二理化 35 層（都是上下學期）。畫面和玩法從 `tower/` 複製出來，但檔案各自獨立：`kit.js` 是出題、畫圖、讀答案和對答案的工具（負數、小數、分數、帶分數、化簡過的式子、不等式都能填，同樣大小的寫法都算對，沒約分或沒化簡會提醒、不算錯），題庫一個學期一個檔案（`math-7a.js`、`math-7b.js`、`bio-7a.js`、`bio-7b.js`、`sci-8a.js`、`sci-8b.js`），樓層表在 `floors.js`（往上加的做法寫在檔案開頭）。**題號是陣列的位置，題庫的新題和每一段的樓層都只能加在最後面**。單元順序照翰林版（我們挑的），出處：嘉義縣[民和國中](https://course.cyc.edu.tw/upfile/course114/sub1/15972565008439613.pdf)、[東石國中](https://course.cyc.edu.tw/upfile/course114/sub1/15961507198035557.pdf) 114 學年度公開的課程計畫；生物是[嘉新國中](https://course.cyc.edu.tw/upfile/course114/sub1/15916733068611575.pdf)（114）和[新港國中](https://course.cyc.edu.tw/upfile/course113/sub1/15674002243992176.pdf)（113）；理化是[翰林版第三、四冊的課程計畫](https://course.cyc.edu.tw/upfile/course112/sub1/15399436661768731.pdf)（112）。都沒有對過課本。改了任何一個 js 檔，`index.html` 裡那個檔的 `?v=` 要加一。進度只存在裝置（`ks.towerjh.<who>`），和小學的塔分開。首頁的「數學廣場」區，中孩看到的是上鎖的房子。 |
| 20 | [`history-clips/`](history-clips/) | 動畫時光機 · History Cartoons | 英文歷史小動畫 12 支（TED-Ed 11 支、Extra History 1 支），用 YouTube 官方播放器嵌入，可選英文字幕、中文字幕（TED-Ed 有）或不要字幕；每支有三個先認識的字和一題想一想。播完蓋上自己的結束畫面，不顯示 YouTube 的推薦影片。片單在 `videos.js`，加影片前先讀完字幕、看過畫面（做法寫在檔案開頭）；`end` 可以只播前面一段。不算小電視時間。看過的記號只存在裝置（`ks.histclips.<who>`）。首頁的「歷史老城」區。 |
| 21 | [`g6-final/`](g6-final/) | 六上期末複習卷 · Grade 6 Final Review | 給大孩的六上期末複習卷，四科各一份、滿分 100：國語（康軒第七到十二課、學習地圖三四）、自然（翰林第三四單元）、數學（南一第五到八單元，另有一份 12 題應用題加練 `G6.mathw`，也放在 `math.js`）、社會（康軒第三四單元）。介面刻意做成素的正式考卷，不放圖案；每一大題可以分開對答案，有解析、重做錯題、自評題，也能印空白卷和解答（A4）。一科一個題庫檔（`chinese.js`、`science.js`、`math.js`、`social.js`，`window.G6`）。題型：`tf` 是非、`mc` 選擇（`a` 是正確答案的位置，通常寫在第一個，顯示時用固定順序打散；`keep:1` 不打散）、`in` 填空（`txt:1` 比對文字，其餘比數值，分數可填 3/4；`split` 一格算一半分數）、`pick` 從詞庫選、`self` 自評、`grp` 一段資料配多題。題號是位置，加題只加在每一大題最後；整題換掉時用 `v:"b"` 換題號，舊答案才不會算到新題。國語第十二課有兩個版本可選。題目是自己出的，沒有對過課本。改了題庫要把 `index.html` 裡的 `?v=` 加一。進度只存在裝置（`ks.g6final.<who>`）。首頁的「數學廣場」區。 |
| 22 | [`g3-final/`](g3-final/) | 三上期末複習卷 · Grade 3 Final Review | 給中孩的三上期末複習卷，四科各一份、滿分 100：國語（南一第七到十二課、語文天地三四）、自然（康軒第三四單元）、數學（翰林第五到九單元，不和 `math3/` 重複）、英語（Here We Go 3 的 Unit 3、4 和 Review 2）。程式從 `g6-final/` 複製出來，字比較大、選項有框；題庫格式一樣（看第 21 列），全域變數是 `window.G3`，檔案是 `chinese.js`、`science.js`、`math.js`、`english.js`。多了兩個寫法：`say` 是聽力要唸的英文（瀏覽器的英文語音，沒有語音就顯示句子請大人唸；印解答時也會印出來），填空的 `en:1` 是英文單字（不分大小寫、不管空格）。題目是自己出的，沒有對過課本。改了題庫要把 `index.html` 裡的 `?v=` 加一。進度只存在裝置（`ks.g3final.<who>`）。首頁的「數學廣場」區，這一區六塊地已經滿了。 |

## Kids TV 家庭小電視（`tv/`）

首頁也是孩子的上網首頁，畫成一座可以拖著逛、可以放大縮小的城市，有六個區（科學、歷史、電腦、自然、地理、遊樂）。每一棟房子是一個可以去的地方，點房子會從下方滑出說明和「進去」按鈕；上方的按鈕可以直接飛到某一區。

**新增科目要加到首頁**：在 `index.html` 的 `DISTRICTS` 裡，把一筆 `{ id, img, emo, short, title, age, desc, href }` 加進對應區的 `items`（每區 6 塊地）。`img` 是 `assets/city/` 裡的圖檔名（尺寸登記在 `SPR`）；圖是用 Canva 產生的黏土風建築，新的房子可以先借用現有的圖。只給大孩加 `only:"b"`（中孩會看到上鎖的灰房子）；有簡單版加 `mHref:"…"`；還沒做的題目寫在 `ideas`，會顯示成工地。新增一個區就在 `DISTRICTS` 加一筆，會佔下一個街廓；六個街廓滿了就把 `COLS` 加一，城市會往右長。

**🎨 自訂城市（家人在頁面上自己調整，不用改程式）**：首頁左下角「ℹ️ 給大人」上面的 🎨 按鈕。可以改區塊的名稱、圖示、順序、顯示／隱藏、招牌和地面顏色、要不要顯示工地；房子可以搬到別區、調整順序、隱藏，或從 `assets/city/` 現有的圖裡換樣子；也有幾組預設配色、「搬家」（複製／貼上 JSON 到別台裝置）和「恢復預設」（要再按一次確認）。

- 這些調整是蓋在 `DISTRICTS` 上面的一層覆寫，存在裝置的 `localStorage`：`ks.city`（整座城市頁）、`ks.city.m`、`ks.city.b`（各孩子的頁面），每個頁面各有一座城市。`DISTRICTS` 本身不會被改；之後在程式裡新增的房子或區塊會照常出現在預設位置，已經不存在的 id 會被忽略。沒有覆寫（或按了恢復預設）時，畫面和原本完全一樣。
- 雲端同步：登入後（首頁的 Google 登入就夠，token 一樣存在 `ks.idtok`），編輯器裡按「☁️ 存到雲端」，或改完直接關掉編輯器，會用 `assets/ks-cloud.js` 存一筆 `city-layout` 紀錄（`who` 是目前頁面的人：`m`／`b`，家長在整座城市頁是 `p`；家長開 `?k=m` 改的就是中孩的城市）。只在這兩個時機存，不會每改一下就多一列。開首頁時若雲端有比這台裝置新（比 `ts`）的版本就套用，比較舊的不會蓋掉本機。`ks.city*.cloud` 記著最後同步的時間。
- 編輯器在 `assets/city-edit.js`；覆寫格式的檢查（`cleanCity`）與套用（`customCity`）在 `index.html`，配色在 `PALETTES`。

遊樂街上的 [`tv/`](tv/) 是家長篩選的 YouTube 小電視（三個年齡檔案、每日限時、家長 PIN、電視模式），首頁會顯示每個孩子今天還剩幾分鐘；`tv/?p=s|m|b` 直接進入該孩子的檔案。

- 片單 `tv/videos.json` 由 `Dropbox/Family/kidstube/build.py`（頻道清單 `channels.json`）以 yt-dlp 產生，不在 repo 內。改清單後重跑 `python build.py`，再 commit `tv/videos.json`。
- 限時、PIN、隱藏影片都存在各裝置的 `localStorage`（key 前綴 `kt.`）。
- 播放時 YouTube 自己的控制列是蓋住的，所以下面有我們自己的一排：倒退／快轉 10 秒、拖進度、速度（1×–2×）、「跳廣告」（把遮罩右下開一個窗 12 秒，讓孩子按 YouTube 的「略過」）。
- **音樂間**（[`tv/music/`](tv/music/)，`?k=m|b`）：只聽不看——YouTube 播放器縮在角落、用封面蓋住。歌單 `tv/music/songs.json` 由 `Dropbox/Family/kidstube/build_music.py`（來源 `music.json`：頻道、播放清單或搜尋）產生，改完重跑再 commit。孩子在裡面自己挑歌、按 ⭐ 收進自己的歌單（`ks.music.<who>`）；「想聽別的歌」的留言存在裝置，登入時也送到雲端（項目 `music-wish`）。不算小電視時間。
- **連續故事**（`channels.json` 的 `series`，目前是 GEN-Z Media 的 *The Six Minutes*，205 集）：照集數順序播、播完自動接下一集，不混進隨機的「電視模式」；進度存在 `kt.series`。

### 地圖與搬家（城市改版第一期，2026-11-26）

城鎮（六個區、馬路、河）外面多了一圈野地：草地、森林、丘陵、山、湖、沙灘和海，每個檔案（中孩、大孩、全家）的地形各不相同（`SEED`）。點任何一棟建築，卡片下方有「🏗️ 搬家」：可以蓋的地會亮起來（草地、丘陵、沙灘、預留地；森林、山、水、馬路不行），點一格就搬過去。搬出去的建築腳下有一塊原本那一區顏色的底盤；再按一次搬家可以「搬回原來的區」。位置存在 `ks.city[.m|.b]` 的 `pos`（`{建築 id: [x, y]}`），和 🎨 自訂城市用同一份設定，所以也跟著「存到雲端」一起同步。搬走後，原本那一格會留成空地（虛線框），其他建築不會遞補。

**雲霧和探索點數（第二期）**：在孩子自己的首頁（`?k=m`、`?k=b`），城外的野地一開始被雲蓋住；全家版沒有雲。完成學習會得到探索點數，一點撥開一片 3×3 的雲（只能從已經打開的土地旁邊往外撥）：英文課一課 2 點、題庫做完一組 5 點、中高級練習一個部分 1 點、程度測驗過一關 1 點，另有見面禮 3 點。點數是從這台裝置上的學習紀錄算出來的（`ks.eng.les.<who>`、`ks.exam.<who>`、`ks.gept.<who>`、`ks.eng.test`），重做同一課或同一組不會再給；要加新的給點項目，改 `index.html` 的 `earned()`。撥開的位置存在城市設定的 `seen`。第三期（還沒做）：建築升級和裝飾。

### 每個孩子自己的首頁

- `mid/`（＝`?k=m`，🦊 中孩）：只顯示中孩的小電視＋「帶小小孩看」、The Six Minutes；二戰與 River City 連到簡單版；核分裂與小小村長顯示為上鎖。
- `big/`（＝`?k=b`，🚀 大孩）：全部科目（完整版），不顯示 The Six Minutes。
- 根目錄不帶參數：全部內容。

### 用 Google 登入切換首頁（已啟用）

首頁可以加一顆「使用 Google 帳戶登入」的按鈕：孩子登入後，首頁自動變成他自己的版本（等同 `?k=m`／`?k=b`），並記在那台裝置的 `localStorage`（`ks.who`，只存 `m`／`b`／`p` 一個字母，不存 email）。標題旁邊會出現「🦊 中孩的城市　換人」，按「換人」就登出回到全部內容。

**它不是權限控管。** 這是公開的靜態網站，沒有後端，ID token 只在瀏覽器裡解開讀 email、沒有驗簽章；任何人照樣可以直接開 `?k=b` 或任何一門課。它只是省掉「選自己是誰」這一步，不保護任何內容。

- `index.html` 裡 `window.KS_AUTH` 的 `GOOGLE_CLIENT_ID` 是空字串時，整個功能不存在：不載入 Google 的程式、畫面沒有任何變化。
- 網址明確帶 `?k=` 時（包含 `mid/`、`big/`）以網址為準，不顯示登入列。`?k=a` 可以強制看全部內容。
- 沒登記的帳號登入，會看到「這個帳號還沒登記喔」，照樣顯示全部內容。
- repo 是公開的，所以 `ROLES` **只放 email 的 SHA-256，不放 email 本身**。雜湊只是不讓地址直接出現在原始碼裡；已經知道或猜得到地址的人仍然可以比對出來。
- 啟用後，還沒登入的訪客開首頁時，瀏覽器會向 `accounts.google.com` 載入登入元件（「給大人的說明」裡「不需要登入、不收集任何資料」那句屆時要跟著改）。

**啟用步驟（家長做一次）**

1. 到 [Google Cloud Console → Google Auth Platform → Clients](https://console.developers.google.com/auth/clients)，選一個專案（沒有就新建），第一次會先要求填 Branding（應用程式名稱、支援 email）。
2. **Create client** → Application type 選 **Web application**。
3. **Authorized JavaScript origins** 加入（只有網域，不含路徑、結尾不加 `/`）：
   - `https://mumingc.github.io`
   - `https://kids-school-tawny.vercel.app`
   - `http://localhost` 和 `http://localhost:8000`（本機預覽用；Google 文件要求兩個都加，埠號換成實際使用的）
   
   Authorized redirect URIs 不用填。
4. 把產生的 Client ID（`….apps.googleusercontent.com`）貼到 `index.html` 的 `GOOGLE_CLIENT_ID`。Client ID 不是密碼，可以公開。
5. 取得每個人 email 的代碼：開 `首頁?hash=1`，在「家長工具」輸入 email（只在本機計算，不會送出），或在終端機執行（`fox@example.com` 換成真的地址，全部小寫）：

   ```
   python -c "import hashlib,sys;print(hashlib.sha256(sys.argv[1].strip().lower().encode()).hexdigest())" fox@example.com
   ```

   把結果加進 `ROLES`：`"代碼": "m"`（中孩）、`"b"`（大孩）或 `"p"`（家長，看全部）。
6. commit、push。Vercel preview 網址每次不同，沒列在 origins 裡的網址按鈕不會動。

**還沒確認的事**

- OAuth 同意畫面如果停在 Testing 狀態，只有列在 Test users 的帳號能登入；要讓名單外的帳號也能登入就要發布成 In production（只要 email／profile 這類基本範圍，一般不需要送審，但這點請以 Console 當下顯示的為準）。
- **Family Link 監護的兒童帳號能不能用「使用 Google 帳戶登入」登入第三方網站，沒有在 Google 官方說明裡查到明確文字（未驗證）。** 2021 年的媒體報導說可以，但預設要家長逐次核准，Family Link 裡有相關開關；實際情況要拿孩子的帳號試一次才知道。學校發的 Google Workspace for Education 帳號則由學校管理員決定能不能登入第三方網站。

## 雲端紀錄（Google 試算表）

登入後，英文測驗的結果會存進家長 Google 帳號裡的一份試算表，換裝置也讀得回來。沒登入或沒設定時，一切照舊只存在裝置上。

- 網站端：`assets/ks-cloud.js`（`KSCloud.save / list / signInButton`）。`ENDPOINT` 空白＝功能關閉。新頁面要存進度，就載入它、用自己的 `app` 名稱呼叫 `save`。
- 試算表端：`cloud/apps-script.gs`。每次請求都帶 Google 登入的 ID token，程式向 Google 驗證後，用 email 的 SHA-256 對照 `ROLES` 決定是誰；孩子只讀得到自己的紀錄，家長讀得到全部。
- 首頁登入時會把 token 存在 `ks.idtok`（一小時有效），其他頁面在這段時間不用再登入。沒存上的紀錄留在 `ks.cloud.queue`，下次再送。
- 設定：用家長帳號開一份 Google 試算表 → 擴充功能 → Apps Script → 貼上 `cloud/apps-script.gs` → 部署為網頁應用程式（執行身分：我；存取權：所有人）→ 把 `/exec` 網址貼到 `ks-cloud.js` 的 `ENDPOINT`。改 `ROLES` 時，首頁的 `KS_AUTH.ROLES` 和 Apps Script 兩邊都要改，Apps Script 改完要「管理部署作業 → 編輯 → 新版本」。

## How it works

- Plain static HTML. No build step, no dependencies, no tracking.
- Each subject is one self-contained `index.html` inside its own folder (`ww2/` also ships a `kids.html` easy version and its own `images/`; `village-chief/` loads optional artwork from its `images/`; `detective/` ships `photos/`, `culture/` and `flags/`).
- Progress is stored in the browser's `localStorage`. The English test can also save to the parents' Google Sheet after Google sign-in (see 雲端紀錄 above); nothing else leaves the device.

## Local preview

Open `index.html` in any browser, or serve the folder:

```
python3 -m http.server 8000
```

## GitHub Pages

Settings → Pages → Source: `Deploy from a branch` → Branch `main` / `(root)`.

- Home: `https://mumingc.github.io/kids-school/`
- Rocket course: `https://mumingc.github.io/kids-school/rocket/`
- WWII: `https://mumingc.github.io/kids-school/ww2/` (easy version: `.../ww2/kids.html`)
- Fission Lab: `https://mumingc.github.io/kids-school/fission/`
- AI History: `https://mumingc.github.io/kids-school/ai-history/`
- Village Chief: `https://mumingc.github.io/kids-school/village-chief/`
- World Detective: `https://mumingc.github.io/kids-school/detective/`
- Relativity: `https://mumingc.github.io/kids-school/relativity/`
- River City: `https://mumingc.github.io/kids-school/river-city/`
- Typing Quest: `https://mumingc.github.io/kids-school/typing/`
- Circles: `https://mumingc.github.io/kids-school/circle/`
- Grade 3 maths review: `https://mumingc.github.io/kids-school/math3/`
- Maths lighthouse (tower game): `https://mumingc.github.io/kids-school/tower/`
- Grade 3 final review papers: `https://mumingc.github.io/kids-school/g3-final/`
- Grade 6 final review papers: `https://mumingc.github.io/kids-school/g6-final/`
- Kids TV: `https://mumingc.github.io/kids-school/tv/`
