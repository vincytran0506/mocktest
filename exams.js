/* =========================================================
   MockTest – NGÂN HÀNG ĐỀ (không chứa đáp án – đáp án nằm trên máy chủ)
   Muốn thêm đề: chép một khối exam(...) bên dưới, đổi id/nội dung,
   rồi thêm đáp án cùng id vào Code.gs (máy chủ).
   ========================================================= */
const U = s => `<span class="u">${s}</span>`;
const dlg = (a,b,c,d) => `<div class="dlg"><b>${a}:</b><span>${b}</span><b>${c}:</b><span>${d}</span></div>`;
const EXAMS = {}, EXAM_ORDER = [];
function exam(meta, build){
  const Q = {};
  const mc = (n, stem, opts, layout) => Q[n] = {n, type:"mc", stem, opts, layout};
  const tf = (n, stem) => Q[n] = {n, type:"tf", stem};
  const wf = (n, before, after, word) => Q[n] = {n, type:"text", before, after, word};
  const rw = (n, orig, pre) => Q[n] = {n, type:"rw", orig, pre};
  const PARTS = build({Q, mc, tf, wf, rw});
  EXAMS[meta.id] = Object.assign({count:40, points:10, Q, parts:PARTS}, meta);
  EXAM_ORDER.push(meta.id);
}
const PRON = "Which word has the underlined part pronounced differently from that of the others?";
const STRESS = "Which word has a different stress pattern from that of the others?";

