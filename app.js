"use strict";
/* BILLING HABIS! — original vanilla JS. No rival text/assets/code copied. */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const BOUNTY="https://poidh.xyz/base/bounty/1585";
const FRED="https://api.worldbank.org/v2/country/idn/indicator/IT.NET.USER.ZS?format=json&date=1960:2030";
const F=(kind,text,src,label)=>({kind,text,src,label});
const ERAS=[
{year:1999,device:"crt",kicker:"CRT days · dial-up tone",title:"The modem sings",
 users:"Indonesia online: 0.44% of people (1999) — so the internet lived in shared booths.",
 intro:"The phone line screeches, the CRT hums, and one paid hour feels enormous. Around the world the web is getting personal; di warnet, it is getting social.",
 screen:{title:"PC 07 — mIRC / download",big:"1999",line:"Modem nyambung. Jangan angkat telepon!",sub:"Connected. Nobody touch the phone!"},
 facts:{
  world:[
   F("release","Napster launched in June 1999, turning MP3 sharing into a mass habit — and a courtroom fight.","https://en.wikipedia.org/wiki/Napster","Napster history"),
   F("peak","GeoCities (born 1994) was bought by Yahoo in January 1999 and was reportedly among the most-visited places on the young web.","https://blog.archive.org/2009/08/25/geocities-preserved/","Internet Archive on GeoCities"),
   F("wayback","See GeoCities itself in a 28 Nov 1999 capture, not a modern summary of it.","https://web.archive.org/web/19991128084647/http://geocities.yahoo.com/home/","Wayback: GeoCities, 28 Nov 1999")],
  warnet:[
   F("release","Kaskus was founded on 6 November 1999 by Andrew Darwis, Ronald Stephanus and Budi Dharmawan — starting in Seattle, growing into Indonesia's forum home.","https://ojs.uajy.ac.id/index.php/jik/article/download/597/621/1362","Journal history of Kaskus"),
   F("peak","mIRC (first released 28 February 1995) was culturally alive in booths: join a channel, pick a nickname, wait for the netsplit.","https://www.mirc.com/khaled.html","mIRC author's history"),
   F("peak","Only 0.44% of Indonesians used the internet in 1999 (0.93% in 2000) — the warnet was collective access, not a luxury.","https://api.worldbank.org/v2/country/idn/indicator/IT.NET.USER.ZS?format=json&date=1960:2030","World Bank API (ITU data)")]},
 quiz:{q:"Kaskus was founded in which year?",options:["1999","2003","2008"],answer:0,
  why:"6 November 1999 — the same year Napster launched."},
 playTitle:"1999 booth game: join the channel, save the download"},
{year:2003,device:"crt",kicker:"CRT days · testimonials & LAN",title:"Testimonials and headshots",
 users:"Indonesia online: 2.39% of people (2003). The booth queue is now part of the ritual.",
 intro:"Friendster testimonials are social currency, Yahoo! Messenger buzzes, and the next booth is already in a LAN match. Pick a PC, wait your turn, look busy.",
 screen:{title:"PC 07 — Friendster / YM",big:"2003",line:"Antre PC 07. Tulis testimonial dulu.",sub:"Queue for PC 07. Write a testimonial first."},
 facts:{
  world:[
   F("release","Friendster was founded in March 2002 and went live in March 2003, reaching about 3 million users by that fall.","https://en.wikipedia.org/wiki/Friendster","Friendster history"),
   F("release","MySpace launched on 1 August 2003 — the global shadow beside Friendster's Asian boom.","https://www.britannica.com/print/article/1104957","Britannica on MySpace"),
   F("wayback","Friendster as the booth saw it: the nearest verified capture, 14 Jan 2004.","https://web.archive.org/web/20040114034210/http://www.friendster.com/index.jsp","Wayback: Friendster, 14 Jan 2004")],
  warnet:[
   F("release","Ragnarok Online arrived in Indonesia in 2003 (Lyto), free for its first six months and drawing hundreds of thousands of monthly players.","https://insidegames.asia/the-rise-of-lyto-an-online-gaming-giant-in-indonesia/","Inside Games on Lyto"),
   F("peak","Counter-Strike (beta 1999, retail 2000) was culturally a warnet LAN game by now: same room, same map, loud neighbours.","https://history.purple-magic.com/en/jun/19/release-of-the-first-counter-strike/","Counter-Strike release history"),
   F("peak","Yahoo! Messenger (1999) was a top instant messenger of the 2000s — the buzz button did the flirting.","https://en.wikipedia.org/wiki/Yahoo_Messenger","Yahoo! Messenger history")]},
 quiz:{q:"Which game launched in Indonesia in 2003?",options:["Ragnarok Online","Pokémon GO","FarmVille"],answer:0,
  why:"Ragnarok Online Indonesia launched in 2003 under Lyto."},
 playTitle:"2003 booth game: leave a testimonial"},
{year:2005,device:"crt",kicker:"CRT days · vouchers & night packages",title:"Scratch the voucher",
 users:"Indonesia online: 3.60% of people (2005). Time is bought in paper codes and night bundles.",
 intro:"A silver scratch panel decides your next ten hours. Globally a video site is born; di warnet, the real launch is the cheap night package.",
 screen:{title:"PC 07 — voucher / paket malam",big:"2005",line:"Gosok vouchernya pelan-pelan.",sub:"Scratch the voucher gently."},
 facts:{
  world:[
   F("release","YouTube was founded on 14 February 2005 and officially launched on 15 December 2005 — a birth, not yet a warnet habit.","http://www.britannica.com/EBchecked/topic/1262578/YouTube","Britannica on YouTube"),
   F("release","BlackBerry Messenger launched globally on 1 August 2005. Careful: its Indonesian explosion belongs to a later era, not this booth.","https://en.wikipedia.org/wiki/BlackBerry_Messenger","BBM history")],
  warnet:[
   F("peak","Game vouchers sold time in chunks — 10 hours, a week, a month — scratched open at the cashier desk.","https://duniagames.co.id/amp/discover/article/gen-z-gak-relate-pengalaman-main-di-warnet-era-tahun-2000-an","Warnet rituals (nostalgia source)"),
   F("peak","Paket malam — a flat night package, often from around 10pm, hours varied by warnet — made all-night sessions affordable.","https://gamebrott.com/istilah-keseharian-warnet-yang-kalian-kenal/","Warnet everyday terms"),
   F("peak","Internet users reached 3.60% of Indonesia's population in 2005 — still a booth-first country.","https://api.worldbank.org/v2/country/idn/indicator/IT.NET.USER.ZS?format=json&date=1960:2030","World Bank API (ITU data)")]},
 quiz:{q:"YouTube's official launch was in…",options:["December 2005","August 2008","April 2012"],answer:0,
  why:"Founded February 2005, officially launched 15 December 2005."},
 playTitle:"2005 booth game: scratch, then pick your package"},
{year:2008,device:"lcd",kicker:"LCD arrives · the great migration",title:"From testimonials to the wall",
 users:"Indonesia online: 7.92% of people (2008). The CRT is replaced; the queue is not.",
 intro:"Friendster is still huge in Asia, but the booth is quietly migrating to Facebook — and the forum next door is learning to trade.",
 screen:{title:"PC 07 — FJB / Facebook",big:"2008",line:"Sundul dulu, baru tawar.",sub:"Bump the thread, then haggle."},
 facts:{
  world:[
   F("peak","Facebook launched in 2004 and opened to everyone on 26 September 2006 — 2008 is mass adoption, not a launch.","https://www.cnn.com/world/facebook-fast-facts?cid=external-feeds_iluminar_meta","CNN Facebook fast facts"),
   F("peak","Friendster passed 115 million registered users with most monthly uniques in Asia; Indonesia was the #2 country.","https://techcrunch.com/2008/02/27/the-global-race-among-social-networks-heats-up-keep-an-eye-on-hi5-friendster-and-imeem/","TechCrunch, Feb 2008")],
  warnet:[
   F("peak","Kaskus professionalized in 2008 as Ken Dean Lawadinata joined and PT Darta Media Indonesia took shape.","https://en.wikipedia.org/wiki/Kaskus","Kaskus history"),
   F("wayback","In 2008 the address was kaskus.us (the .com moved in 2006; .co.id only came in 2012). See the nearest verified capture, 9 Jan 2009.","https://web.archive.org/web/20090109044459/http://www.kaskus.us/","Wayback: kaskus.us, 9 Jan 2009"),
   F("peak","Forum jual-beli (buy-sell forum) trading culture — haggle in the thread, bump with 'sundul' — is described in studies of the era. Its founding year is unverified, so we don't claim one.","https://en.wikipedia.org/wiki/Kaskus","Kaskus history")]},
 quiz:{q:"In 2008, Kaskus lived at which domain?",options:["kaskus.us","kaskus.co.id","kaskus.com"],answer:0,
  why:"kaskus.us — .co.id only arrived in 2012."},
 playTitle:"2008 booth game: haggle in the thread"},
{year:2012,device:"lcd",kicker:"LCD + phone · PIN culture",title:"The phone starts winning",
 users:"Indonesia online: 14.52% of people (2012). Social life is moving into pockets; the booth becomes a game center.",
 intro:"Instagram reaches Android, last year's rainbow meme still echoes, and the most valuable address in the room is a BBM PIN.",
 screen:{title:"PC 07 — BBM PIN / sinyal",big:"2012",line:"Tukar PIN dulu, baru cari sinyal.",sub:"Swap PINs first, then hunt signal."},
 facts:{
  world:[
   F("release","Instagram for Android was released on 3 April 2012 and passed a million downloads in under a day (iOS had it since October 2010).","https://en.wikipedia.org/wiki/Timeline_of_Instagram","Instagram timeline"),
   F("peak","Nyan Cat is a 2011 meme (April 2011) — in 2012 it is last year's rainbow still echoing through the booth.","https://knowyourmeme.com/memes/cultures/pixel-art","Know Your Meme: pixel art")],
  warnet:[
   F("peak","BBM PIN culture was at its peak while BBM still lived only on BlackBerry devices — iOS/Android versions came on 21 October 2013.","https://en.wikipedia.org/wiki/BlackBerry_Messenger","BBM history"),
   F("peak","Internet users reached 14.52% of Indonesia's population in 2012, and phones were taking social life out of the booth.","https://api.worldbank.org/v2/country/idn/indicator/IT.NET.USER.ZS?format=json&date=1960:2030","World Bank API (ITU data)")]},
 quiz:{q:"Nyan Cat actually belongs to which year?",options:["2011","2012","2016"],answer:0,
  why:"April 2011 — a 2012 echo, not a 2012 release."},
 playTitle:"2012 booth game: swap PINs, catch signal"},
{year:2016,device:"phone",kicker:"Phone on the desk · feed era",title:"Billing ends, the feed doesn't",
 users:"Indonesia online: 25.45% of people (2016). The booth is quiet; the street outside is playing.",
 intro:"Creatures hide on the map, Stories rings glow, and the operator's call matters less — your pocket never runs out of billing.",
 screen:{title:"HP di meja — feed / map",big:"2016",line:"Billing habis, feed jalan terus.",sub:"Billing ends, the feed never does."},
 facts:{
  world:[
   F("release","Pokémon GO launched on 6 July 2016 in Australia, New Zealand and the US, sending players into the street.","https://en.wikipedia.org/wiki/Pok%C3%A9mon_Go","Pokémon GO history"),
   F("release","Instagram Stories was introduced on 2 August 2016 — the ring around the profile picture is born.","https://about.instagram.com/blog/announcements/introducing-instagram-stories","Instagram's Stories announcement")],
  warnet:[
   F("release","Pokémon GO reached Indonesia in early August 2016, a month after the first launch countries.","https://www.gamespot.com/articles/pokemon-go-launches-in-15-new-countries/1100-6442416/","GameSpot launch report"),
   F("peak","BBM was installed on 87.5% of Indonesian Android phones in April 2016 (SimilarWeb) — installed, not necessarily active — even as the feed era took over.","https://en.wikipedia.org/wiki/BlackBerry_Messenger","BBM history"),
   F("peak","Internet users reached 25.45% of Indonesia's population in 2016 — the warnet's hour had become the phone's always-on.","https://api.worldbank.org/v2/country/idn/indicator/IT.NET.USER.ZS?format=json&date=1960:2030","World Bank API (ITU data)")]},
 quiz:{q:"Pokémon GO reached Indonesia in…",options:["early August 2016","July 2012","December 2005"],answer:0,
  why:"Early August 2016, after the 6 July first launch."},
 playTitle:"2016 booth game: find the silhouette, tap the rings"}
];

