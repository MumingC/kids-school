/* 國中燈塔的題庫工具（window.KIT）：出題、畫圖、讀孩子打的答案、對答案。不碰畫面，所以 node 也能載入來驗算。
   題庫寫法：
     var K = KIT.bank("m7a", "M7A");
     K.add(難度, 原題的數字, R => 換過的數字, (數字…) => [題目, 答案, 提示, [解析…], 圖], 可以不寫：檢查數字合不合用的函式)
   原題 = 用原題的數字算出來的那一題；休息站 = 換過的數字。觀念題沒有數字可換就寫 K.one(難度, 題目, 答案, 提示, [解析…], 圖)，複習時選項重新排。
   題號 = 加入的順序，從 0 開始。孩子的紀錄記著題號，所以新題只能加在最後面。難度 1 基本、2 普通、3 多想一步、4 難題。

   答案：N(值, 單位, 值, 單位…)；P(前面的字, 值, 單位…)。值可以是數字、分數 [分子, 分母]、或式子的字串（例如 "3x-5"，只收化簡過的）。
        IQ("x", "≥", 3) 不等式；MC(對的, 錯的…) 選擇題，順序自動排；MO([選項…], 第幾個對) 照順序的選擇題。
   文字：{3/8} 直式分數，^{2} 上標，_{2} 下標。負號用 −（U+2212），m(n) 會寫好。 */
