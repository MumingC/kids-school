/* 三年級下學期題庫 100 題（window.MATH3B）和休息站的換數字題（window.TWINS["3b"]）。題目和圖都是為 Kids School 自己出的，不是課本、習作或考卷的題目。
   單元照翰林版三下的順序（出處：學校公開的 114 學年度課程計畫，見 README）：
   除法、公升與毫升、分數與加減、圓、兩步驟應用問題、一位小數、時間、乘與除、面積。

   寫法和 ../math3/questions.js 不同：每一題是一個樣板函式 f，add(難度, f, 原題的數字, 換數字的方法)。
   原題 = f(原題的數字)；休息站 = f(換過的數字)，所以題目、圖、答案、提示、解析一定一起換。沒有「換數字的方法」的題目，複習時出原題。
   題號 = 加入的順序，從 0 開始。floors.js 和孩子的紀錄都用題號，所以新題只能加在最後面。
   答案的格式和 math3 一樣；dec:true 表示答案可以是小數（手機會跳出有小數點的鍵盤）。難度 4 = 難題。 */
(function(){
"use strict";
var D = window.MATH3.draw, INK = D.INK, SUN = D.SUN, SOFT = D.SOFT, BLUE = D.BLUE, RED = D.RED, WATER = "#a9d8ee";
var Q = [], T = {};
function add(lv, f, base, pick){
  var i = Q.length, q = f.apply(null, base || []); q.lv = lv; Q.push(q);
  if (pick) T[i] = function(R){ var a, n = 0, b = JSON.stringify(base); do a = pick(R); while (JSON.stringify(a) === b && ++n < 20); return f.apply(null, a); };
}
/* 選擇題：正確答案放在第 p 個 */
function mc(q, p, right, wrong){ var o = wrong.slice(); o.splice(p, 0, right); q.t = "mc"; q.o = o; q.a = p; return q; }
function fr(a, b){ return "{" + a + "/" + b + "}"; }
function ml(g){ var k = Math.floor(g / 1000), r = g % 1000; return (k ? k + " 公升" : "") + (k && r ? " " : "") + (r || !k ? r + " 毫升" : ""); }
function lm(g){ return [{ a:Math.floor(g / 1000), u:"公升" }, { a:g % 1000, u:"毫升" }]; }
function d1(x){ return Math.floor(x / 10) + (x % 10 ? "." + x % 10 : ""); }          // 十分之 x 寫成小數
function hm(h, m){ return h + " 時" + (m ? " " + m + " 分" : ""); }
function dur(x){ var h = Math.floor(x / 60), m = x % 60; return (h ? h + " 小時" : "") + (h && m ? " " : "") + (m || !h ? m + " 分鐘" : ""); }
function until(R, make, ok){ var a; do a = make(R); while (!ok.apply(null, a)); return a; }

/* ---------- 圖 ---------- */
/* 1 公升的量杯，水到 g 毫升；x 是左邊的位置 */
function cup(x, g){
  var s = D.rect(x, 190 - g * .16, 90, g * .16, WATER, WATER), i, y;
  for (i = 1; i <= 10; i++){ y = 190 - i * 16; s += D.line(x, y, x + (i % 2 ? 12 : 22), y, INK, i % 2 ? 1.5 : 2.5); if (i % 2 === 0) s += D.text(x + (i === 10 ? 52 : 44), y + (i === 10 ? 0 : 0), i === 10 ? "1 公升" : i * 100 + "", 14); }
  return s + '<path d="M' + x + " 14 V190 H" + (x + 90) + ' V14" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>';
}
function clock(h, m){
  var s = D.circ(95, 95, 86, "#fff", INK, 4), i, a, k = Math.PI / 180;
  for (i = 0; i < 60; i++){ a = i * 6 * k; s += D.line(95 + 82 * Math.sin(a), 95 - 82 * Math.cos(a), 95 + (i % 5 ? 77 : 72) * Math.sin(a), 95 - (i % 5 ? 77 : 72) * Math.cos(a), INK, i % 5 ? 1.2 : 2.5); }
  for (i = 1; i <= 12; i++) s += D.text(95 + 59 * Math.sin(i * 30 * k), 95 - 59 * Math.cos(i * 30 * k), i, 17);
  a = (h % 12 * 30 + m / 2) * k; s += D.line(95, 95, 95 + 36 * Math.sin(a), 95 - 36 * Math.cos(a), INK, 7);
  a = m * 6 * k; s += D.line(95, 95, 95 + 64 * Math.sin(a), 95 - 64 * Math.cos(a), RED, 4);
  return D.svg(190, 190, "時鐘，短針在 " + h + (m ? " 和 " + (h % 12 + 1) + " 之間" : "") + "，長針指著第 " + m + " 小格", s + D.circ(95, 95, 6, INK));
}
/* 方格紙上的圖形：# 整格；a b c d 是半格（直角在左下、右下、左上、右上）；. 空白 */
var C = 34;
function cells(rows, x0, y0){
  var s = "", w = rows[0].length, i, j;
  rows.forEach(function(r, y){ for (var x = 0; x < w; x++){ var X = x0 + x * C, Y = y0 + y * C, c = r.charAt(x), L = X + "," + Y, R = (X + C) + "," + Y, l = X + "," + (Y + C), q = (X + C) + "," + (Y + C);
    var p = { "#":[L, R, q, l], a:[L, l, q], b:[R, q, l], c:[L, R, l], d:[L, R, q] }[c]; if (p) s += '<polygon points="' + p.join(" ") + '" fill="' + SUN + '" stroke="' + INK + '" stroke-width="2" stroke-linejoin="round"/>'; } });
  return s;
}
function paper(x0, y0, w, h){ var s = "", i; for (i = 0; i <= w; i++) s += D.line(x0 + i * C, y0, x0 + i * C, y0 + h * C, "#b9c6d6", 1); for (i = 0; i <= h; i++) s += D.line(x0, y0 + i * C, x0 + w * C, y0 + i * C, "#b9c6d6", 1); return s; }
function shape(rows, alt){ var w = rows[0].length + 2, h = rows.length + 2; return D.svg(w * C + 4, h * C + 4, alt || "方格紙上的塗色圖形，每一格是 1 平方公分", paper(2, 2, w, h) + cells(rows, 2 + C, 2 + C)); }
function full(rows){ return rows.join("").replace(/[^#]/g, "").length; }
function half(rows){ return rows.join("").replace(/[^abcd]/g, "").length; }
/* 二位數除以一位數的直式，商的個位是空格 */
function long2(n, d, t, o){
  var A = String(n), left = n - d * t * 10, B = String(left), P = String(d * o), r = left - d * o, x = 92, y = 120;
  return D.svg(190, 280, n + " 除以 " + d + " 的直式，商的個位是空格", D.text(x, 25, t, 28) + D.rect(y - 16, 6, 32, 36, "#fff6da", RED) + '<path d="M62 48 H150 M62 48 Q76 68 60 92" fill="none" stroke="' + INK + '" stroke-width="2.5"/>' +
    D.text(42, 72, d, 28) + D.text(x, 72, A[0], 28) + D.text(y, 72, A[1], 28) + D.text(x, 110, d * t, 28) + D.line(72, 130, 142, 130) + D.text(x, 154, B[0], 28) + D.text(y, 154, B[1], 28) + D.text(x, 192, P[0], 28) + D.text(y, 192, P[1], 28) + D.line(72, 212, 142, 212) + D.text(y, 238, r, 28));
}

/* ========== 0–9 除法 ========== */
add(1, function(n, d){ var t = Math.floor(n / 10), o = n % 10; return { q:n + " ÷ " + d + " ＝ ？", b:[{ a:n / d, u:"" }], h:"先分 " + t + " 個十，再分 " + o + " 個一。", s:[t * 10 + " ÷ " + d + " ＝ " + t * 10 / d, o + " ÷ " + d + " ＝ " + o / d, t * 10 / d + " ＋ " + o / d + " ＝ " + n / d] }; },
  [46, 2], function(R){ var d = R(2, 4), k = Math.floor(9 / d); return [(R(1, k) * 10 + R(1, k)) * d, d]; });
add(1, function(n, d){ var t = Math.floor(n / 10), a = Math.floor(t / d), r = t % d, m = r * 10 + n % 10; return { q:"把 " + n + " 張色紙平分給 " + d + " 個小組，每個小組分到幾張？", b:[{ a:n / d, u:"張" }], h:"先分十位。分剩下的十，要和個位合起來再分。", s:["十位：" + t + " ÷ " + d + " ＝ " + a + "……" + r + "，每組先分到 " + a + " 個十。", "剩下 " + r + " 個十和 " + n % 10 + " 個一，合起來是 " + m + "。", m + " ÷ " + d + " ＝ " + m / d, "每組分到 " + n / d + " 張。"] }; },
  [72, 3], function(R){ return until(R, function(R){ var d = R(3, 7); return [d * R(12, 32), d]; }, function(n, d){ var t = Math.floor(n / 10); return n < 100 && t >= d && t % d > 0; }); });
add(1, function(n, d){ var t = Math.floor(n / 10), a = Math.floor(t / d), r = t % d, m = r * 10 + n % 10, o = Math.floor(m / d); return { q:"算算看，商是多少？餘數是多少？\n" + n + " ÷ " + d, b:[{ pre:"商", a:a * 10 + o, u:"" }, { pre:"餘數", a:m % d, u:"" }], h:"先算十位的 " + t + " ÷ " + d + "，剩下的十和個位合起來再除。", s:["十位：" + t + " ÷ " + d + " ＝ " + a + "……" + r, "個位：" + m + " ÷ " + d + " ＝ " + o + "……" + m % d, "商是 " + (a * 10 + o) + "，餘數是 " + m % d + "。"] }; },
  [59, 4], function(R){ return until(R, function(R){ return [R(41, 98), R(3, 7)]; }, function(n, d){ var t = Math.floor(n / 10), m = t % d * 10 + n % 10; return t >= d && t % d > 0 && m >= d && m % d > 0; }); });
add(1, function(n, d){ var t = Math.floor(n / 10), o = n % 10; return { q:"算算看，商是多少？餘數是多少？\n" + n + " ÷ " + d, b:[{ pre:"商", a:t / d * 10, u:"" }, { pre:"餘數", a:o, u:"" }], h:"個位的 " + o + " 不夠分的時候，商的個位要寫什麼？", s:["十位：" + t + " ÷ " + d + " ＝ " + t / d, "個位的 " + o + " 比 " + d + " 小，不夠分，商的個位寫 0。", "商是 " + t / d * 10 + "，餘數是 " + o + "。"] }; },
  [62, 3], function(R){ var d = R(3, 4); return [d * R(1, Math.floor(9 / d)) * 10 + R(1, d - 1), d]; });
add(2, function(n, d){ var h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10; return { q:n + " ÷ " + d + " ＝ ？", b:[{ a:n / d, u:"" }], h:"從百位開始，一位一位分。", s:["百位：" + h + " ÷ " + d + " ＝ " + h / d, "十位：" + t + " ÷ " + d + " ＝ " + t / d, "個位：" + o + " ÷ " + d + " ＝ " + o / d, "商是 " + n / d + "。"] }; },
  [846, 2], function(R){ var d = R(2, 3), k = Math.floor(9 / d); return [(R(1, k) * 100 + R(1, k) * 10 + R(1, k)) * d, d]; });
add(2, function(d, u){ var n = d * (100 + u), t = Math.floor(d * u / 10); return { q:"有 " + n + " 顆彈珠，平分裝進 " + d + " 個盒子。每個盒子裝幾顆？", b:[{ a:100 + u, u:"顆" }], h:"十位的 " + t + " 不夠分的時候，商的十位要寫 0。", s:["百位：" + d + " ÷ " + d + " ＝ 1", "十位的 " + t + " 比 " + d + " 小，不夠分，商的十位寫 0。", "十位和個位合起來：" + d * u + " ÷ " + d + " ＝ " + u, "商是 " + (100 + u) + "，每盒 " + (100 + u) + " 顆。"] }; },
  [6, 3], function(R){ return until(R, function(R){ return [R(3, 9), R(2, 9)]; }, function(d, u){ return d * u >= 10; }); });
add(2, function(n, d){ var h = Math.floor(n / 100), big = h >= d; return { t:"mc", q:n + " ÷ " + d + " 的商是幾位數？先想想看，不用算完。", o:["一位數", "二位數", "三位數"], a:big ? 2 : 1, h:"看百位的 " + h + " 夠不夠分給 " + d + "。", s:big ? ["百位的 " + h + " 夠分給 " + d + "，商從百位開始寫。", "所以商是三位數。"] : ["百位的 " + h + " 比 " + d + " 小，不夠分。", "要用 " + Math.floor(n / 10) + " 個十來分，商從十位開始寫。", "所以商是二位數。"] }; },
  [237, 4], function(R){ var d = R(3, 8); return [R(0, 1) ? R(d, 9) * 100 + R(11, 98) : R(1, d - 1) * 100 + R(11, 98), d]; });
add(2, function(n, d){ var t = Math.floor(Math.floor(n / 10) / d), left = n - d * t * 10, o = Math.floor(left / d); return { q:"這是 " + n + " ÷ " + d + " 的直式。□ 裡的數是多少？", b:[{ a:o, u:"" }], fig:long2(n, d, t, o), h:left + " 裡面有幾個 " + d + "？", s:["十位分完，剩下 " + left + "。", d + " × " + o + " ＝ " + d * o + "，" + d + " × " + (o + 1) + " ＝ " + d * (o + 1) + " 太大了。", "□ 是 " + o + "，商是 " + (t * 10 + o) + "，餘數是 " + left % d + "。"] }; },
  [87, 5], function(R){ return until(R, function(R){ return [R(51, 98), R(3, 8)]; }, function(n, d){ var t = Math.floor(Math.floor(n / 10) / d), l = n - d * t * 10, o = Math.floor(l / d); return t >= 1 && d * t < 10 && l >= 10 && d * o >= 10 && l % d > 0; }); });
add(2, function(n, d){ var h = Math.floor(n / 10), a = Math.floor(h / d), r = h % d, m = r * 10 + n % 10; return { q:"一條緞帶長 " + n + " 公分，每 " + d + " 公分剪成一段。最多可以剪成幾段？還剩幾公分？", b:[{ a:Math.floor(n / d), u:"段" }, { pre:"剩", a:n % d, u:"公分" }], h:"百位的 1 不夠分，用 " + h + " 個十來分。", s:["十位：" + h + " ÷ " + d + " ＝ " + a + "……" + r, "個位：" + m + " ÷ " + d + " ＝ " + Math.floor(m / d) + "……" + m % d, "最多剪成 " + Math.floor(n / d) + " 段，剩 " + n % d + " 公分。"] }; },
  [135, 8], function(R){ return until(R, function(R){ return [R(101, 199), R(4, 9)]; }, function(n, d){ var m = Math.floor(n / 10) % d * 10 + n % 10; return Math.floor(n / 10) % d > 0 && m >= d && m % d > 0; }); });
add(3, function(n, d){ var k = Math.floor(n / d), r = n % d; return { q:n + " 個人要坐小巴士，每台最多坐 " + d + " 個人。全部的人都要上車，最少要幾台？", b:[{ a:k + 1, u:"台" }], h:"坐滿以後還有人沒坐到，怎麼辦？", s:[n + " ÷ " + d + " ＝ " + k + "……" + r, k + " 台坐滿了，還有 " + r + " 個人沒坐到。", "要再多 1 台：" + k + " ＋ 1 ＝ " + (k + 1) + "（台）"] }; },
  [100, 8], function(R){ return until(R, function(R){ return [R(90, 190), R(6, 9)]; }, function(n, d){ return n % d > 0; }); });

/* ========== 10–19 公升與毫升 ========== */
add(1, function(w, p){ return [function(){ return mc({ q:"一小瓶優酪乳大約有多少？", h:"1 毫升只有幾滴，1 公升是一大瓶。", s:["1 公升是 1000 毫升，差不多是一大盒鮮奶。", "一小瓶優酪乳比 1 公升少很多，大約 200 毫升。"] }, p, "200 毫升", ["2 毫升", "20 公升", "200 公升"]); }, function(){ return mc({ q:"一個裝滿水的浴缸大約有多少水？", h:"1 公升是一大瓶。浴缸要倒很多很多瓶才會滿。", s:["1 公升差不多是一大盒鮮奶。", "浴缸要很多很多瓶才裝得滿，大約 200 公升。"] }, p, "200 公升", ["200 毫升", "2 公升", "2 毫升"]); }][w](); },
  [0, 1], function(R){ return [1, R(0, 3)]; });
add(1, function(g){ return { q:"量杯裡的水有幾毫升？", b:[{ a:g, u:"毫升" }], fig:D.svg(130, 204, "1 公升的量杯，分成 10 小格，水到第 " + g / 100 + " 小格", cup(20, g)), h:"1 公升分成 10 小格，1 小格是幾毫升？", s:["1 公升 ＝ 1000 毫升，分成 10 小格，1 小格是 100 毫升。", "水到第 " + g / 100 + " 小格，就是 " + g + " 毫升。"] }; },
  [700], function(R){ return [R.pick([300, 500, 900, 400, 600])]; });
add(1, function(k, r){ return { q:k + " 公升 " + r + " 毫升是幾毫升？", b:[{ a:k * 1000 + r, u:"毫升" }], h:"1 公升 ＝ 1000 毫升。" + k + " 公升是幾毫升？", s:[k + " 公升 ＝ " + k * 1000 + " 毫升", k * 1000 + " ＋ " + r + " ＝ " + (k * 1000 + r) + "（毫升）"] }; },
  [2, 350], function(R){ return [R(3, 8), R(11, 98) * 10]; });
add(1, function(k, r){ var g = k * 1000 + r; return { q:g + " 毫升是幾公升幾毫升？", b:lm(g), h:g + " 裡面有幾個 1000？還多多少？", s:[k * 1000 + " 毫升 ＝ " + k + " 公升", g + " － " + k * 1000 + " ＝ " + r + "（毫升）", "是 " + ml(g) + "，不是 " + r * 10 + " 毫升喔！"] }; },
  [4, 80], function(R){ return [R(2, 9), R(1, 9) * 10]; });
add(2, function(k, p){ var A = k + " 公升 70 毫升", B = k * 1000 + 500 + " 毫升", E = k + " 公升 200 毫升", F = k * 1000 - 20 + " 毫升"; return mc({ q:"哪一個最多？", h:"全部換成毫升再比。", s:[A + " ＝ " + (k * 1000 + 70) + " 毫升", E + " ＝ " + (k * 1000 + 200) + " 毫升", k * 1000 + 500 + " 最大，所以 " + B + "最多。"] }, p, B, [A, E, F]); },
  [3, 2], function(R){ return [R(2, 7), R(0, 3)]; });
add(2, function(a, x, b, y){ return { q:"茶壺裡有 " + ml(a * 1000 + x) + "的水，水壺裡有 " + ml(b * 1000 + y) + "的水。一共有幾公升幾毫升？", b:lm(a * 1000 + x + b * 1000 + y), h:"毫升加毫升。滿 1000 毫升，就換成 1 公升。", s:["毫升：" + x + " ＋ " + y + " ＝ " + (x + y) + "，就是 " + ml(x + y) + "。", "公升：" + a + " ＋ " + b + " ＋ 1 ＝ " + (a + b + 1), "一共 " + ml((a + b) * 1000 + x + y) + "。"] }; },
  [1, 650, 2, 700], function(R){ return until(R, function(R){ return [R(1, 3), R(5, 9) * 100 + R.pick([0, 50]), R(1, 4), R(5, 9) * 100]; }, function(a, x, b, y){ return x + y > 1000; }); });
add(2, function(a, x, b, y){ return { q:"水桶裡有 " + ml(a * 1000 + x) + "的水，澆花用掉 " + ml(b * 1000 + y) + "。還剩幾公升幾毫升？", b:lm((a - b) * 1000 + x - y), h:"毫升不夠減，先拿 1 公升換成 1000 毫升。", s:[ml(a * 1000 + x) + " ＝ " + (a - 1) + " 公升 " + (1000 + x) + " 毫升", "毫升：" + (1000 + x) + " － " + y + " ＝ " + (1000 + x - y), "公升：" + (a - 1) + " － " + b + " ＝ " + (a - 1 - b), "還剩 " + ml((a - b) * 1000 + x - y) + "。"] }; },
  [5, 200, 2, 650], function(R){ return [R(5, 9), R(1, 4) * 100, R(1, 3), R(5, 9) * 100 + R.pick([0, 50])]; });
add(2, function(g, h){ return { q:"把這兩個量杯的水倒在一起，一共有幾公升幾毫升？", b:lm(g + h), fig:D.svg(280, 204, "兩個 1 公升的量杯，水分別到第 " + g / 100 + " 小格和第 " + h / 100 + " 小格", cup(20, g) + cup(160, h)), h:"先看每一個量杯是幾毫升，再加起來。", s:["左邊 " + g + " 毫升，右邊 " + h + " 毫升。", g + " ＋ " + h + " ＝ " + (g + h) + "（毫升）", g + h + " 毫升 ＝ " + ml(g + h)] }; },
  [600, 700], function(R){ return until(R, function(R){ return [R(4, 9) * 100, R(4, 9) * 100]; }, function(g, h){ return g + h > 1000; }); });
add(3, function(c, L){ var k = 1000 / c; return { q:"果汁有 " + L + " 公升，每一杯倒 " + c + " 毫升。一共可以倒滿幾杯？", b:[{ a:k * L, u:"杯" }], h:"先想 1 公升可以倒幾杯。" + c + " 乘以多少是 1000？", s:["1 公升 ＝ 1000 毫升", c + " × " + k + " ＝ 1000，1 公升可以倒 " + k + " 杯。", k + " × " + L + " ＝ " + k * L + "（杯）"] }; },
  [200, 3], function(R){ return [R.pick([200, 250, 500]), R(2, 6)]; });
add(3, function(c, n){ var g = c * n; return { q:"小樂每天喝 " + c + " 毫升的牛奶。" + n + " 天一共喝了幾公升幾毫升？", b:lm(g), h:"先算一共幾毫升，再換成幾公升幾毫升。", s:[c + " × " + n + " ＝ " + g + "（毫升）", g + " 毫升 ＝ " + ml(g)] }; },
  [300, 7], function(R){ return until(R, function(R){ return [R.pick([250, 300, 350, 400, 450]), R(4, 9)]; }, function(c, n){ return c * n > 1000 && c * n % 1000 > 0; }); });

/* ========== 20–29 分數與加減 ========== */
add(1, function(k, m){ return { t:"fr", q:"每一條緞帶都平分成 " + k + " 段。塗色的部分合起來是幾分之幾條？", a:[m, k], u:"條", fig:D.svg(300, 104, "兩條一樣長的緞帶，各平分成 " + k + " 段，一共塗了 " + m + " 段", D.bar(5, 8, 290, 36, k, k) + D.bar(5, 60, 290, 36, k, m - k)), h:"1 段是幾分之幾條？一共塗了幾段？", s:["1 段是 " + fr(1, k) + " 條。", "一共塗了 " + m + " 段，就是 " + m + " 個 " + fr(1, k) + "。", "是 " + fr(m, k) + " 條，比 1 條多。"] }; },
  [5, 7], function(R){ var k = R(4, 8); return [k, R(k + 1, 2 * k - 1)]; });
add(1, function(m, k){ return { t:"fr", q:m + " 個 " + fr(1, k) + " 合起來是幾分之幾？", a:[m, k], u:"", h:k + " 個 " + fr(1, k) + " 是 1。再多 " + (m - k) + " 個呢？", s:[k + " 個 " + fr(1, k) + " 是 " + fr(k, k) + "，也就是 1。", m + " 個 " + fr(1, k) + " 就是 " + fr(m, k) + "。"] }; },
  [9, 8], function(R){ var k = R(5, 10); return [k + R(1, 3), k]; });
add(1, function(k, p){ return mc({ q:"哪一個分數比 1 大？", h:"1 是 " + fr(k, k) + "。誰的份數比 " + k + " 份還多？", s:["1 ＝ " + fr(k, k), fr(k + 1, k) + " 有 " + (k + 1) + " 份，比 " + k + " 份多，所以比 1 大。"] }, p, fr(k + 1, k), [fr(k - 1, k), fr(k, k), fr(1, k)]); },
  [6, 1], function(R){ return [R(5, 10), R(0, 3)]; });
add(1, function(k, a, b){ return { t:"fr", q:fr(a, k) + " ＋ " + fr(b, k) + " ＝ ？", a:[a + b, k], u:"", h:a + " 個 " + fr(1, k) + "，再加 " + b + " 個 " + fr(1, k) + "，一共幾個？", s:[a + " ＋ " + b + " ＝ " + (a + b) + "，一共有 " + (a + b) + " 個 " + fr(1, k) + "。", "是 " + fr(a + b, k) + "。分母不能相加喔！"] }; },
  [9, 2, 5], function(R){ var k = R(7, 12), a = R(1, k - 3); return [k, a, R(2, k - 1 - a)]; });
add(1, function(k, a, b){ return { t:"fr", q:fr(a, k) + " － " + fr(b, k) + " ＝ ？", a:[a - b, k], u:"", h:a + " 個 " + fr(1, k) + "，拿走 " + b + " 個，還剩幾個？", s:[a + " － " + b + " ＝ " + (a - b) + "，剩下 " + (a - b) + " 個 " + fr(1, k) + "。", "是 " + fr(a - b, k) + "。"] }; },
  [11, 8, 3], function(R){ var k = R(7, 12), a = R(4, k - 1); return [k, a, R(1, a - 1)]; });
add(2, function(k, a){ return { t:"fr", q:"1 － " + fr(a, k) + " ＝ ？", a:[k - a, k], u:"", h:"把 1 換成分母是 " + k + " 的分數。", s:["1 ＝ " + fr(k, k), k + " － " + a + " ＝ " + (k - a) + "，剩下 " + (k - a) + " 個 " + fr(1, k) + "。", "是 " + fr(k - a, k) + "。"] }; },
  [8, 3], function(R){ var k = R(5, 12); return [k, R(1, k - 1)]; });
add(2, function(k, a, b){ return { t:"fr", q:fr(a, k) + " ＋ " + fr(b, k) + " ＝ ？", a:[a + b, k], u:"", h:"一共有幾個 " + fr(1, k) + "？分子可以比分母大。", s:[a + " ＋ " + b + " ＝ " + (a + b) + "，一共有 " + (a + b) + " 個 " + fr(1, k) + "。", "是 " + fr(a + b, k) + "，比 1 大。"] }; },
  [7, 5, 4], function(R){ var k = R(5, 10), a = R(2, k - 1); return [k, a, R(k - a + 1, k - 1)]; });
add(2, function(k, m){ return { q:"一盒月餅有 " + k + " 個。" + fr(m, k) + " 盒是幾個月餅？", b:[{ a:m, u:"個" }], h:"1 盒平分成 " + k + " 份，" + fr(1, k) + " 盒是幾個？", s:[fr(1, k) + " 盒是 1 個月餅。", fr(m, k) + " 盒是 " + m + " 個 " + fr(1, k) + " 盒，就是 " + m + " 個月餅。", "比 1 盒多 " + (m - k) + " 個。"] }; },
  [8, 11], function(R){ var k = R.pick([6, 9, 10, 12]); return [k, k + R(1, 5)]; });
add(2, function(k, a, b){ return { t:"fr", q:"媽媽用了 " + fr(a, k) + " 包麵粉做餅乾，用了 " + fr(b, k) + " 包做鬆餅。做餅乾比做鬆餅多用了幾分之幾包？", a:[a - b, k], u:"包", h:"「多多少」要用加的還是減的？", s:["要用減法：" + fr(a, k) + " － " + fr(b, k), a + " － " + b + " ＝ " + (a - b) + "，多用了 " + fr(a - b, k) + " 包。"] }; },
  [10, 7, 4], function(R){ var k = R(6, 12), a = R(4, k - 1); return [k, a, R(1, a - 2)]; });
add(3, function(k, a, b){ return { t:"fr", q:"一瓶果汁，小安喝了 " + fr(a, k) + " 瓶，小樂喝了 " + fr(b, k) + " 瓶。還剩下幾分之幾瓶？", a:[k - a - b, k], u:"瓶", h:"先算兩個人一共喝了幾分之幾瓶，再從 1 瓶減掉。", s:["一共喝了：" + a + " ＋ " + b + " ＝ " + (a + b) + "，是 " + fr(a + b, k) + " 瓶。", "1 瓶 ＝ " + fr(k, k) + " 瓶", k + " － " + (a + b) + " ＝ " + (k - a - b) + "，還剩 " + fr(k - a - b, k) + " 瓶。"] }; },
  [9, 2, 4], function(R){ var k = R(7, 12), a = R(1, 3); return [k, a, R(2, k - a - 1)]; });

/* ========== 30–34 圓 ========== */
add(1, function(c, e, o){ var L = "甲乙丙", s = D.circ(110, 100, 78, SOFT, INK, 2.5), P = [[110, 100], [110 + 78 * Math.cos(.6), 100 + 78 * Math.sin(.6)], [66, 74]], N = [c, e, o]; P.forEach(function(p, i){ s += D.circ(p[0], p[1], 5, INK) + D.text(p[0] + (i === 1 ? 20 : 0), p[1] + (i === 1 ? 6 : 20), L.charAt(N[i]), 20, BLUE); });
  return { t:"mc", q:"哪一個點是圓心？", o:["甲", "乙", "丙"], a:c, fig:D.svg(230, 190, "一個圓，三個點分別標示甲、乙、丙", s), h:"圓心到圓周的每一個地方都一樣遠。", s:[L.charAt(c) + "在圓的正中間，到圓周的每一個地方都一樣遠，是圓心。", L.charAt(e) + "在圓周上，" + L.charAt(o) + "在圓的裡面，可是不在正中間。"] }; },
  [1, 0, 2], function(R){ return R.mix([0, 1, 2]); });
add(1, function(r){ return { q:"這個圓的半徑是 " + r + " 公分。直徑是幾公分？", b:[{ a:2 * r, u:"公分" }], fig:D.svg(200, 190, "一個圓，從圓心到圓周標示 " + r + " 公分", D.circ(100, 95, 82, SOFT, INK, 2.5) + D.line(100, 95, 182, 95, RED, 3) + D.circ(100, 95, 4, INK) + D.text(142, 78, r + " 公分", 17, BLUE)), h:"直徑通過圓心，從圓的一邊到另一邊，是幾條半徑？", s:["直徑和 2 條半徑一樣長。", r + " × 2 ＝ " + 2 * r + "（公分）"] }; },
  [4], function(R){ return [R(3, 9)]; });
add(2, function(d){ return { q:"要用圓規畫一個直徑 " + d + " 公分的圓。圓規的針尖和筆尖要張開幾公分？", b:[{ a:d / 2, u:"公分" }], h:"針尖插在圓心，筆尖畫在圓周上。這一段是半徑還是直徑？", s:["針尖到筆尖就是圓的半徑。", "半徑是直徑的一半：" + d + " ÷ 2 ＝ " + d / 2 + "（公分）"] }; },
  [10], function(R){ return [R.pick([6, 8, 12, 14, 16])]; });
add(2, function(){ return mc({ q:"哪一句話是對的？", h:"畫一個圓，再畫幾條半徑和直徑看看。", s:["從圓心到圓周的長度就是半徑，每一條都一樣長。", "直徑是半徑的 2 倍，不是半徑是直徑的 2 倍。", "圓心在圓的正中間，不在圓周上。直徑一定要通過圓心。"] }, 2, "同一個圓裡，每一條半徑都一樣長", ["半徑的長度是直徑的 2 倍", "圓心在圓周上", "直徑不用通過圓心"]); });
add(3, function(n, r){ var s = "", i, w = 60; for (i = 0; i < n; i++) s += D.circ(8 + w / 2 + i * w, 40, w / 2, SOFT, INK, 2.5) + D.circ(8 + w / 2 + i * w, 40, 3, INK); s += D.line(38, 40, 38 + w / 2, 40, RED, 3) + D.text(38, 88, "半徑 " + r + " 公分", 15, BLUE); return { q:n + " 個一樣大的圓排成一排，剛好碰在一起。每個圓的半徑是 " + r + " 公分。從最左邊到最右邊一共長幾公分？", b:[{ a:2 * r * n, u:"公分" }], fig:D.svg(16 + n * w, 104, n + " 個一樣大的圓排成一排", s), h:"從最左邊到最右邊，是幾條直徑？", s:["一條直徑：" + r + " × 2 ＝ " + 2 * r + "（公分）", n + " 個圓就是 " + n + " 條直徑。", 2 * r + " × " + n + " ＝ " + 2 * r * n + "（公分）"] }; },
  [3, 2], function(R){ return [R(3, 5), R(3, 6)]; });

/* ========== 35–39 兩步驟應用問題 ========== */
add(1, function(n, d, m){ return { q:"把 " + n + " 顆糖果平分給 " + d + " 個人，小安也分到了。後來老師又給小安 " + m + " 顆。小安現在有幾顆？", b:[{ a:n / d + m, u:"顆" }], h:"先算小安分到幾顆，再加上老師給的。", s:["分到的：" + n + " ÷ " + d + " ＝ " + n / d + "（顆）", "加上老師給的：" + n / d + " ＋ " + m + " ＝ " + (n / d + m) + "（顆）"] }; },
  [48, 4, 5], function(R){ var d = R(3, 6); return [d * R(8, 15), d, R(3, 9)]; });
add(2, function(a, b, d){ return { q:"箱子裡有紅球 " + a + " 顆、白球 " + b + " 顆。每 " + d + " 顆裝一袋，全部剛好裝完。一共裝了幾袋？", b:[{ a:(a + b) / d, u:"袋" }], h:"先算紅球和白球一共有幾顆。", s:["一共有：" + a + " ＋ " + b + " ＝ " + (a + b) + "（顆）", a + b + " ÷ " + d + " ＝ " + (a + b) / d + "（袋）"] }; },
  [28, 37, 5], function(R){ var d = R(4, 8), n = d * R(9, 15), a = R(20, n - 15); return [a, n - a, d]; });
add(2, function(a, b, c){ return { q:"一盒有 " + a + " 枝筆，" + b + " 盒裝成一箱。老師買了 " + c + " 箱，一共有幾枝筆？", b:[{ a:a * b * c, u:"枝" }], h:"先算一箱有幾枝，再算 " + c + " 箱。", s:["一箱：" + a + " × " + b + " ＝ " + a * b + "（枝）", c + " 箱：" + a * b + " × " + c + " ＝ " + a * b * c + "（枝）"] }; },
  [6, 4, 5], function(R){ return [R.pick([6, 8, 9, 12]), R(3, 6), R(2, 7)]; });
add(3, function(m, a, d){ return { q:"小樂有 " + m + " 元，先買了一本 " + a + " 元的本子。剩下的錢全部拿來買 " + d + " 元一張的貼紙，剛好用完。小樂買了幾張貼紙？", b:[{ a:(m - a) / d, u:"張" }], h:"買完本子還剩多少錢？", s:["剩下的錢：" + m + " － " + a + " ＝ " + (m - a) + "（元）", m - a + " ÷ " + d + " ＝ " + (m - a) / d + "（張）"] }; },
  [100, 28, 6], function(R){ var d, k, m; do { d = R(5, 9); k = R(9, 16); m = R.pick([100, 150]); } while (m - d * k < 15); return [m, m - d * k, d]; });
add(3, function(n, d, m){ return { q:d + " 個麵包一共 " + n + " 元，每個麵包一樣貴。一瓶豆漿 " + m + " 元。一個麵包比一瓶豆漿貴幾元？", b:[{ a:n / d - m, u:"元" }], h:"先算一個麵包多少錢。", s:["一個麵包：" + n + " ÷ " + d + " ＝ " + n / d + "（元）", "比豆漿貴：" + n / d + " － " + m + " ＝ " + (n / d - m) + "（元）"] }; },
  [84, 3, 19], function(R){ var d = R(3, 6), k = R(25, 45); return [d * k, d, k - R(3, 9)]; });

/* ========== 40–49 一位小數 ========== */
add(1, function(m){ return { dec:true, q:"一條巧克力平分成 10 格。塗色的部分是幾條？用小數寫。", b:[{ a:m / 10, u:"條" }], fig:D.svg(320, 56, "一條巧克力平分成 10 格，" + m + " 格塗色", D.bar(10, 8, 300, 38, 10, m)), h:"1 格是 " + fr(1, 10) + " 條，也就是 0.1 條。", s:["1 格是 0.1 條。", m + " 格是 " + m + " 個 0.1，就是 0." + m + " 條。"] }; },
  [7], function(R){ return [R(2, 9)]; });
add(1, function(m){ return { dec:true, q:"每一張色紙都平分成 10 格。塗色的部分合起來是幾張？用小數寫。", b:[{ a:1 + m / 10, u:"張" }], fig:D.svg(300, 104, "兩張一樣大的色紙，第一張全部塗色，第二張塗了 " + m + " 格", D.bar(5, 8, 290, 36, 10, 10) + D.bar(5, 60, 290, 36, 10, m)), h:"第一張全部塗滿了。第二張塗了幾個 0.1？", s:["第一張塗滿，是 1 張。", "第二張塗了 " + m + " 格，是 0." + m + " 張。", "合起來是 1." + m + " 張。"] }; },
  [4], function(R){ return [R(2, 9)]; });
add(1, function(a, b){ return { dec:true, q:a + " 個 1 和 " + b + " 個 0.1 合起來是多少？", b:[{ a:a + b / 10, u:"" }], h:b + " 個 0.1 是多少？", s:[a + " 個 1 是 " + a + "。", b + " 個 0.1 是 0." + b + "。", "合起來是 " + a + "." + b + "。"] }; },
  [3, 6], function(R){ return [R(2, 9), R(1, 9)]; });
add(2, function(a, b){ return { dec:true, q:a + "." + b + " 是幾個 0.1 合起來的？", b:[{ a:a * 10 + b, u:"個" }], h:"1 是 10 個 0.1。" + a + " 是幾個 0.1？", s:["1 是 10 個 0.1，" + a + " 是 " + a * 10 + " 個 0.1。", "0." + b + " 是 " + b + " 個 0.1。", a * 10 + " ＋ " + b + " ＝ " + (a * 10 + b) + "（個）"] }; },
  [2, 5], function(R){ return [R(2, 6), R(1, 9)]; });
add(2, function(k, p){ var v = [k * 10 + 1, k * 10 - 1, k * 10 - 8, 9]; return mc({ q:"哪一個數最大？", h:"先比小數點左邊的數。一樣的話，再比小數點右邊。", s:["先看小數點左邊，" + d1(v[0]) + " 的個位是 " + k + "，最大。", "右邊的數字比較大，不一定比較大。" + d1(v[1]) + " 還不到 " + k + "。", "所以 " + d1(v[0]) + " 最大。"] }, p, d1(v[0]), [d1(v[1]), d1(v[2]), "0.9"]); },
  [3, 2], function(R){ return [R(2, 8), R(0, 3)]; });
add(2, function(a, m){ var s = D.line(20, 60, 350, 60, INK, 3), i; for (i = 0; i <= 10; i++) s += D.line(35 + i * 30, i % 10 ? 52 : 44, 35 + i * 30, i % 10 ? 68 : 76, INK, i % 10 ? 2 : 3); s += D.text(35, 94, a, 20) + D.text(335, 94, a + 1, 20) + '<path d="M' + (35 + m * 30) + " 48 l-9 -18 h18 z\" fill=\"" + RED + '"/>'; return { dec:true, q:"箭頭指的地方是多少？", b:[{ a:a + m / 10, u:"" }], fig:D.svg(370, 112, "數線，" + a + " 到 " + (a + 1) + " 平分成 10 格，箭頭指著第 " + m + " 格", s), h:"從 " + a + " 到 " + (a + 1) + " 平分成 10 格，1 格是多少？", s:["1 格是 0.1。", "從 " + a + " 往右數 " + m + " 格，就是多 0." + m + "。", "箭頭指著 " + a + "." + m + "。"] }; },
  [2, 7], function(R){ return [R(1, 8), R.pick([3, 4, 6, 8, 9])]; });
add(2, function(x, y){ var c = x % 10 + y % 10; return { dec:true, q:d1(x) + " ＋ " + d1(y) + " ＝ ？", b:[{ a:(x + y) / 10, u:"" }], h:"小數點對齊。0.1 滿 10 個，就換成 1。", s:["小數點右邊：" + x % 10 + " ＋ " + y % 10 + " ＝ " + c + "，" + c + " 個 0.1 就是 " + d1(c) + "。", "小數點左邊：" + Math.floor(x / 10) + " ＋ " + Math.floor(y / 10) + " ＋ 1 ＝ " + (Math.floor(x / 10) + Math.floor(y / 10) + 1), "合起來是 " + d1(x + y) + "。"] }; },
  [16, 27], function(R){ return until(R, function(R){ return [R(12, 69), R(12, 59)]; }, function(x, y){ return x % 10 && y % 10 && x % 10 + y % 10 > 10; }); });
add(2, function(x, y){ var a = Math.floor(x / 10), b = Math.floor(y / 10); return { dec:true, q:d1(x) + " － " + d1(y) + " ＝ ？", b:[{ a:(x - y) / 10, u:"" }], h:"小數點對齊。不夠減的時候，拿 1 換成 10 個 0.1。", s:["小數點右邊 " + x % 10 + " 不夠減 " + y % 10 + "，拿 1 換成 10 個 0.1。", 10 + x % 10 + " － " + y % 10 + " ＝ " + (10 + x % 10 - y % 10) + "，小數點右邊是 " + (10 + x % 10 - y % 10) + "。", "小數點左邊：" + (a - 1) + " － " + b + " ＝ " + (a - 1 - b), "答案是 " + d1(x - y) + "。"] }; },
  [52, 18], function(R){ return until(R, function(R){ return [R(42, 98), R(12, 39)]; }, function(x, y){ return x % 10 && x % 10 < y % 10; }); });
add(2, function(n, y){ var b = Math.floor(y / 10), r = y % 10; return { dec:true, q:"一條繩子長 " + n + " 公尺，用掉了 " + d1(y) + " 公尺。還剩幾公尺？", b:[{ a:n - y / 10, u:"公尺" }], h:"把 " + n + " 想成 " + n + ".0，小數點對齊再減。", s:[n + " ＝ " + (n - 1) + " 和 10 個 0.1", "10 － " + r + " ＝ " + (10 - r) + "，小數點右邊是 " + (10 - r) + "。", "小數點左邊：" + (n - 1) + " － " + b + " ＝ " + (n - 1 - b), "還剩 " + d1(n * 10 - y) + " 公尺。"] }; },
  [4, 13], function(R){ return until(R, function(R){ return [R(4, 9), R(12, 28)]; }, function(n, y){ return y % 10; }); });
add(3, function(x, y){ return { dec:true, q:"鉛筆長 " + d1(x) + " 公分，蠟筆比鉛筆短 " + d1(y) + " 公分。兩枝筆接起來一共長幾公分？", b:[{ a:(2 * x - y) / 10, u:"公分" }], h:"先算蠟筆長幾公分。", s:["蠟筆：" + d1(x) + " － " + d1(y) + " ＝ " + d1(x - y) + "（公分）", "接起來：" + d1(x) + " ＋ " + d1(x - y) + " ＝ " + d1(2 * x - y) + "（公分）"] }; },
  [125, 38], function(R){ return until(R, function(R){ return [R(112, 168), R(23, 58)]; }, function(x, y){ return x % 10 && y % 10 && (x - y) % 10 && (2 * x - y) % 10; }); });

/* ========== 50–59 時間 ========== */
add(1, function(h){ return { q:(h < 6 ? "下午 " : "晚上 ") + h + " 時，用 24 時制來說是幾時？", b:[{ a:h + 12, u:"時" }], h:"中午是 12 時。中午以後又過了幾小時？", s:["中午 12 時以後，再過 " + h + " 小時。", "12 ＋ " + h + " ＝ " + (h + 12) + "，是 " + (h + 12) + " 時。"] }; },
  [3], function(R){ return [R.pick([1, 2, 4, 5, 7, 8, 9, 10])]; });
add(1, function(h, m){ var w = h < 18 ? "下午" : "晚上"; return { q:"火車 " + h + " 時 " + m + " 分開車。這是" + w + "幾時幾分？", b:[{ pre:w, a:h - 12, u:"時" }, { a:m, u:"分" }], h:"比 12 時多了幾小時？", s:[h + " － 12 ＝ " + (h - 12), "是" + w + " " + hm(h - 12, m) + "。"] }; },
  [20, 30], function(R){ return [R.pick([13, 14, 15, 16, 17, 18, 19, 21, 22]), R(1, 11) * 5]; });
add(1, function(h, m){ return { q:h + " 小時 " + m + " 分鐘是幾分鐘？", b:[{ a:h * 60 + m, u:"分鐘" }], h:"1 小時 ＝ 60 分鐘。" + h + " 小時是幾分鐘？", s:["60 × " + h + " ＝ " + h * 60 + "（分鐘）", h * 60 + " ＋ " + m + " ＝ " + (h * 60 + m) + "（分鐘）"] }; },
  [2, 15], function(R){ return [R(2, 4), R(2, 11) * 5]; });
add(1, function(h, m){ return { q:"小安跑操場一圈用了 " + h + " 分鐘 " + m + " 秒。這是幾秒？", b:[{ a:h * 60 + m, u:"秒" }], h:"1 分鐘 ＝ 60 秒。" + h + " 分鐘是幾秒？", s:["60 × " + h + " ＝ " + h * 60 + "（秒）", h * 60 + " ＋ " + m + " ＝ " + (h * 60 + m) + "（秒）"] }; },
  [3, 20], function(R){ return [R(2, 5), R(5, 55)]; });
add(2, function(t){ var h = Math.floor(t / 60), m = t % 60; return { q:t + " 分鐘是幾小時幾分鐘？", b:[{ a:h, u:"小時" }, { a:m, u:"分鐘" }], h:"60 分鐘是 1 小時。" + t + " 裡面有幾個 60？", s:["60 × " + h + " ＝ " + h * 60 + "，" + h * 60 + " 分鐘是 " + h + " 小時。", t + " － " + h * 60 + " ＝ " + m, "是 " + dur(t) + "。"] }; },
  [100], function(R){ return until(R, function(R){ return [R(14, 38) * 5]; }, function(t){ return t % 60; }); });
add(2, function(h, m, p){ var t = h * 60 + m + p, up = 60 - m; return { q:"現在是下午，時鐘像這樣。再過 " + p + " 分鐘是下午幾時幾分？", b:[{ a:Math.floor(t / 60), u:"時" }, { a:t % 60, u:"分" }], fig:clock(h, m), h:"先看現在幾時幾分。再過 " + up + " 分鐘就到 " + (h + 1) + " 時。", s:["現在是下午 " + hm(h, m) + "。", m + " ＋ " + p + " ＝ " + (m + p) + "，" + (m + p) + " 分是 1 小時 " + (m + p - 60) + " 分。", "所以是下午 " + hm(h + 1, m + p - 60) + "。"] }; },
  [2, 30, 45], function(R){ return until(R, function(R){ return [R(1, 5), R(5, 11) * 5, R(4, 11) * 5]; }, function(h, m, p){ return m + p > 60; }); });
add(2, function(a, x, b, y){ var t = b * 60 + y - a * 60 - x; return { q:"卡通片上午 " + hm(a, x) + "開始，上午 " + hm(b, y) + "結束。一共演了幾小時幾分鐘？", b:[{ a:Math.floor(t / 60), u:"小時" }, { a:t % 60, u:"分鐘" }], h:"分不夠減的時候，先拿 1 小時換成 60 分鐘。", s:[hm(b, y) + " ＝ " + (b - 1) + " 時 " + (60 + y) + " 分", "分：" + (60 + y) + " － " + x + " ＝ " + (60 + y - x), "時：" + (b - 1) + " － " + a + " ＝ " + (b - 1 - a), "一共演了 " + dur(t) + "。"] }; },
  [9, 40, 11, 15], function(R){ var a = R(7, 9), x = R(6, 11) * 5; return [a, x, 11, R(1, x / 5 - 1) * 5]; });
add(2, function(a, b){ return { q:"從上午 " + a + " 時到下午 " + b + " 時，經過了幾小時？", b:[{ a:12 - a + b, u:"小時" }], h:"先算到中午 12 時，再算中午以後。也可以換成 24 時制。", s:["到中午：12 － " + a + " ＝ " + (12 - a) + "（小時）", "中午以後：" + b + " 小時", 12 - a + " ＋ " + b + " ＝ " + (12 - a + b) + "（小時）"] }; },
  [10, 3], function(R){ return [R(7, 11), R(1, 5)]; });
add(3, function(h, m, p){ return { q:"電影上午 " + hm(h, m) + "開始，從家裡走到電影院要 " + p + " 分鐘。最晚要在上午幾時幾分出門？", b:[{ a:h - 1, u:"時" }, { a:60 + m - p, u:"分" }], h:"要往前算。" + m + " 分不夠減 " + p + " 分，怎麼辦？", s:[hm(h, m) + " ＝ " + (h - 1) + " 時 " + (60 + m) + " 分", 60 + m + " － " + p + " ＝ " + (60 + m - p), "最晚要在上午 " + hm(h - 1, 60 + m - p) + "出門。"] }; },
  [10, 10, 25], function(R){ return until(R, function(R){ return [R(9, 11), R(1, 5) * 5, R(3, 9) * 5]; }, function(h, m, p){ return p > m; }); });
add(3, function(h, m, p){ var t = h * 60 + m + p; return { q:"小樂寫功課花了 " + dur(h * 60 + m) + "，練琴花了 " + p + " 分鐘。一共花了幾小時幾分鐘？", b:[{ a:Math.floor(t / 60), u:"小時" }, { a:t % 60, u:"分鐘" }], h:"分鐘加分鐘。滿 60 分鐘，就換成 1 小時。", s:[m + " ＋ " + p + " ＝ " + (m + p) + "（分鐘），就是 " + dur(m + p) + "。", h + " ＋ 1 ＝ " + (h + 1) + "（小時）", "一共 " + dur(t) + "。"] }; },
  [1, 25, 50], function(R){ return until(R, function(R){ return [R(1, 2), R(3, 11) * 5, R(4, 11) * 5]; }, function(h, m, p){ return m + p > 60; }); });

/* ========== 60–69 乘與除 ========== */
add(1, function(x, d){ return { q:"□ × " + d + " ＝ " + x * d + "\n□ 是多少？", b:[{ a:x, u:"" }], h:"乘法反過來就是除法。", s:["用除法倒回去：" + x * d + " ÷ " + d + " ＝ " + x, "檢查：" + x + " × " + d + " ＝ " + x * d] }; },
  [23, 4], function(R){ return [R(12, 24), R(3, 6)]; });
add(1, function(d, x){ return { q:d + " × □ ＝ " + x * d + "\n□ 是多少？", b:[{ a:x, u:"" }], h:x * d + " 裡面有幾個 " + d + "？", s:[x * d + " ÷ " + d + " ＝ " + x, "檢查：" + d + " × " + x + " ＝ " + x * d] }; },
  [7, 14], function(R){ return [R(4, 9), R(12, 19)]; });
add(1, function(d, k){ return { q:"□ ÷ " + d + " ＝ " + k + "\n□ 是多少？", b:[{ a:d * k, u:"" }], h:"平分成 " + d + " 份，每份 " + k + "。原來一共有多少？", s:["除法反過來就是乘法。", k + " × " + d + " ＝ " + d * k, "檢查：" + d * k + " ÷ " + d + " ＝ " + k] }; },
  [5, 17], function(R){ return [R(3, 9), R(12, 26)]; });
add(2, function(k, x){ return { q:k * x + " ÷ □ ＝ " + k + "\n□ 是多少？", b:[{ a:x, u:"" }], h:"□ 個人分 " + k * x + " 個，每人 " + k + " 個。一共有幾個人？", s:["□ × " + k + " ＝ " + k * x, k * x + " ÷ " + k + " ＝ " + x, "檢查：" + k + " × " + x + " ＝ " + k * x] }; },
  [8, 12], function(R){ return [R(4, 9), R(11, 16)]; });
add(2, function(d, k, r, p){ var n = d * k + r; return mc({ q:n + " ÷ " + d + " ＝ " + k + "……" + r + "\n要檢查算得對不對，可以怎麼算？", h:"分出去的，再加上剩下的，應該是原來的數。", s:["分出去的是 " + k + " × " + d + " ＝ " + d * k + "。", "再加上剩下的：" + d * k + " ＋ " + r + " ＝ " + n, "和原來的數一樣，就是算對了。"] }, p, "先算 " + k + " × " + d + "，再加 " + r, ["先算 " + k + " × " + r + "，再加 " + d, "先算 " + k + " ＋ " + d + "，再加 " + r, "先算 " + k + " × " + d + "，再減 " + r]); },
  [4, 18, 3, 1], function(R){ var d = R(5, 9); return [d, R(12, 19), R(2, d - 1), R(0, 3)]; });
add(2, function(d, k, r){ return { q:"把一袋彈珠平分給 " + d + " 個人，每人分到 " + k + " 顆，還剩 " + r + " 顆。這袋彈珠原來有幾顆？", b:[{ a:d * k + r, u:"顆" }], h:"先算分出去幾顆，再加上剩下的。", s:["分出去：" + k + " × " + d + " ＝ " + d * k + "（顆）", "加上剩下的：" + d * k + " ＋ " + r + " ＝ " + (d * k + r) + "（顆）"] }; },
  [6, 15, 4], function(R){ var d = R(4, 9); return [d, R(12, 24), R(1, d - 1)]; });
add(2, function(n, k, p){ var a = Math.round(n / 100) * 100, t = a * k; return mc({ q:"一雙球鞋 " + n + " 元，買 " + k + " 雙大約要多少元？", h:n + " 很接近哪一個整百的數？", s:[n + " 很接近 " + a + "。", a + " × " + k + " ＝ " + t, "大約要 " + t + " 元。"] }, p, "大約 " + t + " 元", ["大約 " + (t - a) + " 元", "大約 " + (t + a) + " 元", "大約 " + t / 10 + " 元"]); },
  [398, 4, 2], function(R){ return [R(3, 7) * 100 + R.pick([-3, -2, -5, 2, 4]), R(3, 6), R(0, 3)]; });
add(2, function(d, k){ return { q:"禮堂每排放 " + d + " 張椅子，一共放了 " + d * k + " 張。放了幾排？", b:[{ a:k, u:"排" }], h:d + " 乘以多少是 " + d * k + "？", s:[d * k + " ÷ " + d + " ＝ " + k + "（排）", "檢查：" + d + " × " + k + " ＝ " + d * k] }; },
  [8, 17], function(R){ return [R(6, 9), R(13, 25)]; });
add(3, function(d, x){ return { q:"兩個數相乘是 " + d * x + "。其中一個數是 " + d + "，另一個數比 " + d + " 大多少？", b:[{ a:x - d, u:"" }], h:"先找出另一個數。", s:["另一個數：" + d * x + " ÷ " + d + " ＝ " + x, x + " － " + d + " ＝ " + (x - d)] }; },
  [7, 18], function(R){ return [R(4, 9), R(13, 24)]; });
add(3, function(x, d){ return { q:"小安算一題除法，要把一個數除以 " + d + "，可是看錯了，變成乘以 " + d + "，得到 " + x * d + "。正確的答案是多少？", b:[{ a:x / d, u:"" }], h:"先倒回去，找出原來的那個數。", s:["原來的數：" + x * d + " ÷ " + d + " ＝ " + x, "正確的算法：" + x + " ÷ " + d + " ＝ " + x / d] }; },
  [24, 4], function(R){ var d = R(3, 5); return [d * R(4, 9), d]; });

/* ========== 70–79 面積 ========== */
var S1 = [["#.#", "###", ".#."], ["##..", ".###", "..##"], ["#..", "##.", "###"], [".#.", "###", ".#.", ".#."], ["###", "#.#", "##."], ["####", "#..#"]];
add(1, function(i){ var r = S1[i], n = full(r); return { q:"每一格是 1 平方公分。塗色圖形的面積是幾平方公分？", b:[{ a:n, u:"平方公分" }], fig:shape(r), h:"數一數，塗色的有幾格？", s:["塗色的有 " + n + " 格。", "每一格 1 平方公分，面積是 " + n + " 平方公分。"] }; },
  [1], function(R){ return [R.pick([0, 2, 3, 4, 5])]; });
add(1, function(p){ return mc({ q:"大拇指的指甲，面積大約是多少？", h:"邊長 1 公分的正方形，面積是 1 平方公分。單位也要看清楚。", s:["邊長 1 公分的正方形，面積是 1 平方公分，和大拇指的指甲差不多大。", "公分是量長度的單位，量面積要用平方公分。"] }, p, "1 平方公分", ["1 公分", "50 平方公分", "100 平方公分"]); }, [1]);
add(1, function(w, h){ var r = [], i; for (i = 0; i < h; i++) r.push("#".repeat(w)); return { q:"每一格是 1 平方公分。這個長方形的面積是幾平方公分？", b:[{ a:w * h, u:"平方公分" }], fig:shape(r, "長方形，每排 " + w + " 格，有 " + h + " 排"), h:"一排有幾格？有幾排？", s:["一排有 " + w + " 格，有 " + h + " 排。", w + " × " + h + " ＝ " + w * h + "（格）", "面積是 " + w * h + " 平方公分。"] }; },
  [6, 4], function(R){ return [R(5, 8), R(3, 5)]; });
var S2 = [["b#a"], ["#a", "##"], ["b##", "##c"], ["ba", "##", "##"], ["#a.", "##a"], ["d#c", ".#."]];
function halves(r, q){ var f = full(r), h = half(r); return { q:q, b:[{ a:f + h / 2, u:"平方公分" }], fig:shape(r), h:"2 個半格可以拼成 1 格。先數整格，再數半格。", s:["整格有 " + f + " 個。", "半格有 " + h + " 個，拼起來是 " + h / 2 + " 格。", f + " ＋ " + h / 2 + " ＝ " + (f + h / 2) + "，面積是 " + (f + h / 2) + " 平方公分。"] }; }
add(2, function(i){ return halves(S2[i], "每一格是 1 平方公分。塗色圖形的面積是幾平方公分？"); }, [3], function(R){ return [R.pick([0, 2, 4, 5])]; });
var S3 = [[".ba.", "b##a", "d##c", ".dc."], ["b##a", "####", "d##c"], [".ba.", "b##a", "####"], ["#a..", "##a.", "d##a", ".###"], ["b#a", "###", "dc#"], ["ba..", "##ba", "####"]];
add(2, function(i){ return halves(S3[i], "每一格是 1 平方公分。這個圖形的面積是幾平方公分？要注意半格喔。"); }, [2], function(R){ return [R.pick([0, 1, 3, 4, 5])]; });
add(2, function(w, h){ return { q:"用 1 平方公分的小方塊鋪滿一張卡片，每排剛好放 " + w + " 個，放了 " + h + " 排。這張卡片的面積是幾平方公分？", b:[{ a:w * h, u:"平方公分" }], h:"一共用了幾個小方塊？", s:[w + " × " + h + " ＝ " + w * h + "（個）", "每個小方塊 1 平方公分，面積是 " + w * h + " 平方公分。"] }; },
  [12, 7], function(R){ return [R(11, 16), R(4, 9)]; });
var S4 = [["###", "##."], ["##", "##"], ["ba", "##", "##"], ["b##a", "####"], [".#.", "###", ".#."], ["####"]];         // 面積 5、4、5、7、5、4
var A4 = S4.map(function(r){ return full(r) + half(r) / 2; });
add(2, function(i, j, k){ var I = [i, j, k], x = 2, s = "", W; I.forEach(function(n, m){ var r = S4[n], w = r[0].length; s += paper(x, 2, w, 3) + cells(r, x, 2 + (3 - r.length) * C) + D.text(x + w * C / 2, 3 * C + 22, "甲乙丙".charAt(m), 20, BLUE); x += w * C + 26; }); W = x - 24;
  var a = I.map(function(n){ return A4[n]; }), m = Math.max.apply(null, a), z = a.indexOf(m); return { t:"mc", q:"每一格一樣大。哪一個圖形的面積最大？", o:["甲", "乙", "丙"], a:z, fig:D.svg(W, 3 * C + 38, "甲、乙、丙三個方格圖形", s), h:"數數看各有幾格。2 個半格算 1 格。", s:["甲 " + a[0] + " 格，乙 " + a[1] + " 格，丙 " + a[2] + " 格。", "甲乙丙".charAt(z) + "最多，所以面積最大。"] }; },
  [4, 3, 1], function(R){ return R.mix([3, R.pick([0, 2, 4]), R.pick([1, 5])]); });
add(2, function(w, h, a, b){ var r = [], i; for (i = 0; i < h; i++) r.push(i < b ? "#".repeat(w - a) + ".".repeat(a) : "#".repeat(w)); return { q:"每一格是 1 平方公分。這個圖形的面積是幾平方公分？", b:[{ a:w * h - a * b, u:"平方公分" }], fig:shape(r, "缺了一角的長方形"), h:"先當成完整的長方形，再減掉缺的那一塊。", s:["完整的長方形：" + w + " × " + h + " ＝ " + w * h + "（格）", "缺的那一塊：" + a + " × " + b + " ＝ " + a * b + "（格）", w * h + " － " + a * b + " ＝ " + (w * h - a * b) + "（平方公分）"] }; },
  [6, 5, 3, 2], function(R){ return [R(5, 7), R(4, 5), R(2, 3), R(2, 3)]; });
add(3, function(n){ var g = D.svg((n + n / 2 + 1) * C + 6, 2 * C + 34, "甲是一排 " + n + " 格，乙是 2 排，每排 " + n / 2 + " 格", cells(["#".repeat(n)], 3, 2 + C) + cells(["#".repeat(n / 2), "#".repeat(n / 2)], 3 + (n + 1) * C, 2) + D.text(3 + n * C / 2, 2 * C + 20, "甲", 20, BLUE) + D.text(3 + (n + 1 + n / 4) * C, 2 * C + 20, "乙", 20, BLUE)), p = 2 * n + 2, q = n + 4;
  return mc({ q:"每一格的邊長都是 1 公分。比比看，甲和乙哪裡一樣？", fig:g, h:"面積數格子，周長數外面一圈的邊。", s:["甲和乙都是 " + n + " 格，面積都是 " + n + " 平方公分。", "甲的周長是 " + p + " 公分，乙的周長是 " + q + " 公分。", "面積一樣，周長不一定一樣。"] }, 0, "面積一樣，周長不一樣", ["周長一樣，面積不一樣", "面積和周長都一樣", "面積和周長都不一樣"]); },
  [4], function(R){ return [R.pick([6, 8])]; });
add(3, function(w, h, a, b){ var r = [], i, x = 2 + C + (w - a) * C, y = 2 + C + (h - b) * C; for (i = 0; i < h; i++) r.push("#".repeat(w)); var g = shape(r, "每排 " + w + " 格、有 " + h + " 排的長方形，一部分被貼紙遮住").replace("</svg>", '<rect x="' + (x - 1) + '" y="' + (y - 1) + '" width="' + (a * C + 9) + '" height="' + (b * C + 9) + '" rx="8" fill="#7fb7a4" stroke="' + INK + '" stroke-width="2.5"/>' + D.text(x + a * C / 2 + 3, y + b * C / 2 + 3, "貼紙", 17) + "</svg>");
  return { q:"每一格是 1 平方公分。長方形有 " + h + " 排，每排 " + w + " 格，右下角被貼紙遮住了。看得到的有 " + (w * h - a * b) + " 格。被遮住的面積是幾平方公分？", b:[{ a:a * b, u:"平方公分" }], fig:g, h:"先算整個長方形有幾格。", s:["整個長方形：" + w + " × " + h + " ＝ " + w * h + "（格）", "遮住的：" + w * h + " － " + (w * h - a * b) + " ＝ " + a * b + "（格）", "被遮住的面積是 " + a * b + " 平方公分。"] }; },
  [7, 4, 3, 3], function(R){ return [R(6, 8), R(4, 5), R(2, 4), R(2, 3)]; });

/* ========== 80–89 全部合起來 ========== */
add(2, function(n, d){ var k = Math.floor(n / d), r = n % d; return { q:"一本故事書有 " + n + " 頁，小安每天看 " + d + " 頁。最少要幾天才能看完？", b:[{ a:k + 1, u:"天" }], h:"看了 " + k + " 天以後，還有沒有剩下的？", s:[n + " ÷ " + d + " ＝ " + k + "……" + r, "看了 " + k + " 天，還剩 " + r + " 頁，要再看 1 天。", k + " ＋ 1 ＝ " + (k + 1) + "（天）"] }; },
  [156, 7], function(R){ return until(R, function(R){ return [R(110, 260), R(6, 9)]; }, function(n, d){ return n % d; }); });
add(2, function(g, n, c){ return { q:"水壺裡有 " + ml(g) + "的茶，倒了 " + n + " 杯，每杯 " + c + " 毫升。水壺裡還剩幾毫升？", b:[{ a:g - n * c, u:"毫升" }], h:"先算 " + n + " 杯一共倒掉幾毫升。", s:["倒掉：" + c + " × " + n + " ＝ " + n * c + "（毫升）", ml(g) + " ＝ " + g + " 毫升", g + " － " + n * c + " ＝ " + (g - n * c) + "（毫升）"] }; },
  [1500, 6, 200], function(R){ return until(R, function(R){ return [R(12, 24) * 100, R(3, 8), R.pick([150, 200, 250])]; }, function(g, n, c){ var x = g - n * c; return g % 1000 && x > 50 && x < 900; }); });
add(1, function(m, p){ return mc({ q:"哪一個小數和 " + fr(m, 10) + " 一樣大？", h:fr(1, 10) + " 就是 0.1。" + m + " 個 0.1 是多少？", s:[fr(1, 10) + " ＝ 0.1", fr(m, 10) + " 是 " + m + " 個 0.1，就是 0." + m + "。"] }, p, "0." + m, [m + "", "1." + m, m + ".1"]); },
  [7, 3], function(R){ return [R.pick([3, 6, 8, 9]), R(0, 3)]; });
add(3, function(r){ return { q:"正方形的盒子剛好放進一個圓盤，圓盤碰到盒子的四個邊。圓盤的半徑是 " + r + " 公分。盒子的四個邊加起來是幾公分？", b:[{ a:8 * r, u:"公分" }], fig:D.svg(180, 180, "正方形裡面剛好有一個圓，圓碰到四個邊", D.rect(10, 10, 160, 160, "#fff") + D.circ(90, 90, 80, SOFT, INK, 2.5) + D.line(90, 90, 170, 90, RED, 3) + D.circ(90, 90, 4, INK) + D.text(130, 73, r + " 公分", 16, BLUE)), h:"盒子的一邊和圓的哪一段一樣長？", s:["盒子的一邊和直徑一樣長：" + r + " × 2 ＝ " + 2 * r + "（公分）", "四個邊：" + 2 * r + " × 4 ＝ " + 8 * r + "（公分）"] }; },
  [6], function(R){ return [R.pick([3, 4, 5, 7, 8, 9])]; });
add(3, function(c, n, d){ var a = c * n, g = a * d; return { q:"一杯水 " + c + " 毫升，小樂一天喝 " + n + " 杯。" + d + " 天一共喝了幾公升幾毫升？", b:lm(g), h:"先算一天喝幾毫升。", s:["一天：" + c + " × " + n + " ＝ " + a + "（毫升）", d + " 天：" + a + " × " + d + " ＝ " + g + "（毫升）", g + " 毫升 ＝ " + ml(g)] }; },
  [250, 3, 7], function(R){ return until(R, function(R){ return [R.pick([150, 200, 250]), R(3, 4), R(3, 7)]; }, function(c, n, d){ return c * n < 1000 && c * n * d > 1000 && c * n * d % 1000; }); });
add(3, function(h, m, e){ var a = 11 - h; return { q:"小安晚上 " + hm(h, m) + "睡著，隔天早上 " + e + " 時起床。一共睡了幾小時幾分鐘？", b:[{ a:a + e, u:"小時" }, { a:60 - m, u:"分鐘" }], h:"先算到半夜 12 時睡了多久，再算半夜以後。", s:["到半夜 12 時：" + hm(h, m) + "再過 " + dur(a * 60 + 60 - m) + "。", "半夜到早上 " + e + " 時：" + e + " 小時", a + " ＋ " + e + " ＝ " + (a + e) + "，一共 " + dur((a + e) * 60 + 60 - m) + "。"] }; },
  [9, 30, 6], function(R){ return [R(8, 10), R.pick([15, 20, 40, 45, 50]), R(6, 7)]; });
add(2, function(x, y, z){ return { dec:true, q:"瓶子裡有 " + d1(x) + " 公升的果汁，喝掉 " + d1(y) + " 公升，又倒進 " + d1(z) + " 公升。現在有幾公升？", b:[{ a:(x - y + z) / 10, u:"公升" }], h:"喝掉是減，倒進去是加。一步一步算。", s:["喝掉以後：" + d1(x) + " － " + d1(y) + " ＝ " + d1(x - y) + "（公升）", "倒進去以後：" + d1(x - y) + " ＋ " + d1(z) + " ＝ " + d1(x - y + z) + "（公升）"] }; },
  [15, 6, 8], function(R){ return until(R, function(R){ return [R(12, 19), R(4, 9), R(4, 9)]; }, function(x, y, z){ return (x - y) % 10 && (x - y + z) % 10; }); });
add(3, function(d, k, r){ return { q:"□ ÷ " + d + " ＝ " + k + "……" + r + "\n□ 是多少？", b:[{ a:d * k + r, u:"" }], h:"分出去的，再加上剩下的。", s:[k + " × " + d + " ＝ " + d * k, d * k + " ＋ " + r + " ＝ " + (d * k + r)] }; },
  [7, 13, 5], function(R){ var d = R(4, 9); return [d, R(12, 25), R(1, d - 1)]; });
add(3, function(w, h){ return { q:"長方形卡片的面積是 " + w * h + " 平方公分。用 1 平方公分的小方塊鋪滿，每排剛好放 " + w + " 個。一共要放幾排？", b:[{ a:h, u:"排" }], h:w + " 個一排，" + w * h + " 個可以排幾排？", s:["面積 " + w * h + " 平方公分，要用 " + w * h + " 個小方塊。", w * h + " ÷ " + w + " ＝ " + h + "（排）"] }; },
  [9, 14], function(R){ return [R(5, 9), R(11, 16)]; });
add(3, function(m, s){ var t = 2 * s; return { q:"一集卡通 " + m + " 分鐘 " + s + " 秒。連續看 2 集，一共是幾分鐘幾秒？", b:[{ a:2 * m + 1, u:"分鐘" }, { a:t - 60, u:"秒" }], h:"秒加秒。滿 60 秒，就換成 1 分鐘。", s:[s + " ＋ " + s + " ＝ " + t + "（秒），就是 1 分鐘 " + (t - 60) + " 秒。", m + " ＋ " + m + " ＋ 1 ＝ " + (2 * m + 1) + "（分鐘）", "一共 " + (2 * m + 1) + " 分鐘 " + (t - 60) + " 秒。"] }; },
  [8, 45], function(R){ return [R(5, 12), R.pick([35, 40, 50, 55])]; });

/* ========== 90–99 難題 ========== */
add(4, function(d, r){ var n = 100, L = []; while (n % d !== r){ n++; } return { q:"一個三位數除以 " + d + "，會餘 " + r + "。這個三位數最小是多少？", b:[{ a:n, u:"" }], h:"最小的三位數是 100。先算 100 ÷ " + d + "，餘數是多少？", s:["100 ÷ " + d + " ＝ " + Math.floor(100 / d) + (100 % d ? "……" + 100 % d : ""), "餘數要變成 " + r + "，還要再多 " + (n - 100) + "。", "100 ＋ " + (n - 100) + " ＝ " + n, "檢查：" + n + " ÷ " + d + " ＝ " + Math.floor(n / d) + "……" + r] }; },
  [6, 1], function(R){ return until(R, function(R){ var d = R(6, 9); return [d, R(1, d - 1)]; }, function(d, r){ return 100 % d !== r; }); });
add(4, function(x){ return { q:"甲桶的水比乙桶多 " + ml(x) + "。要從甲桶倒幾毫升到乙桶，兩桶的水才會一樣多？", b:[{ a:x / 2, u:"毫升" }], h:"不能把多的全部倒過去喔。畫兩條長條圖看看。", s:[ml(x) + " ＝ " + x + " 毫升", "如果全部倒過去，換成乙桶比較多。要把多的平分成兩半。", x / 2 + " ＋ " + x / 2 + " ＝ " + x + "，所以倒 " + x / 2 + " 毫升。"] }; },
  [1200], function(R){ return [R.pick([1400, 1600, 1800, 2400])]; });
add(4, function(k, a){ var x = k - a + 1; return { q:"{□/" + k + "} ＋ " + fr(a, k) + " 比 1 大。□ 裡最小要填多少？", b:[{ a:x, u:"" }], h:"1 是 " + fr(k, k) + "。加起來剛好是 1 的時候，□ 是多少？", s:["剛好是 1 的時候：□ ＝ " + k + " － " + a + " ＝ " + (k - a), "要比 1 大，還要再多 1 份。", k - a + " ＋ 1 ＝ " + x + "，□ 最小是 " + x + "。"] }; },
  [9, 4], function(R){ var k = R(7, 12); return [k, R(2, k - 2)]; });
add(4, function(r){ return { q:"大圓裡面有兩個一樣大的小圓，剛好碰在一起。小圓的半徑是 " + r + " 公分。大圓的直徑是幾公分？", b:[{ a:4 * r, u:"公分" }], fig:D.svg(210, 200, "一個大圓，裡面左右並排兩個一樣大的小圓", D.circ(105, 100, 92, "#fff", INK, 2.5) + D.circ(59, 100, 46, SOFT, INK, 2.5) + D.circ(151, 100, 46, SOFT, INK, 2.5) + D.line(59, 100, 105, 100, RED, 3) + D.circ(59, 100, 4, INK) + D.circ(151, 100, 4, INK) + D.text(80, 84, r + " 公分", 15, BLUE)), h:"大圓的直徑從最左邊到最右邊，通過幾條小圓的直徑？", s:["小圓的直徑：" + r + " × 2 ＝ " + 2 * r + "（公分）", "大圓的直徑剛好是 2 條小圓的直徑。", 2 * r + " × 2 ＝ " + 4 * r + "（公分）"] }; },
  [3], function(R){ return [R.pick([4, 5, 6, 7])]; });
add(4, function(a, d, k){ var x = d * k - a; return { q:"把一個數先加上 " + a + "，再除以 " + d + "，會得到 " + k + "。這個數是多少？", b:[{ a:x, u:"" }], h:"倒著想。除以 " + d + " 以前是多少？", s:["除以 " + d + " 以前：" + k + " × " + d + " ＝ " + d * k, "加上 " + a + " 以前：" + d * k + " － " + a + " ＝ " + x, "檢查：" + x + " ＋ " + a + " ＝ " + d * k + "，" + d * k + " ÷ " + d + " ＝ " + k + "。"] }; },
  [8, 4, 15], function(R){ return [R(5, 19), R(3, 8), R(11, 19)]; });
add(4, function(a, t){ return { dec:true, q:"猜猜我是誰：我比 " + a + " 大，比 " + (a + 1) + " 小。我是一位小數。我的兩個數字加起來是 " + t + "。我是多少？", b:[{ a:a + (t - a) / 10, u:"" }], h:"比 " + a + " 大、比 " + (a + 1) + " 小，小數點左邊一定是多少？", s:["小數點左邊是 " + a + "。", t + " － " + a + " ＝ " + (t - a) + "，小數點右邊是 " + (t - a) + "。", "我是 " + a + "." + (t - a) + "。"] }; },
  [3, 9], function(R){ var a = R(2, 7); return [a, a + R(2, 9)]; });
add(4, function(a, b, s){ var n = 12 - a + b, z = n * s; return { q:"有一個時鐘，每過 1 小時就會慢 " + s + " 分鐘。上午 " + a + " 時把它對準。到了下午 " + b + " 時，這個時鐘會指著幾時幾分？", b:[{ a:b - 1, u:"時" }, { a:60 - z, u:"分" }], h:"先算經過了幾小時，一共慢了幾分鐘。", s:["經過了：12 － " + a + " ＝ " + (12 - a) + "，" + (12 - a) + " ＋ " + b + " ＝ " + n + "（小時）", "一共慢了：" + s + " × " + n + " ＝ " + z + "（分鐘）", b + " 時往前 " + z + " 分鐘，是 " + hm(b - 1, 60 - z) + "。"] }; },
  [8, 2, 5], function(R){ return until(R, function(R){ return [R(7, 10), R(2, 5), R(3, 6)]; }, function(a, b, s){ return (12 - a + b) * s < 60; }); });
add(4, function(n, d, m){ return { q:d + " 盒一樣的彩色筆，一共有 " + n + " 枝。" + m + " 盒這樣的彩色筆，一共有幾枝？", b:[{ a:n / d * m, u:"枝" }], h:"先算 1 盒有幾枝。", s:["1 盒：" + n + " ÷ " + d + " ＝ " + n / d + "（枝）", m + " 盒：" + n / d + " × " + m + " ＝ " + n / d * m + "（枝）"] }; },
  [72, 3, 5], function(R){ var d = R(3, 5); return [d * R.pick([12, 16, 18, 24]), d, d + R(1, 4)]; });
add(4, function(a){ return { q:"用 " + a * a + " 個邊長 1 公分的小方塊，剛好拼成一個大正方形。大正方形的四個邊加起來是幾公分？", b:[{ a:4 * a, u:"公分" }], h:"每排的個數和排數一樣多。哪一個數乘以自己是 " + a * a + "？", s:[a + " × " + a + " ＝ " + a * a + "，每排 " + a + " 個，有 " + a + " 排。", "大正方形一邊長 " + a + " 公分。", a + " × 4 ＝ " + 4 * a + "（公分）"] }; },
  [6], function(R){ return [R.pick([4, 5, 7, 8, 9])]; });
add(4, function(n, r){ var f = 2 * n + 2 * r; return { q:"雞和兔子一共有 " + n + " 隻，數一數，一共有 " + f + " 隻腳。兔子有幾隻？", b:[{ a:r, u:"隻" }], h:"先假裝 " + n + " 隻都是雞，會有幾隻腳？少了幾隻腳？", s:["如果全部都是雞：2 × " + n + " ＝ " + 2 * n + "（隻腳）", "少了：" + f + " － " + 2 * n + " ＝ " + 2 * r + "（隻腳）", "把 1 隻雞換成 1 隻兔子，會多 2 隻腳：" + 2 * r + " ÷ 2 ＝ " + r + "（隻）", "檢查：兔子 " + r + " 隻、雞 " + (n - r) + " 隻，" + 4 * r + " ＋ " + 2 * (n - r) + " ＝ " + f + "。"] }; },
  [8, 3], function(R){ return [R(6, 10), R(2, 5)]; });

window.MATH3B = { q:Q, draw:D };
window.TWINS = window.TWINS || {}; window.TWINS["3b"] = T;
})();