const EXTRA={
1999:{badge:"☎",split:"World: Napster + GeoCities. Di warnet: Kaskus is born and mIRC fills the booths.",
 sites:"GeoCities homepages · Kaskus forum",memes:"ASCII art + guestbook counters",
 games:"LAN nights + download queues",sound:"Modem handshake screech, CRT hum, keyboard clatter.",
 people:"Next booth: 'Bang, jangan angkat telepon, lagi download!' — Bro, don't pick up the phone, I'm downloading!"},
2003:{badge:"✎",split:"World: Friendster goes live, MySpace launches. Di warnet: testimonials, YM buzz, Ragnarok queues.",
 sites:"Friendster · Yahoo! Messenger",memes:"Testimonial chains, 'thanks for the add'",
 games:"Ragnarok Online · Counter-Strike LAN",sound:"YM buzz, mouse clicks, a whole row shouting callouts.",
 people:"The testimonial author: 'Dia baik, suka nraktir billing.' — She's kind, she treats people to billing time."},
2005:{badge:"🎟",split:"World: YouTube is born. Di warnet: scratch vouchers and paket malam run the night.",
 sites:"YouTube (newborn) · game portals",memes:"Ringtone ads, forwarded jokes",
 games:"Voucher-time online games",sound:"Scratch-panel rasp, fan hum, midnight snack wrappers.",
 people:"Kasir, sliding the voucher over: 'Gosok pelan-pelan, jangan sampai kodenya rusak.'"},
2008:{badge:"⇄",split:"World: Facebook adoption wave. Di warnet: Friendster-to-Facebook migration + forum trading.",
 sites:"Facebook · Kaskus FJB threads",memes:"'Sundul gan!' thread bumps",
 games:"LAN shooters, booth vs booth",sound:"LCD silence, haggling keyboards, operator calling PC numbers.",
 people:"Seller in the thread: 'COD di kasir warnet aja, gan.' — Cash on delivery at the warnet till."},
2012:{badge:"PIN",split:"World: Instagram hits Android, Nyan echoes. Di warnet: BBM PINs are the address book.",
 sites:"BBM · Instagram Android",memes:"Nyan Cat (2011) still echoing",
 games:"Phone games creep in; booth = game center",sound:"BBM PING!!!, signal-hunting footsteps to the window.",
 people:"Friend: 'PIN-mu berapa? Nanti aku PING kalau sudah sampai.'"},
2016:{badge:"◎",split:"World: Pokémon GO + Stories. Di warnet: the game is outside, the feed is in your pocket.",
 sites:"Instagram Stories · map games",memes:"Creature silhouettes, ring-tapping",
 games:"Pokémon GO on the street",sound:"Phone buzzes, street noise, a quieter booth row.",
 people:"Operator, watching the empty booths: 'Billing habis… feed-nya yang jalan terus.'"}};
