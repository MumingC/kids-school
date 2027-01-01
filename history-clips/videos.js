/* 動畫時光機的片單。加一支影片：在某一組的 v 裡加一筆。
   id = YouTube 影片代碼，t = 原本的英文片名，len = 顯示的長度，ch = 頻道
   start / end = 只播這一段（秒）；zh:true = 有中文（臺灣）字幕可以選
   w = 先認識的字 [英文, 中文]，q / a = 看完想一想（答案都在影片裡講過），note = 只給大人看的提醒
   加之前請先讀完字幕、看過畫面，並確認影片來自官方頻道、允許嵌入。 */
window.CLIPS = [
  { g:"動物當主角", emo:"🐾", v:[
    { id:"zK1Mpx9h-I8", emo:"🐈‍⬛", t:"History of Cats, Part 1", ch:"Extra History", len:"11 分鐘", end:664, zh:false,
      d:"黑貓 Zoey 坐時光機回到古代，親自演出貓咪怎麼住進人類家裡。",
      w:[["predator","掠食者，抓別的動物來吃的動物"],["ambush","躲起來突然撲上去"],["domesticated","被人類馴養的"]],
      q:"How did the pharaohs' cats eat their meals?", a:"They ate from plates at the table like people, wearing gold and jewels.",
      note:"原片 16 分半。後面有古埃及節慶喝醉酒、把貓當祭品的內容，還有廣告，所以這裡只播前 11 分鐘。" },
    { id:"Jsj-hDW9bS8", emo:"🐱", t:"The history of the world according to cats", ch:"TED-Ed", len:"4 分半", zh:true,
      d:"從古代農夫的穀倉到維京人的船，貓咪怎麼跟著人類走遍世界。",
      w:[["grain","穀物"],["wildcat","野貓"],["crew","船員"]],
      q:"Why were farmers happy to let wildcats stay?", a:"The cats hunted the rats and mice that were eating the grain.",
      note:"開頭提到二次大戰一艘船沉沒，很多船員沒有生還。" },
    { id:"KsuesiVJgtI", emo:"🐔", t:"History through the eyes of a chicken", ch:"TED-Ed", len:"5 分鐘", zh:true,
      d:"羅馬人打仗前竟然先問雞？從雞的眼睛看幾千年的歷史。",
      w:[["hen","母雞"],["rooster","公雞"],["incubate","孵（蛋）"]],
      q:"How did the Egyptians hatch eggs without a hen?", a:"They put the eggs in baskets over hot ashes.",
      note:"有提到鬥雞和現代的工廠化養雞。" },
    { id:"may2s9j4RLk", emo:"🐭", t:"The myth behind the Chinese zodiac", ch:"TED-Ed", len:"4 分半", zh:true,
      d:"十二生肖過河大賽，用英文再聽一次老鼠怎麼拿到第一名。",
      w:[["zodiac","生肖"],["raft","木筏"],["finish line","終點線"]],
      q:"How did the rat win the race?", a:"He rode on the ox's head and jumped off just before the end." }
  ]},
  { g:"古時候的一天", emo:"🏺", v:[
    { id:"aob7rM5PV5A", emo:"🪀", t:"What toys have kids played with throughout history?", ch:"TED-Ed", len:"5 分半", zh:true,
      d:"快兩千年前，一個 11 歲的羅馬女孩在玩什麼？",
      w:[["ivory","象牙"],["whistle","哨子"],["knucklebones","用羊骨頭或豬骨頭玩的遊戲"]],
      q:"What was Julia's doll called, and what was it made of?", a:"The doll was called Pompeia, and it was made of ivory." },
    { id:"2rvLEJrQm7g", emo:"🩺", t:"A day in the life of an ancient Egyptian doctor", ch:"TED-Ed", len:"4 分半", zh:true,
      d:"跟著古埃及女醫師 Peseshet 看一天的病人：骨折、蠍子咬，還要唸咒語。",
      w:[["scribe","抄寫員"],["scorpion","蠍子"],["spell","咒語"]],
      q:"What did Peseshet have to train as before she became a doctor?", a:"She had to train as a scribe first.",
      note:"有一位病人長了腫瘤，當時沒有辦法治；也提到用尿驗孕。" },
    { id:"P5e7cl19Ha0", emo:"🛡️", t:"A day in the life of a Roman soldier", ch:"TED-Ed", len:"5 分鐘", zh:true,
      d:"揹著二十多公斤的裝備走 36 公里。當羅馬士兵有多累？",
      w:[["legion","軍團"],["march","行軍"],["armor","盔甲"]],
      q:"How many years must Servius serve in the army?", a:"Twenty-five years. He still has 17 to go.",
      note:"氣氛比較嚴肅。後半段士兵回到戰場安葬同伴，畫面有倒下的士兵和遺骨（卡通畫法）。" }
  ]},
  { g:"超級大工程", emo:"🏗️", v:[
    { id:"fJBlEPOj4Fk", emo:"🔺", t:"How did they build the Great Pyramid of Giza?", ch:"TED-Ed", len:"5 分半", zh:true,
      d:"兩百多萬塊大石頭、二十年，古埃及人到底怎麼蓋的？",
      w:[["limestone","石灰岩"],["quarry","採石場"],["chamber","房間、墓室"]],
      q:"How often did they need to put a block in place?", a:"Every three minutes, every day, for 20 years." },
    { id:"23oHqNEqRyo", emo:"🧱", t:"What makes the Great Wall of China so extraordinary", ch:"TED-Ed", len:"4 分半", zh:true,
      d:"長城是誰蓋的？在月球上真的看得到嗎？",
      w:[["dynasty","朝代"],["invasion","入侵"],["watchtower","瞭望塔"]],
      q:"Can you see the Great Wall from the Moon?", a:"No. Even from low Earth orbit, it is hard to see.",
      note:"有提到很多工人因為意外、飢餓和過勞死亡。" },
    { id:"mP5p4QbvPtc", emo:"🗿", t:"The incredible history of China's terracotta warriors", ch:"TED-Ed", len:"4 分半", zh:true,
      d:"秦始皇帶了八千個泥土做的士兵，準備到另一個世界去用。",
      w:[["terracotta","陶土"],["tomb","墳墓"],["emperor","皇帝"]],
      q:"Who found the clay soldiers, and how?", a:"Farmers found them in 1974 while they were digging a well.",
      note:"談到死後的世界，也提到古代曾用活人陪葬。" }
  ]},
  { g:"好玩和好吃", emo:"🍦", v:[
    { id:"VdHHus8IgYA", emo:"🏃", t:"The ancient origins of the Olympics", ch:"TED-Ed", len:"3 分鐘", zh:true,
      d:"最早的奧運只有一個比賽項目，第一個冠軍還是賣麵包的。",
      w:[["champion","冠軍"],["chariot","古代的戰車"],["wrestling","摔角"]],
      q:"What was the job of the first Olympic champion?", a:"He was a baker. His name was Coroebus.",
      note:"用開玩笑的方式提到古希臘選手不穿衣服比賽。" },
    { id:"7K3KdgDcdYc", emo:"🍨", t:"How did ancient civilizations make ice cream?", ch:"TED-Ed", len:"5 分鐘", zh:true,
      d:"沒有冰箱的時代，古代波斯人怎麼在沙漠裡做出冰？",
      w:[["freeze","結冰"],["desert","沙漠"],["recipe","食譜"]],
      q:"How did the ancient Persians make ice?", a:"They left shallow pools of water under the cold, dry night sky until the water froze.",
      note:"開頭的故事是 CIA 想把毒藥丸放進卡斯楚的奶昔（沒有成功）。" }
  ]}
];
