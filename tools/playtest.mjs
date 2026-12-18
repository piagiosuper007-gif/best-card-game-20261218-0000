import{buildDeck72,legalPlays,trickWinner,simulateDuel,cardPower,rivalArms,newDuel,resolveTrick}from"../game/src/engine.js";
import{BOSSES,RELICS,ACH,SUITS}from"../game/src/data.js";
let pass=0,fail=0;const ok=(c,m)=>{c?pass++:(fail++,console.log("FAIL",m))};
ok(buildDeck72().length===72,"deck72");ok(new Set(buildDeck72().map(c=>c.id)).size===72,"unique");
ok(SUITS.length===6&&BOSSES.length===9&&RELICS.length===24&&ACH.length===30,"counts");
ok(trickWinner({suit:0,rank:12},{suit:1,rank:9},0).winner==="lead","trump12 wins");
ok(trickWinner({suit:1,rank:12},{suit:0,rank:2},0).winner==="follow","low trump beats high offsuit");
ok(legalPlays([{suit:1,rank:3},{suit:0,rank:12}],{suit:1,rank:9}).length===1,"must follow");
ok(cardPower({suit:0,rank:5},1,0)>cardPower({suit:1,rank:12},1,0),"trump power");
ok(rivalArms(0)===0&&rivalArms(23)===5&&rivalArms(99)===9,"ash arms rival +1/4 cap9");
{const st=newDuel(42,0);st.bossHp=100;st.ash=Array.from({length:5},(_,i)=>({suit:1,rank:2,id:300+i}));const t0=st.trump;
 resolveTrick(st,{suit:0,rank:12,id:12},{suit:1,rank:9,id:21},"player");
 ok(st.ash.length===6&&st.trump===(t0+1)%6,"trump rotates at 6 ash");}
{const st=newDuel(7,0);st.bossHp=100;st.playerHp=90;const deck0=st.deck.length;
 st.ash=Array.from({length:23},(_,i)=>({suit:1,rank:2,id:400+i}));
 const r=resolveTrick(st,{suit:0,rank:12,id:12},{suit:1,rank:9,id:21},"player");
 ok(r.eruption===true&&st.ash.length===28&&st.deck.length===deck0-4,"eruption at 24 ash burns 4 deck");}
{const a=newDuel(11,0);a.bossHp=200;const r1=resolveTrick(a,{suit:0,rank:12,id:12},{suit:1,rank:9,id:21},"player");
 const b=newDuel(11,0);b.bossHp=200;b.wager=true;const r2=resolveTrick(b,{suit:0,rank:12,id:12},{suit:1,rank:9,id:21},"player");
 ok(r2.dmg===r1.dmg*2&&r2.wagered,"wager win doubles damage");}
let wins=0,ash=0,tricks=0;
for(let seed=1;seed<=400;seed++){const r=simulateDuel(seed*7919,BOSSES[seed%9][1],.45+(seed%9)*.05);
 ok(r.ash>=r.tricks,"ash>=tricks irreversible (eruption burns deck)");ok(r.deckLeft>=0,"deck>=0");
 if(r.result==="win")wins++;ash+=r.ash;tricks+=r.tricks}
console.log(`sim400 wins=${wins} winrate=${(wins/4).toFixed(1)}% avgTricks=${(tricks/400).toFixed(1)} avgAsh=${(ash/400).toFixed(1)}`);
console.log(`playtest ${pass} pass / ${fail} fail`);process.exit(fail?1:0);
