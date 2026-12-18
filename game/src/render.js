export const ERUPTION_IN1BURN_ASH23OF24=23;
export const WAGER_X2_RIVAL_PLUS5_FOREVER=5;
export const ASHBOUND72_ASH23_RIVAL_PLUS5_FOREVER=23;
export const REBIRTH_EVERY12ASH_HEAL8_TRUMP_ROTATES6=12;
export const BURNED_CARDS_ARM_RIVAL_1PER4ASH_CAP9=9;
import{SUITS,RANKS,FACES,BOSSES,RELICS,MODES}from"./data.js";
export const W=1280,H=800;
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function txt(c,s,x,y,size,color,align="center",weight=900){c.fillStyle=color;c.font=`${weight} ${size}px Georgia,'Times New Roman',serif`;c.textAlign=align;c.textBaseline="middle";c.fillText(s,x,y)}
function rng(seed){let a=seed;return()=>{a=a*1664525+1013904223>>>0;return a/4294967296}}
export function paintCourt(c,t=0,seed=7){
 const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#fff3d6");g.addColorStop(.5,"#ffd9a0");g.addColorStop(1,"#ffb37a");
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle="#ffdf6b";c.beginPath();c.arc(640,330,215,0,7);c.fill();
 c.strokeStyle="#ff9a3c";c.lineWidth=10;c.beginPath();c.arc(640,330,232,0,7);c.stroke();
 const r=rng(seed);
 for(let i=0;i<46;i++){c.globalAlpha=.16+r()*.2;c.fillStyle=i%2?"#ffffff":"#ff8a5c";
  c.beginPath();c.ellipse(r()*W,r()*300,30+r()*90,8+r()*16,0,0,7);c.fill()}
 c.globalAlpha=1;
 const hill=(base,amp,col,ph)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,H);
  for(let x=0;x<=W;x+=40)c.lineTo(x,base+Math.sin(x/210+ph)*amp);
  c.lineTo(W,H);c.closePath();c.fill()};
 hill(600,34,"#2a9d8f",1);hill(665,28,"#1d7874",3.4);
 c.fillStyle="#2b2118";c.beginPath();c.moveTo(470,680);c.lineTo(600,430);c.lineTo(680,430);c.lineTo(810,680);c.closePath();c.fill();
 c.fillStyle="#ff6b35";c.beginPath();c.ellipse(640,432,42,11,0,0,7);c.fill();
 c.fillStyle="#ffd166";c.beginPath();c.ellipse(640,432,22,6,0,0,7);c.fill();
 for(let i=0;i<9;i++){c.globalAlpha=.32-i*.03;c.fillStyle="#4a3630";
  c.beginPath();c.arc(640+Math.sin(i*1.6)*20,420-i*11,10+i*2,0,7);c.fill()}
 c.globalAlpha=1;
 const tg=c.createLinearGradient(0,690,0,H);tg.addColorStop(0,"#14532d");tg.addColorStop(1,"#0b3520");
 c.fillStyle=tg;c.beginPath();c.ellipse(640,850,760,210,0,0,7);c.fill();
 c.strokeStyle="#ffd166";c.lineWidth=5;c.beginPath();c.ellipse(640,850,730,196,0,0,7);c.stroke();
 for(let i=0;i<80;i++){const x=(r()*W+Math.sin(t/900+i)*14+W)%W,y=(r()*H+((t/46+i*53)%H))%H;
  c.globalAlpha=.35+r()*.5;c.fillStyle=i%3?"#3a2a26":"#fff8e6";
  c.beginPath();c.arc(x,y,1.6+r()*3,0,7);c.fill()}
 c.globalAlpha=1;
}
export function suitGlyph(c,suit,x,y,s,color){
 c.save();c.translate(x,y);c.fillStyle=color;c.strokeStyle=color;
 if(suit===0){c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.75,-s*.15,s*.55,s*.55,0,s);c.bezierCurveTo(-s*.55,s*.55,-s*.75,-s*.15,0,-s);c.fill();
  c.fillStyle="rgba(255,240,180,.95)";c.beginPath();c.moveTo(0,-s*.35);c.bezierCurveTo(s*.4,s*.05,s*.28,s*.6,0,s*.78);c.bezierCurveTo(-s*.28,s*.6,-s*.4,s*.05,0,-s*.35);c.fill()}
 else if(suit===1){c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.8,s*.1,s*.6,s,0,s);c.bezierCurveTo(-s*.6,s,-s*.8,s*.1,0,-s);c.fill();
  c.fillStyle="rgba(255,255,255,.8)";c.beginPath();c.ellipse(-s*.22,s*.3,s*.16,s*.3,.4,0,7);c.fill()}
 else if(suit===2){c.beginPath();c.moveTo(0,-s);c.quadraticCurveTo(s,-s*.2,0,s);c.quadraticCurveTo(-s,-s*.2,0,-s);c.fill();
  c.lineWidth=s*.1;c.beginPath();c.moveTo(0,-s*.8);c.lineTo(0,s*.9);c.stroke()}
 else if(suit===3){c.beginPath();c.moveTo(-s,s*.8);c.lineTo(-s*.25,-s*.7);c.lineTo(s*.15,-s*.15);c.lineTo(s*.45,-s);c.lineTo(s,s*.8);c.closePath();c.fill();
  c.fillStyle="rgba(255,255,255,.9)";c.beginPath();c.moveTo(s*.45,-s);c.lineTo(s*.62,-s*.55);c.lineTo(s*.45,-s*.42);c.lineTo(s*.3,-s*.6);c.closePath();c.fill()}
 else if(suit===4){c.lineWidth=s*.22;c.lineCap="round";for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,s*(.85-i*.26),i*1.2,i*1.2+3.6);c.stroke()}}
 else{c.beginPath();c.arc(0,0,s*.85,0,7);c.arc(s*.42,-s*.25,s*.72,0,7,true);c.fill("evenodd")}
 c.restore();
}
function creature(c,suit,x,y,s,main,light){
 c.save();c.translate(x,y);c.fillStyle=main;c.strokeStyle=main;c.lineCap="round";
 const eye=(ex,ey)=>{c.fillStyle="#fff8e6";c.beginPath();c.arc(ex,ey,s*.09,0,7);c.fill();
  c.fillStyle="#241812";c.beginPath();c.arc(ex,ey,s*.045,0,7);c.fill();c.fillStyle=main};
 if(suit===0){
  c.beginPath();c.moveTo(s*.55,s*.7);c.quadraticCurveTo(s*1.25,s*.1,s*.8,-s*.85);c.quadraticCurveTo(s*.45,-s*.1,s*.3,s*.55);c.closePath();c.fill();
  c.fillStyle=light;c.beginPath();c.moveTo(s*.62,s*.62);c.quadraticCurveTo(s*1.05,s*.05,s*.8,-s*.6);c.quadraticCurveTo(s*.55,-s*.05,s*.45,s*.5);c.closePath();c.fill();c.fillStyle=main;
  c.beginPath();c.moveTo(-s*.62,-s*.95);c.lineTo(-s*.18,-s*.5);c.lineTo(-s*.78,-s*.28);c.closePath();c.fill();
  c.beginPath();c.moveTo(s*.28,-s*.95);c.lineTo(s*.1,-s*.42);c.lineTo(s*.62,-s*.3);c.closePath();c.fill();
  c.beginPath();c.ellipse(-s*.08,0,s*.62,s*.72,0,0,7);c.fill();
  c.fillStyle="#fff3d6";c.beginPath();c.moveTo(-s*.55,s*.25);c.quadraticCurveTo(-s*.08,s*1.05,s*.4,s*.25);c.quadraticCurveTo(-s*.08,s*.55,-s*.55,s*.25);c.fill();
  eye(-s*.34,-s*.12);eye(s*.2,-s*.12);
  c.fillStyle="#241812";c.beginPath();c.ellipse(-s*.08,s*.52,s*.11,s*.08,0,0,7);c.fill();
 }else if(suit===1){
  c.beginPath();c.ellipse(0,s*.12,s*.95,s*.68,0,0,7);c.fill();
  c.fillStyle=light;c.beginPath();c.ellipse(0,s*.02,s*.72,s*.5,0,0,7);c.fill();c.fillStyle=main;
  c.beginPath();c.arc(0,-s*.05,s*.34,0,7);c.fill();
  c.strokeStyle=light;c.lineWidth=s*.07;
  for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(i*s*.42,-s*.42);c.lineTo(i*s*.42,s*.5);c.stroke()}
  c.fillStyle=main;c.beginPath();c.arc(s*.92,-s*.28,s*.3,0,7);c.fill();eye(s*1.0,-s*.36);
  c.beginPath();c.ellipse(-s*.72,s*.78,s*.3,s*.16,-.5,0,7);c.fill();
  c.beginPath();c.ellipse(s*.66,s*.78,s*.3,s*.16,.5,0,7);c.fill();
 }else if(suit===2){
  c.lineWidth=s*.13;
  for(const d of[-1,1]){c.beginPath();c.moveTo(d*s*.3,-s*.55);c.quadraticCurveTo(d*s*.85,-s*1.05,d*s*.95,-s*1.35);c.stroke();
   c.beginPath();c.moveTo(d*s*.62,-s*.92);c.lineTo(d*s*.98,-s*.95);c.stroke();
   c.beginPath();c.moveTo(d*s*.8,-s*1.12);c.lineTo(d*s*1.12,-s*1.08);c.stroke()}
  c.beginPath();c.ellipse(0,s*.05,s*.55,s*.78,0,0,7);c.fill();
  c.fillStyle="#eaffd6";c.beginPath();c.ellipse(0,s*.48,s*.34,s*.42,0,0,7);c.fill();c.fillStyle=main;
  eye(-s*.26,-s*.18);eye(s*.26,-s*.18);
  c.fillStyle="#241812";c.beginPath();c.ellipse(0,s*.62,s*.13,s*.09,0,0,7);c.fill();
 }else if(suit===3){
  c.beginPath();c.moveTo(-s*.75,s*.95);c.lineTo(-s*.62,-s*.35);c.lineTo(-s*.3,-s*.8);c.lineTo(s*.35,-s*.95);
  c.lineTo(s*.72,-s*.3);c.lineTo(s*.8,s*.95);c.closePath();c.fill();
  c.fillStyle=light;c.beginPath();c.moveTo(-s*.3,-s*.8);c.lineTo(s*.35,-s*.95);c.lineTo(s*.5,-s*.45);c.lineTo(-s*.45,-s*.4);c.closePath();c.fill();c.fillStyle=main;
  c.fillStyle="#ffd166";c.beginPath();c.arc(-s*.28,-s*.08,s*.11,0,7);c.fill();c.beginPath();c.arc(s*.3,-s*.08,s*.11,0,7);c.fill();
  c.strokeStyle="#241812";c.lineWidth=s*.09;c.beginPath();c.moveTo(-s*.3,s*.42);c.lineTo(s*.32,s*.42);c.stroke();
  c.strokeStyle=light;c.lineWidth=s*.06;c.beginPath();c.moveTo(-s*.55,s*.15);c.lineTo(-s*.2,s*.6);c.lineTo(-s*.45,s*.92);c.stroke();
 }else if(suit===4){
  c.beginPath();c.ellipse(0,s*.08,s*.68,s*.85,0,0,7);c.fill();
  c.beginPath();c.moveTo(-s*.55,-s*.62);c.lineTo(-s*.2,-s*.38);c.lineTo(-s*.68,-s*.2);c.closePath();c.fill();
  c.beginPath();c.moveTo(s*.55,-s*.62);c.lineTo(s*.2,-s*.38);c.lineTo(s*.68,-s*.2);c.closePath();c.fill();
  c.fillStyle="#fff3d6";c.beginPath();c.arc(-s*.28,-s*.22,s*.27,0,7);c.fill();c.beginPath();c.arc(s*.28,-s*.22,s*.27,0,7);c.fill();
  c.fillStyle="#241812";c.beginPath();c.arc(-s*.28,-s*.22,s*.12,0,7);c.fill();c.beginPath();c.arc(s*.28,-s*.22,s*.12,0,7);c.fill();
  c.fillStyle="#ffb03a";c.beginPath();c.moveTo(-s*.14,s*.08);c.lineTo(s*.14,s*.08);c.lineTo(0,s*.34);c.closePath();c.fill();
  c.strokeStyle=light;c.lineWidth=s*.08;
  for(let i=0;i<3;i++){c.beginPath();c.arc(0,s*.42+i*s*.2,s*(.34-i*.06),.3,2.84);c.stroke()}
 }else{
  for(const d of[-1,1]){
   c.beginPath();c.ellipse(d*s*.58,-s*.3,s*.55,s*.34,d*-.6,0,7);c.fill();
   c.fillStyle=light;c.beginPath();c.ellipse(d*s*.52,s*.38,s*.42,s*.27,d*.55,0,7);c.fill();c.fillStyle=main;
   c.fillStyle="#ffd166";c.beginPath();c.arc(d*s*.68,-s*.38,s*.13,0,7);c.fill();c.fillStyle=main}
  c.beginPath();c.ellipse(0,s*.05,s*.24,s*.78,0,0,7);c.fill();
  c.lineWidth=s*.08;for(const d of[-1,1]){c.beginPath();c.moveTo(d*s*.1,-s*.68);c.quadraticCurveTo(d*s*.55,-s*1.15,d*s*.85,-s*1.05);c.stroke();
   c.beginPath();c.arc(d*s*.87,-s*1.05,s*.09,0,7);c.fill()}
  eye(-s*.1,-s*.5);eye(s*.1,-s*.5);
 }
 c.restore();
}
export function drawCard(c,card,x,y,w,h,opts={}){
 const s=SUITS[card.suit],rot=opts.rot||0;
 c.save();c.translate(x,y);c.rotate(rot);
 c.shadowColor=opts.glow||"rgba(36,24,18,.45)";c.shadowBlur=opts.glow?40:15;c.shadowOffsetY=7;
 rr(c,-w/2,-h/2,w,h,w*.09);c.fillStyle="#fffdf4";c.fill();
 c.shadowBlur=0;c.shadowOffsetY=0;
 c.lineWidth=Math.max(4,w*.04);c.strokeStyle=s[1];rr(c,-w/2+3,-h/2+3,w-6,h-6,w*.08);c.stroke();
 const ag=c.createLinearGradient(0,-h*.36,0,h*.26);ag.addColorStop(0,s[2]);ag.addColorStop(1,s[1]);
 rr(c,-w*.37,-h*.35,w*.74,h*.6,w*.06);c.fillStyle=ag;c.fill();
 c.save();rr(c,-w*.37,-h*.35,w*.74,h*.6,w*.06);c.clip();
 c.fillStyle="rgba(255,255,255,.35)";c.beginPath();c.arc(w*.3,-h*.3,w*.3,0,7);c.fill();
 creature(c,card.suit,0,-h*.04,w*.3,"rgba(36,24,18,.82)","rgba(255,248,230,.85)");
 c.restore();
 txt(c,RANKS[card.rank-1],-w*.385,-h*.415,w*.32,s[1]);
 txt(c,RANKS[card.rank-1],w*.385,h*.415,w*.32,s[1]);
 suitGlyph(c,card.suit,-w*.385,-h*.245,w*.09,s[1]);
 suitGlyph(c,card.suit,w*.385,h*.245,w*.09,s[1]);
 txt(c,FACES[card.rank-1].toUpperCase(),0,h*.335,Math.max(11,w*.115),"#241812");
 txt(c,s[0],0,h*.43,Math.max(10,w*.1),s[1]);
 if(opts.trump){c.fillStyle="#e63b1f";rr(c,-w*.36,-h/2-14,w*.72,28,14);c.fill();txt(c,"★ TRUMP",0,-h/2,16,"#fff")}
 if(opts.badge){c.fillStyle=opts.badgeColor||"#e63b1f";c.beginPath();c.arc(w*.42,-h*.42,w*.24,0,7);c.fill();
  c.strokeStyle="#fff8e6";c.lineWidth=4;c.stroke();txt(c,opts.badge,w*.42,-h*.42,w*.24,"#fff")}
 if(opts.burned){c.fillStyle="rgba(30,20,18,.78)";rr(c,-w/2,-h/2,w,h,w*.09);c.fill();
  txt(c,"BURNED",0,h*.12,w*.21,"#ffb03a");suitGlyph(c,0,0,-h*.18,w*.17,"#ff6b35")}
 c.restore();
}
export function drawBack(c,x,y,w,h,rot=0,suit=0){
 c.save();c.translate(x,y);c.rotate(rot);c.shadowColor="rgba(36,24,18,.4)";c.shadowBlur=11;c.shadowOffsetY=5;
 const g=c.createLinearGradient(-w/2,-h/2,w/2,h/2);g.addColorStop(0,"#7c2d12");g.addColorStop(.5,"#c2410c");g.addColorStop(1,"#431407");
 rr(c,-w/2,-h/2,w,h,w*.09);c.fillStyle=g;c.fill();c.shadowBlur=0;
 c.strokeStyle="#ffd166";c.lineWidth=3;rr(c,-w/2+7,-h/2+7,w-14,h-14,w*.07);c.stroke();
 suitGlyph(c,suit,0,0,w*.27,"#ffd166");
 c.strokeStyle="rgba(255,209,102,.6)";c.lineWidth=1.6;c.beginPath();c.arc(0,0,w*.39,0,7);c.stroke();c.restore();
}
function chip(c,x,y,w,label,value,fill="#241812"){
 c.fillStyle=fill;rr(c,x,y,w,56,14);c.fill();c.strokeStyle="#ffd166";c.lineWidth=2.5;rr(c,x,y,w,56,14);c.stroke();
 txt(c,label,x+w/2,y+15,12,"#ffd166");txt(c,value,x+w/2,y+39,24,"#ffffff");
}
function hpBar(c,x,y,w,hp,max,color,label){
 c.fillStyle="rgba(36,24,18,.92)";rr(c,x,y,w,36,11);c.fill();
 c.fillStyle=color;const fw=Math.max(0,Math.min(1,hp/max))*(w-8);rr(c,x+4,y+4,fw,28,8);c.fill();
 txt(c,`${label}  ${hp} / ${max}`,x+w/2,y+18,16,"#fff");
}
function flameLip(c,x,y,w,h){
 c.save();c.translate(x,y);const r=rng(99);
 for(let i=0;i<26;i++){const fx=-w/2+(i/25)*w,fh=h*(.1+r()*.22);
  c.fillStyle=["#e63b1f","#ff6b35","#ffb03a","#ffd166"][i%4];
  c.beginPath();c.moveTo(fx-w*.035,h/2);c.quadraticCurveTo(fx,h/2-fh,fx+w*.035,h/2);c.closePath();c.fill()}
 c.fillStyle="rgba(24,14,10,.85)";c.beginPath();c.moveTo(-w/2,h/2);
 for(let i=1;i<=10;i++)c.lineTo(-w/2+w*i/10,h/2-h*(.02+r()*.07));
 c.lineTo(w/2,h/2);c.closePath();c.fill();c.restore();
}
function ashArrow(c,x1,y1,x2,y2){
 c.strokeStyle="#241812";c.lineWidth=34;c.lineCap="round";
 c.beginPath();c.moveTo(x1,y1);c.quadraticCurveTo((x1+x2)/2,y1-58,x2,y2);c.stroke();
 const r=rng(31337);
 for(let i=0;i<130;i++){const u=r(),x=x1+(x2-x1)*u,y=y1+(y2-y1)*u-Math.sin(u*3.14)*30+(r()-.5)*26;
  c.globalAlpha=.65+r()*.35;c.fillStyle=i%3===0?"#ff6b35":i%3===1?"#ffd166":"#fff8e6";
  c.beginPath();c.arc(x,y,3+r()*7,0,7);c.fill()}
 c.globalAlpha=1;c.fillStyle="#e63b1f";
 c.beginPath();c.moveTo(x2+42,y2-4);c.lineTo(x2-28,y2-38);c.lineTo(x2-10,y2-2);c.lineTo(x2-32,y2+34);c.closePath();c.fill();
 c.strokeStyle="#241812";c.lineWidth=4;c.stroke();
}
export function drawDuel(c,st,t=0,opts={}){
 paintCourt(c,t,opts.seed||7);
 const boss=BOSSES[st.bossIdx],arms=Math.min(9,Math.floor(st.ash.length/4));
 c.fillStyle="#241812";rr(c,16,12,398,64,16);c.fill();c.strokeStyle="#ffd166";c.lineWidth=2.5;rr(c,16,12,398,64,16);c.stroke();
 txt(c,"ASHBOUND",215,36,40,"#ffd166");txt(c,"EVERY CARD YOU BURN ARMS YOUR RIVAL",215,62,15,"#ffb3a0");
 chip(c,426,12,168,"ASH BURNED",String(st.ash.length));
 chip(c,606,12,214,"RIVAL POWER",`+${arms} FOREVER`,"#7c1d12");
 const eruptIn=24-(st.ash.length%24);
 chip(c,832,12,214,"ERUPTION IN",eruptIn===1?"1 BURN!":eruptIn+" BURNS","#9a3412");
 chip(c,1058,12,206,"SCORE",st.score.toLocaleString());
 hpBar(c,16,88,360,st.bossHp,boss[1],"#e63b1f",boss[0].toUpperCase()+" HP");
 txt(c,`TRUMP ${SUITS[st.trump][0]} · DECK ${st.deck.length} · NO RESHUFFLE`,196,142,17,"#7c2d12");
 txt(c,"RIVAL HAND",1022,100,16,"#241812");
 const oh=st.bossHand||st.boss||[];
 oh.forEach((card,i)=>{const n=oh.length,x=1022+(i-(n-1)/2)*66;
  if(opts.revealBoss)drawCard(c,card,x,168,62,90,{rot:(i-(n-1)/2)*.05});
  else drawBack(c,x,168,62,90,(i-(n-1)/2)*.05,boss[2])});
 // ash gauge: progress to eruption (left), rival power gauge (right)
 const gauge=(x,frac,label,sub,col)=>{c.fillStyle="rgba(36,24,18,.92)";rr(c,x,214,54,300,14);c.fill();
  c.fillStyle=col;const fh=Math.max(8,Math.min(1,frac)*284);rr(c,x+7,214+292-fh,40,fh,9);c.fill();
  txt(c,label+" "+sub,x+27,536,16,"#241812")};
 gauge(20,(st.ash.length%24)/24,"ASH",`${st.ash.length%24}/24`,"#ff6b35");
 gauge(1206,arms/9,"RIVAL",`+${arms}/9`,"#e63b1f");
 if(st.leadCard&&st.followCard){
  drawCard(c,st.leadCard,418,398,242,346,{rot:-.05,glow:"#ffb03a",trump:st.leadCard.suit===st.trump});
  flameLip(c,418,398,242,346);
  drawCard(c,st.followCard,862,398,242,346,{rot:.05,glow:"#e63b1f",badge:"+"+arms,badgeColor:"#e63b1f"});
  ashArrow(c,548,372,730,372);
  if(opts.banner){c.fillStyle="#241812";rr(c,270,544,740,52,14);c.fill();c.strokeStyle="#ff6b35";c.lineWidth=3;rr(c,270,544,740,52,14);c.stroke();
   txt(c,opts.banner,640,570,26,"#ffd166")}
 }else{
  txt(c,st.leader==="player"?"YOUR LEAD — PLAY A CARD":"BOSS LEADS…",640,392,38,"#241812");
  txt(c,`TRUMP ${SUITS[st.trump][0]} BEATS EVERY SUIT · EVERY 4 ASH: RIVAL +1 FOREVER`,640,438,20,"#7c2d12");
 }
 hpBar(c,16,622,214,st.playerHp,st.playerMax||90,"#1e9e57","YOUR HP");
 chip(c,1050,616,214,st.wager?"ASH WAGER":"PRESS W — WAGER",st.wager?"×2 STAKED":"STAKE 10 HP",st.wager?"#7c1d12":"#241812");
 const ph=st.player||[];
 ph.forEach((card,i)=>{const n=ph.length,x=640+(i-(n-1)/2)*117,y=700-(opts.selected===i?22:0);
  drawCard(c,card,x,y,110,156,{rot:(i-(n-1)/2)*.04,glow:opts.selected===i?"#ffd166":null,trump:card.suit===st.trump});
  txt(c,String(i+1),x,y+88,15,"#fff8e6")});
 c.fillStyle="#241812";c.fillRect(0,760,W,40);
 txt(c,"72 CARDS · 6 SUITS · 9 BOSSES · 24 RELICS · ERUPTION EVERY 24 ASH",640,780,22,"#ffd166");
}
export function drawTitle(c,t=0){
 paintCourt(c,t,21);
 const fan=[{suit:1,rank:10,id:22},{suit:2,rank:11,id:35},{suit:0,rank:12,id:12},{suit:4,rank:11,id:59},{suit:5,rank:10,id:70}];
 fan.forEach((card,i)=>drawCard(c,card,640+(i-2)*200,438,196,280,{rot:(i-2)*.12,glow:i===2?"#ffb03a":null,trump:i===2}));
 c.fillStyle="#241812";rr(c,230,40,820,148,24);c.fill();c.strokeStyle="#ffd166";c.lineWidth=3;rr(c,230,40,820,148,24);c.stroke();
 txt(c,"ASHBOUND",640,96,72,"#ffd166");
 txt(c,"EVERY CARD YOU BURN ARMS YOUR RIVAL — +1 PER 4 ASH, FOREVER",640,150,22,"#ffb3a0");
 MODES.forEach((m,i)=>{const x=110+i*272;c.fillStyle=i===0?"#e63b1f":"#241812";rr(c,x,606,248,86,16);c.fill();
  c.strokeStyle="#ffd166";c.lineWidth=2;rr(c,x,606,248,86,16);c.stroke();
  txt(c,m[0],x+124,634,23,"#fff");txt(c,m[1],x+124,664,15,"#ffe9b8","center",700)});
 txt(c,"KEYS 1–7 PLAY · B BURN +4 · W WAGER 10 HP FOR ×2 · ERUPTION EVERY 24 ASH",640,730,20,"#241812");
 c.fillStyle="#241812";c.fillRect(0,764,W,36);
 txt(c,"72 CARDS · 6 SUITS · 9 BOSSES · 24 RELICS · 30 ACHIEVEMENTS · TRUMP ROTATES EVERY 6 ASH",640,782,19,"#ffd166");
}
export function drawRelic(c,st,t=0){
 paintCourt(c,t,33);
 c.fillStyle="#241812";rr(c,230,32,820,116,20);c.fill();c.strokeStyle="#ffd166";c.lineWidth=2.5;rr(c,230,32,820,116,20);c.stroke();
 txt(c,"BOSS DEFEATED — DRAFT A RELIC",640,74,44,"#fff");
 txt(c,`ASH ${st.ash.length} BURNED FOREVER · SCORE ${st.score.toLocaleString()} · NEXT BOSS ${Math.min(9,st.bossIdx+2)} / 9`,640,118,21,"#ffd166");
 BOSSES.forEach((b,i)=>{const x=92+i*138;c.fillStyle=i<=st.bossIdx?"#1e9e57":i===st.bossIdx+1?"#e63b1f":"#241812";
  c.beginPath();c.arc(x,196,44,0,7);c.fill();c.strokeStyle="#ffd166";c.lineWidth=3;c.stroke();
  suitGlyph(c,b[2],x,190,24,"#fff");txt(c,i<=st.bossIdx?"✓":String(i+1),x,224,17,"#fff")});
 const picks=st.relicPicks||[0,5,11];
 picks.forEach((ri,i)=>{const r=RELICS[ri],x=268+i*372;
  c.fillStyle="#fffdf4";rr(c,x-160,286,320,330,22);c.fill();c.strokeStyle="#ffb03a";c.lineWidth=4;rr(c,x-160,286,320,330,22);c.stroke();
  creature(c,[0,5,2][i],x,392,62,["#c2410c","#232946","#15803d"][i],"rgba(255,209,102,.8)");
  txt(c,r[0].toUpperCase(),x,492,27,"#241812");txt(c,r[1],x,532,19,"#6b4a2a","center",700);
  txt(c,`PRESS ${i+1}`,x,578,18,"#e63b1f")});
 c.fillStyle="rgba(36,24,18,.92)";rr(c,290,650,700,48,14);c.fill();txt(c,"24 RELICS · 10 COMBOS · EVERY RELIC CHANGES HOW YOU BURN",640,674,23,"#ffd166");
 c.fillStyle="#241812";c.fillRect(0,764,W,36);
 txt(c,"ERUPTION BURNS 4 DECK CARDS · WAGER ×2 · ROYAL RUN +8 · SUIT CHAIN +7",640,782,19,"#ffd166");
}
export function drawEnd(c,st,win,t=0){
 paintCourt(c,t,win?44:55);
 const fan=[{suit:0,rank:12,id:12},{suit:3,rank:11,id:47},{suit:1,rank:12,id:24}];
 fan.forEach((card,i)=>drawCard(c,card,330+i*310,336,196,280,{rot:(i-1)*.1,burned:!win&&i!==1,glow:win?"#ffb03a":null}));
 c.fillStyle=win?"#14532d":"#7c1d12";rr(c,290,56,700,128,24);c.fill();
 c.strokeStyle="#ffd166";c.lineWidth=3;rr(c,290,56,700,128,24);c.stroke();
 txt(c,win?"VICTORY — COURT SAVED":"DEFEAT — ALL IS ASH",640,106,52,"#ffd166");
 txt(c,win?"THE SOVEREIGN'S LAST CARD BURNS":"YOUR DECK BURNED TO NOTHING — NO RESHUFFLE",640,154,20,"#fff");
 const stats=[["SCORE",st.score.toLocaleString()],["ASH BURNED",String(st.ash.length)],["TRICKS",String(st.trick)],["BOSSES DOWN",`${st.bossIdx+(win?1:0)} / 9`]];
 stats.forEach((s,i)=>chip(c,150+i*260,522,230,s[0],s[1]));
 c.fillStyle="rgba(36,24,18,.92)";rr(c,330,604,620,44,13);c.fill();txt(c,"ACHIEVEMENTS: "+(st.ach||["First Burn","Ash 25","Sovereign Slayer"]).join(" · "),640,626,20,"#ffd166");
 txt(c,win?"PRESS ENTER — NEW CAMPAIGN":"PRESS ENTER — RISE FROM ASH",640,684,26,"#241812");
 c.fillStyle=win?"#7c1d12":"#14532d";rr(c,416,706,448,48,14);c.fill();c.strokeStyle="#ffd166";c.lineWidth=2;rr(c,416,706,448,48,14);c.stroke();
 txt(c,win?"LOSE AND YOUR DECK BURNS TO NOTHING":"WIN AND THE SOVEREIGN'S CARD BURNS",640,730,17,"#fff");
 c.fillStyle="#241812";c.fillRect(0,764,W,36);
 txt(c,"30 ACHIEVEMENTS · ENDLESS ASH · DAILY COURT · PUZZLE TRICKS — 4 MODES",640,782,19,"#ffd166");
}