function memberNo(){let h=7;const seed=(state.firstChoice||"PC07")+(state.memberName||"");
 for(const c of seed)h=(h*31+c.charCodeAt(0))%100000;
 return "BH-07-"+String(h).padStart(5,"0")}
const state={started:false,calm:false,era:0,view:"warnet",seconds:3599,paused:false,
 timerOff:false,expired:false,stamps:new Set(),quiz:{},muted:false,reduced:false,
 firstChoice:null,guest:[],announced:new Set(),testimonial:"",memberName:"",tour:-1};
const KEY="billing-habis-v1";
function save(){try{localStorage.setItem(KEY,JSON.stringify({
 stamps:[...state.stamps],quiz:state.quiz,muted:state.muted,reduced:state.reduced,
 guest:state.guest,firstChoice:state.firstChoice,testimonial:state.testimonial,memberName:state.memberName}))}catch(e){}}
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||"{}");
 state.stamps=new Set(d.stamps||[]);state.quiz=d.quiz||{};state.muted=!!d.muted;
 state.reduced=!!d.reduced;state.guest=Array.isArray(d.guest)?d.guest:[];
 state.firstChoice=d.firstChoice||null;state.testimonial=d.testimonial||'';state.memberName=d.memberName||''}catch(e){}}
function announce(msg){$("#announcer").textContent=msg}
function fmt(s){s=Math.max(0,s);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")}
/* audio: synthesized, gesture-only */
let AC=null,fan=null;
function audio(){if(state.muted)return null;
 if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}}
 if(AC.state==="suspended")AC.resume();return AC}
function beep(f=660,d=.09,type="square",g=.04){const ac=audio();if(!ac)return;
 const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=f;
 v.gain.setValueAtTime(g,ac.currentTime);v.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+d);
 o.connect(v).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
function fanHum(){const ac=audio();if(!ac||fan)return;
 const len=ac.sampleRate*2,buf=ac.createBuffer(1,len,ac.sampleRate),ch=buf.getChannelData(0);
 for(let i=0;i<len;i++)ch[i]=(Math.random()*2-1)*.25;
 const src=ac.createBufferSource();src.buffer=buf;src.loop=true;
 const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=320;
 const g=ac.createGain();g.gain.value=.012;
 src.connect(f).connect(g).connect(ac.destination);src.start();fan={src,g}}
function stopFan(){if(fan){try{fan.src.stop()}catch(e){}fan=null}}

