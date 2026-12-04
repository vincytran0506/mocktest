/* =========================================================
   MockTest – bản chính thức (Google Apps Script)
   Compiled by Mr. Vinh
   Đáp án KHÔNG nằm trong file này – máy chủ chấm bài.
   ========================================================= */
const API = window.MOCKTEST_API || "";
const IMG = {chibi1:"assets/chibi1.webp", chibi3:"assets/chibi3.webp", n15:"assets/notice15.webp", n16:"assets/notice16.webp", dict:"assets/dictionary-depend.webp"};
const DURATION_MIN = 40, PENALTY_AT = 3, AUTOSUBMIT_AT = 5;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const LETTERS = ["A","B","C","D"];

/* ---------------- EXAM CONTENT (không có đáp án) ---------------- */
const U = s => `<span class="u">${s}</span>`;
const dlg = (a,b,c,d) => `<div class="dlg"><b>${a}:</b><span>${b}</span><b>${c}:</b><span>${d}</span></div>`;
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
const Q = {};
const mc = (n, stem, opts, layout) => Q[n] = {n, type:"mc", stem, opts, layout};
const PRON = "Which word has the underlined part pronounced differently from that of the others?";
const STRESS = "Which word has a different stress pattern from that of the others?";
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
const tf = (n, stem) => Q[n] = {n, type:"tf", stem};
tf(23, "In the past, teenagers often helped their families after school.");
tf(24, "The toys in traditional games were expensive and made of plastic.");
tf(25, "Today's teenagers have fewer leisure choices than teenagers fifty years ago.");
tf(26, "Some schools organise activities that include traditional games.");
mc(27, "According to paragraph 2, what is a problem with teenagers' free time today?", ["They have no time for English clubs.","They cannot buy electronic devices.","Some of them seldom go outside and talk less with their families.","They don't like going to shopping malls."], "vlong");
mc(28, "What is the main idea of the passage?", ["Traditional games are more interesting than online games.","Teenagers' free time has changed, but traditional games are still enjoyed.","Parents don't allow teenagers to use technology.","Teenagers had more free time in the past."], "vlong");
const wf = (n, before, after, word) => Q[n] = {n, type:"text", before, after, word};
wf(29, "Young children are completely", "on their parents for food and care.", "DEPEND");
wf(30, "My grandma prefers to talk about family problems", ", not in front of guests.", "PRIVATE");
wf(31, "Our old house was", "located, far from the market and the school.", "CONVENIENT");
wf(32, "There is a wide", "of traditional games in Viet Nam.", "VARY");
wf(33, "Children in the past were more physically", "than children today.", "ACT");
wf(34, "Teenagers today have more", "to choose their hobbies than in the past.", "FREE");
wf(35, "The price of the tour can be different", "the number of people in the group.", null);
wf(36, "Teenagers today", "their phones too much; they can't live without them.", null);
const rw = (n, orig, pre) => Q[n] = {n, type:"rw", orig, pre};
rw(37, "“Shall we visit the folk museum this weekend?” said Lucy.", "Lucy suggested");
rw(38, "My grandfather often went fishing in the river when he was young, but he doesn't now.", "My grandfather used");
rw(39, "Please don't make so much noise.", "Would you mind");
rw(40, "Tom said he wouldn't lend me his bike.", "Tom refused");
const QN = Array.from({length:40}, (_,i)=>i+1);
const partOf = n => PARTS.find(p => n>=p.qs[0] && n<=p.qs[1]);
const filled = a => a!=null && String(a).trim()!=="";
function ansText(n, a){
  const q = Q[n];
  if (!filled(a)) return "";
  if (q.type==="mc"){ const i = LETTERS.indexOf(a); return i<0 ? a : a + ". " + q.opts[i].replace(/<[^>]+>/g,""); }
  if (q.type==="tf") return a==="T" ? "True" : a==="F" ? "False" : a;
  if (q.type==="rw") return q.pre + " " + a;
  return a;
}
const fmt = x => x==null ? "–" : (Math.round(x*100)/100).toString().replace(".",",");
const hhmmss = t => t ? new Date(t).toLocaleTimeString("vi-VN") : "";

/* ---------------- API ---------------- */
let clockOff = 0;
const now = () => Date.now() + clockOff;
async function api(action, data, tries){
  if (!API || API.indexOf("PASTE") >= 0) throw new Error("Trang chưa được nối với máy chủ (config.js).");
  tries = tries || 1;
  for (let i=0; i<tries; i++){
    try {
      const r = await fetch(API, {method:"POST", body: JSON.stringify(Object.assign({action}, data||{}))});
      const j = await r.json();
      if (j.serverNow) clockOff = j.serverNow - Date.now();
      setNet(true);
      if (!j.ok){ const e = new Error(j.error || "Lỗi máy chủ"); e.server = true; throw e; }
      return j;
    } catch (e) {
      if (e.server) throw e;
      setNet(false);
      if (i === tries-1) throw new Error("Mất kết nối mạng. Em kiểm tra wifi rồi thử lại nhé.");
      await new Promise(r => setTimeout(r, 1500*(i+1)));
    }
  }
}
function setNet(ok){ const c = $("#netChip"); if (!c) return; c.classList.toggle("off", !ok); c.textContent = ok ? "● Đã kết nối" : "● Mất kết nối"; }

/* ---------------- SOUND ---------------- */
let actx = null;
function ensureAudio(){ try { if (!actx) actx = new (window.AudioContext||window.webkitAudioContext)(); if (actx.state==="suspended") actx.resume(); } catch(e){} }
function beep(kind){
  ensureAudio(); if (!actx) return;
  const t0 = actx.currentTime;
  const seq = kind==="teacher" ? [[880,0],[660,.18],[880,.36],[660,.54]] : [[740,0],[520,.22],[740,.44],[520,.66],[740,.88]];
  seq.forEach(([f,d]) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = kind==="teacher" ? "triangle" : "square"; o.frequency.value = f;
    g.gain.setValueAtTime(0, t0+d); g.gain.linearRampToValueAtTime(kind==="teacher"?.25:.12, t0+d+.02); g.gain.linearRampToValueAtTime(0, t0+d+.17);
    o.connect(g).connect(actx.destination); o.start(t0+d); o.stop(t0+d+.2);
  });
}

