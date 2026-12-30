/* 數學燈塔的樓層表（window.TOWER）。題目不放在這裡：每一段（section）指到一個題庫，樓層只寫題號。
   題號 = 題庫 q 陣列的位置，從 0 開始。題庫只能在最後面加題，不要插在中間或刪掉，不然題號和孩子的紀錄都會對不上。

   加三下的樓層：
   1. 照 ../math3/questions.js 的格式做一份題庫（例如 ../math3b/questions.js，最後寫 window.MATH3B = { parts, q }），在 index.html 加一個 script 標籤。
   2. 把下面 id 是 "3b" 的那一段補上 bank:"MATH3B" 和 floors（每層 10 題），拿掉 soon。三上爬完才會開，不用另外設定。
   3. 想讓複習關換數字出題，在 twins.js 加 window.TWINS["3b"]；沒加的題目，複習時會出原本那一題。

   樓層：name 名稱、about 說明、item 點亮之後的收藏（index.html 的 ITEMS）、q 題號、stop:true 表示這一層上面有休息站（複習關）。 */
window.TOWER = { sections:[
  { id:"3a", name:"三年級上學期", bank:"MATH3", floors:[
    { name:"角和除法", about:"基本題", item:"shell",     q:[0, 1, 2, 3, 8, 9, 10, 11, 12, 41] },
    { name:"公斤、分數和表格", about:"基本題", item:"compass", q:[37, 38, 20, 21, 18, 28, 29, 31, 32, 34], stop:true },
    { name:"角和除法", about:"多想一步", item:"map",      q:[42, 4, 5, 6, 13, 14, 15, 16, 7, 17] },
    { name:"公斤、分數和表格", about:"多想一步", item:"ship", q:[39, 40, 19, 22, 23, 24, 25, 30, 33, 35], stop:true },
    { name:"全部合起來", about:"綜合題", item:"scope",    q:[45, 46, 47, 26, 27, 36, 43, 44, 48, 49] },
    { name:"難題一", about:"圖形、除法、重量", item:"gull",  q:[56, 51, 50, 52, 55, 53, 54, 57, 58, 59], stop:true },
    { name:"難題二", about:"分數、規律、動動腦", item:"bell", q:[60, 62, 63, 67, 61, 65, 64, 68, 66, 69], stop:true }
  ] },
  { id:"3b", name:"三年級下學期", soon:"這幾層還在蓋。爬完三上就輪到這裡。", floors:[] }
] };