/* ------------------------- ĐỀ 1 ------------------------- */
exam({
  id:"gs9u6t1", short:"GS9 · Unit 6 · Unit Test 1", minutes:40,
  course:"English 9 · Global Success · Unit 6 – Lifestyles then and now · Unit Test 1",
  head:"ENGLISH 9 · GLOBAL SUCCESS · UNIT 6", title:"UNIT TEST 1 – LIFESTYLES THEN AND NOW",
  img:{n15:"notice15.webp", n16:"notice16.webp", dict:"dictionary-depend.webp"},
  sub:{23:"A. Decide whether each of the following statements is True or False.", 27:"B. Choose the best answer."}
}, ({Q, mc, tf, wf, rw}) => {
  const PARTS = [
   {id:"I", title:"Choose the word / phrase (A, B, C or D) that best fits the space in each sentence.", pts:"3.5 pts", qs:[1,14]},
   {id:"II", title:"Look at the notices. Choose the best answer (A, B, C or D) for questions 15 and 16.", pts:"0.5 pt", qs:[15,16]},
   {id:"III", title:"Choose the word (A, B, C or D) that best fits the blank space in the following passage.", pts:"1.5 pts", qs:[17,22],
    passage:`<h4>FAMILY LIFE IN MY GRANDPARENTS' TIME</h4><p>When my grandparents were young, most people in their village lived in big <span class="bl">(17) ________</span> families with three generations under one roof. Life was simple, and there were not many <span class="bl">(18) ________</span> devices like computers or game consoles. In the evenings, children enjoyed <span class="bl">(19) ________</span> traditional games like hide-and-seek and tug of war in the yard. Teenagers had little <span class="bl">(20) ________</span> because they shared rooms with their brothers and sisters. Today, my family is much smaller, and we have more chances to <span class="bl">(21) ________</span> our own decisions. However, we still manage <span class="bl">(22) ________</span> dinner together every Sunday to keep our family values.</p>`},
   {id:"IV", title:"Read the following passage. Decide if the statements from 23 to 26 are True or False, and choose the correct answers (A, B, C or D) for questions 27 and 28.", pts:"1.5 pts", qs:[23,28],
    passage:`<h4>FREE TIME: THEN AND NOW</h4><p>Half a century ago, free time was a luxury for most Vietnamese teenagers. As soon as school finished, they were expected to work in the fields with their parents or take care of their younger brothers and sisters. Only when the housework was done could they meet their friends in the village yard for a game of marbles, skipping or kite flying. None of these games cost any money, as the toys were usually home-made from natural materials like bamboo, wood and paper.</p><p>The picture is quite different today. Lots of teenagers now spend hours on electronic devices, where they chat with friends, watch videos or play computer games. At weekends, those living in big cities can also choose from shopping malls, cinemas and English clubs. However, with so many indoor options, some young people hardly ever go outdoors, and face-to-face conversations with their families have become less common.</p><p>Many parents are worried that their children depend too much on technology. To deal with this problem, a growing number of schools organise outdoor activities, sports days and traditional games festivals, giving students a chance to enjoy both modern and traditional forms of entertainment. Surprisingly, many teenagers admit that a game of tug of war with their classmates is just as exciting as an online game.</p>`},
   {id:"V", title:"Use the correct form of the word given in each sentence.", pts:"1.5 pts", qs:[29,34]},
   {id:"VI", title:"Look at the entry of the word ‘depend’ in a dictionary. Use what you can get from the entry to complete the sentences with two or three words.", pts:"0.5 pt", qs:[35,36], img:"dict"},
   {id:"VII", title:"Finish each of the following sentences in such a way that it means exactly the same as the sentence printed before it.", pts:"1.0 pt", qs:[37,40]},
  ];
  mc(1, PRON, ["dy"+U("ed"),"replac"+U("ed"),"arrang"+U("ed"),"play"+U("ed")]);
  mc(2, PRON, ["l"+U("i")+"festyle","dev"+U("i")+"ce","pr"+U("i")+"vate","l"+U("i")+"ving"]);
  mc(3, STRESS, ["leisure","pursue","replace","reflect"]);
  mc(4, STRESS, ["personal","generate","dependent","positive"]);
  mc(5, dlg("Emma","Your family always spends weekends together, right?","Jack","Yes. My parents are very ______ people."), ["nuclear","family-oriented","independent","democratic"]);
  mc(6, dlg("Sophie","Would you mind ______ the window? It's so cold in here.","Daniel","Of course not."), ["closing","to close","close","closed"]);
  mc(7, dlg("Lucy","My dad and I never agree on music or fashion.","Peter","That's normal. It's called the generation ______."), ["conflict","space","distance","gap"]);
  mc(8, dlg("Tom","What are your plans after secondary school?","Anna","I've decided ______ abroad to study fashion design."), ["going","go","to go","gone"]);
  mc(9, dlg("Daniel","Do you still ask your parents for help with everything?","Emma","Not really. I'm trying to be more independent ______ them."), ["of","on","at","with"]);
  mc(10, dlg("Jack","Why did your grandpa leave his job at the bank?","Lucy","He wanted to ______ his own interest in painting."), ["give","pursue","replace","reflect"]);
  mc(11, dlg("Sophie","Did people in your village have TVs in the 1980s?","Tom","Not many. Most families ______ listen to the radio in the evening."), ["were used to","got used to","use to","used to"]);
  mc(12, dlg("Anna","Why do you look so sad?","Peter","I regret ______ so rude to my mum yesterday."), ["to be","be","being","been"]);
  mc(13, dlg("Emma","Would you like to come to my grandma's house for a family dinner on Sunday?","Daniel","______"), ["I'd love to. What time should I come?","Yes, I do.","No, I wouldn't like you.","That's a good idea for you."], "long");
  mc(14, dlg("Jack","Thanks for helping me with my history project.","Lucy","______"), ["Yes, I am.","Never mind your project.","It's a pity.","You're welcome. Glad I could help."], "long");
  mc(15, "What does the notice say?", ["Only children under 10 can join the games.","Young children need a grown-up with them to take part.","Adults are not allowed to play tug of war.","The games are only for people over 10."], "vlong"); Q[15].img="n15";
  mc(16, "What does Mum want Lan to know?", ["Grandma wants Lan to call her back.","The family dinner will start later than planned.","The dinner is on a different day but at the usual time.","Mum will bring a camera to the dinner."], "vlong"); Q[16].img="n16";
  mc(17, "Blank (17)", ["nuclear","independent","personal","extended"]);
  mc(18, "Blank (18)", ["electronic","electrical","leisure","personal"]);
  mc(19, "Blank (19)", ["play","to play","playing","played"]);
  mc(20, "Blank (20)", ["conflict","privacy","display","leisure"]);
  mc(21, "Blank (21)", ["make","do","get","give"]);
  mc(22, "Blank (22)", ["having","have","had","to have"]);
  tf(23, "In the past, teenagers often helped their families after school.");
  tf(24, "The toys in traditional games were expensive and made of plastic.");
  tf(25, "Today's teenagers have fewer leisure choices than teenagers fifty years ago.");
  tf(26, "Some schools organise activities that include traditional games.");
  mc(27, "According to paragraph 2, what is a problem with teenagers' free time today?", ["They have no time for English clubs.","They cannot buy electronic devices.","Some of them seldom go outside and talk less with their families.","They don't like going to shopping malls."], "vlong");
  mc(28, "What is the main idea of the passage?", ["Traditional games are more interesting than online games.","Teenagers' free time has changed, but traditional games are still enjoyed.","Parents don't allow teenagers to use technology.","Teenagers had more free time in the past."], "vlong");
  wf(29, "Young children are completely", "on their parents for food and care.", "DEPEND");
  wf(30, "My grandma prefers to talk about family problems", ", not in front of guests.", "PRIVATE");
  wf(31, "Our old house was", "located, far from the market and the school.", "CONVENIENT");
  wf(32, "There is a wide", "of traditional games in Viet Nam.", "VARY");
  wf(33, "Children in the past were more physically", "than children today.", "ACT");
  wf(34, "Teenagers today have more", "to choose their hobbies than in the past.", "FREE");
  wf(35, "The price of the tour can be different", "the number of people in the group.", null);
  wf(36, "Teenagers today", "their phones too much; they can't live without them.", null);
  rw(37, "“Shall we visit the folk museum this weekend?” said Lucy.", "Lucy suggested");
  rw(38, "My grandfather often went fishing in the river when he was young, but he doesn't now.", "My grandfather used");
  rw(39, "Please don't make so much noise.", "Would you mind");
  rw(40, "Tom said he wouldn't lend me his bike.", "Tom refused");
  return PARTS;
});