/* ---------------- NAV ---------------- */
let ROLE = "landing";
function show(id){ ["landing","guide","exam","done","teacher"].forEach(x => $("#"+x).classList.toggle("hidden", x!==id)); window.scrollTo(0,0); }
function switchTab(t){
  $("#tabStu").classList.toggle("on", t==="stu"); $("#tabTea").classList.toggle("on", t==="tea");
  $("#formStu").classList.toggle("hidden", t!=="stu"); $("#formTea").classList.toggle("hidden", t!=="tea");
}
function setMsg(el, text, cls){ $(el).innerHTML = text ? `<div class="msg ${cls||"err"}">${esc(text)}</div>` : ""; }
function deviceId(){
  let d = null; try { d = localStorage.getItem("mt_dev"); } catch(e){}
  if (!d){ d = "d" + Date.now().toString(36) + Math.random().toString(36).slice(2,10); try { localStorage.setItem("mt_dev", d); } catch(e){} }
  return d;
}
let ROSTER = {}, rosterT = null;
async function refreshExamChip(){
  const me = loadMe();
  $("#resumeBox").classList.toggle("hidden", !me);
  try {
    const r = await api("roster");
    $("#examDot").classList.toggle("on", r.open);
    $("#examChipTxt").innerHTML = r.open ? "<b>GS9 · Unit 6 · Unit Test 1</b> đang mở" : "Chưa có đề nào được mở. Em chờ thầy mở đề nhé.";
    ROSTER = r.classes || {};
    fillClasses();
  } catch(e){ $("#examChipTxt").textContent = e.message; }
  clearTimeout(rosterT);
  rosterT = setTimeout(() => { if (ROLE==="landing" && !$("#landing").classList.contains("hidden")) refreshExamChip(); }, 20000);
}
function fillClasses(){
  const sel = $("#stuClass"), cur = sel.value, cls = Object.keys(ROSTER).sort((a,b)=>a.localeCompare(b,"vi",{numeric:true}));
  sel.innerHTML = `<option value="">— Chọn lớp —</option>` + cls.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
  if (cls.includes(cur)) sel.value = cur; else if (cls.length===1) sel.value = cls[0];
  fillNames();
}
function fillNames(){
  const sel = $("#stuName"), cur = sel.value, list = ROSTER[$("#stuClass").value] || [];
  sel.innerHTML = `<option value="">— Chọn tên của em —</option>` + list.map(s => `<option value="${esc(s.name)}" ${s.done?"disabled":""}>${esc(s.name)}${s.done?" (đã nộp)":""}</option>`).join("");
  if (list.some(s => s.name===cur && !s.done)) sel.value = cur;
}
function backHome(){ ROLE="landing"; show("landing"); refreshExamChip(); }
async function busy(btn, fn){ if (btn) btn.classList.add("busy"); try { return await fn(); } finally { if (btn) btn.classList.remove("busy"); } }

/* =========================================================
   STUDENT
   ========================================================= */
let ME = null, tickT = null, hbT = null, resT = null, lastVio = 0, cheatOpen = false, finishing = false, dirty = false, vLocal = 0;
const loadMe = () => { try { return JSON.parse(localStorage.getItem("mt_me")); } catch(e){ return null; } };
const saveMe = () => { try { localStorage.setItem("mt_me", JSON.stringify({id:ME.id, token:ME.token})); localStorage.setItem("mt_bk_"+ME.id, JSON.stringify({answers:ME.answers, flags:ME.flags})); } catch(e){} };
function studentEnter(){
  const name = $("#stuName").value, cls = $("#stuClass").value, pw = $("#stuPw").value;
  if (!cls || !name) return setMsg("#stuMsg","Em chọn lớp và tên của mình nhé.");
  busy(event && event.currentTarget, async () => {
    try {
      const r = await api("join", {name, cls, pw, device: deviceId()}, 2);
      setMsg("#stuMsg","");
      if (r.resume){ localStorage.setItem("mt_me", JSON.stringify({id:r.id, token:r.token})); return resumeOwn(); }
      ME = {id:r.id, token:r.token, name, cls, status:"guide", answers:{}, flags:{}, count:0};
      saveMe(); ROLE = "student"; openGuide();
    } catch(e){ setMsg("#stuMsg", e.message); refreshExamChip(); }
  });
}
function openGuide(){
  $("#guideHi").textContent = `Chào ${ME.name}! Đọc kỹ hướng dẫn trước khi làm bài nha.`;
  $("#agreeChk").checked = false; $("#startBtn").disabled = true;
  show("guide");
}
async function resumeOwn(silent){
  const me = loadMe(); if (!me) return;
  try {
    const r = await api("resume", me, 2);
    if (r.s.status==="void"){ localStorage.removeItem("mt_me"); refreshExamChip(); setMsg("#stuMsg","Thầy đã cho em làm lại. Em chọn tên và vào thi nhé.","info"); return; }
    if (silent && r.s.status!=="submitted"){ return; }
    ME = Object.assign({token:me.token}, r.s); ROLE = "student";
    try { const bk = JSON.parse(localStorage.getItem("mt_bk_"+ME.id)); if (bk && ME.status==="doing"){ ME.answers = Object.assign({}, ME.answers, bk.answers); ME.flags = Object.assign({}, ME.flags, bk.flags); } } catch(e){}
    vLocal = ME.count;
    if (ME.status==="guide") openGuide();
    else if (ME.status==="doing"){ buildPaper(); show("exam"); enterExamMode(); cheatOpen = true; openModal(`<h3>Tiếp tục làm bài</h3><p>Bấm nút bên dưới để quay lại chế độ toàn màn hình và làm tiếp.</p><div class="acts"><button class="btn" onclick="closeModal();goFull()">Tiếp tục ▶</button></div>`); }
    else showDone();
  } catch(e){
    if (/không hợp lệ/.test(e.message)){ localStorage.removeItem("mt_me"); refreshExamChip(); }
    if (!silent) setMsg("#stuMsg", e.message);
  }
}
function goFull(){ const el = document.documentElement; if (el.requestFullscreen && !document.fullscreenElement) el.requestFullscreen().catch(()=>{}); }
function startExam(){
  ensureAudio(); goFull();
  busy($("#startBtn"), async () => {
    try {
      const r = await api("start", {id:ME.id, token:ME.token}, 3);
      Object.assign(ME, {status:r.s.status, startAt:r.s.startAt, endAt:r.s.endAt, answers:r.s.answers||{}, flags:r.s.flags||{}, count:r.s.count});
      vLocal = ME.count;
      if (ME.status==="submitted") return showDone();
      buildPaper(); show("exam"); enterExamMode();
    } catch(e){ if (document.fullscreenElement) document.exitFullscreen().catch(()=>{}); openModal(`<h3>Chưa bắt đầu được</h3><p>${esc(e.message)}</p><div class="acts"><button class="btn" onclick="closeModal()">Đóng</button></div>`); }
  });
}
function enterExamMode(){
  $("#exWho").textContent = ME.name + " – " + ME.cls;
  updateWarnChip(); updateStatus(); tick();
  clearInterval(tickT); tickT = setInterval(tick, 500);
  clearInterval(hbT); hbT = setInterval(() => sync(false), 15000);
}
function tick(){
  if (!ME || ME.status!=="doing") return;
  const left = Math.max(0, ME.endAt - now());
  const m = Math.floor(left/60000), s = Math.floor(left%60000/1000);
  $("#timerTxt").textContent = String(m).padStart(2,"0")+":"+String(s).padStart(2,"0");
  $("#timer").classList.toggle("low", left < 5*60000);
  if (left <= 0) doSubmit("time");
}
let syncing = false;
async function sync(){
  if (!ME || ME.status!=="doing" || syncing || finishing) return;
  syncing = true; const wasDirty = dirty; dirty = false;
  try {
    const r = await api("save", {id:ME.id, token:ME.token, answers:ME.answers, flags:ME.flags});
    if (r.status==="submitted") finishLocal("time");
  } catch(e){ if (wasDirty) dirty = true; }
  syncing = false;
}
let syncT = null;
function changed(){ dirty = true; saveMe(); clearTimeout(syncT); syncT = setTimeout(sync, 2000); }

