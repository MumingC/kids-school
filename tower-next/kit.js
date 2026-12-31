/* 四到六年級題庫共用的工具（window.KIT）。每個學期一個檔案：questions-4a.js、questions-4b.js……，寫法：

   var K = KIT.bank("4a", "MATH4A");
   K.add(難度, 原題的數字, R => 換過的數字, (數字…) => [題目, 答案, 提示, [解析…], 圖], 可以不寫：檢查數字合不合用的函式)

   原題 = 用原題的數字算出來的那一題；休息站 = 換過的數字，所以題目、圖、答案、提示、解析一定一起換。
   沒有換數字的方法就寫 null，複習時出原題。題號 = 加入的順序，從 0 開始，新題只能加在最後面。
   難度 1 基本、2 普通、3 多想一步、4 難題。

   答案：N(數, 單位, 數, 單位…) 填數字；P(前面的字, 數, 單位…) 前面有字的填空；FR(分子, 分母, 單位) 分數，一樣大就算對；
   FS 要最簡分數；MX(整數, 分子, 分母, 單位) 帶分數；MC(對的, 錯的…) 選擇題，順序自動排；MO([選項…], 第幾個對) 照順序的選擇題。
   文字裡 {3/8} 會排成直式分數，2{3/8} 是帶分數。 */
