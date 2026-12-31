/* 數學燈塔的樓層表（window.TOWER）。題目不放在這裡：每一段（section）指到一個題庫，樓層只寫題號。
   題號 = 題庫 q 陣列的位置，從 0 開始。題庫只能在最後面加題，不要插在中間或刪掉，不然題號和孩子的紀錄都會對不上。

   再往上加一段（例如四上）：
   1. 照 questions-3b.js 的寫法做一份題庫，題庫和 window.TWINS 的名字都用新的段 id，在 index.html 加一個 script 標籤。
   2. 在下面加一段 { id, name, bank, floors }。只能加在最後面，不能插在中間：孩子的紀錄記著題號和樓層的號碼。
   3. index.html 的 ITEMS 補上新樓層的收藏。前一段爬完才會開下一段，不用另外設定。
   還沒蓋好的段可以寫 floors:[] 和 soon:"說明"，會畫成雲上面的虛線。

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
  { id:"3b", name:"三年級下學期", bank:"MATH3B", floors:[
    { name:"除法", about:"第 1 單元", item:"anchor", q:[0, 1, 2, 3, 4, 5, 6, 7, 8, 9] },
    { name:"公升與毫升", about:"第 2 單元", item:"bottle", q:[10, 11, 12, 13, 14, 15, 16, 17, 18, 19], stop:true },
    { name:"分數與加減", about:"第 3 單元", item:"pie", q:[20, 21, 22, 23, 24, 25, 26, 27, 28, 29] },
    { name:"圓和兩步驟問題", about:"第 4、5 單元", item:"wheel", q:[30, 31, 32, 33, 35, 36, 37, 34, 38, 39], stop:true },
    { name:"一位小數", about:"第 6 單元", item:"star", q:[40, 41, 42, 43, 44, 45, 46, 47, 48, 49] },
    { name:"時間", about:"第 7 單元", item:"glass", q:[50, 51, 52, 53, 54, 55, 57, 56, 58, 59], stop:true },
    { name:"乘與除", about:"第 8 單元", item:"flags", q:[60, 61, 62, 63, 64, 65, 66, 67, 68, 69] },
    { name:"面積", about:"第 9 單元", item:"quilt", q:[71, 70, 72, 73, 74, 75, 76, 77, 78, 79], stop:true },
    { name:"全部合起來", about:"綜合題", item:"kite", q:[82, 80, 81, 86, 87, 88, 84, 83, 85, 89] },
    { name:"難題三", about:"動動腦", item:"chest", q:[97, 94, 95, 92, 98, 91, 90, 93, 96, 99], stop:true }
  ] }
] };
