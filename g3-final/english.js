/* 三上英語（Here We Go 3）：Unit 3 What Are These?、Unit 4 Do You Want Some Pizza?、Review 2。題目是自己出的，不是課本或考卷。
   say 是聽力要唸的英文（用瀏覽器的英文語音）。選擇題第一個選項是正確答案。加題只加在每一大題的最後面。 */
(function(){
"use strict";
function en(t){ return '<span class="en">' + t + "</span>"; }
function pic(e, alt){ return '<div class="pic" role="img" aria-label="' + alt + '">' + e + "</div>"; }
function mc(q, o, s, fig){ return { t:"mc", q:q, o:o.map(en), a:0, s:s, fig:fig }; }
function hear(say, q, o, s, raw){ return { t:"mc", say:say, q:q, o:raw ? o : o.map(en), a:0, s:s }; }
function word(e, alt, hint, a, s){ return { t:"in", q:en(hint), b:[{ en:1, a:a }], s:s, fig:pic(e, alt) }; }
var E = function(x){ return '<span style="font-size:1.5em">' + x + "</span>"; };

G3.eng = {
  name:"英語", range:"Unit 3、Unit 4、Review 2", date:"1 月 13 日（三）第二節",
  parts:[
  { h:"一、聽力", note:"按「聽一聽」，可以重複聽。每題 3 分，共 30 分。", pts:3, items:[
    hear("watermelons", "聽到哪一種食物？", [E("🍉🍉"),E("🍎🍎"),E("🍌🍌"),E("🍊🍊")], "watermelons 是西瓜。", 1),
    hear("sandwiches", "聽到哪一種食物？", [E("🥪🥪"),E("🍔🍔"),E("🌭🌭"),E("🍉🍉")], "sandwiches 是三明治。", 1),
    hear("tea", "聽到哪一種食物或飲料？", [E("🍵"),E("🥛"),E("🧃"),E("🍰")], "tea 是茶。", 1),
    hear("I want some rice.", "他想要什麼？", [E("🍚"),E("🍕"),E("🍨"),E("🥛")], "I want some rice. 我想要一些飯。", 1),
    hear("What are those? They're oranges.", "那些是什麼？", [E("🍊🍊🍊"),E("🍎🍎🍎"),E("🍌🍌🍌"),E("🍔🍔🍔")], "They're oranges. 它們是柳橙。", 1),
    hear("Do you like hot dogs?", "聽問句，選出適合的回答。", ["No, I don't. I like hamburgers.","They're hot dogs.","It's a hot dog.","I'm happy."], "Do you like ...? 是問喜不喜歡，用 Yes, I do. 或 No, I don't. 回答。"),
    hear("What are these?", "聽問句，選出適合的回答。", ["They're bananas.","Yes, I do.","It's sunny.","I want some milk."], "What are these? 問「這些是什麼？」用 They're ... 回答。"),
    hear("Do you want some juice?", "聽問句，選出適合的回答。", ["Yes, I do.","They're apples.","It's juice.","I'm nine."], "Do you want some ...? 是問想不想要，用 Yes, I do. 或 No, I don't. 回答。"),
    hear("van", "聽到哪一個字？", ["van","fan","pan","can"], "開頭是 v 的聲音，上排牙齒輕輕碰下嘴唇，喉嚨會震動。"),
    hear("sip", "聽到哪一個字？", ["sip","zip","tip","dip"], "開頭是 s 的聲音，喉嚨不會震動；z 的喉嚨會震動。")
  ]},
  { h:"二、拼單字", note:"看圖，把整個英文單字打出來，大寫小寫都可以。每題 2 分，共 16 分。", pts:2, items:[
    word("🍌🍌", "兩根香蕉", "b _ n _ n _ s", "bananas", "bananas 香蕉。中間有三個 a。"),
    word("🍎🍎", "兩個蘋果", "a _ _ l e s", "apples", "apples 蘋果。中間有兩個 p。"),
    word("🍕", "一片披薩", "p i _ _ a", "pizza", "pizza 披薩。中間有兩個 z。"),
    word("🥛", "一杯牛奶", "m _ l _", "milk", "milk 牛奶。"),
    word("🍚", "一碗飯", "r _ c _", "rice", "rice 飯。最後的 e 不發音。"),
    word("🍵", "一杯茶", "t _ _", "tea", "tea 茶。"),
    word("🧃", "一盒果汁", "j _ _ c e", "juice", "juice 果汁。中間是 ui。"),
    word("💧", "一滴水", "w _ t _ r", "water", "water 水。")
  ]},
  { h:"三、選單字", note:"每題 2 分，共 16 分。", pts:2, items:[
    mc("這些是什麼？", ["apples","oranges","bananas","hot dogs"], "apples 蘋果。有兩個以上，字尾加 s。", pic("🍎🍎🍎", "三個蘋果")),
    mc("這些是什麼？", ["hamburgers","sandwiches","hot dogs","watermelons"], "hamburgers 漢堡。", pic("🍔🍔", "兩個漢堡")),
    mc("這些是什麼？", ["hot dogs","hamburgers","bananas","apples"], "hot dogs 熱狗。", pic("🌭🌭", "兩份熱狗")),
    mc("這是什麼？", ["milk","water","tea","juice"], "milk 牛奶。", pic("🥛", "一杯牛奶")),
    mc("這是什麼？", ["ice cream","cake","rice","pizza"], "ice cream 冰淇淋。", pic("🍨", "一碗冰淇淋")),
    mc("這是什麼？", ["cake","pizza","ice cream","rice"], "cake 蛋糕。", pic("🍰", "一塊蛋糕")),
    mc("這是什麼？", ["juice","milk","tea","cake"], "juice 果汁。", pic("🧃", "一盒果汁")),
    mc("哪一個是水果？", ["oranges","water","rice","cake"], "oranges 柳橙是水果。water 水、rice 飯、cake 蛋糕都不是水果。")
  ]},
  { h:"四、字母的聲音", note:"每題 2 分，共 10 分。", pts:2, items:[
    mc("哪一個字開頭的聲音和 " + en("fan") + " 一樣？", ["fun","van","sun","pan"], "fan 和 fun 的開頭都是 f。"),
    mc("哪一個字開頭的聲音和 " + en("vet") + " 一樣？", ["vat","fat","sun","zip"], "vet 和 vat 的開頭都是 v。"),
    mc("哪一個字開頭的聲音和 " + en("zip") + " 一樣？", ["Zack","sack","cap","fan"], "zip 和 Zack 的開頭都是 z。"),
    mc("看圖，要填哪一個字母？　" + en("_ an"), ["v","f","s","z"], "van 廂型車，開頭是 v。", pic("🚐", "一輛廂型車")),
    mc("哪一組字的開頭聲音<u>不一樣</u>？", ["sip, zip","fan, fat","van, vet","sack, sock"], "sip 是 s，zip 是 z。其他三組開頭的聲音都一樣。")
  ]},
  { h:"五、選出正確的句子", note:"每題 2 分，共 16 分。", pts:2, items:[
    mc("東西就在你手邊，有好幾個。你要怎麼問「這些是什麼？」", ["What are these?","What are those?","What is this?","What is that?"], "these 是近的、有很多個；those 是遠的、有很多個。this 和 that 是一個。"),
    mc("東西在遠遠的地方，有好幾個。要填哪一個字？　" + en("What are _____?"), ["those","these","this","that"], "遠的、有很多個，用 those。"),
    mc(en("A: What are these?　B: _____ sandwiches."), ["They're","It's","I'm","You're"], "很多個東西用 They're（＝They are）。It's 是一個。"),
    mc(en("A: Do you like bananas?　B: Yes, _____."), ["I do","I don't","they're","it is"], "問句用 Do，回答 Yes 就說 Yes, I do."),
    mc(en("A: Do you want some cake?　B: No, _____."), ["I don't","I do","it isn't","they're"], "回答 No 就說 No, I don't."),
    mc("你想喝牛奶，要怎麼說？", ["I want some milk.","Do you want some milk?","What is milk?","They're milk."], "I want some ... 是「我想要一些……」。"),
    mc("哪一句寫對了？", ["Do you want some pizza?","Do you want some pizza.","do you want some pizza?","Do want you some pizza?"], "句子的第一個字母要大寫，問句最後用問號，順序是 Do you want ...。"),
    mc("朋友把蘋果拿給你看，你也很喜歡蘋果。朋友說 " + en("I like apples.") + " 你可以說什麼？", ["Me, too.","This one.","They're oranges.","No, I don't."], "Me, too. 是「我也是」。")
  ]},
  { h:"六、讀一讀，再回答", note:"每題 3 分，共 12 分。", pts:3, items:[
    { t:"grp", text:"<h3>At the Table</h3><p class='ni en'><b>Mom:</b> Do you want some rice, Ben?</p><p class='ni en'><b>Ben:</b> No, I don't. I want some pizza.</p><p class='ni en'><b>Mom:</b> Do you want some juice?</p><p class='ni en'><b>Ben:</b> Yes, I do. I like juice.</p><p class='ni en'><b>Amy:</b> What are those, Mom?</p><p class='ni en'><b>Mom:</b> They're bananas and apples.</p><p class='ni en'><b>Amy:</b> I like bananas!</p>", items:[
      mc("Ben 想要吃什麼？", ["pizza","rice","bananas","cake"], "Ben 說：I want some pizza."),
      mc("Ben 想不想要果汁？他怎麼回答？", ["Yes, I do.","No, I don't.","They're juice.","Me, too."], "媽媽問 Do you want some juice? Ben 說 Yes, I do."),
      mc("Amy 問的 " + en("those") + " 是什麼？", ["bananas and apples","pizza and juice","rice and bananas","apples and oranges"], "媽媽回答：They're bananas and apples."),
      mc("Amy 喜歡什麼？", ["bananas","apples","juice","rice"], "Amy 最後說：I like bananas!")
    ]}
  ]}
  ]
};
})();