(function(){
"use strict";
var D = window.MATH3.draw, INK = D.INK, SUN = D.SUN, SOFT = D.SOFT, BLUE = D.BLUE, RED = D.RED, GRID = "#b9c6d6", K = {};
function hash(s){ var h = 7, i; for (i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
K.r = function(x){ return +(+x).toFixed(6); };                      // 去掉小數計算的誤差
var r6 = K.r;
K.N = function(){ var b = [], i; for (i = 0; i < arguments.length; i += 2) b.push({ a:r6(arguments[i]), u:arguments[i + 1] || "" }); return { b:b }; };
K.P = function(){ var b = [], i; for (i = 0; i < arguments.length; i += 3) b.push({ pre:arguments[i], a:r6(arguments[i + 1]), u:arguments[i + 2] || "" }); return { b:b }; };
K.FR = function(a, b, u){ return { t:"fr", a:[a, b], u:u || "" }; };
K.FS = function(a, b, u){ return { t:"fr", a:[a, b], u:u || "", simp:true }; };
K.MX = function(w, a, b, u){ return { t:"mx", a:[w, a, b], u:u || "" }; };
K.MC = function(){ return { t:"mc", o:[].slice.call(arguments).map(String), a:0, mix:true }; };
K.MO = function(o, a){ return { t:"mc", o:o.map(String), a:a }; };
K.bank = function(id, name){
  var Q = [], T = {};
  function make(f, a){
    var x = f.apply(null, a || []), q = Object.assign({ q:x[0], h:x[2], s:x[3], t:undefined, b:undefined, o:undefined, simp:undefined, dec:undefined, fig:undefined }, x[1]);   // 換過數字以後答案的種類可能不同，原題的要蓋掉
    if (x[4]) q.fig = x[4];
    if (q.b && q.b.some(function(b){ return b.a % 1; })) q.dec = true;
    if (q.mix){ var h = hash(q.q + q.o.join()), right = q.o[0], o = q.o.map(function(t, i){ return [hash(t + h + i), t]; }).sort(function(a, b){ return a[0] - b[0]; }).map(function(p){ return p[1]; }); q.o = o; q.a = o.indexOf(right); delete q.mix; }
    return q;
  }
  window[name] = { q:Q, draw:D }; window.TWINS = window.TWINS || {}; window.TWINS[id] = T;
  return Object.assign({}, K, { add:function(lv, base, pick, f, ok){
    var i = Q.length, q = make(f, base); q.lv = lv; Q.push(q);
    if (pick) T[i] = function(R){ var a, n = 0, b = JSON.stringify(base); do a = pick(R); while (++n < 400 && (JSON.stringify(a) === b || (ok && !ok.apply(null, a)))); return n < 400 ? make(f, a) : q; };
  } });
};

/* ---------- 數 ---------- */
K.fr = function(a, b){ return "{" + a + "/" + b + "}"; };
K.gcd = function(a, b){ while (b){ var t = a % b; a = b; b = t; } return a; };
K.lcm = function(a, b){ return a / K.gcd(a, b) * b; };
K.sim = function(a, b){ var g = K.gcd(a, b); return [a / g, b / g]; };
/* 分數寫成文字：整數、真分數或帶分數（不約分） */
K.mix = function(a, b){ var w = Math.floor(a / b), r = a % b; return (w || !r ? w : "") + (r ? K.fr(r, b) : ""); };
K.mixs = function(a, b){ var s = K.sim(a, b); return K.mix(s[0], s[1]); };
K.facs = function(n){ var a = [], i; for (i = 1; i <= n; i++) if (n % i === 0) a.push(i); return a; };
K.prime = function(n){ return n > 1 && K.facs(n).length === 2; };
K.pf = function(n){ var a = [], p = 2; while (n > 1){ if (n % p) p++; else { a.push(p); n /= p; } } return a; };
var CN = "零一二三四五六七八九";
function four(n, lead){ var s = "", z = false, u = ["千", "百", "十", ""], d = [1000, 100, 10, 1]; d.forEach(function(v, i){ var k = Math.floor(n / v) % 10; if (k){ if (z || (lead && !s && n < 1000)) s += "零"; lead = false; z = false; s += CN[k] + u[i]; } else if (s) z = true; }); return s; }
/* 整數的中文讀法 */
K.say = function(n){ return say(n).replace(/^一十/, "十"); };
function say(n){ if (!n) return "零"; var y = Math.floor(n / 1e8), w = Math.floor(n / 1e4) % 1e4, o = n % 1e4, s = ""; if (y) s += (y >= 1e4 ? four(Math.floor(y / 1e4)) + "兆" : "") + (y % 1e4 ? four(y % 1e4, y >= 1e4) + "億" : ""); if (w) s += four(w, !!y) + "萬"; if (o) s += four(o, !!(y || w) && (o < 1000)); return s; }
K.hm = function(h, m){ return h + " 時" + (m ? " " + m + " 分" : ""); };
K.dur = function(x, a, b){ a = a || "小時"; b = b || "分鐘"; var h = Math.floor(x / 60), m = x % 60; return (h ? h + " " + a : "") + (h && m ? " " : "") + (m || !h ? m + " " + b : ""); };
/* 大單位 k 個和小單位 r 個寫在一起，例如 3 公里 50 公尺 */
K.two = function(x, per, a, b){ var k = Math.floor(x / per), r = r6(x - k * per); return (k ? k + " " + a : "") + (k && r ? " " : "") + (r || !k ? r + " " + b : ""); };

/* ---------- 圖 ---------- */
var G = Math.PI / 180;
K.dir = function(x, y, a, len){ return [x + len * Math.cos(a * G), y - len * Math.sin(a * G)]; };   // 角度從右邊開始、逆時針
K.svg = D.svg; K.t = D.text; K.ln = D.line; K.pg = D.poly; K.ci = D.circ; K.re = D.rect;
K.path = function(d, f, c, w, more){ return '<path d="' + d + '" fill="' + (f || "none") + '" stroke="' + (c || INK) + '" stroke-width="' + (w == null ? 2.5 : w) + '" stroke-linejoin="round" stroke-linecap="round"' + (more || "") + "/>"; };
K.dash = function(x1, y1, x2, y2, c){ return K.path("M" + r6(x1) + " " + r6(y1) + "L" + r6(x2) + " " + r6(y2), "none", c || RED, 2.5, ' stroke-dasharray="7 6"'); };
/* 角的記號：從 a 度到 b 度的弧線（或直角記號）和字 */
K.arc = function(x, y, r, a, b, t, c){
  var p = K.dir(x, y, a, r), q = K.dir(x, y, b, r), m = K.dir(x, y, (a + b) / 2, r + (t && String(t).length > 3 ? 27 : 20));
  if (b - a === 90 && !t){ var k = K.dir(p[0], p[1], b, r); return K.path("M" + r6(p[0]) + " " + r6(p[1]) + "L" + r6(k[0]) + " " + r6(k[1]) + "L" + r6(q[0]) + " " + r6(q[1]), "none", RED, 2.2); }
  return K.path("M" + r6(p[0]) + " " + r6(p[1]) + "A" + r + " " + r + " 0 " + (b - a > 180 ? 1 : 0) + " 0 " + r6(q[0]) + " " + r6(q[1]), "none", c || RED, 2.5) + (t ? D.text(m[0], m[1], t, 17, c || RED) : "");
};
/* 直角記號，頂點 p，兩個方向（度） */
K.sq = function(p, a, b, r){ var u = K.dir(p[0], p[1], a, r || 12), v = K.dir(p[0], p[1], b, r || 12); return K.path("M" + r6(u[0]) + " " + r6(u[1]) + "L" + r6(u[0] + v[0] - p[0]) + " " + r6(u[1] + v[1] - p[1]) + "L" + r6(v[0]) + " " + r6(v[1]), "none", RED, 2.2); };
/* 多邊形的邊寫上字：外側 d 的距離；L 是每一邊的字（空的不寫） */
K.sides = function(p, L, d, c, size){
  var cx = 0, cy = 0; p.forEach(function(a){ cx += a[0] / p.length; cy += a[1] / p.length; });
  return p.map(function(a, i){ if (!L[i]) return ""; var b = p[(i + 1) % p.length], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2, nx = b[1] - a[1], ny = a[0] - b[0], k = Math.hypot(nx, ny), e = d || 20; if ((x - cx) * nx + (y - cy) * ny < 0){ nx = -nx; ny = -ny; } if (Math.abs(nx) > Math.abs(ny)) e += String(L[i]).length * 3.6; return D.text(x + nx / k * e, y + ny / k * e, L[i], size || 16, c || BLUE); }).join("");
};
/* 量角器：中心 (x, y)、半徑 r，兩邊指著 a 度和 b 度（內圈，從右邊的 0 開始） */
K.protractor = function(a, b){
  var x = 200, y = 200, r = 165, s = K.path("M" + (x - r) + " " + y + "A" + r + " " + r + " 0 0 1 " + (x + r) + " " + y + "Z", "#eaf5f7", "#5b7591", 2), i, p, q;
  for (i = 0; i <= 180; i += 5){ p = K.dir(x, y, i, r); q = K.dir(x, y, i, r - (i % 10 ? 7 : 13)); s += K.ln(p[0], p[1], q[0], q[1], "#5b7591", i % 10 ? 1 : 1.8); if (i % 10 === 0){ p = K.dir(x, y, i, r - 24); s += D.text(p[0], p[1] - (i % 180 ? 0 : 7), i, 12.5, INK); p = K.dir(x, y, i, r - 45); if (i % 30 === 0) s += D.text(p[0], p[1] - (i % 180 ? 0 : 7), 180 - i, 11.5, "#6b7c91"); } }
  function side(d){ var u = K.dir(x, y, d, 130), v = K.dir(x, y, d, 166), w = K.dir(x, y, d, 190); return K.ln(x, y, u[0], u[1], RED, 3.5) + K.ln(v[0], v[1], w[0], w[1], RED, 3.5); }       // 中間斷開，刻度的數字才看得到
  return K.svg(400, 222, "量角器，角的一邊對準內圈的 " + a + " 度，另一邊對準內圈的 " + b + " 度", s + side(a) + side(b) + K.ci(x, y, 5, INK) + (a ? "" : K.arc(x, y, 34, a, b)));
};
/* 一個角：一邊水平，另一邊 a 度，弧線上寫 t */
K.ang = function(a, t, alt){ var x = a > 100 ? 130 : 40, w = a > 180 ? 260 : 270, y = a > 180 ? 110 : 150, p = K.dir(x, y, a, 120); return K.svg(w, a > 180 ? 230 : 170, alt || "一個角", K.ln(x, y, x + 120, y, INK, 3.5) + K.ln(x, y, p[0], p[1], INK, 3.5) + K.arc(x, y, 30, 0, a, t)); };
/* 長方形，下面和右邊寫字 */
K.box = function(w, h, a, b, f, more, alt){ return K.svg(w + 110, h + 50, alt || "長方形，" + a + "，" + b, K.re(20, 12, w, h, f || SOFT) + D.text(20 + w / 2, h + 32, a, 16, BLUE) + D.text(w + 62, 12 + h / 2, b, 16, BLUE) + (more || "")); };
/* 平行四邊形／三角形／梯形，底在下面，虛線是高 */
K.para = function(b, h, s, B, H, side){ var y = 14, p = [[20 + s, y], [20 + s + b, y], [20 + b, y + h], [20, y + h]]; return K.svg(b + s + 100, h + 56, "平行四邊形，底 " + B + "，高 " + H + (side ? "，斜邊 " + side : ""), K.pg(p, SOFT) + K.dash(20 + s, y, 20 + s, y + h) + K.sq([20 + s, y + h], 0, 90) + D.text(20 + b / 2, y + h + 22, B, 16, BLUE) + D.text(20 + s + 12 + String(H).length * 4.4, y + h / 2, H, 16, RED) + (side ? D.text(20 + b + s / 2 + 16 + side.length * 4, y + h / 2 + 8, side, 16, BLUE) : "")); };
K.tri = function(b, h, s, B, H, more){ var y = 14, x = 26 + Math.max(0, -s), e = Math.max(b, s, b - s); return K.svg(e + 90, h + 56, "三角形，底 " + B + "，高 " + H, K.pg([[x + s, y], [x + b, y + h], [x, y + h]], SOFT) + (s < 0 || s > b ? K.dash(s < 0 ? x + s : x + b, y + h, s < 0 ? x : x + s, y + h, "#8a99ad") : "") + K.dash(x + s, y, x + s, y + h) + K.sq([x + s, y + h], s >= b ? 180 : 0, 90) + D.text(x + b / 2, y + h + 22, B, 16, BLUE) + D.text(x + s + (s < 0 ? -1 : 1) * (10 + String(H).length * 4.4), y + h * .62, H, 16, RED) + (more || "")); };
K.trap = function(a, b, h, s, A, B, H){ var y = 34, x = 20; return K.svg(Math.max(b, s + a) + 60, h + 74, "梯形，上底 " + A + "，下底 " + B + "，高 " + H, K.pg([[x + s, y], [x + s + a, y], [x + b, y + h], [x, y + h]], SOFT) + K.dash(x + s, y, x + s, y + h) + K.sq([x + s, y + h], 0, 90) + D.text(x + s + a / 2, y - 16, A, 16, BLUE) + D.text(x + b / 2, y + h + 22, B, 16, BLUE) + D.text(x + s + 10 + String(H).length * 4.4, y + h / 2, H, 16, RED)); };
/* 長條圖、折線圖：L 橫軸的字，V 數量，step 一格代表多少，n 幾格 */
K.chart = function(kind, title, L, V, step, n, yu, xu, V2, names){
  var x0 = 58, y0 = 44, H = 200, gw = Math.max(46, Math.min(70, 360 / L.length)), W = gw * L.length, k = H / n, s = D.text(x0 + W / 2, 12, title, 16), i, y;
  for (i = 0; i <= n; i++){ y = y0 + H - i * k; s += K.ln(x0, y, x0 + W, y, i ? "#cdd6e1" : INK, i ? 1 : 2.5); if (n <= 10 || i % 2 === 0) s += '<text x="' + (x0 - 8) + '" y="' + r6(y) + '" text-anchor="end" dominant-baseline="central" font-size="14" font-weight="700" fill="' + INK + '">' + r6(i * step) + "</text>"; }
  s += K.ln(x0, y0, x0, y0 + H, INK, 2.5) + D.text(x0 - 26, 30, "（" + yu + "）", 13) + (xu ? D.text(x0 + W + 24, y0 + H + 18, "（" + xu + "）", 13) : "");
  L.forEach(function(t, j){ s += D.text(x0 + gw * (j + .5), y0 + H + 18, t, 14); });
  function py(v){ return y0 + H - v / step * k; }
  function draw(V, c, d){ if (kind === "bar") V.forEach(function(v, j){ s += K.re(x0 + gw * (j + .5) - 14, py(v), 28, y0 + H - py(v), c); });
    else { s += K.path("M" + V.map(function(v, j){ return r6(x0 + gw * (j + .5)) + " " + r6(py(v)); }).join("L"), "none", c, 3, d ? ' stroke-dasharray="8 6"' : ""); V.forEach(function(v, j){ s += K.ci(x0 + gw * (j + .5), py(v), 5, c, "#fff", 1.5); }); } }
  draw(V, kind === "bar" ? SUN : RED); if (V2) draw(V2, BLUE, true);
  if (names) s += K.ln(x0 + W - 150, y0 - 12, x0 + W - 122, y0 - 12, RED, 3) + D.text(x0 + W - 104, y0 - 12, names[0], 14, RED) + K.path("M" + (x0 + W - 70) + " " + (y0 - 12) + "h28", "none", BLUE, 3, ' stroke-dasharray="8 6"') + D.text(x0 + W - 24, y0 - 12, names[1], 14, BLUE);
  return K.svg(x0 + W + 48, y0 + H + 34, (kind === "bar" ? "長條圖：" : "折線圖：") + title + "，一格代表 " + step + yu, s);
};
/* 小方塊堆：M[前後][左右] = 疊幾個，第 0 排在最後面 */
K.cubes = function(M, c){
  c = c || 30; var dx = c * .5, dy = c * .38, R = M.length, C = M[0].length, H = Math.max.apply(null, [].concat.apply([], M)), x0 = 10 + R * dx, y0 = 10 + H * c + dy, s = "", i, j, k;
  for (i = 0; i < R; i++) for (j = 0; j < C; j++) for (k = 0; k < M[i][j]; k++){ var x = x0 - (i + 1) * dx + j * c, y = y0 + (i + 1) * dy - k * c;          // 前面那一面的左下角
    s += K.path("M" + x + " " + r6(y) + "h" + c + "v-" + c + "h-" + c + "z", "#ffd24d", INK, 1.8) + K.path("M" + x + " " + r6(y - c) + "l" + dx + " -" + dy + "h" + c + "l-" + dx + " " + dy + "z", "#ffe9a6", INK, 1.8) + K.path("M" + (x + c) + " " + r6(y) + "l" + dx + " -" + dy + "v-" + c + "l-" + dx + " " + dy + "z", "#dba92f", INK, 1.8); }
  return K.svg(x0 + C * c + 12, r6(y0 + R * dy + 10), "用一樣大的正方體積木堆成的形體", s);
};
/* 長方體：a 長、b 寬、c 高是畫的大小，A B C 是寫的字 */
K.cuboid = function(a, b, c, A, B, C, more, f){
  var dx = b * .6, dy = b * .42, x = 14, y = 12 + dy;
  return K.svg(a + dx + 90, c + dy + 48, "長方體，長 " + A + "，寬 " + B + "，高 " + C, K.path("M" + x + " " + y + "h" + a + "v" + c + "h-" + a + "z", f || SOFT) + K.path("M" + x + " " + y + "l" + dx + " -" + dy + "h" + a + "l-" + dx + " " + dy + "z", "#fff") + K.path("M" + (x + a) + " " + y + "l" + dx + " -" + dy + "v" + c + "l-" + dx + " " + dy + "z", "#dbe6f1") +
    D.text(x + a / 2, y + c + 20, A, 16, BLUE) + D.text(x + a + dx / 2 + 16 + String(B).length * 3.4, y + c - dy / 2 + 14, B, 16, BLUE) + D.text(x + a + dx + 10 + String(C).length * 4.2, y - dy + c / 2, C, 16, BLUE) + (more || ""));
};
/* 扇形：從 0 度到 a 度 */
K.sector = function(x, y, r, a0, a, f){ if (a >= 360) return K.ci(x, y, r, f || SUN, INK, 2.5); var p = K.dir(x, y, a0, r), q = K.dir(x, y, a0 + a, r); return K.path("M" + r6(x) + " " + r6(y) + "L" + r6(p[0]) + " " + r6(p[1]) + "A" + r + " " + r + " 0 " + (a > 180 ? 1 : 0) + " 0 " + r6(q[0]) + " " + r6(q[1]) + "Z", f || SUN); };
/* 方格紙和方格上的圖形（座標用格子算），c 是一格的大小 */
K.grid = function(w, h, c, body, alt){ var s = "", i; for (i = 0; i <= w; i++) s += K.ln(2 + i * c, 2, 2 + i * c, 2 + h * c, GRID, 1); for (i = 0; i <= h; i++) s += K.ln(2, 2 + i * c, 2 + w * c, 2 + i * c, GRID, 1); return K.svg(w * c + 4, h * c + 4, alt || "方格紙上的圖形", s + body); };
K.gp = function(p, c, f){ return K.pg(p.map(function(a){ return [2 + a[0] * c, 2 + a[1] * c]; }), f || SUN); };
/* 數線：a 到 b，每 1 分成 n 格，箭頭指在 k 格；labels 每幾格寫一次字 */
K.nline = function(a, b, n, k, lab, mark){ var T = (b - a) * n, w = 380 / T, s = K.ln(20, 50, 420, 50), i; for (i = 0; i <= T; i++){ var big = i % n === 0; s += K.ln(30 + i * w, 50 - (big ? 13 : 8), 30 + i * w, 50 + (big ? 13 : 8), INK, big ? 3 : 1.8); if (big) s += D.text(30 + i * w, 80, lab ? lab(a + i / n) : r6(a + i / n), 18); } if (k != null) s += K.path("M" + r6(30 + k * w) + " 36l-9 -18h18z", RED, RED, 1) + (mark ? D.text(30 + k * w, 8, mark, 16, RED) : ""); return K.svg(440, 98, "數線，從 " + a + " 到 " + b + "，每 1 平分成 " + n + " 格" + (k != null ? "，箭頭指著第 " + k + " 格" : ""), s); };
K.table = D.table; K.pie = D.pie; K.bar = D.bar; K.INK = INK; K.SUN = SUN; K.SOFT = SOFT; K.BLUE = BLUE; K.RED = RED; K.WATER = "#a9d8ee"; K.GREEN = "#8cc79a";
window.KIT = K;
})();
