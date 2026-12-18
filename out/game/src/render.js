export const PAINTERLY_COURT_GIANT_CARDS_1280=1280;
export const HUD_ASH23_DECK31_BOSS7OF9=23;
import{SUITS,RANKS,FACES,BOSSES,RELICS,MODES,ACH}from"./data.js";
export const W=1280,H=800;
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function txt(c,s,x,y,size,color,align="center",weight=900){c.fillStyle=color;c.font=`${weight} ${size}px Georgia,'Times New Roman',serif`;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y)}
function rng(seed){let a=seed;return()=>{a=a*1664525+1013904223>>>0;return a/4294967296}}
export function paintCourt(c,t=0,seed=7){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#ffe9b8");g.addColorStop(.38,"#ffb36b");g.addColorStop(.72,"#c94f2e");g.addColorStop(1,"#5e1f2e");
 c.fillStyle=g;c.fillRect(0,0,W,H);
 const r=rng(seed);
 for(let i=0;i<260;i++){c.globalAlpha=.05+r()*.10;c.fillStyle=["#fff3d6","#ff8a4a","#7fe3ff","#e63b1f"][i%4];
  c.beginPath();c.ellipse(r()*W,r()*H*.75,30+r()*130,8+r()*26,r()*3,0,7);c.fill()}
 c.globalAlpha=1;
 // sun + arches
 const sg=c.createRadialGradient(640,300,20,640,300,340);sg.addColorStop(0,"rgba(255,250,210,.95)");sg.addColorStop(.35,"rgba(255,190,90,.55)");sg.addColorStop(1,"rgba(255,140,60,0)");
 c.fillStyle=sg;c.fillRect(0,0,W,H);
 c.fillStyle="#fff6d8";c.beginPath();c.arc(640,292,86,0,7);c.fill();
 for(let i=0;i<7;i++){const x=40+i*190;c.fillStyle=i%2?"rgba(94,31,46,.55)":"rgba(35,41,70,.5)";
  c.beginPath();c.moveTo(x,800);c.lineTo(x,300);c.quadraticCurveTo(x+75,170,x+150,300);c.lineTo(x+150,800);c.lineTo(x+112,800);c.lineTo(x+112,330);c.quadraticCurveTo(x+75,240,x+38,330);c.lineTo(x+38,800);c.closePath();c.fill()}
 // banners
 for(let i=0;i<6;i++){const x=105+i*205,s=SUITS[i];c.fillStyle=s[1];c.beginPath();c.moveTo(x,0);c.lineTo(x+64,0);c.lineTo(x+64,118);c.lineTo(x+32,88);c.lineTo(x,118);c.closePath();c.fill();
  suitGlyph(c,i,x+32,52,26,"#fff8e6")}
 // table
 const tg=c.createRadialGradient(640,620,60,640,620,760);tg.addColorStop(0,"#1e7a6e");tg.addColorStop(.6,"#14594f");tg.addColorStop(1,"#0a352f");
 c.fillStyle=tg;c.beginPath();c.ellipse(640,700,760,330,0,0,7);c.fill();
 c.strokeStyle="#ffd98a";c.lineWidth=7;c.beginPath();c.ellipse(640,700,730,312,0,0,7);c.stroke();
 c.strokeStyle="rgba(255,217,138,.4)";c.lineWidth=2;c.beginPath();c.ellipse(640,700,640,262,0,0,7);c.stroke();
 // embers
 for(let i=0;i<90;i++){const x=(r()*W+Math.sin(t/700+i)*14),y=(r()*H+((t/28+i*37)%H))%H;
  c.globalAlpha=.35+r()*.6;c.fillStyle=i%3?"#ffd166":"#ff6b35";c.beginPath();c.arc(x,y,1.5+r()*3,0,7);c.fill()}
 c.globalAlpha=1;
}
export function suitGlyph(c,suit,x,y,s,color){
 c.save();c.translate(x,y);c.fillStyle=color;c.strokeStyle=color;
 if(suit===0){c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.75,-s*.15,s*.55,s*.55,0,s);c.bezierCurveTo(-s*.55,s*.55,-s*.75,-s*.15,0,-s);c.fill();
  c.fillStyle="rgba(255,240,180,.9)";c.beginPath();c.moveTo(0,-s*.35);c.bezierCurveTo(s*.4,s*.05,s*.28,s*.6,0,s*.78);c.bezierCurveTo(-s*.28,s*.6,-s*.4,s*.05,0,-s*.35);c.fill()}
 else if(suit===1){c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.8,s*.1,s*.6,s,s*0,s);c.bezierCurveTo(-s*.6,s,-s*.8,s*.1,0,-s);c.fill();
  c.fillStyle="rgba(255,255,255,.75)";c.beginPath();c.ellipse(-s*.22,s*.3,s*.16,s*.3,.4,0,7);c.fill()}
 else if(suit===2){c.beginPath();c.moveTo(0,-s);c.quadraticCurveTo(s,s*-.2,0,s);c.quadraticCurveTo(-s,s*-.2,0,-s);c.fill();
  c.lineWidth=s*.1;c.beginPath();c.moveTo(0,-s*.8);c.lineTo(0,s*.9);c.stroke()}
 else if(suit===3){c.beginPath();c.moveTo(-s,s*.8);c.lineTo(-s*.25,-s*.7);c.lineTo(s*.15,-s*.15);c.lineTo(s*.45,-s);c.lineTo(s,s*.8);c.closePath();c.fill();
  c.fillStyle="rgba(255,255,255,.85)";c.beginPath();c.moveTo(s*.45,-s);c.lineTo(s*.62,-s*.55);c.lineTo(s*.45,-s*.42);c.lineTo(s*.3,-s*.6);c.closePath();c.fill()}
 else if(suit===4){c.lineWidth=s*.22;c.lineCap="round";for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,s*(.85-i*.26),i*1.2,i*1.2+3.6);c.stroke()}}
 else{c.beginPath();c.arc(0,0,s*.85,0,7);c.arc(s*.42,-s*.25,s*.72,0,7,true);c.fill("evenodd")}
 c.restore();
}
export function drawCard(c,card,x,y,w,h,opts={}){
 const s=SUITS[card.suit],rot=opts.rot||0;
 c.save();c.translate(x,y);c.rotate(rot);
 if(opts.glow){c.shadowColor=opts.glow;c.shadowBlur=42}
 c.shadowColor="rgba(0,0,0,.45)";c.shadowBlur=opts.glow?42:16;c.shadowOffsetY=8;
 const g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#fffdf2");g.addColorStop(.55,"#fff1cf");g.addColorStop(1,"#f7d9a0");
 rr(c,-w/2,-h/2,w,h,w*.09);c.fillStyle=g;c.fill();
 c.shadowBlur=0;c.shadowOffsetY=0;
 c.lineWidth=Math.max(3,w*.028);c.strokeStyle=s[1];rr(c,-w/2+3,-h/2+3,w-6,h-6,w*.08);c.stroke();
 c.lineWidth=1.6;c.strokeStyle=s[2];rr(c,-w/2+10,-h/2+10,w-20,h-20,w*.06);c.stroke();
 // art window
 const ag=c.createLinearGradient(0,-h*.32,0,h*.3);ag.addColorStop(0,s[2]);ag.addColorStop(1,s[1]);
 rr(c,-w*.36,-h*.34,w*.72,h*.58,w*.06);c.fillStyle=ag;c.fill();
 const r=rng(card.id*97+13);
 for(let i=0;i<26;i++){c.globalAlpha=.12+r()*.2;c.fillStyle="#ffffff";
  c.beginPath();c.ellipse(-w*.34+r()*w*.68,-h*.32+r()*h*.54,6+r()*w*.16,3+r()*8,r()*3,0,7);c.fill()}
 c.globalAlpha=1;
 suitGlyph(c,card.suit,0,-h*.05,w*.24,"#fff8e6");
 // rank corners
 txt(c,RANKS[card.rank-1],-w*.38,-h*.40,w*.30,s[1]);
 txt(c,RANKS[card.rank-1],w*.38,h*.40,w*.30,s[1]);
 suitGlyph(c,card.suit,-w*.38,-h*.235,w*.085,s[1]);
 suitGlyph(c,card.suit,w*.38,h*.235,w*.085,s[1]);
 // name + cost pips
 txt(c,FACES[card.rank-1].toUpperCase(),0,h*.335,Math.max(11,w*.105),"#3a2418");
 txt(c,s[0],0,h*.425,Math.max(10,w*.095),s[1]);
 const cost=Math.ceil(card.rank/3);
 for(let i=0;i<cost;i++){c.fillStyle="#ffb03a";c.beginPath();c.arc((i-(cost-1)/2)*w*.14,-h*.445,w*.045,0,7);c.fill();
  c.strokeStyle="#8a4b12";c.lineWidth=1.4;c.stroke()}
 if(opts.trump){c.fillStyle="#e63b1f";rr(c,-w*.34,-h/2-13,w*.68,26,13);c.fill();txt(c,"★ TRUMP",0,-h/2,15,"#fff")}
 if(opts.burned){c.fillStyle="rgba(30,20,18,.72)";rr(c,-w/2,-h/2,w,h,w*.09);c.fill();
  txt(c,"BURNED",0,0,w*.2,"#ffb03a");suitGlyph(c,0,0,-h*.22,w*.16,"#ff6b35")}
 c.restore();
}
export function drawBack(c,x,y,w,h,rot=0,suit=0){
 c.save();c.translate(x,y);c.rotate(rot);c.shadowColor="rgba(0,0,0,.4)";c.shadowBlur=12;c.shadowOffsetY=6;
 const g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#8e2323");g.addColorStop(.5,"#c94f2e");g.addColorStop(1,"#5e1f2e");
 rr(c,-w/2,-h/2,w,h,w*.09);c.fillStyle=g;c.fill();c.shadowBlur=0;
 c.strokeStyle="#ffd98a";c.lineWidth=3;rr(c,-w/2+7,-h/2+7,w-14,h-14,w*.07);c.stroke();
 suitGlyph(c,suit,0,0,w*.26,"#ffd98a");
 c.strokeStyle="rgba(255,217,138,.55)";c.lineWidth=1.6;
 c.beginPath();c.arc(0,0,w*.38,0,7);c.stroke();c.restore();
}
function chip(c,x,y,w,label,value,color="#232946"){
 c.fillStyle="rgba(20,16,32,.88)";rr(c,x,y,w,54,14);c.fill();c.strokeStyle="#ffd98a";c.lineWidth=2;rr(c,x,y,w,54,14);c.stroke();
 txt(c,label,x+w/2,y+15,12,"#ffd98a");txt(c,value,x+w/2,y+38,23,"#ffffff");
}
function hpBar(c,x,y,w,hp,max,color,label){
 c.fillStyle="rgba(20,16,32,.85)";rr(c,x,y,w,34,10);c.fill();
 c.fillStyle=color;const fw=Math.max(0,Math.min(1,hp/max))*(w-8);rr(c,x+4,y+4,fw,26,8);c.fill();
 txt(c,`${label}  ${hp} / ${max}`,x+w/2,y+17,19,"#fff");
}
export function drawDuel(c,st,t=0,opts={}){
 paintCourt(c,t,opts.seed||7);
 const boss=BOSSES[st.bossIdx];
 // title bar
 c.fillStyle="rgba(35,20,28,.92)";rr(c,18,14,520,66,16);c.fill();c.strokeStyle="#ffd98a";c.lineWidth=2.5;rr(c,18,14,520,66,16);c.stroke();
 txt(c,"ASHBOUND COURT",278,40,37,"#ffd98a");txt(c,"EVERY LOSING CARD BURNS FOREVER",278,66,14,"#ffb3a0");
 chip(c,556,14,168,"TRUMP SUIT",SUITS[st.trump][0]);
 chip(c,736,14,196,"ASH · BURNED FOREVER",String(st.ash.length));
 chip(c,944,14,150,"BOSS",`${st.bossIdx+1} / 9`);
 chip(c,1106,14,156,"SCORE",st.score.toLocaleString());
 // boss portrait + hp
 c.fillStyle="#fff1cf";c.beginPath();c.arc(92,168,52,0,7);c.fill();c.strokeStyle=SUITS[boss[2]][1];c.lineWidth=6;c.stroke();
 suitGlyph(c,boss[2],92,162,34,SUITS[boss[2]][1]);txt(c,"BOSS",92,204,14,"#5e1f2e");
 txt(c,boss[0].toUpperCase(),164,140,24,"#fff","left");txt(c,boss[3],164,166,16,"#ffe9b8","left",700);
 hpBar(c,164,182,300,st.bossHp,boss[1],"#e63b1f","BOSS HP");
 // opponent hand (backs)
 const oh=st.bossHand||st.boss||[];
 oh.forEach((card,i)=>{const n=oh.length,x=862+(i-(n-1)/2)*82;
  if(opts.revealBoss)drawCard(c,card,x,168,78,112,{rot:(i-(n-1)/2)*.06});
  else drawBack(c,x,168,78,112,(i-(n-1)/2)*.06,boss[2])});
 txt(c,`OPPONENT HAND · ${oh.length} CARDS`,862,240,15,"#ffe9b8");
 // deck left / ash right
 for(let i=0;i<4;i++)drawBack(c,96-i*4,392-i*5,104,148,-.08,0);
 chip(c,28,486,150,"DECK LEFT",String(st.deck.length));
 txt(c,"NO RESHUFFLE",103,556,16,"#ffb3a0");
 for(let i=0;i<Math.min(5,st.ash.length);i++){const card=st.ash[st.ash.length-1-i];
  drawCard(c,card,1176-i*5,392+i*4,104,148,{rot:.1-i*.05,burned:i===Math.min(5,st.ash.length)-1})}
 chip(c,1096,486,156,"ASH PILE",String(st.ash.length));
 txt(c,"GONE FOREVER",1174,556,16,"#ffb3a0");
 // center clash
 if(st.leadCard&&st.followCard){
  drawCard(c,st.leadCard,520,408,196,280,{rot:-.07,glow:"#ffd166",trump:st.leadCard.suit===st.trump});
  drawCard(c,st.followCard,762,408,196,280,{rot:.07,glow:"#ff6b35",trump:st.followCard.suit===st.trump});
  // flame burst
  const r=rng(99);for(let i=0;i<46;i++){const a=r()*6.28,d=26+r()*86;
   c.globalAlpha=.5+r()*.5;c.fillStyle=["#ffd166","#ff6b35","#fff3d6"][i%3];
   c.beginPath();c.ellipse(641+Math.cos(a)*d,398+Math.sin(a)*d*.72,7+r()*20,4+r()*9,a,0,7);c.fill()}
  c.globalAlpha=1;
  c.fillStyle="#e63b1f";c.beginPath();c.arc(641,398,46,0,7);c.fill();c.strokeStyle="#fff";c.lineWidth=4;c.stroke();
  txt(c,"VS",641,398,34,"#fff");
  if(opts.banner){c.fillStyle="rgba(20,16,32,.92)";rr(c,320,548,640,48,14);c.fill();c.strokeStyle="#ffd166";c.lineWidth=2;rr(c,320,548,640,48,14);c.stroke();
   txt(c,opts.banner,640,572,24,"#ffd166")}
 }else{
  txt(c,st.leader==="player"?"YOUR LEAD — PLAY A CARD":"BOSS LEADS…",640,400,34,"#fff");
  txt(c,`TRUMP ${SUITS[st.trump][0]} BEATS EVERY SUIT · FOLLOW SUIT IF YOU CAN`,640,442,19,"#ffe9b8");
 }
 // player hp + hand
 hpBar(c,20,604,192,st.playerHp,st.playerMax||90,"#1e9e57","YOUR HP");
 chip(c,1044,592,212,"TRICK · ASH SURGE",`${st.trick+1} · ${st.ash.length%6}/6`);
 const ph=st.player||[];
 ph.forEach((card,i)=>{const n=ph.length,x=640+(i-(n-1)/2)*120,y=684-(opts.selected===i?24:0);
  drawCard(c,card,x,y,110,156,{rot:(i-(n-1)/2)*.045,glow:opts.selected===i?"#ffd166":null,trump:card.suit===st.trump});
  txt(c,String(i+1),x,y+88,14,"#ffe9b8")});
 // footer quantified
 c.fillStyle="rgba(20,16,32,.9)";c.fillRect(0,764,W,36);
 txt(c,"72 CARDS · 6 SUITS · 9 BOSSES · 24 RELICS · 30 ACHIEVEMENTS · 4 MODES · BURN A CARD: +4 POWER, GONE FOREVER",640,782,19,"#ffd98a");
}
export function drawTitle(c,t=0){
 paintCourt(c,t,21);
 // fan of giant cards
 const fan=[{suit:1,rank:10,id:22},{suit:2,rank:11,id:35},{suit:0,rank:12,id:12},{suit:4,rank:11,id:59},{suit:5,rank:10,id:70}];
 fan.forEach((card,i)=>drawCard(c,card,640+(i-2)*196,430,190,272,{rot:(i-2)*.13,glow:i===2?"#ffd166":null,trump:i===2}));
 c.fillStyle="rgba(35,20,28,.94)";rr(c,240,52,800,150,24);c.fill();c.strokeStyle="#ffd98a";c.lineWidth=3;rr(c,240,52,800,150,24);c.stroke();
 txt(c,"ASHBOUND COURT",640,108,72,"#ffd98a");
 txt(c,"THE CARD GAME WHERE EVERY LOSING CARD BURNS FOREVER",640,162,21,"#ffb3a0");
 MODES.forEach((m,i)=>{const x=110+i*272;c.fillStyle=i===0?"#e63b1f":"rgba(20,16,32,.9)";rr(c,x,606,248,86,16);c.fill();
  c.strokeStyle="#ffd98a";c.lineWidth=2;rr(c,x,606,248,86,16);c.stroke();
  txt(c,m[0],x+124,634,23,"#fff");txt(c,m[1],x+124,664,15,"#ffe9b8", "center",700)});
 txt(c,"CLICK OR PRESS ENTER · KEYS 1–7 PLAY · B BURNS A CARD FOR +4 POWER",640,730,20,"#fff");
 c.fillStyle="rgba(20,16,32,.9)";c.fillRect(0,764,W,36);
 txt(c,"72 CARDS · 6 SUITS · RANKS 1–Q · 9 BOSSES · 24 RELICS · 30 ACHIEVEMENTS · NO RESHUFFLE, EVER",640,782,19,"#ffd98a");
}
export function drawRelic(c,st,t=0){
 paintCourt(c,t,33);
 c.fillStyle="rgba(35,20,28,.92)";rr(c,240,36,800,118,20);c.fill();c.strokeStyle="#ffd98a";c.lineWidth=2.5;rr(c,240,36,800,118,20);c.stroke();
 txt(c,"BOSS DEFEATED — DRAFT A RELIC",640,78,44,"#fff");
 txt(c,`ASH ${st.ash.length} BURNED FOREVER · SCORE ${st.score.toLocaleString()} · NEXT BOSS ${Math.min(9,st.bossIdx+2)} / 9`,640,122,21,"#ffd98a");
 // boss ladder
 BOSSES.forEach((b,i)=>{const x=92+i*138;c.fillStyle=i<=st.bossIdx?"#1e9e57":i===st.bossIdx+1?"#e63b1f":"rgba(20,16,32,.85)";
  c.beginPath();c.arc(x,196,44,0,7);c.fill();c.strokeStyle="#ffd98a";c.lineWidth=3;c.stroke();
  suitGlyph(c,b[2],x,190,24,"#fff");txt(c,i<=st.bossIdx?"✓":String(i+1),x,224,17,"#fff")});
 const picks=st.relicPicks||[0,5,11];
 picks.forEach((ri,i)=>{const r=RELICS[ri],x=268+i*372;
  c.fillStyle="rgba(255,248,230,.97)";rr(c,x-160,286,320,330,22);c.fill();c.strokeStyle="#ffb03a";c.lineWidth=4;rr(c,x-160,286,320,330,22);c.stroke();
  suitGlyph(c,i===1?5:i===2?2:0,x,386,64,["#e63b1f","#232946","#1e9e57"][i]);
  txt(c,r[0].toUpperCase(),x,486,27,"#3a2418");txt(c,r[1],x,528,19,"#6b4a2a","center",700);
  txt(c,`PRESS ${i+1}`,x,578,18,"#e63b1f")});
 txt(c,"24 RELICS · 8 COMBOS · EVERY RELIC CHANGES HOW YOU BURN",640,676,24,"#fff");
 c.fillStyle="rgba(20,16,32,.9)";c.fillRect(0,764,W,36);
 txt(c,"COURT PAIR +4 · UNDERDOG +6 · ASH SURGE +5 · SUIT CHAIN +7 · ROYAL RUN +8",640,782,19,"#ffd98a");
}
export function drawEnd(c,st,win,t=0){
 paintCourt(c,t,win?44:55);
 const fan=[{suit:0,rank:12,id:12},{suit:3,rank:11,id:47},{suit:1,rank:12,id:24}];
 fan.forEach((card,i)=>drawCard(c,card,330+i*310,330,190,272,{rot:(i-1)*.1,burned:!win&&i!==1,glow:win?"#ffd166":null}));
 c.fillStyle=win?"rgba(20,70,44,.94)":"rgba(70,18,28,.94)";rr(c,290,64,700,128,24);c.fill();
 c.strokeStyle="#ffd98a";c.lineWidth=3;rr(c,290,64,700,128,24);c.stroke();
 txt(c,win?"VICTORY — COURT SAVED":"DEFEAT — ALL IS ASH",640,112,52,"#ffd98a");
 txt(c,win?"THE SOVEREIGN'S LAST CARD BURNS":"YOUR DECK BURNED TO NOTHING — NO RESHUFFLE",640,160,20,"#fff");
 const stats=[["SCORE",st.score.toLocaleString()],["ASH BURNED",String(st.ash.length)],["TRICKS",String(st.trick)],["BOSSES DOWN",`${st.bossIdx+(win?1:0)} / 9`]];
 stats.forEach((s,i)=>chip(c,150+i*260,520,230,s[0],s[1]));
 txt(c,"ACHIEVEMENTS: "+(st.ach||["First Burn","Ash 25","Sovereign Slayer"]).join(" · "),430,624,20,"#ffe9b8");
 txt(c,win?"PRESS ENTER — NEW CAMPAIGN":"PRESS ENTER — RISE FROM ASH",430,690,25,"#fff");
 c.fillStyle=win?"rgba(70,18,28,.95)":"rgba(20,70,44,.95)";rr(c,872,606,368,104,16);c.fill();
 c.strokeStyle="#ffd98a";c.lineWidth=2;rr(c,872,606,368,104,16);c.stroke();
 txt(c,win?"DEFEAT — ALL IS ASH":"VICTORY — COURT SAVED",1056,638,24,"#ffd98a");
 txt(c,win?"lose and your deck burns to nothing":"win and the Sovereign's card burns",1056,672,16,"#fff","center",700);
 c.fillStyle="rgba(20,16,32,.9)";c.fillRect(0,764,W,36);
 txt(c,"30 ACHIEVEMENTS · ENDLESS ASH · DAILY COURT · PUZZLE TRICKS — 4 MODES",640,782,19,"#ffd98a");
}