(function(root){
"use strict";
var INK = "#1d2a3a", SUN = "#ffd24d", SOFT = "#eef4fb", BLUE = "#2f6f8f", RED = "#c24a3a", GREEN = "#5fa673", GRID = "#c3cedb", K = {};
var n1 = function(x){ return +(+x).toFixed(1); };
K.INK = INK; K.SUN = SUN; K.SOFT = SOFT; K.BLUE = BLUE; K.RED = RED; K.GREEN = GREEN; K.WATER = "#a9d8ee";

/* ---------- 數和分數 ---------- */
K.r = function(x){ return +(+(+x).toPrecision(12)).toFixed(9); };      // 去掉小數計算的誤差
K.gcd = function(a, b){ a = Math.abs(a); b = Math.abs(b); while (b){ var t = a % b; a = b; b = t; } return a; };
K.lcm = function(a, b){ return Math.abs(a * b) / K.gcd(a, b); };
K.prime = function(n){ if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
/* 標準分解式：[[質數, 次方]…] 和它的寫法 */
K.pf = function(n){ var a = [], p = 2, k; while (n > 1){ k = 0; while (n % p === 0){ n /= p; k++; } if (k) a.push([p, k]); p++; } return a; };
K.pfs = function(a){ return a.map(function(x){ return x[0] + (x[1] > 1 ? "^{" + x[1] + "}" : ""); }).join(" × "); };
K.q = function(a, b){ if (b == null) b = 1; if (b < 0){ a = -a; b = -b; } var g = K.gcd(a, b) || 1; return [a / g, b / g]; };
function rat(x){ return Array.isArray(x) ? x : K.q(x, 1); }
K.qa = function(x, y){ x = rat(x); y = rat(y); return K.q(x[0] * y[1] + y[0] * x[1], x[1] * y[1]); };
K.qs = function(x, y){ y = rat(y); return K.qa(x, [-y[0], y[1]]); };
K.qm = function(x, y){ x = rat(x); y = rat(y); return K.q(x[0] * y[0], x[1] * y[1]); };
K.qd = function(x, y){ y = rat(y); return K.qm(x, [y[1], y[0]]); };
K.val = function(x){ return Array.isArray(x) ? x[0] / x[1] : x; };
/* m 寫成文字（負號是 −）；p 負數加括號；pm 接在後面：「 + 3」「 − 3」；fr 分數（不約分）；mx 帶分數 */
K.m = function(x){ if (Array.isArray(x)) return x[1] === 1 ? K.m(x[0]) : (x[0] < 0 ? "−" : "") + "{" + Math.abs(x[0]) + "/" + x[1] + "}"; x = K.r(x); return (x < 0 ? "−" : "") + String(Math.abs(x)); };
K.p = function(x){ return K.val(x) < 0 ? "（" + K.m(x) + "）" : K.m(x); };
K.neg = function(x){ return Array.isArray(x) ? [-x[0], x[1]] : -x; };
K.pm = function(x){ return K.val(x) < 0 ? " − " + K.m(K.neg(x)) : " + " + K.m(x); };
K.fr = function(a, b){ return (a * b < 0 ? "−" : "") + "{" + Math.abs(a) + "/" + Math.abs(b) + "}"; };
K.mx = function(x){ x = rat(x); var a = Math.abs(x[0]), w = Math.floor(a / x[1]), r = a % x[1]; return (x[0] < 0 ? "−" : "") + (w || !r ? w : "") + (r ? "{" + r + "/" + x[1] + "}" : ""); };
/* 一次式：T([3, "x"], [-5, ""]) → 3x − 5 */
K.T = function(){ var s = ""; [].forEach.call(arguments, function(t){ var c = t[0], v = t[1], z = K.val(c); if (!z) return; var a = K.m(z < 0 ? K.neg(c) : c); if (v && a === "1") a = ""; s += (s ? (z < 0 ? " − " : " + ") : z < 0 ? "−" : "") + a + v; }); return s || "0"; };

/* ---------- 答案 ---------- */
function blank(pre, v, u){
  var b = { pre:pre || "", u:u || "" };
  if (typeof v === "string"){ b.e = v; b.s = v.replace(/-/g, " − ").replace(/\+/g, " + ").replace(/^ − /, "−").replace(/(\d+)\/(\d+)/g, "{$1/$2}"); }
  else { b.a = K.val(v); b.s = K.m(Array.isArray(v) ? K.q(v[0], v[1]) : v); }
  return b;
}
K.N = function(){ var b = [], i; for (i = 0; i < arguments.length; i += 2) b.push(blank("", arguments[i], arguments[i + 1])); return { b:b }; };
K.P = function(){ var b = [], i; for (i = 0; i < arguments.length; i += 3) b.push(blank(arguments[i], arguments[i + 1], arguments[i + 2])); return { b:b }; };
K.IQ = function(pre, op, v, u){ var b = blank(pre, v, u); b.op = op; b.s = op + " " + b.s; return { b:[b] }; };
K.MC = function(){ return { t:"mc", o:[].map.call(arguments, String), a:0, mix:true }; };
K.MO = function(o, a){ return { t:"mc", o:o.map(String), a:a }; };
function hash(s){ var h = 7, i; for (i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return h >>> 0; }
/* 選項的順序由題目決定（salt 不同順序就不同），正確答案不會固定在同一格 */
K.shuffle = function(q, salt){ if (!q.mix) return q; var right = q.o[q.a], h = hash(q.q + q.o.join() + (salt || "")), o = q.o.map(function(t, i){ return [hash(t + h + i), t]; }).sort(function(a, b){ return a[0] - b[0]; }).map(function(p){ return p[1]; }); return Object.assign({}, q, { o:o, a:o.indexOf(right) }); };
K.bank = function(id, name, opt){                        // opt.m = 數學：單獨的小寫字母排成斜體，鍵盤補負號和分數線
  var Q = [], T = {};
  function make(f, a){ var x = f.apply(null, a || []), q = Object.assign({ q:x[0], h:x[2], s:x[3] }, opt, x[1]); if (x[4]) q.fig = x[4]; return K.shuffle(q); }
  root[name] = { q:Q }; root.TWINS = root.TWINS || {}; root.TWINS[id] = T;
  return Object.assign({}, K, {
    add:function(lv, base, pick, f, ok){
      var i = Q.length, q = make(f, base); q.lv = lv; Q.push(q);
      if (pick) T[i] = function(R){ var a, n = 0, b = JSON.stringify(base); do a = pick(R); while (++n < 500 && (JSON.stringify(a) === b || (ok && !ok.apply(null, a)))); return n < 500 ? make(f, a) : q; };
    },
    one:function(lv, q, a, h, s, fig){ var x = Object.assign({ q:q, h:h, s:s, lv:lv }, opt, a); if (fig) x.fig = fig; Q.push(K.shuffle(x)); }
  });
};

/* ---------- 讀孩子打的答案 ---------- */
function clean(s){
  s = String(s == null ? "" : s); if (s.normalize) s = s.normalize("NFKC");
  return s.replace(/[\u2212\u2013\u2014\u2010\u2011\u30fc\ufe63]/g, "-").replace(/\u2044|÷/g, "/").replace(/[。·・]/g, ".").replace(/,/g, "").replace(/又/g, " ").replace(/\s+/g, " ").trim();
}
/* 讀一個數：−3、2.5、-3/4、-1 1/2、1又1/2；讀不懂就回傳 null。{ v 值, low 約分了嗎 } */
K.num = function(s, u){
  s = clean(s); u = clean(u || "");
  if (u && s.length > u.length && s.slice(-u.length) === u) s = s.slice(0, -u.length).trim();
  s = s.replace(/^[a-zA-Z]\s*=\s*/, "").replace(/[\u4e00-\u9fff%°℃]+$/, "").trim().replace(/^([+-]) /, "$1").replace(/ ?\/ ?/g, "/");
  var k = s.match(/^([+-]?)\((.+)\)$/); if (k) s = k[1] === "-" ? (k[2].charAt(0) === "-" ? k[2].slice(1) : "-" + k[2]) : k[2];
  var x = s.match(/^([+-]?)(\d{1,12}) (\d{1,6})\/(\d{1,6})$/);
  if (x) return +x[4] && +x[3] < +x[4] ? { v:(x[1] === "-" ? -1 : 1) * (+x[2] + x[3] / x[4]), low:K.gcd(+x[3], +x[4]) === 1 } : null;
  x = s.match(/^([+-]?\d{1,12})\/([+-]?\d{1,6})$/);
  if (x) return +x[2] ? { v:x[1] / x[2], low:K.gcd(+x[1], +x[2]) === 1 && Math.abs(+x[2]) !== 1 } : null;
  return /^[+-]?(\d{1,13}(\.\d{1,6})?|\.\d{1,6})$/.test(s) ? { v:+s, low:true } : null;
};
/* 讀一個式子，變成 { 單項: 係數 }。3x-5、-(1/2)x、x/2、(7x-5)/6 都可以；1/2x 當作二分之一 x */
K.poly = function(s){
  s = clean(s).replace(/ /g, "").replace(/×|\*/g, "*").replace(/[A-Z]/g, function(c){ return c.toLowerCase(); }).replace(/^[a-z]=/, ""); var i = 0, bad = false;
  if (!s || /[^\da-z.+\-*\/()]/.test(s)) return null;
  function add(a, b, k){ var o = Object.assign({}, a); Object.keys(b).forEach(function(t){ o[t] = K.r((o[t] || 0) + k * b[t]); if (Math.abs(o[t]) < 1e-9) delete o[t]; }); return o; }
  function mul(a, b){ var o = {}; Object.keys(a).forEach(function(p){ Object.keys(b).forEach(function(q){ var t = (p + q).split("").sort().join(""); o = add(o, (function(){ var z = {}; z[t] = a[p] * b[q]; return z; })(), 1); }); }); return o; }
  function sum(){ var v = prod(), c; while (!bad && (s.charAt(i) === "+" || s.charAt(i) === "-")){ c = s.charAt(i++); v = add(v, prod(), c === "+" ? 1 : -1); } return v; }
  function prod(){ var v = unary(), c, d; for (;;){ c = s.charAt(i); if (bad || !c || /[+\-)]/.test(c)) return v; if (c === "*"){ i++; v = mul(v, unary()); } else if (c === "/"){ i++; d = unary(); if (Object.keys(d).join() !== "" || !d[""]){ bad = true; return v; } v = mul(v, { "":1 / d[""] }); } else v = mul(v, atom()); } }
  function unary(){ var c = s.charAt(i); if (c === "-" || c === "+"){ i++; return c === "-" ? mul({ "":-1 }, unary()) : unary(); } return atom(); }
  function atom(){ var c = s.charAt(i), m, o = {}; if (c === "("){ i++; o = sum(); if (s.charAt(i++) !== ")") bad = true; return o; } if (/[a-z]/.test(c)){ i++; o[c] = 1; return o; } m = s.slice(i).match(/^(\d+(\.\d+)?|\.\d+)/); if (!m){ bad = true; return o; } i += m[0].length; if (+m[0]) o[""] = +m[0]; return o; }
  var v = sum(); return bad || i < s.length ? null : v;
};
/* 化簡了嗎：每一種項只出現一次，沒有多的括號，分數約分 */
function tidy(s){
  s = clean(s).replace(/ /g, "").replace(/^[a-zA-Z]=/, ""); var x = s.match(/^[+-]?\((.+)\)\/\d+$/); if (x && !/[()]/.test(x[1])) s = x[1];
  s = s.replace(/\(([+-]?\d+(?:\/\d+)?)\)/g, "$1"); if (/[()*×]/.test(s)) return false;
  var seen = {}, ok = true; (s.replace(/([^+\-])-/g, "$1+-").split("+")).forEach(function(t){ if (!t) return; var v = t.replace(/[^a-zA-Z]/g, ""), f = t.match(/(\d+)[a-zA-Z]*\/(\d+)/); if (seen[v]) ok = false; seen[v] = 1; if (f && K.gcd(+f[1], +f[2]) !== 1) ok = false; if (/^[+-]?0/.test(t) && !/^[+-]?0\./.test(t) && s !== t) ok = false; });
  return ok;
}
function same(a, b){ return Object.keys(Object.assign({}, a, b)).every(function(t){ return Math.abs((a[t] || 0) - (b[t] || 0)) < 1e-7; }); }
/* 對答案。raw 是每一格打的字；選擇題 raw 是選項的號碼。回傳 { ok:[每一格], unread 讀不懂的格子（-1 表示都讀得懂）, nudge 值對了但還要化簡的格子 } */
K.judge = function(q, raw){
  if (q.t === "mc") return { ok:[raw === q.a], unread:-1, nudge:-1 };
  var un = -1, nu = -1, ok = q.b.map(function(b, j){
    var s = raw[j], v, good, low;
    if (b.op){ var op = String(s).charAt(0); v = K.num(String(s).slice(1), b.u); good = v && op === b.op && Math.abs(v.v - b.a) < 1e-9; low = v && v.low; if (!/[＞＜≥≤]/.test(op)) v = null; }
    else if (b.e){ v = K.poly(s); good = v && same(v, K.poly(b.e)); low = tidy(s); }
    else { v = K.num(s, b.u); good = v && Math.abs(v.v - b.a) <= 1e-9 * Math.max(1, Math.abs(b.a)); low = v && v.low; }
    if (!v){ if (un < 0) un = j; return false; }
    if (good && !low && nu < 0) nu = j;
    return !!good;
  });
  return { ok:ok, unread:un, nudge:ok.every(Boolean) ? nu : -1 };
};

/* ---------- 文字排版：分數、上標、下標 ---------- */
K.esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]; }); };
K.rich = function(s, math){
  s = String(s == null ? "" : s);
  if (math) s = s.replace(/ ?（ ?/g, "（").replace(/ ?） ?/g, "）").replace(/(^|[^A-Za-z])([a-z])(?![A-Za-z])/g, "$1\u0005$2\u0006").replace(/(^|[^A-Za-z\u0005])([a-z])(?=\u0005)/g, "$1\u0005$2\u0006");
  s = K.esc(s).replace(/\^\{([^{}]*)\}/g, "\u0001$1\u0002").replace(/_\{([^{}]*)\}/g, "\u0003$1\u0004");
  s = s.replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g, function(_, a, b){ return '<span class="fr" role="img" aria-label="' + (b + " 分之 " + a).replace(/[\u0001-\u0006]/g, "") + '"><span>' + a + "</span><span>" + b + "</span></span>"; });
  return s.replace(/\u0001/g, "<sup>").replace(/\u0002/g, "</sup>").replace(/\u0003/g, "<sub>").replace(/\u0004/g, "</sub>").replace(/\u0005/g, '<i class="v">').replace(/\u0006/g, "</i>");
};