/* ---------- rendering ---------- */
function era(){return ERAS[state.era]}
function setScreen(){const e=era();
 $("#booth").dataset.device=e.device;
 $("#screen-title").textContent=e.screen.title;
 $("#screen-big").textContent=state.started&&!state.calm&&!state.timerOff?fmt(state.seconds):e.screen.big;
 $("#screen-line").textContent=e.screen.line;
 $("#screen-sub").textContent=e.screen.sub}
function renderTimer(){const t=$("#timer");
 const label=state.calm||state.timerOff?"santai":fmt(state.seconds);
 t.textContent=label;$("#paper-time").textContent=label;
 t.classList.toggle("low",!state.calm&&!state.timerOff&&state.seconds<=300);
 if(state.started&&!state.calm&&!state.timerOff)$("#screen-big").textContent=fmt(state.seconds)}
function renderStamps(){$("#stamp-count").textContent=state.stamps.size;
 $$(".era-pills button").forEach(b=>{const y=+b.dataset.era;
  b.setAttribute("aria-current",y===era().year?"true":"false");
  b.innerHTML=y+(state.stamps.has(y)?' <span class="pill-stamp" aria-label="stamp collected">✓</span>':"")});
 const grid=$("#stamp-grid");grid.innerHTML="";
 ERAS.forEach(e=>{const d=document.createElement("div");
  d.className="stamp"+(state.stamps.has(e.year)?" got":"");
  const bd=el("span","badge",EXTRA[e.year].badge);d.append(bd);
  const s=document.createElement("strong");s.textContent=e.year;
  const sm=document.createElement("small");
  sm.textContent=state.stamps.has(e.year)?"STEMPEL ✓ "+e.title:"belum / not yet";
  d.append(s,sm);grid.append(d)});
 const done=state.stamps.size===6;
 $("#member-no").textContent="Member / receipt no. "+memberNo();
 $("#member-status").textContent=done
  ?"Kartu penuh! Six stamps collected — one full hour, 1999–2016."
  :`Finish each era's booth game to collect its stamp. ${state.stamps.size} of 6 so far.`;
 $("#end-line").textContent=done?endLine():""}
function endLine(){const quizRight=ERAS.filter(e=>state.quiz[e.year]===e.quiz.answer).length;
 const time=state.calm||state.timerOff?"mode santai, no clock chased you"
  :`you go home with ${fmt(state.seconds)} of billing left`;
 const bonus=!state.calm&&!state.timerOff&&state.seconds>1800?" Speed bonus: operator is impressed.":"";
 return `Kamu pulang — ${time}, 6 stempel, kasir quiz ${quizRight}/6.${bonus} Billing habis, feed jalan terus.`}
function award(year,msg){const fresh=!state.stamps.has(year);
 state.stamps.add(year);save();renderStamps();
 $("#play-status").innerHTML="";
 const span=document.createElement("span");span.className="stamp-earned";
 span.textContent=(fresh?"Stempel "+year+" ✓ ":"Stempel "+year+" already yours ✓ ")+msg;
 $("#play-status").append(span);announce(span.textContent);beep(880,.12);setTimeout(()=>beep(1174,.14),110)}
function renderFacts(){const e=era(),list=$("#facts");list.innerHTML="";
 $("#facts-title").textContent=state.view==="world"
  ?`Around the world in ${e.year}`:`Di warnet in ${e.year}`;
 e.facts[state.view].forEach(f=>{const li=document.createElement("li");
  const tag=document.createElement("span");
  tag.className="tag "+(f.kind==="release"?"tag-release":f.kind==="wayback"?"tag-wayback":"tag-peak");
  tag.textContent=f.kind==="release"?"released":f.kind==="wayback"?"snapshot":"culturally alive";
  const tx=document.createElement("span");tx.className="fact-text";
  tx.append(tag,document.createTextNode(" "+f.text));
  const a=document.createElement("a");a.className="src";a.href=f.src;a.rel="noopener";
  a.textContent="Source: "+f.label+" ↗";
  li.append(tx,a);list.append(li)})}
function renderQuiz(){const e=era();$("#quiz-q").textContent=e.quiz.q;
 const box=$("#quiz-options");box.innerHTML="";$("#quiz-feedback").textContent="";
 e.quiz.options.forEach((opt,i)=>{const b=document.createElement("button");
  b.type="button";b.textContent=opt;
  if(state.quiz[e.year]!==undefined){
   if(i===e.quiz.answer)b.classList.add("correct");
   else if(i===state.quiz[e.year])b.classList.add("wrong")}
  b.addEventListener("click",()=>{state.quiz[e.year]=i;save();beep(i===e.quiz.answer?990:220,.1);
   renderQuiz();
   $("#quiz-feedback").textContent=(i===e.quiz.answer?"Betul! ":"Belum tepat. ")+e.quiz.why;
   renderStamps()});
  box.append(b)});
 if(state.quiz[e.year]!==undefined)
  $("#quiz-feedback").textContent=(state.quiz[e.year]===e.quiz.answer?"Betul! ":"Belum tepat. ")+e.quiz.why}