/* ----- render paper ----- */
function buildPaper(){
  let h = `<div class="ptitle"><div class="s">ENGLISH 9 · GLOBAL SUCCESS · UNIT 6</div><h2>UNIT TEST 1 – LIFESTYLES THEN AND NOW</h2><div style="color:var(--mute);font-size:14px">Time: 40 minutes · 40 questions · 10 points</div></div>`;
  PARTS.forEach(p => {
    h += `<div class="part"><div class="part-h"><span class="pn">PART ${p.id}</span><span class="pt">${p.title} <span class="pp">(${p.pts})</span></span></div>`;
    if (p.passage) h += `<div class="passage">${p.passage}</div>`;
    if (p.img) h += `<img class="dict-img" src="${IMG[p.img]}" alt="">`;
    if (p.id==="IV") h += `<div style="font-weight:700;margin:6px 0">A. Decide whether each of the following statements is True or False.</div>`;
    for (let n=p.qs[0]; n<=p.qs[1]; n++){
      if (n===27) h += `<div style="font-weight:700;margin:14px 0 6px">B. Choose the best answer.</div>`;
      h += renderQ(Q[n]);
    }
    h += `</div>`;
  });
  h += `<div class="end">— THE END —</div>`;
  $("#paper").innerHTML = h;
  $("#grid40").innerHTML = QN.map(n => `<button class="cell" id="c${n}" onclick="goQ(${n})">${n}</button>`).join("");
  QN.forEach(restoreQ);
  $("#paper").querySelectorAll("input.tin").forEach(inp => {
    inp.addEventListener("input", () => { ME.answers[inp.dataset.n] = inp.value; updateStatus(); changed(); });
  });
}
const flagBtn = n => `<button class="flagbtn" onclick="toggleFlag(${n})" title="Đánh dấu để xem lại">⚑ Đánh dấu</button>`;
function renderQ(q){
  const n = q.n;
  if (q.type==="mc"){
    const cls = q.layout==="vlong" ? "opts vlong" : q.layout==="long" ? "opts long" : "opts";
    return `<div class="q" id="q${n}"><div class="qhead"><span class="qn">${n}.</span><div class="qstem">${q.stem}</div>${flagBtn(n)}</div>`
      + (q.img ? `<img class="notice-img" src="${IMG[q.img]}" alt="">` : "")
      + `<div class="${cls}">` + q.opts.map((o,i)=>`<button class="opt" data-n="${n}" data-v="${LETTERS[i]}" onclick="pick(${n},'${LETTERS[i]}')"><span class="L">${LETTERS[i]}</span><span>${o}</span></button>`).join("") + `</div></div>`;
  }
  if (q.type==="tf")
    return `<div class="q" id="q${n}"><div class="qhead"><span class="qn">${n}.</span><div class="qstem">${q.stem}</div><div class="tf"><button class="tfb" data-n="${n}" data-v="T" onclick="pick(${n},'T')">TRUE</button><button class="tfb" data-n="${n}" data-v="F" onclick="pick(${n},'F')">FALSE</button></div>${flagBtn(n)}</div></div>`;
  if (q.type==="text")
    return `<div class="q" id="q${n}"><div class="qhead"><span class="qn">${n}.</span><div class="qstem">${q.before} <input class="tin" data-n="${n}" autocomplete="off" spellcheck="false" maxlength="60"> ${q.after} ${q.word?`<span class="word">(${q.word})</span>`:""}</div>${flagBtn(n)}</div></div>`;
  return `<div class="q" id="q${n}"><div class="qhead"><span class="qn">${n}.</span><div class="qstem">${q.orig}</div>${flagBtn(n)}</div><div class="rw-line"><span class="ar">→</span><span class="pre">${q.pre}</span><input class="tin wide" data-n="${n}" autocomplete="off" spellcheck="false" maxlength="200" placeholder="viết tiếp câu…"></div></div>`;
}
function restoreQ(n){
  const a = ME.answers[n];
  document.querySelectorAll(`[data-n="${n}"]`).forEach(el => {
    if (el.tagName==="INPUT") el.value = a || "";
    else el.classList.toggle("sel", el.dataset.v===a);
  });
  $("#q"+n).classList.toggle("flagged", !!ME.flags[n]);
}
function pick(n, v){
  if (!ME || ME.status!=="doing") return;
  ME.answers[n] = ME.answers[n]===v ? "" : v;
  restoreQ(n); updateStatus(); changed();
}
function toggleFlag(n){ ME.flags[n] = !ME.flags[n]; restoreQ(n); updateStatus(); changed(); }
function goQ(n){ $("#q"+n).scrollIntoView({behavior:"smooth", block:"center"}); }
function updateStatus(){
  let d=0, f=0;
  QN.forEach(n => { const c = $("#c"+n); if (!c) return; const dn = filled(ME.answers[n]), fl = !!ME.flags[n]; if (dn) d++; if (fl) f++; c.classList.toggle("done", dn); c.classList.toggle("flag", fl); });
  $("#stDone").textContent = d; $("#stFlag").textContent = f; $("#progBar").style.width = (d/40*100)+"%";
}
function updateWarnChip(){
  const v = vLocal, c = $("#warnChip");
  c.textContent = `Cảnh báo: ${v}/${AUTOSUBMIT_AT}` + (v>=PENALTY_AT ? " · −25%" : "");
  c.className = "warnchip" + (v>=PENALTY_AT ? " w3" : v>=1 ? " w1" : "");
}

