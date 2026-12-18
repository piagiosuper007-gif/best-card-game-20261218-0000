export const ERUPTION_IN1_WAGER_X2_STAKED=24;
export const BURN_PLUS4_NOW_RIVAL_ARMED_FOREVER=4;
export const CAMPAIGN9_ENDLESS_DAILY_PUZZLE=4;
export const KEYS1TO7_B_BURNS_CARD_PLUS4=7;
import{BOSSES,RELICS,SUITS}from"./data.js";
import{newDuel,aiChoose,legalPlays,resolveTrick,drawUp,duelOver,rng32}from"./engine.js";
import{drawDuel,drawTitle,drawRelic,drawEnd,W,H}from"./render.js";
const cv=document.getElementById("game"),ctx=cv.getContext("2d");
cv.width=W;cv.height=H;
let screen="title",st=null,selected=0,burnMode=false,banner="",bannerUntil=0,mode="campaign";
let relics=[],ach=new Set(JSON.parse(localStorage.getItem("ashbound-ach")||"[]"));
let audio=null;
function beep(f,d=.12,type="triangle",g=.05){try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();
 const o=audio.createOscillator(),gn=audio.createGain();o.type=type;o.frequency.value=f;
 gn.gain.setValueAtTime(g,audio.currentTime);gn.gain.exponentialRampToValueAtTime(.001,audio.currentTime+d);
 o.connect(gn).connect(audio.destination);o.start();o.stop(audio.currentTime+d)}catch(e){}}
function unlock(name){if(!ach.has(name)){ach.add(name);localStorage.setItem("ashbound-ach",JSON.stringify([...ach]))}}
function startDuel(bossIdx,seed,keepHp){
 st=newDuel(seed,bossIdx,keepHp||90,relics.includes("Iron Fan")?8:7);
 st.bossHp=BOSSES[bossIdx][1];st.playerMax=90+(relics.includes("Stone Heart")?25:0);
 if(keepHp)st.playerHp=keepHp; else st.playerHp=st.playerMax;
 st.score=(startDuel.score||0);st.leadCard=null;st.followCard=null;screen="duel";selected=0;
 banner=`BOSS ${bossIdx+1}: ${BOSSES[bossIdx][0].toUpperCase()} — TRUMP ${SUITS[st.trump][0]}`;bannerUntil=performance.now()+2600;
 if(st.leader==="boss")setTimeout(bossLead,900);
}
function startCampaign(m="campaign"){mode=m;relics=[];startDuel.score=0;
 const seed=m==="daily"?Number(new Date().toISOString().slice(0,10).replaceAll("-","")):(Math.random()*1e9)|0;
 startDuel(m==="endless"?4:0,seed)}
function afterTrick(res){
 banner=(res.eruption?"ERUPTION! 4 DECK CARDS BURN · 8 DMG BOTH · ":"")+(res.rebirth?"PHOENIX REBIRTH +8 HP · ":"")+(res.winnerIsPlayer?`YOU WIN · −${res.dmg} BOSS HP · ASH ARMS RIVAL +${res.arms}`:`BOSS WINS · −${res.dmg} YOUR HP · YOUR CARD BURNS → RIVAL +${res.arms}`);
 if(res.combo.names.length)banner+=" · "+res.combo.names.join(" + ");
 bannerUntil=performance.now()+2200;beep(res.winnerIsPlayer?660:196,.18,"sawtooth",.04);
 if(st.ash.length>=1)unlock("First Burn");if(st.ash.length>=25)unlock("Ash 25");if(st.ash.length>=50)unlock("Ash 50");
 drawUp(st,relics.includes("Iron Fan")?8:7);
 const over=duelOver(st);
 setTimeout(()=>{st.leadCard=null;st.followCard=null;
  if(over==="win"){startDuel.score=st.score;unlock(`Boss ${st.bossIdx+1} Down`);
    if(st.bossIdx>=8||mode!=="campaign"){screen="win";unlock("Sovereign Slayer")}
    else{const r=rng32((Math.random()*1e9)|0);st.relicPicks=[0,1,2].map(()=> (r()*RELICS.length)|0);screen="relic"}}
  else if(over==="loss"){screen="loss"}
  else if(st.leader==="boss")bossLead();
 },1500);
}
function bossLead(){if(screen!=="duel"||st.leadCard)return;
 const card=aiChoose(st.boss,null,st.trump,.45+st.bossIdx*.05);
 st.boss.splice(st.boss.indexOf(card),1);st.leadCard=card;st.leadBy="boss";beep(330,.1);
 banner=`BOSS LEADS ${SUITS[card.suit][0]} — FOLLOW SUIT IF YOU CAN`;bannerUntil=performance.now()+2000}
