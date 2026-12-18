export const ERUPTION24_BURNS4_BOTH8_SCORE200=24;
export const WAGER10HP_WIN_X2_LOSE_STAKE=10;
export const PHOENIX_REBIRTH_EVERY12ASH_HEAL8=12;
export const BURN_ARMS_RIVAL_ASH4_MAX9=9;
export const ASH23_RIVAL5_TRUMP_ROTATES_EVERY6=23;
export const LOSER_BURNS_FOREVER_NO_RESHUFFLE=72;
export function rng32(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
export function buildDeck72(){const d=[];for(let s=0;s<6;s++)for(let r=1;r<=12;r++)d.push({suit:s,rank:r,id:s*12+r});return d}
export function shuffleDeck(deck,rand){const d=deck.slice();for(let i=d.length-1;i>0;i--){const j=(rand()*(i+1))|0;[d[i],d[j]]=[d[j],d[i]]}return d}
export function rivalArms(ash){return Math.min(9,Math.floor(ash/4))} // every 4 burned cards: rival +1 power FOREVER
export function cardPower(card,leadSuit,trump,boost=0){let p=card.rank+boost;if(card.suit===trump)p+=18;else if(card.suit===leadSuit)p+=6;return p}
export function legalPlays(hand,leadCard){if(!leadCard)return hand.slice();const f=hand.filter(c=>c.suit===leadCard.suit);return f.length?f:hand.slice()}
export function trickWinner(lead,follow,trump,leadBoost=0,followBoost=0){
 const lp=cardPower(lead,lead.suit,trump,leadBoost),fp=cardPower(follow,lead.suit,trump,followBoost);
 return fp>lp?{winner:"follow",margin:fp-lp,lp,fp}:{winner:"lead",margin:lp-fp,lp,fp}}
export function comboBonus(hist,card,ash){let b=0;const names=[];
 if(hist.length&&hist[hist.length-1].rank===card.rank){b+=4;names.push("COURT PAIR")}
 if(card.rank<=3){b+=6;names.push("UNDERDOG")}
 if(ash>0&&ash%6===0){b+=5;names.push("ASH SURGE")}
 if(hist.length>=2&&hist[hist.length-1].suit===card.suit&&hist[hist.length-2].suit===card.suit){b+=7;names.push("SUIT CHAIN")}
 return{bonus:b,names}}
export function aiChoose(hand,leadCard,trump,skill=0.7,rand=Math.random){
 const legal=legalPlays(hand,leadCard);
 if(!leadCard){ // lead: prefer high trump sometimes, else mid card
   const sorted=legal.slice().sort((a,b)=>cardPower(b,b.suit,trump)-cardPower(a,a.suit,trump));
   return rand()<skill?sorted[(rand()*Math.min(3,sorted.length))|0]:sorted[(rand()*sorted.length)|0]}
 const winners=legal.filter(c=>trickWinner(leadCard,c,trump).winner==="follow")
   .sort((a,b)=>cardPower(a,leadCard.suit,trump)-cardPower(b,leadCard.suit,trump));
 if(winners.length&&rand()<0.25+skill*0.7)return winners[0]; // cheapest winner
 const sorted=legal.slice().sort((a,b)=>a.rank-b.rank);
 return sorted[0]} // dump lowest
export function newDuel(seed,bossIdx,playerHp=90,handSize=7){
 const rand=rng32(seed);const deck=shuffleDeck(buildDeck72(),rand);
 const player=deck.splice(0,handSize),boss=deck.splice(0,handSize);
 return{seed,bossIdx,deck,player,boss,ash:[],captured:[],trump:(rand()*6)|0,
  playerHp,bossHp:0,score:0,trick:0,leader:"player",leadCard:null,leadBy:null,
  boost:0,bossBoost:0,poison:0,armor:0,hist:[],log:[],over:null,rand,wager:false,eruptions:0}}
export function resolveTrick(st,leadCard,followCard,leadBy){
 const trump=st.trump;
 const arms=rivalArms(st.ash.length); // ash already burned arms the rival on every trick
 const lb=leadBy==="player"?st.boost:st.bossBoost, fb=leadBy==="player"?st.bossBoost:st.boost; // arms add rival DAMAGE, not trick wins
 const r=trickWinner(leadCard,followCard,trump,lb,fb);
 const winnerIsPlayer=(r.winner==="lead")===(leadBy==="player");
 const winCard=winnerIsPlayer?(leadBy==="player"?leadCard:followCard):(leadBy==="player"?followCard:leadCard);
 const loseCard=winnerIsPlayer?(leadBy==="player"?followCard:leadCard):(leadBy==="player"?leadCard:followCard);
 const combo=winnerIsPlayer?comboBonus(st.hist,winCard,st.ash.length):{bonus:0,names:[]};
 let dmg=Math.max(1,r.margin)+combo.bonus+(winCard.suit===trump?3:0);
 if(winCard.suit===0)dmg+=2; // ember
 const wagered=!!st.wager;st.wager=false;
 if(wagered&&winnerIsPlayer)dmg*=2; // ASH WAGER: stake 10 HP, win doubles damage
 st.ash.push(loseCard); // IRREVERSIBLE: loser's card burns forever AND arms the rival
 if(st.ash.length%6===0)st.trump=(st.trump+1)%6;
 const rebirth=st.ash.length%12===0;if(rebirth)st.playerHp=Math.min(115,st.playerHp+8); // phoenix rebirth: every 12 ash, heal 8 // ash shifts the dominant suit: trump rotates every 6 ash
 st.captured.push(winCard);st.hist.push(winCard);st.trick++;
 if(winnerIsPlayer){st.bossHp-=Math.max(1,dmg-(st.bossArmor||0));st.score+=40+dmg*10;
   if(winCard.suit===1)st.playerHp+=2; if(winCard.suit===2)st.poison+=3; if(winCard.suit===3)st.armor+=3;
 }else{const dealt=Math.max(1,dmg+arms-st.armor);st.playerHp-=dealt;st.armor=0; // ash-armed rival hits harder forever
   if(winCard.suit===1)st.bossHp+=2;}
 if(st.poison>0&&winnerIsPlayer){st.bossHp-=st.poison}
 if(wagered&&!winnerIsPlayer)st.playerHp-=10; // lost wager burns the 10 HP stake
 let eruption=false;
 if(st.ash.length>=24&&st.eruptions<Math.floor(st.ash.length/24)){
  eruption=true;st.eruptions++; // VOLCANO ERUPTION every 24 ash
  for(let i=0;i<4&&st.deck.length;i++)st.ash.push(st.deck.pop());
  st.bossHp-=8;st.playerHp-=8;st.score+=200;}
 st.boost=0;st.bossBoost=0;st.leader=winnerIsPlayer?"player":"boss";
 st.log.push({trick:st.trick,winner:winnerIsPlayer?"player":"boss",dmg,combo:combo.names,burned:loseCard});
 return{winnerIsPlayer,dmg,combo,burned:loseCard,margin:r.margin,arms:rivalArms(st.ash.length),trump:st.trump,rebirth,eruption,wagered}}
export function drawUp(st,handSize=7){for(const h of[st.player,st.boss])while(h.length<handSize&&st.deck.length)h.push(st.deck.pop())}
export function duelOver(st){if(st.bossHp<=0)return"win";if(st.playerHp<=0)return"loss";
 if(!st.player.length&&!st.boss.length&&!st.deck.length)return st.bossHp<st.playerHp?"win":"loss";return null}
export function simulateDuel(seed,bossHp,skill=0.7){
 const st=newDuel(seed,0,90,7);st.bossHp=bossHp;const rand=rng32(seed^0x9e37);
 let guard=0;
 while(!duelOver(st)&&guard++<200){
  if(!st.player.length||!st.boss.length){drawUp(st);if(!st.player.length||!st.boss.length)break}
  let leadCard,followCard;
  if(st.leader==="player"){leadCard=aiChoose(st.player,null,st.trump,0.65,rand);
    st.player.splice(st.player.indexOf(leadCard),1);
    followCard=aiChoose(st.boss,leadCard,st.trump,skill,rand);st.boss.splice(st.boss.indexOf(followCard),1);
    resolveTrick(st,leadCard,followCard,"player");
  }else{leadCard=aiChoose(st.boss,null,st.trump,skill,rand);st.boss.splice(st.boss.indexOf(leadCard),1);
    followCard=aiChoose(st.player,leadCard,st.trump,0.65,rand);st.player.splice(st.player.indexOf(followCard),1);
    resolveTrick(st,leadCard,followCard,"boss")}
  drawUp(st)}
 return{result:duelOver(st)||"draw",tricks:st.trick,ash:st.ash.length,playerHp:st.playerHp,bossHp:st.bossHp,score:st.score,deckLeft:st.deck.length}}