/* ----- anti-cheat ----- */
const examActive = () => ROLE==="student" && ME && ME.status==="doing" && !finishing;
function violation(type){
  if (!examActive()) return;
  const t = Date.now();
  if (t - lastVio < 1800) return; // gộp sự kiện đồng thời (vd: Alt+Tab = rời cửa sổ + thoát toàn màn hình)
  lastVio = t;
  vLocal++; updateWarnChip(); beep("student");
  const final = vLocal >= AUTOSUBMIT_AT;
  showCheat(type, vLocal, final);
  if (final) finishing = true;
  api("violation", {id:ME.id, token:ME.token, type, answers:ME.answers, flags:ME.flags}, 4).then(r => {
    if (r.count > vLocal){ vLocal = r.count; updateWarnChip(); }
    if (r.status==="submitted") finishLocal("cheat");
  }).catch(() => { if (final) sendSubmit("manual", "cheat"); });
}
function showCheat(type, v, final){
  cheatOpen = true;
  const bars = Array.from({length:AUTOSUBMIT_AT},(_,i)=>`<i class="${i<v?"on":""}"></i>`).join("");
  const rule = final ? "Em đã vi phạm 5 lần. <b>Bài thi đã được tự động nộp</b> và thầy đã nhận được thông báo."
    : v>=PENALTY_AT ? `Từ lần thứ ${PENALTY_AT}, bài thi bị <b>trừ 25% tổng điểm</b>. Đến lần thứ ${AUTOSUBMIT_AT}, bài sẽ <b>tự động nộp</b>.`
    : `Lần thứ ${PENALTY_AT}: trừ 25% tổng điểm · Lần thứ ${AUTOSUBMIT_AT}: tự động nộp bài.`;
  openModal(`<div class="pic"><img src="${IMG.chibi3}" alt=""></div><div class="txt">
    <h3>${final?"Bài thi đã bị thu!":"Cảnh báo gian lận!"}</h3>
    <div class="why">⚠️ ${esc(type)}</div>
    <div class="count">${bars}</div>
    <div style="font-weight:700">Cảnh báo lần ${v}/${AUTOSUBMIT_AT}. Thầy đã nhận được thông báo.</div>
    <div class="rule">${rule}</div>
    <div class="acts">${final?`<button class="btn" onclick="closeModal()">Đã hiểu</button>`:`<button class="btn" onclick="closeModal();goFull()">Quay lại làm bài</button>`}</div>
  </div>`, "cheat shake");
}
document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && !cheatOpen) violation("Thoát chế độ toàn màn hình"); });
document.addEventListener("visibilitychange", () => { if (document.hidden) violation("Chuyển tab / rời khỏi trang thi"); });
window.addEventListener("blur", () => { setTimeout(()=>{ if (!document.hidden) violation("Rời khỏi cửa sổ thi (chuyển sang ứng dụng khác)"); }, 60); });
["copy","cut","paste"].forEach(ev => document.addEventListener(ev, e => { if (!examActive()) return; e.preventDefault(); violation({copy:"Sao chép nội dung",cut:"Cắt nội dung",paste:"Dán nội dung"}[ev]); }));
document.addEventListener("contextmenu", e => { if (!examActive()) return; e.preventDefault(); violation("Bấm chuột phải"); });
document.addEventListener("dragstart", e => { if (examActive()) e.preventDefault(); });
document.addEventListener("keydown", e => {
  if (!examActive()) return;
  const k = (e.key||"").toLowerCase(), mod = e.ctrlKey || e.metaKey;
  let bad = null;
  if (e.key==="F12") bad = "Mở công cụ nhà phát triển (F12)";
  else if (mod && e.shiftKey && ["i","j","c"].includes(k)) bad = "Mở công cụ nhà phát triển";
  else if (mod && ["c","x","v"].includes(k)) bad = {c:"Sao chép nội dung (Ctrl+C)",x:"Cắt nội dung (Ctrl+X)",v:"Dán nội dung (Ctrl+V)"}[k];
  else if (mod && ["u","s","p","a","f"].includes(k)) bad = "Dùng phím tắt bị cấm (Ctrl+" + k.toUpperCase() + ")";
  if (bad){ e.preventDefault(); violation(bad); }
});
document.addEventListener("keyup", e => { if (e.key==="PrintScreen"){ try{navigator.clipboard.writeText("");}catch(_){} violation("Chụp màn hình (PrintScreen)"); } });
window.addEventListener("beforeunload", e => { if (examActive()){ e.preventDefault(); e.returnValue=""; } });