function el(tag,cls,text){const n=document.createElement(tag);
 if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function btn(label,cls,fn){const b=el("button",cls||"btn btn-ghost",label);
 b.type="button";b.addEventListener("click",fn);return b}

/* ---------- booth games (all fictional, original) ---------- */
const GAMES={
1999(area){let joined=false,pct=0,interrupted=false;
 const term=el("div","terminal","*** PC 07 belum join channel apa pun.\nKetik perintahnya: /join #jakarta");
 const row=el("div","play-row");
 const input=el("input");input.type="text";input.placeholder="/join #jakarta";
 input.setAttribute("aria-label","Type the join command");input.autocomplete="off";
 const bar=el("div","progress");const fill=el("div");bar.append(fill);
 bar.setAttribute("role","progressbar");bar.setAttribute("aria-label","Song download progress");
 bar.setAttribute("aria-valuemin","0");bar.setAttribute("aria-valuemax","100");
 const join=btn("Join channel","btn btn-primary",()=>{
  if(input.value.trim().toLowerCase()!=="/join #jakarta"){
   term.textContent="*** Perintah belum pas. Coba persis: /join #jakarta";beep(220);return}
  joined=true;beep(740);
  term.textContent="*** Sekarang bicara di #jakarta\n<anak_pc07> bang, lagu yang kemarin judulnya apa?\n<operator> jangan download yang gede-gede, billing!";
  row.replaceChildren(btn("Download lagu (3,8 MB)","btn btn-primary",download))});
 function download(){if(!joined)return;interrupted=false;
  const step=()=>{pct+=7;
   if(pct>=63&&!interrupted){interrupted=true;pct=63;fill.style.width="63%";
    bar.setAttribute("aria-valuenow","63");
    term.textContent+="\n*** Telepon diangkat di rumah — koneksi putus di 63%!";
    row.replaceChildren(btn("Sambung lagi / Resume download","btn btn-primary",()=>{
     term.textContent+="\n*** Nyambung lagi… lanjut dari 63%.";setTimeout(step,state.reduced?0:250)}));
    beep(196,.2);return}
   if(pct>=100){pct=100;fill.style.width="100%";bar.setAttribute("aria-valuenow","100");
    term.textContent+="\n*** Download selesai. Satu lagu, satu jam, worth it.";
    row.replaceChildren();award(1999,"Download selamat.");return}
   fill.style.width=pct+"%";bar.setAttribute("aria-valuenow",String(pct));
   setTimeout(step,state.reduced?0:160)};
  step()}
 row.append(input,join);area.append(term,row,bar)},
2003(area){const term=el("div","terminal",
  "Antrean PC 07: kamu nomor 3. Sambil nunggu, tulis testimonial buat temanmu.");
 const ta=el("textarea");ta.maxLength=140;
 ta.placeholder="Dia orangnya baik, suka nraktir billing…";
 ta.setAttribute("aria-label","Write a testimonial");
 const list=el("ul","guest-list");
 const row=el("div","play-row");
 row.append(btn("Post testimonial","btn btn-primary",()=>{
  const v=ta.value.trim();if(!v){term.textContent="Testimonialnya kosong. Tulis satu kalimat baik dulu.";return}
  const li=el("li");const st=el("strong","", "anak_pc07: ");
  li.append(st,document.createTextNode(v));list.prepend(li);state.testimonial=v;save();
  term.textContent="Testimonial terkirim. Antrean maju: sekarang kamu nomor 1 — PC 07 kosong!";
  beep(880);award(2003,"Testimonial posted.")}),
  btn("Isi contoh / Use a sample","btn btn-ghost",()=>{
   ta.value="Teman seperjuangan antre PC, nggak pernah pelit flashdisk.";ta.focus()}));
 area.append(term,ta,row,list)},
2005(area){let scratches=0,pkg=null;
 const card=el("div","scratch","▓▓▓▓-▓▓▓▓-▓▓▓▓");
 card.setAttribute("aria-label","Scratch voucher, code hidden");
 const note=el("p","","Gosok panel peraknya tiga kali, lalu pilih paketmu.");
 const row=el("div","play-row");
 const scratchBtn=btn("Gosok / Scratch","btn btn-primary",()=>{
  scratches++;beep(520+scratches*90,.07,"triangle");
  const codes=["07▓▓-▓▓▓▓-▓▓▓▓","0712-▓▓▓▓-▓▓▓▓","0712-1999-2016"];
  card.textContent=codes[Math.min(scratches,3)-1];
  if(scratches>=3){card.classList.add("revealed");scratchBtn.disabled=true;
   card.setAttribute("aria-label","Voucher code revealed: 0712-1999-2016");
   note.textContent="Kode kebuka! Sekarang pilih: paket malam atau sejam biasa?"}});
 const pick=name=>()=>{if(scratches<3){note.textContent="Gosok dulu sampai kodenya kebuka.";return}
  pkg=name;note.textContent=name==="malam"
   ?"Paket malam aktif. Kasir: 'Jangan tidur di bilik ya.'"
   :"Sejam biasa aktif. Timer jalan, jangan bengong.";
  award(2005,name==="malam"?"Paket malam secured.":"Voucher redeemed.")};
 row.append(scratchBtn,
  btn("Paket malam","btn btn-ghost",pick("malam")),
  btn("Sejam biasa","btn btn-ghost",pick("biasa")));
 area.append(card,note,row)},
2008(area){let offer=0,sundul=0;
 const term=el("div","terminal",
  "[FJB] Jual flashdisk 2GB, kondisi mulus, COD dekat warnet.\nHarga: Rp85.000 — nego santai, sundul gan!");
 const row=el("div","play-row");
 const haggle=(amt,label)=>btn(label,"btn btn-ghost",()=>{
  offer=amt;
  if(amt>=70000){term.textContent+=`\nKamu: ${label}\nPenjual: Deal di Rp${amt.toLocaleString("id-ID")}. COD besok di kasir warnet ya.`;
   row.replaceChildren(btn("Sundul thread-nya","btn btn-primary",()=>{
    sundul++;term.textContent+=`\n*** Thread disundul (${sundul}x). Deal tetap deal.`;
    award(2008,"Deal + sundul.")}))}
  else term.textContent+=`\nKamu: ${label}\nPenjual: Belum bisa, gan. Naikin dikit lagi.`;
  beep(amt>=70000?880:330)});
 row.append(haggle(50000,"Tawar Rp50.000"),haggle(70000,"Tawar Rp70.000"),
  haggle(85000,"Ambil Rp85.000"));
 area.append(term,row)},
2012(area){let swapped=false,bars=0,tries=0;
 const term=el("div","terminal","PIN kamu: 07PC2012. Tukar PIN sama teman sebilik, lalu cari sinyal.");
 const sig=el("div","signal");sig.setAttribute("aria-hidden","true");
 const heights=[12,22,32,42,52];
 heights.forEach(h=>{const i=el("i");i.style.height=h+"px";sig.append(i)});
 const row=el("div","play-row");
 const paint=()=>[...sig.children].forEach((b,i)=>b.classList.toggle("on",i<bars));
 row.append(btn("Tukar PIN","btn btn-primary",e=>{
   swapped=true;e.currentTarget.disabled=true;beep(760);
   term.textContent="PIN tertukar. Temanmu: 'Nanti PING!!! kalau sudah sampai.' Sekarang cari sinyal — tekan sampai 4 bar."}),
  btn("Cari sinyal","btn btn-ghost",()=>{
   if(!swapped){term.textContent="Tukar PIN dulu, baru cari sinyal.";return}
   tries++;bars=[2,5,3,4][Math.min(tries-1,3)];paint();beep(440+bars*80,.08);
   if(bars>=4){term.textContent="Sinyal 4 bar! Pesan terkirim: 'Sudah di warnet, PC 07.'";
    award(2012,"PIN swapped, signal caught.")}
   else term.textContent=`Sinyal ${bars} bar… geser dekat jendela, coba lagi.`}));
 area.append(term,sig,row)},
2016(area){let ringsSeen=0;const spot=4;
 const note=el("p","","Ada siluet makhluk di petak sekitar warnet. Tap petaknya, lalu tap tiga ring Stories.");
 const grid=el("div","grid3");grid.setAttribute("role","group");
 grid.setAttribute("aria-label","Map grid, find the creature silhouette");
 for(let i=0;i<9;i++){const b=btn("·","",()=>{
   if(i===spot){b.textContent="◉";b.classList.add("found");
    b.setAttribute("aria-label","Creature found");
    note.textContent="Ketemu! Siluetnya di depan warnet. Sekarang tap tiga ring Stories.";
    beep(990);maybeDone()}
   else{b.textContent="×";b.disabled=true;beep(300,.06)}});
  b.setAttribute("aria-label","Map cell "+(i+1));grid.append(b)}
 const rings=el("div","rings");
 ["A","B","C"].forEach((r,i)=>{const b=btn(r,"",()=>{
   if(b.classList.contains("seen"))return;
   b.classList.add("seen");ringsSeen++;beep(660+i*120,.08);
   note.textContent=`Ring ${r} dilihat (${ringsSeen}/3).`;maybeDone()});
  b.setAttribute("aria-label","Stories ring "+r);rings.append(b)});
 function maybeDone(){if(grid.children[spot].classList.contains("found")&&ringsSeen>=3)
  award(2016,"Caught it, saw the rings.")}
 area.append(note,grid,rings)}
};
function renderPlay(){const e=era();$("#play-title").textContent=e.playTitle;
 const area=$("#play-area");area.innerHTML="";area.className="play-area";
 $("#play-status").textContent=state.stamps.has(e.year)
  ?"Stempel "+e.year+" sudah di kartu. Main lagi boleh.":"";
 GAMES[e.year](area)}
function renderEra(focus){const e=era();
 $("#era-kicker").textContent=`Era ${state.era+1} of 6 · ${e.kicker}`;
 $("#era-heading").textContent=`${e.year} — ${e.title}`;
 $("#era-users").textContent=e.users;
 $("#era-intro").textContent=e.intro;
 const ex=EXTRA[e.year];
 $("#split-summary").textContent=ex.split;
 const gl=$("#glance");gl.innerHTML="";
 [["SITES",ex.sites],["MEMES",ex.memes],["GAMES",ex.games],["SOUNDTRACK",ex.sound]]
  .forEach(([k,v])=>{const d=el("div");d.append(el("h3","",k),el("p","",v));gl.append(d)});
 $("#people-beat").textContent="👥 "+ex.people;
 $("#view-world").setAttribute("aria-pressed",state.view==="world"?"true":"false");
 $("#view-warnet").setAttribute("aria-pressed",state.view==="warnet"?"true":"false");
 $("#prev-era").disabled=state.era===0;
 $("#next-era").textContent=state.era===5?"Ke kartu member ↓":"Next era →";
 setScreen();renderFacts();renderPlay();renderQuiz();renderStamps();renderTimer();
 if(focus)$("#era-heading").focus({preventScroll:false})}
function goEra(year,focus){const i=ERAS.findIndex(e=>e.year===year);
 if(i<0)return;state.era=i;renderEra(focus)}

/* ---------- timer ---------- */
let tickId=null;
function milestone(){if(state.calm||state.timerOff)return;
 const marks={300:"Billing: 5 minutes left.",60:"Billing: 1 minute left. Nambah?"};
 if(marks[state.seconds]&&!state.announced.has(state.seconds)){
  state.announced.add(state.seconds);announce(marks[state.seconds])}}
function tick(){if(!state.started||state.paused||state.calm||state.timerOff)return;
 if(state.seconds>0){state.seconds--;renderTimer();milestone()}
 if(state.seconds===0&&!state.expired){state.expired=true;
  $("#expiry").hidden=false;announce("Billing habis! Your hour is up. Progress is kept.");
  beep(392,.25);setTimeout(()=>beep(262,.35),240)}}
function startClock(){if(tickId)clearInterval(tickId);tickId=setInterval(tick,1000)}
function start(calm){state.started=true;state.calm=calm;
 if(calm){state.timerOff=true;$("#timer-off-btn").setAttribute("aria-pressed","true")}
 $("#first-choice").hidden=false;fanHum();beep(660,.08);
 announce(calm?"Mode santai. No timer. Billing jalan, kamu buka apa dulu?"
  :"Billing started: 59 minutes 59 seconds. Kamu buka apa dulu?");
 renderTimer();setScreen();
 $("#first-choice").scrollIntoView({block:"nearest",behavior:state.reduced?"auto":"smooth"})}
function extend(mins){state.seconds+=mins*60;state.expired=false;state.calm=false;
 state.timerOff=false;$("#timer-off-btn").setAttribute("aria-pressed","false");
 $("#expiry").hidden=true;state.announced.clear();renderTimer();setScreen();
 announce(`Nambah billing: ${mins} minutes added. ${fmt(state.seconds)} left.`);beep(880)}

/* ---------- member card PNG ---------- */
function drawCard(){const c=document.createElement("canvas");
 c.width=1080;c.height=1350;const x=c.getContext("2d");
 x.fillStyle="#f6efdc";x.fillRect(0,0,1080,1350);
 x.fillStyle="#2b2113";x.fillRect(0,0,1080,210);
 x.fillStyle="#f2c230";x.font="900 92px system-ui,sans-serif";
 x.fillText("BILLING HABIS!",56,112);
 x.fillStyle="#f6efdc";x.font="700 44px system-ui,sans-serif";
 x.fillText("Kartu Member Warnet · PC 07",56,172);
 x.fillStyle="#241d12";x.font="800 46px system-ui,sans-serif";
 x.fillText("One Hour at the Warnet, 1999–2016",56,292);
 ERAS.forEach((e,i)=>{const col=i%3,row=Math.floor(i/3);
  const px=56+col*330,py=350+row*330,got=state.stamps.has(e.year);
  x.save();x.translate(px+150,py+140);x.rotate(got?(i%2?.035:-.035):0);
  x.strokeStyle=got?"#14663c":"#8d7c55";x.lineWidth=got?10:5;
  x.setLineDash(got?[]:[14,10]);x.strokeRect(-150,-140,300,280);x.setLineDash([]);
  x.fillStyle=got?"#14663c":"#8d7c55";x.textAlign="center";
  x.font="900 84px ui-monospace,monospace";x.fillText(String(e.year),0,-6);
  x.font="800 34px system-ui,sans-serif";
  x.fillText(got?"STEMPEL ✓":"belum",0,58);
  x.font="600 27px system-ui,sans-serif";
  const words=e.title.split(" ");let line="",ly=104;
  words.forEach(w=>{if((line+" "+w).length>18){x.fillText(line.trim(),0,ly);ly+=34;line=w}
   else line+=" "+w});x.fillText(line.trim(),0,ly);
  x.restore();x.textAlign="left"});
 const quizRight=ERAS.filter(e=>state.quiz[e.year]===e.quiz.answer).length;
 x.fillStyle="#241d12";x.font="800 44px system-ui,sans-serif";
 x.fillText(`${state.stamps.size}/6 stempel · kasir quiz ${quizRight}/6`,56,1085);
 x.font="600 36px system-ui,sans-serif";x.fillStyle="#5a4d33";
 x.fillText((state.memberName?state.memberName+" · ":"")+(state.firstChoice?`First opened: ${state.firstChoice}`:"PC 07, one paid hour"),56,1148);
 if(state.testimonial){x.font="italic 600 32px system-ui,sans-serif";
  x.fillText("\u201C"+state.testimonial.slice(0,52)+"\u201D",56,1196)}
 x.fillText("Member no. "+memberNo()+" · Billing habis, feed jalan terus.",56,1236);
 x.fillStyle="#0b4a9e";x.font="700 34px ui-monospace,monospace";
 x.fillText("vincentmaxz.github.io/billing-habis",56,1280);
 x.font="600 30px system-ui,sans-serif";x.fillStyle="#5a4d33";
 x.fillText("For POIDH bounty #1585 · poidh.xyz/base/bounty/1585",56,1324);
 return c}
function drawCardWide(){const c=document.createElement("canvas");
 c.width=1200;c.height=630;const x=c.getContext("2d");
 x.fillStyle="#f6efdc";x.fillRect(0,0,1200,630);
 x.fillStyle="#2b2113";x.fillRect(0,0,1200,150);
 x.fillStyle="#f2c230";x.font="900 72px system-ui,sans-serif";
 x.fillText("BILLING HABIS!",48,92);
 x.fillStyle="#f6efdc";x.font="700 34px system-ui,sans-serif";
 x.fillText("One Hour at the Warnet, 1999–2016 · PC 07",48,132);
 ERAS.forEach((e,i)=>{const px=48+i*188,got=state.stamps.has(e.year);
  x.strokeStyle=got?"#14663c":"#8d7c55";x.lineWidth=got?8:4;
  x.setLineDash(got?[]:[10,8]);x.strokeRect(px,190,168,190);x.setLineDash([]);
  x.fillStyle=got?"#14663c":"#8d7c55";x.textAlign="center";
  x.font="900 44px system-ui,sans-serif";x.fillText(EXTRA[e.year].badge,px+84,262);
  x.font="900 46px ui-monospace,monospace";x.fillText(String(e.year),px+84,326);
  x.font="800 28px system-ui,sans-serif";x.fillText(got?"STEMPEL ✓":"belum",px+84,362);
  x.textAlign="left"});
 const quizRight=ERAS.filter(e=>state.quiz[e.year]===e.quiz.answer).length;
 x.fillStyle="#241d12";x.font="800 40px system-ui,sans-serif";
 x.fillText(`${state.memberName?state.memberName+" · ":""}${state.stamps.size}/6 stempel · kasir quiz ${quizRight}/6 · ${memberNo()}`,48,452);
 x.font="600 34px system-ui,sans-serif";x.fillStyle="#5a4d33";
 x.fillText(state.testimonial?"\u201C"+state.testimonial.slice(0,64)+"\u201D"
  :(state.firstChoice?`First opened: ${state.firstChoice}`:"Billing habis, feed jalan terus."),48,508);
 x.fillStyle="#0b4a9e";x.font="700 34px ui-monospace,monospace";
 x.fillText("vincentmaxz.github.io/billing-habis",48,572);
 x.font="600 28px system-ui,sans-serif";x.fillStyle="#5a4d33";
 x.fillText("For POIDH bounty #1585",820,572);
 return c}
function downloadCard(wide){const c=wide?drawCardWide():drawCard();
 const done=url=>{const a=document.createElement("a");
  a.href=url;a.download=wide?"billing-habis-card-1200x630.png":"billing-habis-member-card.png";
  document.body.append(a);a.click();a.remove();
  const fb=$("#card-fallback");fb.href=url;fb.hidden=false;
  announce("Member card PNG ready.")};
 if(c.toBlob)c.toBlob(b=>done(URL.createObjectURL(b)),"image/png");
 else done(c.toDataURL("image/png"))}

/* ---------- guestbook ---------- */
function renderGuest(){const list=$("#guest-list");list.innerHTML="";
 if(!state.guest.length){const li=el("li","","Buku tamunya masih kosong. Jadi yang pertama.");
  list.append(li);return}
 state.guest.slice(-12).reverse().forEach(g=>{const li=el("li");
  li.append(el("strong","",g.name+": "),document.createTextNode(g.message));
  list.append(li)})}

/* ---------- init ---------- */
function init(){load();
 if(state.reduced)document.body.classList.add("reduced-motion");
 if(matchMedia("(prefers-reduced-motion: reduce)").matches){
  state.reduced=true;document.body.classList.add("reduced-motion")}
 $("#motion-btn").setAttribute("aria-pressed",state.reduced?"true":"false");
 const mute=$("#mute-btn");
 const paintMute=()=>{mute.textContent=state.muted?"Sound off":"Sound on";
  mute.setAttribute("aria-pressed",state.muted?"true":"false")};
 paintMute();
 mute.addEventListener("click",()=>{state.muted=!state.muted;save();paintMute();
  if(state.muted)stopFan();else if(state.started)fanHum()});
 $("#start-btn").addEventListener("click",()=>start(false));
 $("#start-calm-btn").addEventListener("click",()=>start(true));
 $$(".choice").forEach(b=>b.addEventListener("click",()=>{
  state.firstChoice=b.querySelector("strong").textContent;save();beep(784);
  goEra(+b.dataset.era,true)}));
 $$(".era-pills button").forEach(b=>b.addEventListener("click",()=>{
  if(!state.started){state.started=true;state.calm=true;state.timerOff=true;
   $("#timer-off-btn").setAttribute("aria-pressed","true");fanHum()}
  goEra(+b.dataset.era,true)}));
 $("#view-world").addEventListener("click",()=>{state.view="world";renderEra(false)});
 $("#view-warnet").addEventListener("click",()=>{state.view="warnet";renderEra(false)});
 $("#prev-era").addEventListener("click",()=>{if(state.era>0){state.era--;renderEra(true)}});
 $("#next-era").addEventListener("click",()=>{
  if(state.era<5){state.era++;renderEra(true)}
  else $("#member-heading").scrollIntoView({behavior:state.reduced?"auto":"smooth"})});
 $("#pause-btn").addEventListener("click",e=>{
  state.paused=!state.paused;
  e.currentTarget.textContent=state.paused?"Resume":"Pause";
  e.currentTarget.setAttribute("aria-pressed",state.paused?"true":"false");
  announce(state.paused?"Billing paused.":"Billing resumed.")});
 $("#extend-btn").addEventListener("click",()=>extend(15));
 $("#expiry-extend").addEventListener("click",()=>extend(15));
 $("#timer-off-btn").addEventListener("click",e=>{
  state.timerOff=!state.timerOff;
  if(!state.timerOff)state.calm=false;
  e.currentTarget.setAttribute("aria-pressed",state.timerOff?"true":"false");
  renderTimer();setScreen();
  announce(state.timerOff?"Timer off. Mode santai.":"Timer back on.")});
 $("#motion-btn").addEventListener("click",e=>{
  state.reduced=!state.reduced;save();
  document.body.classList.toggle("reduced-motion",state.reduced);
  e.currentTarget.setAttribute("aria-pressed",state.reduced?"true":"false")});
 $("#download-card").addEventListener("click",()=>downloadCard(false));
 $("#download-card-wide").addEventListener("click",()=>downloadCard(true));
 const nameInput=$("#member-name");nameInput.value=state.memberName;
 nameInput.addEventListener("input",()=>{state.memberName=nameInput.value.trim().slice(0,24);
  save();renderStamps()});
 const TOUR=[2003,2005,2008,2016];
 const tourGo=()=>{const y=TOUR[state.tour];state.view="warnet";
  if(!state.started){state.started=true;state.calm=true;state.timerOff=true;
   $("#timer-off-btn").setAttribute("aria-pressed","true")}
  goEra(y,true);
  $("#tour-status").textContent=`Tour stop ${state.tour+1}/4 · ${y} — play the booth game, then Next.`;
  $("#tour-next").hidden=state.tour>=TOUR.length-1;
  if(state.tour>=TOUR.length-1)$("#tour-status").textContent+=" Last stop — download your member card below."};
 $("#tour-btn").addEventListener("click",()=>{state.tour=0;fanHum();tourGo()});
 $("#tour-next").addEventListener("click",()=>{
  if(state.tour<TOUR.length-1){state.tour++;tourGo()}});
 $("#guest-form").addEventListener("submit",ev=>{ev.preventDefault();
  const name=$("#guest-name").value.trim().slice(0,24)||"Anak PC 07";
  const message=$("#guest-msg").value.trim().slice(0,90);
  if(!message)return;
  state.guest.push({name,message});state.guest=state.guest.slice(-40);
  save();renderGuest();$("#guest-msg").value="";beep(880);
  announce("Signed the cashier's guestbook.")});
 $("#guest-clear").addEventListener("click",()=>{
  state.guest=[];state.stamps.clear();state.quiz={};state.firstChoice=null;
  try{localStorage.removeItem(KEY)}catch(e){}
  save();renderGuest();renderEra(false);
  announce("Local data cleared: guestbook, stamps and quiz reset.")});
 /* deep link / screenshot state: ?era=2008&view=warnet&started=1&shot=1 */
 const q=new URLSearchParams(location.search);
 if(q.get("view")==="warnet")state.view="warnet";
 const qi=ERAS.findIndex(e=>e.year===+q.get("era"));
 if(qi>=0)state.era=qi;
 if(q.get("started")==="1"){state.started=true;
  $("#first-choice").hidden=false;
  if(q.get("shot")==="1"){state.seconds=2832;state.paused=true}}
 renderEra(false);renderGuest();renderTimer();startClock()}
document.addEventListener("DOMContentLoaded",init);
