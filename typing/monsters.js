/* 角色圖。每隻都是 200×200，腳踩在 y=190，怪物面向左邊，主角面向右邊。

   想換成自己畫的圖：把 PNG（去背、正方形，面向同樣的方向）放進 images/，
   再把檔名填進對應角色的 img，例如  blot:{ name:"墨水滴", img:"images/blot.png", ...}
   填了就用圖片，留空就用下面程式畫的。晃動、被打、飛走的動作兩種都一樣會動。 */
(function(){
"use strict";
var K = "#231a3d", W = "#fffdf5";
var eye = function(x, y, r, dx, dy){ dx = dx == null ? -.32 : dx; dy = dy || .1;
  return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+W+'"/><circle cx="'+(x+r*dx)+'" cy="'+(y+r*dy)+'" r="'+r*.5+'" fill="'+K+'" stroke="none"/><circle cx="'+(x+r*dx-r*.16)+'" cy="'+(y+r*dy-r*.18)+'" r="'+r*.16+'" fill="#fff" stroke="none"/>'; };
var brow = function(x1,y1,x2,y2,w){ return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke-width="'+(w||8)+'"/>'; };
var foot = function(x, y, c, w){ w = w||17; return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="9" fill="'+c+'"/>'; };
var p = function(d, f, x){ return '<path d="'+d+'" fill="'+(f||"none")+'" '+(x||"")+'/>'; };
var fangs = function(x, y, w, n, h){ var s = "", i, t = w/n; for (i = 0; i < n; i++) s += "M"+(x+i*t)+" "+y+"l"+t/2+" "+h+"l"+t/2+" "+(-h)+"z"; return '<path d="'+s+'" fill="'+W+'" stroke-width="3"/>'; };
var shine = function(d){ return '<path d="'+d+'" stroke="#fff" stroke-width="7" opacity=".55" fill="none"/>'; };

var M = {
  /* ---- 主角 ---- */
  fox:{ name:"狐狸", img:"", art:function(){ return '' +
    p("M58 150C20 150 8 118 24 96c4 16 18 18 34 22z","#ff8a3d") + p("M24 96c-6 14-4 24 2 32 6-6 10-10 12-18-6-2-12-6-14-14z",W) +
    foot(84,186,K,15) + foot(118,186,K,15) +
    p("M66 126c0-14 12-22 34-22s36 8 36 24l4 48c0 8-78 8-78 0z","#2f7de1") + p("M88 108h28l-4 70H92z","#ffc629") +
    p("M56 40l-6-34 34 20zM128 26l32-22-4 38z","#ff8a3d") + p("M61 32l-3-15 15 9zM138 27l14-11-2 18z","#5a2d3c",'stroke="none"') +
    p("M46 68c0-34 24-48 58-48s60 16 60 50c0 28-26 46-58 46S46 96 46 68z","#ff8a3d") +
    p("M88 98c-6-18 6-30 30-30 26 0 40-10 46-2 2 28-26 50-58 50-6 0-16-8-18-18z",W,'stroke="none"') +
    '<path d="M46 68c0-34 24-48 58-48s60 16 60 50c0 28-26 46-58 46S46 96 46 68z" fill="none"/>' +
    '<ellipse cx="106" cy="66" rx="7" ry="10" fill="'+K+'" stroke="none"/><ellipse cx="144" cy="64" rx="7" ry="10" fill="'+K+'" stroke="none"/><circle cx="108" cy="62" r="2.6" fill="#fff" stroke="none"/><circle cx="146" cy="60" r="2.6" fill="#fff" stroke="none"/>' +
    '<ellipse cx="154" cy="82" rx="9" ry="7" fill="'+K+'"/>' + p("M150 94c-8 10-20 8-24 2") +
    pencil(132,148,-38) + '<circle cx="134" cy="148" r="11" fill="#ff8a3d"/>'; } },
  astro:{ name:"太空人", img:"", art:function(){ return '' +
    '<rect x="42" y="100" width="34" height="58" rx="10" fill="#8d7be0"/>' + p("M50 158l-6 22 14-8 6 10 8-24z","#ffc629") +
    foot(86,186,"#8d7be0",17) + foot(124,186,"#8d7be0",17) +
    p("M66 124c0-14 12-20 36-20s38 6 38 22l4 48c0 10-82 10-82 0z",W) + '<rect x="84" y="130" width="38" height="24" rx="6" fill="#ff5a4d"/><circle cx="95" cy="142" r="4" fill="#ffc629" stroke="none"/><circle cx="110" cy="142" r="4" fill="#fff" stroke="none"/>' +
    '<path d="M74 26L64 8"/><circle cx="62" cy="8" r="7" fill="#ff5a4d"/>' +
    '<circle cx="104" cy="66" r="52" fill="'+W+'"/><path d="M76 68c0-24 16-34 42-34s36 12 36 32-14 34-38 34-40-10-40-32z" fill="#ffd9b8"/>' +
    p("M76 62c0-18 16-29 42-29 24 0 36 10 36 28-10-12-18-12-26-20-10 12-34 12-52 21z","#5a2d3c") +
    '<ellipse cx="112" cy="74" rx="6" ry="9" fill="'+K+'" stroke="none"/><ellipse cx="140" cy="74" rx="6" ry="9" fill="'+K+'" stroke="none"/><circle cx="114" cy="70" r="2.4" fill="#fff" stroke="none"/><circle cx="142" cy="70" r="2.4" fill="#fff" stroke="none"/>' + p("M120 88c4 5 12 5 16 0") +
    shine("M66 44c6-10 14-16 22-18") +
    pencil(134,150,-38) + '<circle cx="136" cy="150" r="12" fill="'+W+'"/>'; } },

  /* ---- 小怪 ---- */
  blot:{ name:"墨水滴", img:"", art:function(){ return '' +
    foot(76,184,"#3a3f9e") + foot(124,184,"#3a3f9e") +
    p("M96 22C104 62 164 78 164 132c0 34-28 50-64 50s-66-14-66-48C34 84 92 70 96 22z","#5b63d9") + shine("M56 122c4-20 16-30 26-38") +
    p("M166 150c10 0 16 8 14 18s-18 8-18-4z","#5b63d9") +
    eye(74,118,19) + eye(114,116,22) + brow(52,96,82,104) + brow(134,90,104,102) + p("M62 152c14 12 40 12 56-2","#231a3d") + fangs(74,153,22,2,9); } },
  rubber:{ name:"橡皮怪", img:"", art:function(){ return '' +
    foot(70,186,"#c43d6b") + foot(132,186,"#c43d6b") +
    p("M42 60c0-18 6-26 24-26h72c18 0 26 8 26 26v104c0 14-8 20-24 20H64c-16 0-22-6-22-20z","#ff8fb1") +
    p("M42 112h122v56c0 12-8 16-24 16H64c-16 0-22-4-22-16z","#2f7de1") + p("M42 126h122v14H42z",W,'stroke="none"') +
    '<path d="M42 112h122M42 60c0-18 6-26 24-26h72c18 0 26 8 26 26v104c0 14-8 20-24 20H64c-16 0-22-6-22-20z" fill="none"/>' +
    p("M58 34c10-10 16 4 26-6s18 6 28-2 16 0 24 8z","#e56a91") +
    eye(78,72,16) + eye(116,72,16) + brow(58,54,88,62) + brow(134,52,106,62) + p("M80 98c10-7 24-7 34 0") +
    p("M164 128l22-14M42 128l-24-10") + '<circle cx="188" cy="112" r="8" fill="#ff8fb1"/><circle cx="16" cy="116" r="8" fill="#ff8fb1"/>'; } },
  pin:{ name:"圖釘蟹", img:"", art:function(){ return '' +
    p("M70 160l-26 24M84 166l-12 22M130 160l26 24M116 166l12 22") +
    p("M32 104c-20-4-26-26-12-38l14 14 10-14c14 10 10 34-12 38zM168 104c20-4 26-26 12-38l-14 14-10-14c-14 10-10 34 12 38z","#ff5a4d") + p("M36 104l26 24M164 104l-26 24") +
    p("M100 20l8 44H92z","#c9d2e6") +
    '<ellipse cx="100" cy="136" rx="62" ry="38" fill="#ff5a4d"/><path d="M68 72c0-14 64-14 64 0l8 40c-12 14-68 14-80 0z" fill="#ff7a63"/>' + shine("M76 82l-4 24") +
    eye(84,120,17) + eye(120,120,17) + brow(66,102,94,108) + brow(138,102,110,108) + p("M84 150c10 8 24 8 32 0"); } },
  clip:{ name:"迴紋針蛇", img:"", art:function(){ var d = "M150 176H66c-34 0-34-46 0-46h70c26 0 26-36 0-36H84"; return '' +
    '<path d="'+d+'" stroke-width="31"/><path d="'+d+'" stroke="#35b7a6" stroke-width="20"/><path d="M146 171H68M134 125H70M134 89H90" stroke="#a6efe2" stroke-width="5"/>' +
    p("M100 40c34-4 44 26 36 48-6 16-28 20-54 18-30-2-44-14-42-30 2-18 28-33 60-36z","#35b7a6") +
    eye(76,64,15) + eye(110,60,17) + brow(58,46,86,52) + brow(130,38,102,48) + p("M42 86c16 6 34 6 54 2") + p("M44 88l-20 4-12-8M24 92l-10 8",null,'stroke="#ff5a4d" stroke-width="5"') + p("M150 176l22-16"); } },
  shaving:{ name:"木屑刺蝟", img:"", art:function(){ return '' +
    foot(72,184,"#8a4a23",14) + foot(126,184,"#8a4a23",14) +
    p("M60 96L44 60l34 14L84 32l24 30 26-32 6 40 36-10-14 34 32 14-26 20 16 30-34 0-6 24H70z","#ffc629") +
    p("M150 100l18 4M146 128l22 2M128 78l12-18","none",'stroke="#ff5a4d" stroke-width="6"') +
    p("M20 136c14-34 44-50 78-46 32 4 48 30 46 58-2 24-20 36-50 36-34 0-52-16-60-34-8 2-18-4-14-14z","#e8a86a") +
    '<circle cx="22" cy="138" r="9" fill="'+K+'"/>' + eye(62,126,14) + eye(96,122,17) + brow(46,108,72,112) + brow(114,100,88,108) + p("M50 158c12 8 30 8 42 0"); } },
  tape:{ name:"膠帶蝸牛", img:"", art:function(){ return '' +
    p("M22 184c-8-22 6-34 20-36l100 4c30 0 44 14 46 32z","#a78bfa") +
    '<circle cx="116" cy="104" r="62" fill="#ffd97a"/><circle cx="116" cy="104" r="44" fill="#f2b63d"/><circle cx="116" cy="104" r="26" fill="'+W+'"/>' + p("M116 78c-20 0-30 16-26 32M116 60c30-2 48 22 44 48",null,'stroke-width="4"') +
    p("M62 156c-30 6-44-10-42-36 2-22 16-32 30-28 16 4 18 20 16 36z","#a78bfa") + p("M30 96L20 64M48 92l4-34") +
    eye(20,58,14) + eye(54,52,15) + p("M24 132c8 8 18 8 26 2") + p("M174 124l20 40-22-6",'#ffd97a'); } },
  /* 弱點鍵：肚子上的字由遊戲填 */
  keycap:{ name:"搗蛋鍵", img:"", art:function(ch){ return '' +
    foot(70,186,"#b9411f") + foot(130,186,"#b9411f") + p("M36 130l-24-20M164 130l24-20") + '<circle cx="10" cy="106" r="9" fill="#ff7a4d"/><circle cx="190" cy="106" r="9" fill="#ff7a4d"/>' +
    '<rect x="30" y="58" width="140" height="124" rx="22" fill="#c9431d"/><path d="M50 50h100c10 0 14 6 15 14l5 76c0 12-6 16-16 16H46c-10 0-16-4-16-16l5-76c1-8 5-14 15-14z" fill="#ff7a4d"/>' +
    p("M52 50l-8-30 26 16zM148 50l8-30-26 16z","#c9431d") + eye(74,82,15) + eye(114,82,15) + brow(54,64,84,70) + brow(134,64,104,70) +
    '<text x="98" y="143" text-anchor="middle" font-family="Andika,Noto Sans TC,Microsoft JhengHei,sans-serif" font-weight="700" font-size="52" fill="'+W+'" stroke="none">'+(ch||"?")+'</text>'; } },

  /* ---- 魔王 ---- */
  kingblot:{ name:"墨水大王", img:"", art:function(){ return '' +
    p("M12 184c0-14 14-12 18-26 4-20-6-34 4-58 10-26 34-44 66-44s58 18 66 44c8 24 0 38 4 58 4 14 18 12 18 26z","#4b2f9e") + p("M12 184c4-10 16-8 24-8s14 6 24 0 18 6 30 0 20 6 32 0 20 6 30 0 24-2 36 8z","#35207a") + shine("M44 116c2-18 12-30 26-38") +
    p("M58 62L50 14l26 22 24-30 24 30 26-22-8 48c-26-10-58-10-84 0z","#ffc629") + '<circle cx="100" cy="42" r="8" fill="#ff5a4d"/>' +
    eye(74,102,21) + eye(122,102,24) + brow(46,78,86,90,10) + brow(150,72,108,88,10) + p("M56 138c24 26 68 26 88-4-28 8-60 10-88 4z",K) + fangs(68,141,60,4,11); } },
  stapler:{ name:"釘書機鱷魚", img:"", art:function(){ return '' +
    p("M60 164l-6 22h26l4-18M140 164l-2 22h28l0-24","#1f7a4d") +
    p("M12 162c-6-14 0-20 14-20h136c18 0 28 8 28 20 0 10-10 12-24 12H30c-8 0-14-4-18-12z","#3f9a5a") + p("M22 142h128l-6-14H30z","#c9d2e6") + fangs(26,142,104,7,-13) +
    p("M10 104C2 86 12 76 34 74l70-8c10-28 52-32 72-6 14 18 16 52 10 84l-32 0c-4-18-14-26-30-28l-94 0c-10 0-16-4-20-12z","#58bf74") + fangs(20,116,96,7,12) + shine("M40 88l58-8") +
    '<circle cx="22" cy="86" r="4" fill="'+K+'" stroke="none"/>' + p("M150 40l8-20 8 20M168 54l16-14 0 22","#1f7a4d") + eye(122,62,18) + eye(156,64,16) + brow(98,42,136,48,10) + brow(176,48,146,50,10); } },
  octoglue:{ name:"膠水章魚", img:"", art:function(){ return '' +
    p("M58 140c-10 20-20 16-32 10-10-4-18 6-10 14 16 16 44 14 56-10zM142 140c10 20 20 16 32 10 10-4 18 6 10 14-16 16-44 14-56-10z","#ff8fb1") +
    p("M72 146c-4 22-14 26-24 28-10 4-6 14 4 14 24 0 36-14 38-36zM128 146c4 22 14 26 24 28 10 4 6 14-4 14-24 0-36-14-38-36z","#ff8fb1") + p("M88 150c-2 22 0 38 12 38s14-16 12-38z","#ff8fb1") +
    p("M84 34l6-28h20l6 28z","#ff5a4d") + p("M46 92c0-38 16-58 54-58s54 20 54 58c0 40-14 64-54 64S46 132 46 92z",W) + p("M47 110c34 10 72 10 106 0-2 32-18 46-53 46s-51-14-53-46z","#ff8fb1",'stroke-width="4"') + shine("M62 82c0-16 6-26 16-32") +
    eye(78,88,19) + eye(120,88,21) + brow(54,64,90,74,9) + brow(144,60,108,74,9) + '<ellipse cx="96" cy="132" rx="13" ry="11" fill="'+K+'"/>'; } },
  scissor:{ name:"剪刀螃蟹", img:"", art:function(){ return '' +
    p("M58 158l-34 26M74 168l-16 20M142 158l34 26M126 168l16 20") +
    '<path d="M46 112L18 70M154 112l28-42" stroke-width="16"/><path d="M46 112L18 70M154 112l28-42" stroke="#ff9a3d" stroke-width="7"/>' +
    p("M16 74L2 14l24 34zM16 74l30-52-8 42zM184 74l14-60-24 34zM184 74l-30-52 8 42z","#dfe6f5") + '<circle cx="18" cy="70" r="6" fill="#ffc629"/><circle cx="182" cy="70" r="6" fill="#ffc629"/>' +
    p("M26 134c0-32 32-50 74-50s74 18 74 50-32 44-74 44-74-12-74-44z","#ff9a3d") + '<circle cx="54" cy="140" r="8" fill="#e06a1b" stroke="none"/><circle cx="148" cy="140" r="8" fill="#e06a1b" stroke="none"/>' + p("M80 92L74 62M118 92l8-32") +
    eye(72,56,19) + eye(126,54,20) + brow(50,34,86,42,9) + brow(148,30,112,42,9) + p("M74 138c14 18 40 18 54 0-18 4-36 4-54 0z",K) + fangs(82,140,36,3,8); } },
  dragon:{ name:"鉛筆龍", img:"", art:function(){ return '' +
    p("M112 96C120 40 160 16 194 22c-14 12-10 22-4 32-16 0-20 10-18 22-14-2-22 6-26 22z","#ff5a4d") +
    p("M150 150c30 6 40-12 34-30l14 8-4 32c-10 18-34 20-52 10z","#ffc629") + p("M74 160l-6 26h26l4-20M126 160l0 26h28l-4-30","#e0a012") +
    p("M76 176c-18-24-8-54-2-78h54c26 14 36 44 22 78z","#ffc629") + p("M82 118h34M80 136h42M82 154h42",null,'stroke="#e0a012" stroke-width="6"') +
    p("M60 34L44 8l30 14zM88 28L90 2l22 24z","#ff5a4d") +
    p("M56 36c30-18 74-2 74 34 0 28-22 40-52 40l-32-6 0-52z","#ffc629") + p("M46 50L4 76l42 28c8-16 8-38 0-54z","#f3cfa0") + p("M18 67L4 76l14 9c3-6 3-12 0-18z",K) +
    eye(74,58,16) + eye(106,58,17) + brow(54,38,86,46,9) + brow(126,36,98,46,9) + p("M62 92c16 6 30 4 42-4"); } },
  typewriter:{ name:"老打字機魔王", img:"", art:function(){ var i, k = ""; for (i = 0; i < 6; i++) k += '<circle cx="'+(48+i*21)+'" cy="138" r="8" fill="'+W+'" stroke-width="4"/>'; for (i = 0; i < 7; i++) k += '<circle cx="'+(37+i*21)+'" cy="160" r="8" fill="'+(i===3?"#ff5a4d":W)+'" stroke-width="4"/>'; return '' +
    p("M52 54L56 6c30-8 60 6 90-2l4 50z",W) + p("M70 22h52M70 36h40",null,'stroke="#b9b3cc" stroke-width="5"') +
    p("M28 118C10 116 0 96 8 76l12 16 14-10M172 118c18-2 28-22 20-42l-12 16-14-10","#5a3fb0") +
    '<rect x="18" y="48" width="164" height="22" rx="11" fill="#c9d2e6"/>' + p("M34 66h132l8 54H26z","#5a3fb0") + p("M26 118h148l16 60c2 8-4 10-10 10H20c-8 0-12-4-10-10z","#3b2583") + k +
    eye(74,88,18) + eye(124,88,18) + brow(48,64,90,78,10) + brow(152,64,110,78,10) + p("M80 112h40") + fangs(84,112,32,3,8) + p("M56 48l6-26 14 14 12-18 0 30","#ffc629",'transform="translate(22 -14)"'); } }
};
function pencil(x, y, a){ return '<g transform="translate('+x+' '+y+') rotate('+a+')"><path d="M-22-8h70v16h-70z" fill="#ffc629"/><path d="M-22-2h70" stroke="#e0a012" stroke-width="4"/><path d="M-36-8h14v16h-14z" fill="#ff8fb1"/><path d="M48-8l20 8-20 8z" fill="#f3cfa0"/><path d="M61-3l7 3-7 3z" fill="'+K+'"/></g>'; }

/* sprite("blot") -> 可以直接放進頁面的 HTML；有填 img 就用圖片 */
function sprite(id, ch){
  var m = M[id]; if (!m) return "";
  if (m.img) return '<img class="spr" src="'+m.img+'" alt="" draggable="false">' + (id === "keycap" ? '<b class="sprkey">'+(ch||"")+"</b>" : "");
  return '<svg class="spr" viewBox="0 0 200 200" aria-hidden="true"><g stroke="'+K+'" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="none">'+m.art(ch)+"</g></svg>";
}

/* ---------- 場景：每關一組顏色和佈景，1000×460，地面從 y=360 開始 ---------- */
var hill = function(y, a, c, s){ var o = -10 - (s||0) * 2, d = "M"+o+" 460V"+y, x; for (x = o; x <= 1010; x += 250) d += "Q"+(x+62)+" "+(y-a)+" "+(x+125)+" "+y+"T"+(x+250)+" "+y; return '<path d="'+d+'V460z" fill="'+c+'"/>'; };
var many = function(arr, f){ return arr.map(function(a){ return f.apply(null, a); }).join(""); };
var cloud = function(x, y, s, c){ return '<path transform="translate('+x+' '+y+') scale('+s+')" d="M0 0c-26 0-26-34 2-34 4-28 46-30 54-6 22-10 42 8 34 22 22 0 20 18 2 18z" fill="'+c+'"/>'; };
var SC = {
  meadow:{ sky:"#8fdcf5", ground:"#2f9d63", draw:function(trees){ return '<circle cx="820" cy="92" r="52" fill="#ffe27a"/>' + cloud(120,110,1.2,"#fff") + cloud(560,80,.9,"#e6f8ff") + hill(270,60,"#a4e3b4") + hill(315,46,"#5cc587",60) +
    many(trees || [[70,330,1],[190,316,.8],[930,326,1.05],[480,318,.7]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-9 40V-30H9V40z" fill="#ffc629"/><path d="M-3 40V-30H3V40z" fill="#e0a012"/><path d="M-46-24L0-130 46-24z" fill="#1f8a5b"/><path d="M-34-62L0-150 34-62z" fill="#35a873"/></g>'; }) + '<path d="M-10 460V362q250-16 510 0t510-2V460z" fill="#2f9d63"/>' +
    many([[60,410],[250,436],[420,400],[600,440],[900,412],[760,436]], function(x,y){ return '<g transform="translate('+x+' '+y+')"><path d="M0 0v14" stroke="#1f7a4d" stroke-width="4"/><circle r="7" fill="#fff"/><circle r="3" fill="#ffc629"/></g>'; }); } },
  dunes:{ sky:"#ffcf70", ground:"#d9733a", draw:function(){ return '<circle cx="520" cy="150" r="86" fill="#fff0b8"/>' + many([[180,300,1.1],[720,306,1.5]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-90 20L0-120 90 20z" fill="#f09b57"/><path d="M0-120L90 20H20z" fill="#d97b3f"/><path d="M-34 4L0-52 34 4z" fill="#ffcf70"/></g>'; }) + hill(300,40,"#f7ae5e",40) + hill(334,30,"#ec8f4a") +
    '<path d="M-10 460V364q250-20 510 0t510-4V460z" fill="#d9733a"/>' + many([[70,372,1],[930,376,1.2]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#2c8a72" stroke-width="22" stroke-linecap="round" fill="none"><path d="M0 0V-90M0-30h-32v-28M0-46h30v-24"/></g>'; }) + many([[150,420],[420,440],[640,412],[860,438]], function(x,y){ return '<path d="M'+x+' '+y+'q40-12 80 0" stroke="#b95a28" stroke-width="5" fill="none" stroke-linecap="round"/>'; }); } },
  clouds:{ sky:"#b7a8ff", ground:"#fff4fb", draw:function(){ return '<circle cx="180" cy="110" r="46" fill="#fff0b8"/>' + cloud(300,150,1.5,"#cfc4ff") + cloud(700,120,1.9,"#cfc4ff") + many([[110,236,.9],[886,226,1]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-80 0h160l-44 60-26-14-24 26z" fill="#7a5bd0"/><path d="M-86 0q86-26 172 0-20 16-86 16T-86 0z" fill="#6fd39b"/><path d="M-6-8v-60h12v60z" fill="#ffc629"/><circle cy="-76" r="30" fill="#ff8fb1"/></g>'; }) +
    many([[460,90,1],[610,190,.7]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0L90-34 50 34 36 12z" fill="#fff"/><path d="M36 12L90-34 40 30z" fill="#d9d0ff"/></g>'; }) + cloud(-20,392,2,"#e9deff") + cloud(190,396,1.7,"#e9deff") + cloud(380,390,2.1,"#e9deff") + cloud(600,396,1.8,"#e9deff") + cloud(800,392,2.2,"#e9deff") + '<path d="M-10 460V376c40-26 90-20 110 0 40-30 120-26 150 0 50-26 120-22 150 2 40-28 120-26 150-2 50-26 120-24 150 0 40-26 110-26 140 0 40-20 90-18 170 0V460z" fill="#fff4fb"/>'; } },
  sea:{ sky:"#1c8fa8", ground:"#f0cf8a", draw:function(){ return '<path d="M0 0h1000v120H0z" fill="#2fb0c4"/><path d="M160 0L40 380h150L280 0zM460 0L420 380h170L560 0zM780 0l60 380h160L880 0z" fill="#fff" opacity=".1"/>' + hill(310,36,"#177a94",30) + hill(340,24,"#116579") +
    '<path d="M-10 460V366q250-18 510 0t510-2V460z" fill="#f0cf8a"/>' + many([[70,372,"#ff5a4d",1.1],[150,378,"#ff8fb1",.7],[900,374,"#a78bfa",1.2],[968,380,"#ffc629",.7]], function(x,y,c,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')" stroke="'+c+'" stroke-width="18" stroke-linecap="round" fill="none"><path d="M0 0v-70M0-26q-34-6-34-46M0-40q32-8 32-50"/></g>'; }) + many([[250,90,14],[270,50,8],[620,140,16],[646,96,9],[840,60,12],[420,210,9]], function(x,y,r){ return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="none" stroke="#d6f6fb" stroke-width="4"/>'; }) + many([[380,150,1],[720,220,.7]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 0q28-30 64 0-36 30-64 0zM60 0l26-18v36z" fill="#ffc629"/><circle cx="16" cy="-3" r="4" fill="#231a3d"/></g>'; }); } },
  forest:{ sky:"#ff9d7a", ground:"#2d4a3e", draw:function(){ return '<circle cx="500" cy="170" r="100" fill="#ffd98f"/>' + many([[40,60],[190,40],[330,34],[660,34],[800,44],[950,62]], function(x,w){ return '<path d="M'+x+' 0h'+w+'l8 380h-'+(w+16)+'z" fill="#c85f5c"/>'; }) + hill(326,30,"#7d3f56",20) + many([[-30,86],[110,54],[846,60],[944,90]], function(x,w){ return '<path d="M'+x+' 0h'+w+'l14 400h-'+(w+28)+'z" fill="#43304f"/>'; }) + '<path d="M-10 0h1020v34q-60 44-120 6-70 44-140 0-70 30-130-6-60 30-130 0-70 40-140 4-80 40-150-4-60 40-130 6-40 14-80-8z" fill="#2d4a3e"/>' +
    '<path d="M-10 460V364q250-16 510 0t510-2V460z" fill="#2d4a3e"/>' + many([[230,376,1],[420,392,.7],[640,380,.9],[960,402,1]], function(x,y,s){ return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M-8 20V-4H8V20z" fill="#fff0d0"/><path d="M-28 0c0-34 56-34 56 0z" fill="#ff5a4d"/><circle cx="-8" cy="-12" r="4" fill="#fff"/><circle cx="10" cy="-10" r="3" fill="#fff"/></g>'; }); } },
  castle:{ sky:"#2a2160", ground:"#4a3a8f", draw:function(){ return '<circle cx="790" cy="100" r="58" fill="#ffe9a8"/><circle cx="768" cy="88" r="10" fill="#f3d27a"/><circle cx="806" cy="122" r="14" fill="#f3d27a"/>' + many([[80,60],[190,120],[330,50],[470,96],[590,40],[660,150],[930,60],[900,180]], function(x,y){ return '<path d="M'+x+' '+(y-9)+'l3 6 6 3-6 3-3 6-3-6-6-3 6-3z" fill="#fff"/>'; }) + hill(320,40,"#3a2d7c",30) +
    '<g fill="#6a53c4"><path d="M330 370V170h70v40h200v-40h70v200z"/><path d="M430 210V90h140v120z"/></g><g fill="#ff5a4d"><path d="M320 172l45-80 45 80zM590 172l45-80 45 80zM418 92l82-84 82 84z"/></g><g fill="#ffc629"><path d="M350 230h28v44h-28zM622 230h28v44h-28zM482 130h36v52h-36z"/></g><path d="M455 370v-70c0-50 90-50 90 0v70z" fill="#231a3d"/>' + '<path d="M-10 460V362q250-14 510 0t510-2V460z" fill="#4a3a8f"/>' + many([[60,398],[240,430],[400,404],[600,434],[780,404],[930,432]], function(x,y){ return '<rect x="'+x+'" y="'+y+'" width="70" height="14" rx="7" fill="#5d4aa8"/>'; }); } }
};
function scene(id, trees){ var s = SC[id]; return '<svg class="scn" viewBox="0 0 1000 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M-10-10h1020v480H-10z" fill="'+s.sky+'"/>'+s.draw(trees)+"</svg>"; }

window.TYPING_ART = { list:M, sprite:sprite, scene:scene, scenes:SC };
})();