/* ---------- 畫圖（座標是像素，y 往下） ---------- */
K.svg = function(w, h, alt, body){ return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n1(w) + " " + n1(h) + '" width="' + n1(w) + '" role="img" aria-label="' + K.esc(alt) + '">' + body + "</svg>"; };
K.ln = function(x1, y1, x2, y2, c, w, dash){ return '<line x1="' + n1(x1) + '" y1="' + n1(y1) + '" x2="' + n1(x2) + '" y2="' + n1(y2) + '" stroke="' + (c || INK) + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + (dash === true ? "7 6" : dash) + '"' : "") + "/>"; };
K.re = function(x, y, w, h, f, c, sw, rx){ return '<rect x="' + n1(x) + '" y="' + n1(y) + '" width="' + n1(w) + '" height="' + n1(h) + '" fill="' + (f || "none") + '" stroke="' + (c || INK) + '" stroke-width="' + (sw == null ? 2 : sw) + '"' + (rx ? ' rx="' + rx + '"' : "") + "/>"; };
K.ci = function(x, y, r, f, c, w){ return '<circle cx="' + n1(x) + '" cy="' + n1(y) + '" r="' + n1(r) + '" fill="' + (f || "none") + '" stroke="' + (c || INK) + '" stroke-width="' + (w == null ? 2 : w) + '"/>'; };
K.el = function(x, y, a, b, f, c, w){ return '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(a) + '" ry="' + n1(b) + '" fill="' + (f || "none") + '" stroke="' + (c || INK) + '" stroke-width="' + (w == null ? 2 : w) + '"/>'; };
K.t = function(x, y, t, size, c, anchor){ return '<text x="' + n1(x) + '" y="' + n1(y) + '" text-anchor="' + (anchor || "middle") + '" dominant-baseline="central" font-size="' + (size || 16) + '" font-weight="700" fill="' + (c || INK) + '">' + K.esc(t) + "</text>"; };
K.pg = function(p, f, c, w){ return '<polygon points="' + p.map(function(a){ return n1(a[0]) + "," + n1(a[1]); }).join(" ") + '" fill="' + (f || "none") + '" stroke="' + (c || INK) + '" stroke-width="' + (w == null ? 2.5 : w) + '" stroke-linejoin="round"/>'; };
K.path = function(d, f, c, w, more){ return '<path d="' + d + '" fill="' + (f || "none") + '" stroke="' + (c || INK) + '" stroke-width="' + (w == null ? 2.5 : w) + '" stroke-linejoin="round" stroke-linecap="round"' + (more || "") + "/>"; };
/* 箭頭：從 (x1,y1) 指到 (x2,y2)；mid = 箭頭畫在中間（光線用） */
K.ar = function(x1, y1, x2, y2, c, w, mid, dash){
  var L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, k = mid ? .55 : 1, hx = x1 + (x2 - x1) * k, hy = y1 + (y2 - y1) * k, z = 6 + (w || 2.5) * 1.6; c = c || INK;
  return K.ln(x1, y1, mid ? x2 : x2 - ux * z * .7, mid ? y2 : y2 - uy * z * .7, c, w, dash) + '<polygon points="' + [[hx, hy], [hx - ux * z - uy * z * .5, hy - uy * z + ux * z * .5], [hx - ux * z + uy * z * .5, hy - uy * z - ux * z * .5]].map(function(p){ return n1(p[0]) + "," + n1(p[1]); }).join(" ") + '" fill="' + c + '"/>';
};
K.dir = function(x, y, a, len){ var g = Math.PI / 180; return [x + len * Math.cos(a * g), y - len * Math.sin(a * g)]; };
/* 數線：a 到 b，每 s 一格；lab(值) 回傳要寫的字（不寫就每格都寫）；P = [[值, 名字]…]；
   R = { from, to, open, close } 畫範圍，from／to 可以是 null（往外一直延伸），op1／op2 = true 表示空心 */
K.line = function(a, b, s, lab, P, R){
  var k = Math.round((b - a) / s), w = Math.min(60, 400 / k), W = w * k, x0 = 34, y = 60, x = function(v){ return x0 + (v - a) / s * w; }, h = K.ar(8, y, x0 + W + 28, y, INK, 2.5), i, v, t;
  for (i = 0; i <= k; i++){ v = K.r(a + i * s); t = lab ? lab(v) : K.m(v); h += K.ln(x(v), y - 7, x(v), y + 7, INK, 2); if (t !== "" && t != null) h += K.t(x(v), y + 25, t, 15); }
  if (R){ var p = R.from == null ? 8 : x(R.from), q = R.to == null ? x0 + W + 26 : x(R.to), u = y - 26; h += R.to == null ? K.ar(p, u, q, u, RED, 3.5) : R.from == null ? K.ar(q, u, p, u, RED, 3.5) : K.ln(p, u, q, u, RED, 3.5);
    if (R.from != null) h += K.ln(p, u, p, y, RED, 1.5) + K.ci(p, u, 6, R.op1 ? "#fff" : RED, RED, 3); if (R.to != null) h += K.ln(q, u, q, y, RED, 1.5) + K.ci(q, u, 6, R.op2 ? "#fff" : RED, RED, 3); }
  (P || []).forEach(function(z){ h += K.ci(x(z[0]), y, 5.5, RED, RED) + K.t(x(z[0]), y - 24, z[1], 18, RED); });
  return K.svg(x0 + W + 36, 98, R && R.alt || "數線", h);
};
/* 直角坐標：範圍 x0..x1、y0..y1，一格 c 像素；P = [[x, y, 名字, 字往哪邊]…]，L = [[a, b, c 的 ax+by=c, 顏色, 名字]…] */
/* 折線：點是 [x, y]，畫在 w × h 的框裡；xt、yt 是要寫的刻度 */
K.graph = function(o){ var x0 = 58, y0 = 42, w = 300, h = 180, X = v => x0 + (v - o.x[0]) / (o.x[1] - o.x[0]) * w, Y = v => y0 + h - (v - o.y[0]) / (o.y[1] - o.y[0]) * h, s = "", i;
  (o.yt || []).forEach(v => { s += K.ln(x0, Y(v), x0 + w, Y(v), "#dfe6ee", 1) + K.t(x0 - 8, Y(v), String(v).replace("-", "−"), 13, INK, "end"); }); (o.xt || []).forEach(v => { s += K.ln(X(v), y0 + h, X(v), y0 + h + 5, INK, 2) + K.t(X(v), y0 + h + 17, v, 13); });
  s += K.ar(x0, y0 + h, x0 + w + 16, y0 + h, INK, 2.2) + K.ar(x0, y0 + h, x0, y0 - 14, INK, 2.2) + K.t(x0 - 6, 16, o.yl, 14, INK, "start") + K.t(x0 + w + 10, y0 + h + (o.xt ? 38 : 20), o.xl, 14, INK, "end");
  o.L.forEach(l => { var p = l.p.map(q => [X(q[0]), Y(q[1])]), n = p.length, k, d = "M" + p[0].map(v => v.toFixed(1)).join(" "), g = [], m = [];
    for (k = 0; k < n - 1; k++) g[k] = (p[k + 1][1] - p[k][1]) / ((p[k + 1][0] - p[k][0]) || 1);
    /* 單調的平滑曲線：頂點和谷底就在給的點上，中間不會多出起伏 */
    for (k = 0; k < n; k++) m[k] = k === 0 ? g[0] : k === n - 1 ? g[n - 2] : g[k - 1] * g[k] <= 0 ? 0 : 2 * g[k - 1] * g[k] / (g[k - 1] + g[k]);
    for (k = 1; k < n; k++) { var e = (p[k][0] - p[k - 1][0]) / 3; d += l.smooth ? "C" + [p[k - 1][0] + e, p[k - 1][1] + m[k - 1] * e, p[k][0] - e, p[k][1] - m[k] * e, p[k][0], p[k][1]].map(v => v.toFixed(1)).join(" ") : "L" + p[k].map(v => v.toFixed(1)).join(" "); }
    s += K.path(d, "none", l.c || RED, 3, l.dash ? ' stroke-dasharray="8 6"' : ""); if (l.t) s += K.t(X(l.at[0]), Y(l.at[1]), l.t, 15, l.c || RED); });
  return K.svg(x0 + w + 28, y0 + h + (o.xt ? 50 : 34), o.alt, s); };
K.plane = function(x0, x1, y0, y1, c, P, L, alt, num){
  var X = function(v){ return 18 + (v - x0) * c; }, Y = function(v){ return 18 + (y1 - v) * c; }, W = X(x1) + 30, H = Y(y0) + 18, h = "", i, step = num || (c < 20 ? 2 : 1);
  for (i = x0; i <= x1; i++) h += K.ln(X(i), Y(y0), X(i), Y(y1), GRID, 1); for (i = y0; i <= y1; i++) h += K.ln(X(x0), Y(i), X(x1), Y(i), GRID, 1);
  h += K.ar(X(x0) - 10, Y(0), X(x1) + 16, Y(0), INK, 2.2) + K.ar(X(0), Y(y0) + 10, X(0), Y(y1) - 14, INK, 2.2) + K.t(X(x1) + 23, Y(0) + 1, "x", 16) + K.t(X(0) + 14, Y(y1) - 9, "y", 16) + K.t(X(0) - 9, Y(0) + 11, "O", 13);
  for (i = x0; i <= x1; i++) if (i && i % step === 0) h += K.t(X(i), Y(0) + 12, K.m(i), 12); for (i = y0; i <= y1; i++) if (i && i % step === 0) h += K.t(X(0) - 6, Y(i), K.m(i), 12, INK, "end");
  (L || []).forEach(function(l){ var a = l[0], b = l[1], k = l[2], q = [];         // 直線和圖的邊界的交點
    if (b){ [x0, x1].forEach(function(x){ var y = (k - a * x) / b; if (y >= y0 - 1e-9 && y <= y1 + 1e-9) q.push([x, y]); }); }
    if (a){ [y0, y1].forEach(function(y){ var x = (k - b * y) / a; if (x >= x0 - 1e-9 && x <= x1 + 1e-9) q.push([x, y]); }); }
    q.sort(function(m, n){ return m[0] - n[0] || m[1] - n[1]; }); var s = q[0], e = q[q.length - 1]; h += K.ln(X(s[0]), Y(s[1]), X(e[0]), Y(e[1]), l[3] || RED, 3); if (l[4]){ var g = l[5] === "s" ? s : e; h += K.t(X(g[0]) + (l[6] || 14), Y(g[1]) + (l[7] || 12), l[4], 16, l[3] || RED); } });
  (P || []).forEach(function(p){ var d = { u:[0, -16], d:[0, 17], l:[-14, -10], r:[14, -10] }[p[3] || "r"]; if (p[1] === 0 && p[3] === "d") d = [0, 31];       // x 軸上的點，名字寫在刻度數字下面
    h += K.ci(X(p[0]), Y(p[1]), 5, RED, "#fff", 1.5) + (p[2] ? K.t(X(p[0]) + d[0], Y(p[1]) + d[1], p[2], 17, RED) : ""); });
  return K.svg(W, H, alt || "直角坐標平面", h);
};
/* 表格：第一列是標題；side = 第一欄也是標題 */
K.table = function(rows, cap, side){ return '<table class="tb">' + (cap ? "<caption>" + K.rich(cap) + "</caption>" : "") + rows.map(function(r, i){ return "<tr>" + r.map(function(c, j){ return i === 0 || (side && j === 0) ? '<th scope="' + (i === 0 ? "col" : "row") + '">' + K.rich(c) + "</th>" : "<td>" + K.rich(c) + "</td>"; }).join("") + "</tr>"; }).join("") + "</table>"; };
/* 長條圖 bar、折線圖 line、直方圖 hist：L 橫軸的字，V 數量，step 一格多少，n 幾格；hist 的 L 比 V 多一個（組界） */
K.chart = function(kind, title, L, V, step, n, yu, xu){
  var x0 = 54, y0 = 48, H = 190, gw = Math.max(kind === "hist" ? 48 : 52, Math.min(70, 340 / V.length)), W = gw * V.length + (kind === "hist" ? 24 : 0), k = H / n, off = kind === "hist" ? 12 : 0, h = K.t(x0 + W / 2, 12, title, 16), i, py = function(v){ return y0 + H - v / step * k; };
  for (i = 0; i <= n; i++) h += K.ln(x0, y0 + H - i * k, x0 + W, y0 + H - i * k, i ? GRID : INK, i ? 1 : 2.5) + (n <= 10 || i % 2 === 0 ? K.t(x0 - 8, y0 + H - i * k, K.r(i * step), 14, INK, "end") : "");
  h += K.ln(x0, y0, x0, y0 + H, INK, 2.5) + K.t(x0 - 6, 32, "（" + yu + "）", 13) + (xu ? K.t(x0 + W + 8, y0 + H + 18, "（" + xu + "）", 13, INK, "start") : "");
  if (kind === "line") h += K.path("M" + V.map(function(v, j){ return n1(x0 + gw * (j + .5)) + " " + n1(py(v)); }).join("L"), "none", RED, 3) + V.map(function(v, j){ return K.ci(x0 + gw * (j + .5), py(v), 5, RED, "#fff", 1.5); }).join("");
  else V.forEach(function(v, j){ h += kind === "hist" ? K.re(x0 + off + gw * j, py(v), gw, y0 + H - py(v), SUN) : K.re(x0 + gw * (j + .5) - 15, py(v), 30, y0 + H - py(v), SUN); });
  L.forEach(function(t, j){ h += K.t(kind === "hist" ? x0 + off + gw * j : x0 + gw * (j + .5), y0 + H + 18, t, 14); });
  return K.svg(x0 + W + (xu ? 24 + String(xu).length * 14 : 16), y0 + H + 34, title, h);
};
/* 小方塊堆：M[前後][左右] = 疊幾個，第 0 排在最後面 */
K.cubes = function(M, c){
  c = c || 32; var dx = c * .5, dy = c * .38, R = M.length, C = M[0].length, H = Math.max.apply(null, [].concat.apply([], M)), x0 = 10 + R * dx, y0 = 10 + H * c + dy, s = "", i, j, k;
  for (i = 0; i < R; i++) for (j = 0; j < C; j++) for (k = 0; k < M[i][j]; k++){ var x = x0 - (i + 1) * dx + j * c, y = y0 + (i + 1) * dy - k * c;          // 前面那一面的左下角
    s += K.path("M" + x + " " + n1(y) + "h" + c + "v-" + c + "h-" + c + "z", "#ffd24d", INK, 1.8) + K.path("M" + x + " " + n1(y - c) + "l" + dx + " -" + dy + "h" + c + "l-" + dx + " " + dy + "z", "#ffe9a6", INK, 1.8) + K.path("M" + (x + c) + " " + n1(y) + "l" + dx + " -" + dy + "v-" + c + "l-" + dx + " " + dy + "z", "#dba92f", INK, 1.8); }
  return K.svg(x0 + C * c + 40, n1(y0 + R * dy + 30), "用一樣大的正方體積木堆成的形體", s + K.t(x0 - R * dx + C * c / 2, y0 + R * dy + 18, "正前方 ↑", 14, BLUE));
};
root.KIT = K;
})(typeof window === "undefined" ? globalThis : window);