/* ------------------------- ĐỀ 2 ------------------------- */
exam({
  id:"gs9u6t2", short:"GS9 · Unit 6 · Unit Test 2", minutes:60,
  course:"English 9 · Global Success · Unit 6 – Lifestyles then and now · Unit Test 2",
  head:"ENGLISH 9 · GLOBAL SUCCESS · UNIT 6", title:"UNIT TEST 2 – LIFESTYLES THEN AND NOW",
  img:{n15:"t2-notice15.webp", n16:"t2-notice16.webp", dict:"t2-dictionary-family.webp"},
  sub:{23:"A. Decide whether each of the following statements is True or False. <span class=\"pp\">(1.0 point)</span>", 27:"B. Choose the best answer. <span class=\"pp\">(0.5 point)</span>"}
}, ({Q, mc, tf, wf, rw}) => {
  const PARTS = [
   {id:"I", title:"Choose the word / phrase (A, B, C or D) that best fits the space in each sentence.", pts:"3.5 pts", qs:[1,14]},
   {id:"II", title:"Look at the notices. Choose the best answer (A, B, C or D) for questions 15 and 16.", pts:"0.5 pt", qs:[15,16]},
   {id:"III", title:"Choose the word (A, B, C or D) that best fits the blank space in the following passage.", pts:"1.5 pts", qs:[17,22],
    passage:`<h4>GRANDMA'S KITCHEN: THEN AND NOW</h4><p>In my grandmother's childhood, cooking was a big family event. Women in the <span class="bl">(17) ________</span> family worked together to prepare every meal, and children were expected <span class="bl">(18) ________</span> with simple tasks like washing vegetables. There were no fridges, so people could not avoid <span class="bl">(19) ________</span> to the market every morning. Meals were <span class="bl">(20) ________</span> cooked on wood stoves, which made the kitchen smoky and hot. Nowadays, modern appliances have <span class="bl">(21) ________</span> the old stoves, and cooking takes much less time. Still, my grandma insists on teaching me her recipes because she believes they <span class="bl">(22) ________</span> our family's traditions.</p>`},
   {id:"IV", title:"Read the following passage. Decide if the statements from 23 to 26 are True or False, and choose the correct answers (A, B, C or D) for questions 27 and 28.", pts:"1.5 pts", qs:[23,28],
    passage:`<h4>THREE GENERATIONS UNDER ONE ROOF</h4><p>Mai is fourteen and lives in a three-storey house in Ha Noi with her parents, her brother, who is five years younger than her, her grandmother and her 76-year-old grandfather. Like many extended families in Viet Nam, they share meals, celebrate festivals together and look after one another. Mai says that living with her grandparents is like having a "living history book" at home, because they often tell stories about the subsidy period, when rice, sugar and even cloth could only be bought with coupons.</p><p>However, sharing a home is not always easy. Mai's grandfather gets up at five and expects everyone to have breakfast together at six, while Mai, like most teenagers, prefers to stay up late finishing her homework or chatting with friends online. Her grandmother does not understand why Mai needs a room of her own; when she was young, five children slept in one room and nobody had a private space. These small conflicts are typical of the generation gap.</p><p>Mai's parents are the peacemakers in the family. Instead of taking sides, they encourage everyone to talk openly. Last year the family agreed to hold a "family meeting" every Sunday evening. During the meeting, each person can mention one thing that annoys them and suggest a solution. Thanks to these meetings, Grandpa has accepted that Mai can sleep later at weekends, and Mai has promised to turn off her phone during meals.</p><p>Mai admits that she sometimes envies her friends who live in nuclear families and have more freedom. But when her parents are away on business, it is her grandparents who cook for her, help her with her history lessons and wait for her at the school gate. "I wouldn't change my family for anything," she says.</p>`},
   {id:"V", title:"Use the correct form of the word given in each sentence.", pts:"1.5 pts", qs:[29,34]},
   {id:"VI", title:"Look at the entry of the word ‘family’ in a dictionary. Use what you can get from the entry to complete the sentences with two or three words.", pts:"0.5 pt", qs:[35,36], img:"dict"},
   {id:"VII", title:"Finish each of the following sentences in such a way that it means exactly the same as the sentence printed before it.", pts:"1.0 pt", qs:[37,40]},
  ];
  mc(1, PRON, [U("ch")+"aracter","te"+U("ch")+"nology","ma"+U("ch")+"ine","me"+U("ch")+"anic"]);
  mc(2, PRON, ["kn"+U("ow")+"ledge","all"+U("ow"),"cr"+U("ow")+"ded","d"+U("ow")+"nload"]);
  mc(3, STRESS, ["leisure","marbles","freedom","display"]);
  mc(4, STRESS, ["opportunity","necessary","generation","democratic"]);
  mc(5, dlg("Lucy","Why don't you share your diary with your sister?","Peter","Because I value my ______. Some things are just personal."), ["private","personal","privately","privacy"]);
  mc(6, dlg("Emma","Why are you late?","Jack","On the way here, I stopped ______ my grandma some fruit at the market."), ["buying","buy","to buy","bought"]);
  mc(7, dlg("Sophie","The walls of our old house look terrible.","Daniel","Yes, they need ______ before Tet."), ["painting","to paint","paint","painted"]);
  mc(8, dlg("Tom","Have you ever been to Hoi An?","Anna","Yes, I'll never forget ______ lanterns there with my grandparents when I was six."), ["to make","making","make","to be made"]);
  mc(9, dlg("Daniel","What do you think about grandparents in a family?","Emma","They play an important ______ in passing on family values."), ["act","role","action","activity"]);
  mc(10, dlg("Lucy","How do you feel about your new school?","Peter","It was hard at first, but I'm slowly getting used to ______ up so early."), ["get","got","to get","getting"]);
  mc(11, dlg("Jack","I can't fall asleep at night.","Sophie","Why don't you try ______ a glass of warm milk before bed?"), ["drink","to drinking","drinking","drunk"]);
  mc(12, dlg("Tom","What do modern schools offer students?","Anna","They provide students ______ better learning facilities, such as smartboards and computers."), ["with","for","to","of"]);
  mc(13, dlg("Emma","Do you mind if I borrow your camera for the school trip?","Daniel","______"), ["Yes, of course. Here you are.","Yes, I don't mind.","Not at all. Just be careful with it.","No, I mind."], "long");
  mc(14, dlg("Lucy","I used to be so shy, but now I'm the leader of our school's debate club!","Peter","______"), ["Yes, you used to.","That's quite a change! You must be proud.","Don't mention it.","I'm afraid not."], "long");
  mc(15, "What does the notice say?", ["Phones are allowed anywhere in the library if they make no sound.","Visitors cannot bring laptops into the library.","Phones must be switched off in the Study Room.","Tablets can be used in any room of the library."], "vlong"); Q[15].img="n15";
  mc(16, "What does the notice say?", ["Students can send old family photos on their own.","Photos taken by parents will be accepted.","The exhibition will close on 15 May.","An old photo must be sent with a new photo of the same family members."], "vlong"); Q[16].img="n16";
  mc(17, "Blank (17)", ["private","extended","extensive","extending"]);
  mc(18, "Blank (18)", ["helping","help","to help","helped"]);
  mc(19, "Blank (19)", ["going","to go","go","gone"]);
  mc(20, "Blank (20)", ["tradition","traditional","traditions","traditionally"]);
  mc(21, "Blank (21)", ["reflected","displayed","replaced","generated"]);
  mc(22, "Blank (22)", ["reflect","reflection","reflecting","to reflect"]);
  tf(23, "Mai's grandparents lived through a time when money alone was not enough to buy some basic goods.");
  tf(24, "Mai's grandfather is more than seventy years older than Mai's brother.");
  tf(25, "Mai's parents usually support the grandparents when there is a disagreement.");
  tf(26, "Both Mai and her grandfather have made changes to reduce conflicts.");
  mc(27, "What can be inferred about Mai at the end of the passage?", ["She wants to move to a nuclear family.","She thinks her friends have better parents.","She rarely sees her parents.","She values her extended family despite its problems."], "vlong");
  mc(28, "The word “<i>envies</i>” in paragraph 4 is closest in meaning to ______.", ["feels angry with","wants to have what others have","feels sorry for","is afraid of"], "vlong");
  wf(29, "Most students voted for Lan, so the class leader was chosen", ".", "DEMOCRACY");
  wf(30, "Living away from home at university helped my sister gain her", ".", "DEPEND");
  wf(31, "Without the stories behind them, these old family photos would be", "to the young.", "MEAN");
  wf(32, "In my grandparents' time, children were taught to be", "to their parents.", "OBEY");
  wf(33, "The", "between the two generations are mostly about technology and fashion.", "DIFFER");
  wf(34, "Many students complain about the", "of online classes, such as poor internet connection.", "CONVENIENT");
  wf(35, "My grandpa, my dad and I are all good at drawing. I think artistic talent runs", ".", null);
  wf(36, "After getting married, they waited five years before they decided to", ".", null);
  rw(37, "It took my grandmother two hours to cook the traditional dish.", "My grandmother");
  rw(38, "The last time my family had a big reunion was three years ago.", "My family");
  rw(39, "“Don't forget to lock the door when you leave,” Mum said to me.", "Mum reminded");
  rw(40, "Despite the heavy rain, we succeeded in arriving on time.", "We managed");
  return PARTS;
});