function playCard(i){
 if(screen!=="duel"||!st||i>=st.player.length)return;
 const card=st.player[i];
 if(burnMode){st.player.splice(i,1);st.ash.push(card);st.boost+=relics.includes("Ember Wick")?7:4;
  burnMode=false;banner=`YOU BURN ${SUITS[card.suit][0]} ${card.rank}: +${st.boost} NOW · RIVAL ARMED FOREVER`;bannerUntil=performance.now()+2000;
  beep(140,.3,"sawtooth",.06);drawUp(st);return}
 if(st.leadCard&&st.leadBy==="boss"){
  if(!legalPlays(st.player,st.leadCard).includes(card)){banner=`MUST FOLLOW ${SUITS[st.leadCard.suit][0]} IF YOU CAN`;bannerUntil=performance.now()+1600;beep(160,.15);return}
  st.player.splice(i,1);st.followCard=card;beep(520,.1);
  const res=resolveTrick(st,st.leadCard,card,"boss");afterTrick(res);
 }else if(!st.leadCard&&st.leader==="player"){
  st.player.splice(i,1);st.leadCard=card;st.leadBy="player";beep(520,.1);
  setTimeout(()=>{const bc=aiChoose(st.boss,card,st.trump,.45+st.bossIdx*.05);
   st.boss.splice(st.boss.indexOf(bc),1);st.followCard=bc;
   const res=resolveTrick(st,card,bc,"player");afterTrick(res)},750);
 }
 selected=Math.min(selected,Math.max(0,st.player.length-1));
}
function pickRelic(i){if(screen!=="relic")return;const r=RELICS[st.relicPicks[i]];relics.push(r[0]);
 const hp=Math.min(st.playerMax||90,st.playerHp+(relics.includes("Tide Pearl")?12:8));
 startDuel(st.bossIdx+1,(Math.random()*1e9)|0,hp)}
cv.addEventListener("click",e=>{const r=cv.getBoundingClientRect();
 const x=(e.clientX-r.left)*W/r.width,y=(e.clientY-r.top)*H/r.height;
 if(screen==="title"){const modes=["campaign","endless","daily","puzzle"];
   if(y>600&&y<700){const i=Math.floor((x-110)/272);startCampaign(modes[Math.max(0,Math.min(3,i))])}else startCampaign();return}
 if(screen==="win"||screen==="loss"){startCampaign();return}
 if(screen==="relic"){pickRelic(Math.max(0,Math.min(2,Math.floor((x-108)/372))));return}
 if(screen==="duel"&&y>610){const n=st.player.length,i=Math.round((x-640)/132+(n-1)/2);
  if(i>=0&&i<n)playCard(i)}});
addEventListener("keydown",e=>{
 if(screen==="title"&&(e.key==="Enter"||e.key===" ")){startCampaign();return}
 if((screen==="win"||screen==="loss")&&e.key==="Enter"){startCampaign();return}
 if(screen==="relic"&&["1","2","3"].includes(e.key)){pickRelic(Number(e.key)-1);return}
 if(screen!=="duel")return;
 if(e.key>="1"&&e.key<="8")playCard(Number(e.key)-1);
 else if(e.key==="ArrowLeft")selected=Math.max(0,selected-1);
 else if(e.key==="ArrowRight")selected=Math.min(st.player.length-1,selected+1);
 else if(e.key==="Enter")playCard(selected);
 else if(e.key.toLowerCase()==="w"){st.wager=!st.wager;banner=st.wager?"ASH WAGER STAKED: 10 HP — WIN THIS TRICK FOR DOUBLE DAMAGE":"WAGER WITHDRAWN";bannerUntil=performance.now()+2000}
 else if(e.key.toLowerCase()==="b"){burnMode=!burnMode;banner=burnMode?"BURN MODE: PICK A CARD TO BURN FOREVER FOR +4 POWER":"BURN CANCELLED";bannerUntil=performance.now()+2000}
});
// deterministic screenshot states (?shot=cover|title|relic|victory)
const shot=new URLSearchParams(location.search).get("shot");
function shotState(){
 st=newDuel(20261218,6,84,7);st.bossHp=61;st.playerHp=84;st.playerMax=90;st.score=1240;st.trick=17;st.trump=0;
 st.player=[{suit:0,rank:12,id:12},{suit:1,rank:9,id:21},{suit:2,rank:11,id:35},{suit:3,rank:7,id:43},
  {suit:4,rank:10,id:58},{suit:5,rank:8,id:68},{suit:0,rank:5,id:5}];
 st.boss=Array.from({length:7},(_,i)=>({suit:i%6,rank:4+i,id:i*6+4}));
 st.deck=Array.from({length:31},(_,i)=>({suit:i%6,rank:(i%12)+1,id:100+i}));
 st.ash=Array.from({length:23},(_,i)=>({suit:(i+2)%6,rank:(i%12)+1,id:200+i}));
 st.leadCard={suit:0,rank:12,id:12};st.followCard={suit:1,rank:9,id:21};st.leadBy="player";
 st.wager=true;st.relicPicks=[0,5,11];st.ach=["First Burn","Ash 25","Sovereign Slayer"];
}
if(shot){shotState();if(shot==="victory")st.bossIdx=8;screen=shot==="cover"?"duel":shot==="victory"?"win":shot;
 banner="YOU BURN → RIVAL +5 FOREVER · WAGER ×2 STAKED";bannerUntil=Infinity}
function frame(t){
 if(screen==="title")drawTitle(ctx,t);
 else if(screen==="duel")drawDuel(ctx,st,t,{selected,banner:performance.now()<bannerUntil?banner:"",revealBoss:relics.includes("Void Lens")});
 else if(screen==="relic")drawRelic(ctx,st,t);
 else if(screen==="win")drawEnd(ctx,st,true,t);
 else if(screen==="loss")drawEnd(ctx,st,false,t);
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
