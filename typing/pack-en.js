/* 英打題庫。只有「打什麼」，沒有遊戲規則。
   之後要加注音，照同一個格式另寫一個 pack-zhuyin.js 就好，index.html 的引擎不用改：
     keys   : 實體鍵 (KeyboardEvent.code) -> [平常打出的字, 按住 Shift 打出的字]
     digits : true 會多顯示數字列（注音需要）
     levels : 每關 5 場（steps 4 隻小怪 + boss）
       kind "keys"     從 focus 的鍵和 allow 的鍵自動出題，會挑 words 裡打得出來的字
       kind "words"    從 list 出單字
       kind "sentence" 一次一句，每個字是一次攻擊
       n               全部打對時，大約打幾個字母就能打倒 */
window.TYPING_PACKS = window.TYPING_PACKS || {};
window.TYPING_PACKS.en = {
  id: "en",
  name: "英打",
  digits: false,
  keys: {
    KeyQ:["q","Q"], KeyW:["w","W"], KeyE:["e","E"], KeyR:["r","R"], KeyT:["t","T"], KeyY:["y","Y"], KeyU:["u","U"], KeyI:["i","I"], KeyO:["o","O"], KeyP:["p","P"],
    KeyA:["a","A"], KeyS:["s","S"], KeyD:["d","D"], KeyF:["f","F"], KeyG:["g","G"], KeyH:["h","H"], KeyJ:["j","J"], KeyK:["k","K"], KeyL:["l","L"], Semicolon:[";",":"], Quote:["'",'"'],
    KeyZ:["z","Z"], KeyX:["x","X"], KeyC:["c","C"], KeyV:["v","V"], KeyB:["b","B"], KeyN:["n","N"], KeyM:["m","M"], Comma:[",","<"], Period:[".",">"], Slash:["/","?"],
    Space:[" "," "]
  },
  // 自動湊字母時不要湊出這些
  avoid: ["ass","fag","sex","fuk","fuc","fuq","shi","tit","cum","kkk","nig","pee","poo","dik","dic","cok","coc","coq","suc","suk","die","hag","fat","wtf","hoe","slu","jew","gay","kil","rap"],
  words: ("sad dad all ask add gas had has ash fall hall half flag glass salad flash dash shall slash hash " +
    "egg see said like life leaf keep kid side slide field shelf desk head seed silk lake safe idea jelly " +
    "red run rug fur fire four rule hero real ruler fruit rider fresh large shark girl bird " +
    "wolf wood wool look food slow show flower world window follow shadow water sword hollow " +
    "quiet party tiger pilot story potato puppy type pretty quest tropical paper turtle people piglet quilt " +
    "move over five save seven river moon moss mud mom map lemon volume vote silver marvel summer " +
    "can cat nice cook corn coin once candle dance ocean cloud nine change chicken circle second " +
    "box fox six bus baby rabbit banana number boxes mixer expert bubble basket subway rainbow " +
    "zoo zero pizza prize lazy crazy puzzle maze zebra breeze lizard blizzard").split(" "),
  levels: [
    { id:"en-1", name:"F J 草原", scene:"meadow", boss:"kingblot", mobs:["blot","rubber","blot","pin"], kind:"keys", space:false,
      brief:"把兩手食指放在 F 和 J 上，摸得到小凸點。先只用食指，再加上中指。", show:"fjdk",
      steps:[ {allow:"fj",focus:"fj",n:16}, {allow:"fj",focus:"fj",n:18}, {allow:"fjdk",focus:"dk",n:20}, {allow:"fjdk",focus:"fjdk",n:22} ],
      last:{allow:"fjdk",focus:"fjdk",n:42} },
    { id:"en-2", name:"基準鍵沙丘", scene:"dunes", boss:"stapler", mobs:["rubber","clip","pin","clip"], kind:"keys", space:true,
      brief:"八根手指排好：左手 A S D F，右手 J K L ;。打完一組，用大拇指按空白鍵出招。", show:"asdfghjkl;",
      steps:[ {allow:"asdf",focus:"as",n:20}, {allow:"jkl;fd",focus:"l;",n:20}, {allow:"asdfjkl",focus:"asl",n:26}, {allow:"asdfghjkl",focus:"gh",n:26} ],
      last:{allow:"asdfghjkl",focus:"asdfghjkl",n:56} },
    { id:"en-3", name:"上排雲頂", scene:"clouds", boss:"octoglue", mobs:["shaving","blot","tape","shaving"], kind:"keys", space:true,
      brief:"手指從基準鍵往上伸一格，打完就回到原來的位置。", show:"qwertyuiop",
      steps:[ {allow:"asdfghjklei",focus:"ei",n:24}, {allow:"asdfghjkleiru",focus:"ru",n:26}, {allow:"asdfghjkleiruwo",focus:"wo",n:26}, {allow:"asdfghjkleiruwoqpty",focus:"qpty",n:28} ],
      last:{allow:"asdfghjkleiruwoqpty",focus:"qwertyuiop",n:60} },
    { id:"en-4", name:"下排海底", scene:"sea", boss:"scissor", mobs:["clip","tape","pin","rubber"], kind:"keys", space:true,
      brief:"這次手指往下彎一格。B 用左手食指，N 用右手食指。", show:"zxcvbnm,.",
      steps:[ {allow:"asdfghjkleiruwoqptyvm",focus:"vm",n:24}, {allow:"asdfghjkleiruwoqptyvmcn",focus:"cn",n:26}, {allow:"asdfghjkleiruwoqptyvmcnbx",focus:"bx",n:26}, {allow:"asdfghjkleiruwoqptyvmcnbxz",focus:"z",tail:",.",n:26} ],
      last:{allow:"asdfghjkleiruwoqptyvmcnbxz",focus:"zxcvbnm",tail:",.",n:60} },
    { id:"en-5", name:"單字森林", scene:"forest", boss:"dragon", mobs:["shaving","tape","clip","rubber"], kind:"words", space:true,
      brief:"每個單字都是一次攻擊。慢慢打、不要錯，傷害會比打很快更高。", show:"",
      steps:[
        {n:28,list:"cat dog sun sky pen cup hat map jam key bee ant owl fox pig cow leg arm toy zip"},
        {n:30,list:"fish frog milk rice cake snow rain wind star moon ship kite drum gift jump swim bike park lion duck"},
        {n:32,list:"apple bread juice horse sheep zebra beach storm cloud plant mouse chair piano robot magic quick brave smile"},
        {n:34,list:"dragon castle forest pirate planet rocket jungle window bridge summer winter monkey puzzle wizard shadow"} ],
      last:{n:74,list:"volcano thunder dolphin penguin balloon blanket kitchen library dinosaur elephant treasure mountain sandwich adventure telescope butterfly crocodile chocolate"} },
    { id:"en-6", name:"句子城堡", scene:"castle", boss:"typewriter", mobs:["pin","shaving","tape","blot"], kind:"sentence", space:true,
      brief:"大寫字母要用另一隻手的小指按住 Shift。句子最後有句點或問號。", show:"",
      steps:[
        {list:["The fox runs to the hill.","My cat can jump so high.","We like to swim in July.","A big fish is in the sea."]},
        {list:["Can you see the moon?","Where is my blue hat?","Who ate the last cake?","Do frogs like the rain?"]},
        {list:["I have a map, a rope and a lamp.","Mix eggs, milk and sugar.","He drew a robot, then a dragon."]},
        {list:["It's cold, but the sun is out.","Don't wake the sleeping giant.","That's the key to the old gate."]} ],
      last:{list:["The old king lost his voice, so he sent letters.","Every key he pressed woke up a little monster.","Can one brave hero type them all back to sleep?","The castle was quiet again, and the ink was dry.","Six foxes quickly jumped over the frozen lake."],count:3} }
  ]
};