/* ----- submit ----- */
function confirmSubmit(){
  const left = QN.filter(n=>!filled(ME.answers[n])), fl = QN.filter(n=>ME.flags[n]);
  openModal(`<h3>Nộp bài?</h3>
    <p>Em đã làm <b>${40-left.length}/40</b> câu.${left.length?` Còn <b style="color:#c2414a">${left.length} câu chưa làm</b>: ${left.join(", ")}.`:""}${fl.length?`<br>Câu đang đánh dấu: ${fl.join(", ")}.`:""}</p>
    <p style="color:var(--mute);font-size:14px">Sau khi nộp, em không thể sửa bài nữa.</p>
    <div class="acts"><button class="btn ghost" onclick="closeModal()">Làm tiếp</button><button class="btn okb" onclick="closeModal();doSubmit('manual')">Nộp bài</button></div>`);
}
function doSubmit(reason){
  if (!ME || ME.status!=="doing" || finishing) return;
  finishing = true;
  document.querySelectorAll("#paper input.tin").forEach(inp => ME.answers[inp.dataset.n] = inp.value);
  saveMe();
  sendSubmit(reason, reason);
}
async function sendSubmit(reason, shown){
  try {
    const r = await api("submit", {id:ME.id, token:ME.token, answers:ME.answers, flags:ME.flags, reason}, 5);
    finishLocal(shown);
  } catch(e){
    openModal(`<h3>Chưa nộp được bài</h3><p>${esc(e.message)}</p><p style="font-size:14px;color:var(--mute)">Bài làm vẫn được giữ trên máy em. Em kết nối lại mạng rồi bấm “Nộp lại”.</p><div class="acts"><button class="btn" onclick="closeModal();sendSubmit('${reason}','${shown}')">Nộp lại</button></div>`);
  }
}
function finishLocal(reason){
  if (ME.status==="submitted" && !$("#done").classList.contains("hidden")) return;
  ME.status = "submitted"; ME.reason = ME.reason || reason; finishing = true;
  clearInterval(tickT); clearInterval(hbT); clearTimeout(syncT);
  if (document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  if (reason==="time"){ openModal(`<h3>⏰ Hết giờ làm bài</h3><p>Bài của em đã được <b>tự động nộp</b>.</p><div class="acts"><button class="btn" onclick="closeModal()">Đã hiểu</button></div>`); }
  showDone();
}
async function showDone(){
  show("done");
  const card = $("#doneCard");
  const pending = why => {
    card.innerHTML = `<img src="${IMG.chibi1}" alt="">
      <h2 style="margin:6px 0 4px">Đã nộp bài!</h2>
      <p style="color:var(--mute);margin:0">${why}</p>
      <div class="wait"><span class="spin"></span>Đang chờ thầy chấm và công bố điểm…</div>
      <p style="font-size:13.5px;color:var(--mute)">Điểm sẽ tự hiện trên trang này khi thầy công bố. Em có thể đóng trang và mở lại sau.</p>`;
  };
  const whyTxt = r => r==="cheat" ? "Bài đã bị <b>tự động nộp</b> do vi phạm 5 lần." : r==="time" ? "Bài đã được <b>tự động nộp</b> khi hết giờ." : "Em đã nộp bài thành công.";
  if (!card.innerHTML) pending(whyTxt(ME.reason));
  clearTimeout(resT);
  try {
    const r = await api("result", {id:ME.id, token:ME.token}, 2);
    if (r.status==="void"){ localStorage.removeItem("mt_me"); ME = null; ROLE = "landing"; card.innerHTML = ""; show("landing"); refreshExamChip(); setMsg("#stuMsg","Thầy đã cho em làm lại. Em chọn tên và vào thi nhé.","info"); return; }
    if (r.published){
      card.innerHTML = `<img src="${IMG.chibi1}" alt="">
        <h2 style="margin:6px 0 0">Kết quả bài kiểm tra</h2>
        <div style="color:var(--mute)">${esc(ME.name)} · Lớp ${esc(ME.cls)} · GS9 Unit 6 – Unit Test 1</div>
        <div class="scorebig">${fmt(r.score)}<small> / 10</small></div>
        ${r.penalty?`<div class="msg err" style="display:inline-block">Bài bị trừ 25% tổng điểm do vi phạm quy chế phòng thi.</div>`:""}
`;
      return;
    }
    pending(whyTxt(r.reason || ME.reason));
  } catch(e){}
  if (ROLE==="student") resT = setTimeout(() => { if (!$("#done").classList.contains("hidden")) showDone(); }, 15000);
}

/* ---------------- MODAL ---------------- */
function openModal(html, extra){ $("#overlayRoot").innerHTML = `<div class="overlay"><div class="modal ${extra||""}">${html}</div></div>`; }
function closeModal(){ $("#overlayRoot").innerHTML = ""; cheatOpen = false; }

/* =========================================================
   TEACHER
   ========================================================= */
let liveT = null, TT = null, tTab = "exam", rvSel = null, pollT = null, lastLog = 0, firstPoll = true, unseen = 0;
let STATE = {exam:{}, sessions:[]}, feed = [], flashIds = new Set(), DET = null;
async function teacherLogin(){
  ensureAudio();
  try {
    const r = await api("login", {pw:$("#teaPw").value}, 2);
    setMsg("#teaMsg",""); TT = r.t; sessionStorage.setItem("mt_t", TT); enterTeacher();
  } catch(e){ setMsg("#teaMsg", e.message); }
}
function enterTeacher(){
  ROLE = "teacher"; show("teacher");
  lastLog = 0; firstPoll = true; feed = [];
  tNav(tTab); poll(); loadRoster();
  clearInterval(pollT); pollT = setInterval(poll, 3000);
  clearInterval(liveT); liveT = setInterval(() => { if (tTab==="live") renderLive(); }, 1000);
}
function teacherLogout(){ sessionStorage.removeItem("mt_t"); TT = null; clearInterval(pollT); clearInterval(liveT); backHome(); }
function testSound(){ ensureAudio(); beep("teacher"); }
async function tApi(action, data, tries){
  try { return await api(action, Object.assign({t:TT}, data||{}), tries||2); }
  catch(e){ if (e.message==="AUTH"){ teacherLogout(); setMsg("#teaMsg","Phiên đăng nhập đã hết hạn, thầy đăng nhập lại nhé."); switchTab("tea"); } throw e; }
}
let polling = false;
async function poll(){
  if (polling || ROLE!=="teacher") return; polling = true;
  try {
    const r = await tApi("tstate", {since:lastLog}, 1);
    STATE = r;
    const prev = new Set(feed.map(f=>f.id));
    r.logs.forEach(l => {
      if (prev.has(l.id)) return;
      feed.unshift(l); lastLog = Math.max(lastLog, l.id);
      if (!firstPoll && (l.type==="violation" || l.type==="cheatsubmit")){
        const s = r.sessions.find(x=>x.id===l.sid);
        if (l.type==="violation" && s){ toast(s, l.text); beep("teacher"); flashIds.add(s.id); if (tTab!=="live"){ unseen++; updBadge(); } }
      }
      if (!firstPoll && l.type==="dup"){ toast(null, l.text, "Có người vào thi bằng tên bạn khác"); beep("teacher"); if (tTab!=="live"){ unseen++; updBadge(); } }
    });
    feed = feed.slice(0,300);
    firstPoll = false;
    if (tTab==="live") renderLive();
    if (tTab==="exam") renderExamState();
    if (tTab==="review") renderReviewList();
  } catch(e){}
  polling = false;
}
function tNav(t){
  tTab = t; ["exam","live","review"].forEach(x => { $("#nv-"+x).classList.toggle("on", x===t); $("#tv-"+x).classList.toggle("hidden", x!==t); });
  if (t==="live"){ unseen = 0; updBadge(); renderLive(); }
  if (t==="review") renderReviewList();
  if (t==="exam") renderExamState();
}
function updBadge(){ const b = $("#liveBadge"); b.textContent = unseen; b.classList.toggle("hidden", !unseen); }
let lastExamHtml = "";
function renderExamState(){
  const ex = STATE.exam || {};
  let h;
  if (ex.open){
    h = `<div class="row" style="margin-bottom:14px"><span class="dot on"></span><b style="color:#227a5e">Đề đang mở</b><span style="color:var(--mute);font-size:13.5px">từ ${hhmmss(ex.openedAt)}</span></div>
      <div style="color:var(--mute);font-size:14px;margin-bottom:6px">Mật khẩu đề – đọc cho học viên:</div>
      <div class="pw-show">${esc(ex.password)}</div>
      <div class="row" style="margin-top:18px"><button class="btn warn" onclick="closeExam(this)">Đóng đề</button><button class="btn ghost" onclick="tNav('live')">Đi tới theo dõi →</button></div>`;
  } else {
    h = `<div class="row" style="margin-bottom:14px"><span class="dot"></span><b>Đề đang đóng</b></div>
      <div class="field" style="max-width:320px"><label>Đặt mật khẩu cho buổi thi</label><input id="newPw" maxlength="20"></div>
      <button class="btn" onclick="openExam(this)">🔓 Mở đề</button>`;
  }
  const key = ex.open ? "open"+ex.password : "closed";
  if (key === lastExamHtml) return;
  lastExamHtml = key; $("#examState").innerHTML = h;
  if (!ex.open) $("#newPw").value = "GS9-" + Math.floor(1000+Math.random()*9000);
}
async function openExam(btn){
  const pw = $("#newPw").value.trim(); if (!pw) return;
  await busy(btn, async () => { try { await tApi("openExam", {pw}); await poll(); } catch(e){ alertBox(e.message); } });
}
async function closeExam(btn){ await busy(btn, async () => { try { await tApi("closeExam"); await poll(); } catch(e){ alertBox(e.message); } }); }
function resetDemo(){
  openModal(`<h3>Lưu trữ &amp; làm trống?</h3><p>Toàn bộ bài làm hiện tại được chép sang một trang tính mới trong Google Sheets (tên “Lưu …”), sau đó danh sách được làm trống cho buổi thi sau.</p><div class="acts"><button class="btn ghost" onclick="closeModal()">Hủy</button><button class="btn warn" onclick="doReset(this)">Đồng ý</button></div>`);
}
async function doReset(btn){
  await busy(btn, async () => { try { await tApi("reset"); feed=[]; lastLog=0; rvSel=null; DET=null; closeModal(); await poll(); } catch(e){ alertBox(e.message); } });
}
async function loadRoster(){
  try { const r = await tApi("getRoster"); const ta = $("#rosterTxt"); if (!ta.dataset.dirty) ta.value = r.text; $("#rosterMsg").textContent = countRoster(r.text); } catch(e){}
}
function countRoster(text){ const n = text.split("\n").filter(l=>l.trim()).length; return n ? `Đang có ${n} học viên.` : "Chưa có học viên nào."; }
async function saveRoster(btn){
  await busy(btn, async () => {
    try {
      const r = await tApi("saveRoster", {text: $("#rosterTxt").value});
      $("#rosterMsg").textContent = `✓ Đã lưu ${r.count} học viên.` + (r.bad.length ? ` ${r.bad.length} dòng sai định dạng đã bỏ qua: ${r.bad.slice(0,3).join(" | ")}${r.bad.length>3?"…":""}` : "");
      const g = await tApi("getRoster"); $("#rosterTxt").value = g.text; delete $("#rosterTxt").dataset.dirty;
    } catch(e){ $("#rosterMsg").textContent = "⚠️ " + e.message; }
  });
}
function askRetake(){
  openModal(`<h3>Cho ${esc(DET.s.name)} làm lại?</h3><p>Bài hiện tại được đánh dấu <b>“Đã hủy”</b> (vẫn lưu trong Google Sheet). Em ấy sẽ chọn lại tên và làm bài mới từ đầu, đủ 40 phút.</p><div class="acts"><button class="btn ghost" onclick="closeModal()">Hủy</button><button class="btn warn" onclick="doRetake(this)">Cho làm lại</button></div>`);
}
async function doRetake(btn){
  await busy(btn, async () => {
    try { await tApi("allowRetake", {id: DET.s.id}); closeModal(); DET = null; rvSel = null; $("#rvDetail").innerHTML = `<div class="empty">Đã cho làm lại. Chọn một bài khác để chấm.</div>`; await poll(); }
    catch(e){ alertBox(e.message); }
  });
}
function alertBox(m){ openModal(`<h3>Có lỗi</h3><p>${esc(m)}</p><div class="acts"><button class="btn" onclick="closeModal()">Đóng</button></div>`); }
function toast(s, text, sub){
  const v = s ? (s.violations||[]).length : 0;
  const el = document.createElement("div"); el.className = "toast";
  el.innerHTML = `<img src="${IMG.chibi3}" alt=""><div><b>Phát hiện gian lận!</b><div>${esc(text.replace(/^⚠️\s*/,""))}</div><div class="s">${sub ? esc(sub) : v>=AUTOSUBMIT_AT?"ĐÃ TỰ ĐỘNG NỘP BÀI":v>=PENALTY_AT?"Đã bị trừ 25%":"Bấm để xem"}</div></div>`;
  el.onclick = () => { el.remove(); tNav("live"); };
  $("#toasts").prepend(el); setTimeout(()=>el.remove(), 8000);
  while ($("#toasts").children.length > 3) $("#toasts").lastChild.remove();
}
function renderFeed(){
  $("#feed").innerHTML = feed.length ? feed.map(f=>`<div class="fi ${f.type==="violation"||f.type==="cheatsubmit"||f.type==="dup"||f.type==="retry"?"bad":f.type==="submit"||f.type==="exam"?"ok":""}"><div style="flex:1">${esc(f.text)}</div><time>${hhmmss(f.t)}</time></div>`).join("") : `<div class="empty">Chưa có thông báo nào.</div>`;
}
function renderLive(){
  const ss = (STATE.sessions || []).filter(s => s.status!=="void"), ex = STATE.exam || {};
  $("#kDoing").textContent = ss.filter(s=>s.status==="doing").length;
  $("#kSub").textContent = ss.filter(s=>s.status==="submitted").length;
  $("#kVio").textContent = ss.reduce((t,s)=>t+(s.violations||[]).length,0);
  $("#kOpen").textContent = ex.open ? "Mở" : "Đóng";
  $("#kOpen").style.color = ex.open ? "#227a5e" : "var(--mute)";
  renderFeed();
  if (!ss.length){ $("#liveTable").innerHTML = `<div class="empty">Chưa có học viên nào vào phòng thi.</div>`; return; }
  const t = now();
  $("#liveTable").innerHTML = `<table class="tb"><tr><th>Học viên</th><th>Lớp</th><th>Tiến độ</th><th>Còn lại</th><th>Vi phạm</th><th>Trạng thái</th></tr>` +
    ss.map(s => {
      const v = (s.violations||[]).length;
      let left = "–";
      if (s.status==="doing"){ const l = Math.max(0, s.endAt-t); left = String(Math.floor(l/60000)).padStart(2,"0")+":"+String(Math.floor(l%60000/1000)).padStart(2,"0"); }
      const stale = s.status==="doing" && t - s.lastSeen > 45000;
      const st = s.status==="guide" ? `<span class="pill off">Đọc hướng dẫn</span>` : s.status==="doing" ? (stale?`<span class="pill auto">Mất tín hiệu</span>`:`<span class="pill doing">Đang làm</span>`)
        : s.reason==="cheat" ? `<span class="pill auto">Thu bài (gian lận)</span>` : s.reason==="time" ? `<span class="pill sub">Nộp (hết giờ)</span>` : `<span class="pill sub">Đã nộp</span>`;
      const vt = (s.violations||[]).map(x=>hhmmss(x.t)+" – "+x.type).join("\n");
      return `<tr class="${flashIds.has(s.id)?"alert":""}"><td><b>${esc(s.name)}</b></td><td>${esc(s.cls)}</td><td><span class="mini-prog"><div style="width:${s.done/40*100}%"></div></span>${s.done}/40</td><td style="font-variant-numeric:tabular-nums">${left}</td><td><span class="vio ${v>=PENALTY_AT?"v3":v?"v1":"v0"}" title="${esc(vt)}">${v}/${AUTOSUBMIT_AT}</span></td><td>${st}</td></tr>`;
    }).join("") + `</table>`;
  flashIds.clear();
}

/* ----- review ----- */
function renderReviewList(){
  const ss = (STATE.sessions||[]).filter(s=>s.status==="submitted");
  if (!ss.length){ $("#slist").innerHTML = `<div class="empty">Chưa có bài nộp.</div>`; return; }
  $("#slist").innerHTML = ss.map(s => `<button class="sitem ${rvSel===s.id?"on":""}" onclick="openReview('${s.id}')"><div><b>${esc(s.name)}</b><small>${esc(s.cls)} · ${s.correct}/40 câu đúng</small></div><div style="text-align:right"><b style="color:var(--pri-dd)">${fmt(s.score)}</b>${s.published?`<small><span class="pill pub" style="padding:1px 7px">Đã công bố</span></small>`:""}</div></button>`).join("");
}
async function openReview(id){
  rvSel = id; renderReviewList();
  $("#rvDetail").innerHTML = `<div class="empty"><span class="spin" style="display:inline-block"></span> Đang tải bài…</div>`;
  try { DET = await tApi("detail", {id}); renderReviewDetail(); } catch(e){ $("#rvDetail").innerHTML = `<div class="empty">${esc(e.message)}</div>`; }
}
function keyText(n){
  const q = Q[n], k = DET.key[n];
  if (q.type==="mc") return ansText(n, k);
  if (q.type==="tf") return k==="T" ? "True" : "False";
  return k;
}
function renderReviewDetail(){
  const s = DET.s, r = DET.review, sc = DET.score, v = (s.violations||[]).length;
  let h = `<div class="rvhead"><div style="flex:1"><h3 style="margin:0">${esc(s.name)} <span style="color:var(--mute);font-weight:500">· ${esc(s.cls)}</span></h3>
    <div style="font-size:13.5px;color:var(--mute)">Nộp lúc ${new Date(s.submittedAt).toLocaleString("vi-VN")} · ${s.reason==="cheat"?"tự động nộp do gian lận":s.reason==="time"?"tự động nộp khi hết giờ":"tự nộp"} · Vi phạm: <b class="vio ${v>=PENALTY_AT?"v3":v?"v1":"v0"}">${v}</b></div></div>
    <div class="scorebox"><div class="v">${sc.correct}/40</div><div class="k">câu đúng</div></div>
    <div class="scorebox"><div class="v">${fmt(sc.raw)}</div><div class="k">điểm gốc</div></div>
    <div class="scorebox" style="background:var(--soft)"><div class="v">${fmt(sc.fin)}</div><div class="k">điểm cuối</div></div></div>`;
  if (v) h += `<details style="margin-bottom:10px;font-size:13.5px"><summary style="cursor:pointer;font-weight:600;color:#c2414a">Xem chi tiết ${v} lần vi phạm</summary><ul style="margin:6px 0">${s.violations.map(x=>`<li>${hhmmss(x.t)} – ${esc(x.type)}</li>`).join("")}</ul></details>`;
  h += `<div class="row" style="justify-content:space-between;margin-bottom:6px"><label class="chk"><input type="checkbox" ${r.penalty?"checked":""} onchange="rvSave({penalty:this.checked})"> Trừ 25% tổng điểm (vi phạm ≥ ${PENALTY_AT} lần)</label>
    <div class="row"><button class="btn ghost sm" onclick="askRetake()">↺ Cho làm lại</button><button class="btn ghost sm" onclick="printReport()">🖨 In PDF</button>${r.published?`<button class="btn ghost sm" onclick="rvSave({published:false})">Thu hồi công bố</button>`:`<button class="btn sm" onclick="rvSave({published:true})">📢 Công bố điểm</button>`}</div></div>`;
  let lastP = null;
  QN.forEach(n => {
    const p = partOf(n); if (p!==lastP){ h += `<div class="rpart">PART ${p.id} · ${p.pts}</div>`; lastP = p; }
    const q = Q[n], a = s.answers[n], m = r.marks[n], am = DET.auto[n], sa = ansText(n, a);
    const cm = r.comments[n] || "";
    h += `<div class="rq ${m!==am?"changed":""}"><div class="n">${n}.</div>
      <div class="sa">${sa?esc(sa):`<i style="color:var(--mute)">(bỏ trống)</i>`}<small>Học viên</small></div>
      <div class="ca">${esc(keyText(n))}<small>Đáp án${m!==am?" · máy chấm: "+(am?"Đúng":"Sai"):""}</small></div>
      <div class="mkb"><button class="${m===1?"s1":""}" onclick="setMark(${n},1)">Đúng</button><button class="${m===0.5?"s5":""}" onclick="setMark(${n},0.5)">½</button><button class="${m===0?"s0":""}" onclick="setMark(${n},0)">Sai</button></div>
      ${(q.type==="text"||q.type==="rw"||cm)?`<div class="cm"><input placeholder="Nhận xét câu ${n}…" value="${esc(cm)}" onchange="setComment(${n},this.value)"></div>`:`<div class="cm"><details><summary style="cursor:pointer;font-size:12.5px;color:var(--mute)">+ nhận xét</summary><input placeholder="Nhận xét câu ${n}…" onchange="setComment(${n},this.value)"></details></div>`}
    </div>`;
  });
  h += `<div style="margin-top:18px"><div style="font-weight:700;margin-bottom:6px">Nhận xét chung</div><textarea class="gc" placeholder="Nhận xét chung cho học viên…" onchange="rvSave({general:this.value},true)">${esc(r.general||"")}</textarea></div>
    <div id="rvSaved" style="font-size:13px;color:var(--mute);margin-top:8px"></div>`;
  $("#rvDetail").innerHTML = h;
}
async function rvSave(patch, quiet){
  const id = DET.s.id;
  // cập nhật giao diện ngay
  if (patch.marks) Object.assign(DET.review.marks, patch.marks);
  if (patch.comments) Object.assign(DET.review.comments, patch.comments);
  ["general","penalty","published"].forEach(k => { if (patch[k]!=null) DET.review[k] = patch[k]; });
  if (!quiet) renderReviewDetail();
  $("#rvSaved").textContent = "Đang lưu…";
  try {
    const r = await tApi("saveReview", Object.assign({id}, patch), 3);
    if (DET && DET.s.id===id){ DET.score = r.score; if (!quiet) renderReviewDetail(); $("#rvSaved").textContent = "✓ Đã lưu lúc " + hhmmss(Date.now()); }
    poll();
  } catch(e){ $("#rvSaved").textContent = "⚠️ Chưa lưu được: " + e.message; }
}
const setMark = (n,v) => rvSave({marks:{[n]:v}});
const setComment = (n,v) => rvSave({comments:{[n]:v}}, true);
async function publishAll(){
  try { const r = await tApi("publishAll"); await poll(); if (DET) openReview(DET.s.id); alertBox2(`Đã công bố điểm cho ${r.count} học viên.`); } catch(e){ alertBox(e.message); }
}
function alertBox2(m){ openModal(`<h3>Xong!</h3><p>${esc(m)}</p><div class="acts"><button class="btn" onclick="closeModal()">Đóng</button></div>`); }

/* ----- print (teacher) ----- */
function printReport(){
  const s = DET.s, r = DET.review, sc = DET.score;
  let rows = "";
  QN.forEach(n => {
    const m = r.marks[n], sa = ansText(n, s.answers[n]);
    const res = m===1?`<span class="ok">✓</span>`:m===0.5?`<span class="half">½</span>`:`<span class="bad">✗</span>`;
    rows += `<tr><td class="c">${n}</td><td>${sa?esc(sa):"<i>(bỏ trống)</i>"}</td><td>${esc(keyText(n))}</td><td class="c">${res}</td><td>${esc(r.comments[n]||"")}</td></tr>`;
  });
  $("#printSheet").innerHTML = `<div class="ps-h"><div><h1>MockTest – Phiếu kết quả</h1><div>English 9 · Global Success · Unit 6 – Unit Test 1</div></div><div class="r">Compiled by Mr. Vinh<br>${new Date(s.submittedAt).toLocaleDateString("vi-VN")}</div></div>
    <div class="ps-info"><div><b>Họ tên:</b> ${esc(s.name)}</div><div><b>Lớp:</b> ${esc(s.cls)}</div><div><b>Số câu đúng:</b> ${sc.correct}/40</div></div>
    <div class="ps-score"><div><div style="font-size:10pt">TỔNG ĐIỂM</div><div class="big">${fmt(sc.fin)} / 10</div></div>
      <div style="font-size:10.5pt">Điểm gốc: ${fmt(sc.raw)}${r.penalty?`<br><b style="color:#c2414a">Trừ 25% do vi phạm quy chế (${(s.violations||[]).length} lần)</b>`:""}</div></div>
    <table class="ps"><tr><th style="width:34px">Câu</th><th>Bài làm</th><th>Đáp án</th><th style="width:44px">Kết quả</th><th>Nhận xét của thầy</th></tr>${rows}</table>
    ${r.general?`<div class="ps-gc"><b>Nhận xét chung:</b><br>${esc(r.general).replace(/\n/g,"<br>")}</div>`:""}
    <div class="ps-foot">Compiled by Mr. Vinh · MockTest</div>`;
  setTimeout(()=>window.print(), 50);
}

/* ---------------- INIT ---------------- */
(function init(){
  refreshExamChip();
  const t = sessionStorage.getItem("mt_t");
  if (t){ TT = t; enterTeacher(); return; }
  if (loadMe()) resumeOwn(true);
})();
