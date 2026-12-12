// ===== Screens & flow =====
const LOCS=[{name:'HOTEL',host:'helen',col:['#ff9ec7','#ff4f8b'],intro:['WELCOME TO THE HOTEL.','HI CUTIE, NICE TO SEE YOU. WIN 7 GAMES HERE AND I MIGHT GIVE YOU A TICKET TO THE HOTTEST PLACE TO BE THIS AFTERNOON...','READY?'],outro:'YOU DID IT! I HEARD SOME PEOPLE STARTED GATHERING ON THE BEACH... WHY DON\'T YOU GO CHECK IT OUT?'},
 {name:'BEACH',host:'angelina',col:['#7de3ff','#1fa6e0'],intro:['WELCOME TO THE BEACH.','HEY THERE! THE SUN IS HOT AND THE GAMES ARE HOTTER. WIN 7 AND I\'LL TELL YOU WHERE THE REAL FUN IS.','READY?'],outro:'YOU ROCK! SOME GUY NAMED DICK IS WAITING FOR YOU UP ON THE CLIFF...'},
 {name:'CLIFF',host:'dick',col:['#ffd27d','#ff8a00'],boss:'climb',intro:['HAHA, SO YOU\'RE THE RISING STAR THIS YEAR, HUH?','ANYWAY, YOU CAN\'T BE AS FIT OR FAST AS I AM!','COME AND CATCH ME, IF YOU CAN!'],outro:'MAN, YOU\'RE ACTUALLY PRETTY TOUGH... THE CLUB IS OPEN TONIGHT. GO!'},
 {name:'CLUB',host:'lucy',col:['#c59bff','#8a4dff'],intro:['WELCOME TO THE CLUB.','LUCY\'S MY NAME, AND HOUSE MUSIC RUNS THROUGH MY VEINS. ARE YOU A GOOD DANCER?','LET\'S SEE WHAT YOU\'VE GOT AND I MIGHT GIVE YOU VIP ACCESS TO THE HIPPEST AREA.'],outro:'THAT WAS SO MUCH FUN! YOU\'VE GOT TONS OF POSITIVE ENERGY! THE ARENA IS NEXT...'},
 {name:'ARENA',host:'chuck',col:['#ff9b9b','#e53935'],boss:'push',mix:true,intro:['WELL, WELL, WELL... YOU THINK YOU\'RE ON A ROLL? THINK AGAIN.','I\'VE BEEN THE KING AROUND HERE FOR 5 YEARS RUNNING.','I CHALLENGE YOU TO MY FAVOURITE GAMES. WIN 7, THEN FACE ME!'],outro:'NO WAY! YOU ARE THE NEW PARTY KING OF IBIZA!'}];
function poolFor(i){const L=LOCS[i];return GAMES.filter(g=>!g.boss&&(L.mix?true:g.loc===i));}
function partyBG(c,cols){c.fillStyle=lg(c,0,0,W,H,cols||['#2ec5ff','#ff4f8b']);c.fillRect(0,0,W,H);c.save();c.globalAlpha=.12;c.translate(W/2,H*1.1);c.rotate(T*.08);for(let i=0;i<16;i++){c.rotate(TAU/16);c.fillStyle='#fff';c.beginPath();c.moveTo(0,0);c.lineTo(-90,-1600);c.lineTo(90,-1600);c.fill();}c.restore();}
function logo(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);c.rotate(-.05);txt(c,'IBIZA',0,-30,130,lg(c,0,-90,0,30,['#fff3a0','#ff9f1c']),null,OUT,20);txt(c,'BEACH PARTY',0,60,64,'#ff4f8b',null,OUT,14);
 c.save();c.translate(205,-70);for(let i=0;i<5;i++){c.rotate(TAU/5);ellipse(c,0,-24,16,26,'#ff7eb6',OUT,4);}ellipse(c,0,0,12,12,'#ffd54f',OUT,4);c.restore();c.restore();}
const Title={init(){this.b={x:W/2-170,y:H-170,w:340,h:100};},
 draw(c){sky(c,W,H,'#ff8ab8','#ffd27d');sun(c,W/2,H*.62,120);sea(c,W,H*.62,H,T);sand(c,W,H-90,H);palm(c,90,H-60,1.4,T);palm(c,W-90,H-60,1.3,T+2,true);
  person(c,W*.25,H-40,1.2,Object.assign({},CHARS.helen,{ra:-2.6+Math.sin(T*6)*.3,la:2.6,bob:Math.abs(Math.sin(T*6))*-8}));person(c,W*.75,H-40,1.2,Object.assign({},CHARS.hero,{ra:-2.8,la:2.8-Math.sin(T*6)*.3,bob:Math.abs(Math.sin(T*6+1))*-8}));
  logo(c,W/2,200+Math.sin(T*2)*8,1.15);this.b.x=W/2-170;button(c,this.b,'PLAY',['#7dffb2','#22c3a6']);txt(c,'REMAKE • ORIGINAL © 2007 GAMELOFT',W/2,H-30,18,'rgba(255,255,255,.85)',null,false);},
 down(p){if(inside(p,this.b)){SFX.win();go(Menu);}}};
const Menu={init(){},btns(){const bw=420,x=W/2-bw/2;return[{id:'story',l:'STORY MODE',x,y:200,w:bw,h:90},{id:'challenge',l:'CHALLENGE',x,y:304,w:bw,h:90,c:['#9fd7ff','#2a73ff']},{id:'upd',l:'UPDATES',x,y:408,w:bw,h:90,c:['#7dffb2','#14b87a']},{id:'sound',l:soundOn?'SOUND: ON':'SOUND: OFF',x,y:512,w:bw,h:90,c:['#e0c2ff','#8a4dff']}];},
 draw(c){partyBG(c,['#22c3a6','#2a73ff']);logo(c,W/2,100,.7);this.btns().forEach(b=>{button(c,b,b.l,b.c);if(b.id==='upd'&&UPD.avail){const r=22+Math.sin(T*6)*3;ellipse(c,b.x+b.w-8,b.y+8,r,r,'#ff2f5a',OUT,4);txt(c,'NEW',b.x+b.w-8,b.y+9,14,'#fff',null,false);}});
  txt(c,'v'+UPD.cur.name,W-24,H-28,22,'rgba(255,255,255,.8)','right',false);},
 down(p){for(const b of this.btns())if(inside(p,b)){SFX.tap();if(b.id==='story')go(MapS);if(b.id==='challenge')go(Pick);if(b.id==='upd')UPD.open();if(b.id==='sound')soundOn=!soundOn;}}};
const MapS={pins(){return LOCS.map((l,i)=>({x:W*(.14+i*.18),y:H*.5+(i%2?-80:70),r:74,i}));},
 draw(c){sea(c,W,0,H,T);c.fillStyle=lg(c,0,H*.15,0,H*.9,['#ffe9b0','#f7c878']);c.beginPath();c.moveTo(W*.04,H*.55);c.bezierCurveTo(W*.1,H*.1,W*.5,H*.2,W*.6,H*.18);c.bezierCurveTo(W*.95,H*.12,W*1.02,H*.6,W*.9,H*.8);c.bezierCurveTo(W*.6,H*.98,W*.2,H*.95,W*.04,H*.55);c.fill();c.lineWidth=8;c.strokeStyle='#fff';c.stroke();
  palm(c,W*.42,H*.8,.45,T);palm(c,W*.3,H*.3,.4,T+1);palm(c,W*.7,H*.85,.4,T+2,true);
  const P=this.pins();c.save();c.setLineDash([16,14]);c.lineWidth=7;c.strokeStyle='rgba(255,255,255,.9)';c.beginPath();P.forEach((p,i)=>i?c.lineTo(p.x,p.y):c.moveTo(p.x,p.y));c.stroke();c.restore();
  P.forEach(p=>{const L=LOCS[p.i],open=p.i<SAVE.unlocked;const bob=open?Math.sin(T*3+p.i)*6:0;c.save();c.translate(p.x,p.y+bob);ellipse(c,0,0,p.r,p.r,open?lg(c,0,-p.r,0,p.r,L.col):'#9aa4b2',OUT,6);
   if(open)person(c,0,58,.38,CHARS[L.host]);else txt(c,'🔒',0,0,60,'#fff',null,false);c.restore();txt(c,L.name,p.x,p.y+p.r+30,32,open?'#fff':'#ccc');
   if(SAVE.best['loc'+p.i])txt(c,'★',p.x+p.r*.7,p.y-p.r*.7,46,'#ffd54f');});
  txt(c,'CHOOSE A LOCATION',W/2,50,44,'#ffd54f');backBtn(c);},
 down(p){if(backHit(p))return go(Menu);for(const q of this.pins())if(Math.hypot(p.x-q.x,p.y-q.y)<q.r){if(q.i>=SAVE.unlocked){SFX.bad();return;}const pool=poolFor(q.i);if(!pool.length){toast('COMING SOON!');return;}SFX.tap();Dialog.open(q.i);}}};
let toastMsg=null,toastT=0;function toast(m){toastMsg=m;toastT=T;SFX.bad();}
function drawToast(c){if(toastMsg&&T-toastT<1.6){c.save();c.globalAlpha=Math.min(1,(1.6-(T-toastT))*3);c.fillStyle='rgba(0,0,0,.7)';rr(c,W/2-260,H/2-50,520,100,30);c.fill();txt(c,toastMsg,W/2,H/2,44,'#ffd54f');c.restore();}}
const backB={x:24,y:20,w:130,h:70};function backBtn(c){button(c,backB,'◀',['#ffffff','#c9d6e8'],40);drawToast(c);}function backHit(p){if(inside(p,backB)){SFX.tap();return true;}return false;}
// dialogue with host
const Dialog={open(i,lines,after){this.loc=i;this.lines=lines||LOCS[i].intro;this.k=0;this.after=after||(()=>Round.start(i,'story'));go(this);},
 draw(c){const L=LOCS[this.loc];partyBG(c,L.col);person(c,W*.22,H+10,2,Object.assign({},CHARS[L.host],{ra:-2.2+Math.sin(T*4)*.2}));
  const bx=W*.4,by=H*.18,bw=W*.55,bh=H*.55;c.fillStyle='#fff';rr(c,bx,by,bw,bh,40);c.fill();c.lineWidth=7;c.strokeStyle=OUT;c.stroke();c.beginPath();c.moveTo(bx,by+bh*.6);c.lineTo(bx-60,by+bh*.75);c.lineTo(bx,by+bh*.78);c.fill();
  txt(c,CHARS[L.host].name,bx+40,by,38,'#ff4f8b','left');wrapText(c,this.lines[this.k],bx+bw/2,by+60,bw-80,40,OUT);txt(c,'TAP ▶',bx+bw-90,by+bh-40,28,'#22c3a6',null,false);},
 down(){SFX.tap();this.k++;if(this.k>=this.lines.length)this.after();}};
// ---- round flow
const Round={start(loc,mode,only){this.bossTime=false;this.spedFor={};this.loc=loc;this.mode=mode;this.only=only;this.lives=4;this.wins=0;this.score=0;this.sp=1;this.need=mode==='story'?7:Infinity;this.next();},
 next(){if(this.bossTime){const b=GAMES.find(x=>x.id===LOCS[this.loc].boss);this.g=b;return Banner.show('BOSS!',()=>Intro.show());}const pool=this.only?[this.only]:poolFor(this.loc);let g;do{g=pool[Math.floor(Math.random()*pool.length)];}while(pool.length>1&&g===this.lastG);this.lastG=g;this.g=g;
  if(this.wins>0&&this.wins%3===0&&!this.spedFor[this.wins]){this.spedFor[this.wins]=1;this.sp+=.18;Banner.show('SPEED UP!',()=>Intro.show());}else Intro.show();},spedFor:{}};
const Intro={show(){go(this);SFX.whoosh();},update(){if(this.t>1.25)Play.begin();},
 draw(c){const R=Round;partyBG(c,LOCS[R.loc].col);const k=Math.min(1,this.t*4),s=.3+k*.7+Math.sin(this.t*12)*.03*(1-k);txt(c,R.g.verb,W/2,H*.4,130*s,'#ffd54f',null,OUT,22);txt(c,R.g.hint,W/2,H*.62,32,'#fff');hud(c);}};
const Banner={show(m,after){this.m=m;this.after=after;go(this);SFX.win();},update(){if(this.t>1.3)this.after();},draw(c){partyBG(c,['#ff8a00','#ff4f8b']);const s=1+Math.sin(this.t*10)*.06;txt(c,this.m,W/2,H/2,120*s,'#fff');hud(c);}};
function hud(c){const R=Round;for(let i=0;i<4;i++)txt(c,i<R.lives?'♥':'♡',40+i*58,44,52,i<R.lives?'#ff4f8b':'rgba(255,255,255,.6)');
 txt(c,R.mode==='story'?(R.bossTime?'BOSS':R.wins+' / '+R.need):('SCORE '+R.score),W-30,44,40,'#fff','right');}
const Play={begin(){const R=Round;this.g={sp:R.sp,t:0,done:null};R.g.init(this.g);go(this);},
 update(dt){const g=this.g,G=Round.g;g.t+=dt;G.update(g,dt);const dur=G.dur/Math.sqrt(g.sp);if(!g.done&&g.t>=dur){if(G.timeout)G.timeout(g);else end(g,!!G.winOnTimeout);}if(g.done&&g.t-g.doneT>1.0)Result.show(g.done==='win');},
 draw(c){const g=this.g;Round.g.draw(g,c);const dur=Round.g.dur/Math.sqrt(g.sp),f=Math.max(0,1-g.t/dur);
  if(!g.done){c.fillStyle='rgba(0,0,0,.35)';rr(c,W/2-260,H-34,520,22,11);c.fill();c.fillStyle=f<.3?'#ff4f4f':'#ffd54f';rr(c,W/2-260,H-34,520*f,22,11);c.fill();}
  if(g.done){const k=Math.min(1,(g.t-g.doneT)*5);txt(c,g.done==='win'?'NICE!':'OOPS!',W/2,H*.3,(60+60*k),g.done==='win'?'#7dffb2':'#ff4f4f');}
  hud(c);},
 down(p){const G=Round.g;G.down&&G.down(this.g,p);},move(p){const G=Round.g;G.move&&G.move(this.g,p);},up(p,s){const G=Round.g;G.up&&G.up(this.g,p,s);}};
const WORDS_W=['NICE','SWEET','COOL'],WORDS_L=['LAME','WEAK','LOSER'];
const Result={show(win){const R=Round;this.win=win;if(win){R.wins++;R.score+=100*Math.round(R.sp*10)/10|0;burst(W/2,H/2,60,PARTY,700);SFX.win();}else{R.lives--;SFX.lose();}
  this.word=(win?WORDS_W:WORDS_L)[Math.floor(Math.random()*3)];go(this);},
 update(){if(this.t<1.4)return;const R=Round;if(R.lives<=0)return End.show(false);if(this.win&&R.g.boss)return End.show(true);if(!this.win&&R.g.boss&&R.lives>0){return R.next();}if(R.wins>=R.need){if(LOCS[R.loc].boss&&R.mode==='story'&&!R.bossTime){R.bossTime=true;return R.next();}return End.show(true);}R.next();},
 draw(c){const R=Round,L=LOCS[R.loc];partyBG(c,this.win?['#7dffb2','#22c3a6']:['#ff9b9b','#8a1c3c']);
  person(c,W/2,H-20,1.7,Object.assign({},CHARS.hero,{sad:!this.win,la:this.win?2.8+Math.sin(T*14)*.3:.2,ra:this.win?-2.8-Math.sin(T*14)*.3:-.2,bob:this.win?-Math.abs(Math.sin(T*10))*30:0}));
  txt(c,this.word+'!',W/2,H*.22,110,this.win?'#ffd54f':'#fff');hud(c);}};
const End={show(win){this.win=win;const R=Round;if(R.mode==='story'&&win){SAVE.best['loc'+R.loc]=1;if(SAVE.unlocked<=R.loc+1&&R.loc+1<LOCS.length)SAVE.unlocked=R.loc+2;save();}
  if(R.mode==='challenge'){const k=R.only.id;if((SAVE.best[k]||0)<R.score){SAVE.best[k]=R.score;save();}}go(this);win?SFX.win():SFX.lose();if(win)burst(W/2,H*.3,120,PARTY,900);},
 btns(){return[{id:'again',l:'PLAY AGAIN',x:W/2-440,y:H-170,w:400,h:100},{id:'map',l:'MENU',x:W/2+40,y:H-170,w:400,h:100,c:['#9fd7ff','#2a73ff']}];},
 draw(c){const R=Round;partyBG(c,this.win?['#ffd54f','#ff8a00']:['#5b2bc4','#1c1c2e']);
  txt(c,this.win?(R.mode==='story'?LOCS[R.loc].name+' COMPLETE!':'FINISHED!'):'GAME OVER',W/2,130,90,'#fff');txt(c,R.mode==='story'?('WINS: '+R.wins):('YOUR SCORE: '+R.score),W/2,250,56,'#ffd54f');
  if(R.mode==='challenge')txt(c,'BEST: '+(SAVE.best[R.only.id]||0),W/2,320,40,'#fff');if(this.win&&R.mode==='story')wrapText(c,LOCS[R.loc].outro||'',W/2,300,W*.7,32,'#fff');
  this.btns().forEach(b=>button(c,b,b.l,b.c));},
 down(p){for(const b of this.btns())if(inside(p,b)){SFX.tap();const R=Round;if(b.id==='again')R.mode==='story'?Round.start(R.loc,'story'):Round.start(R.loc,'challenge',R.only);else go(R.mode==='story'?MapS:Pick);}}};
// challenge pick
const Pick={sy:0,
 draw(c){partyBG(c,['#2a73ff','#8a4dff']);const cols=W>1350?4:3,bw=Math.min(340,(W-140-(cols-1)*20)/cols),bh=104,x0=W/2-(cols*bw+(cols-1)*20)/2;
  this.max=Math.max(0,140+Math.ceil(GAMES.length/cols)*(bh+20)-H+30);this.sy=clamp(this.sy,0,this.max);
  this.items=GAMES.map((g,i)=>({g,x:x0+(i%cols)*(bw+20),y:130+Math.floor(i/cols)*(bh+20)-this.sy,w:bw,h:bh}));
  c.save();c.beginPath();c.rect(0,110,W,H);c.clip();this.items.forEach(it=>{if(it.y>H||it.y<-bh)return;button(c,it,'',it.g.boss?['#ffb3b3','#ff6b6b']:['#ffffff','#e0e8ff']);txt(c,it.g.name,it.x+it.w/2,it.y+38,Math.min(28,bw/13),'#2b1631',null,false);txt(c,LOCS[it.g.loc].name+'  ★ '+(SAVE.best[it.g.id]||0),it.x+it.w/2,it.y+76,22,'#ff4f8b',null,false);});c.restore();

  c.fillStyle=lg(c,0,0,0,110,['#2a73ff','#4f5bff']);c.fillRect(0,0,W,110);txt(c,'CHALLENGE',W/2,55,54,'#ffd54f');backBtn(c);},
 down(p){this.dragY=p.y;this.moved=0;},move(p){if(ptr.down&&this.dragY!=null){const d=p.y-this.dragY;this.sy-=d;this.moved+=Math.abs(d);this.dragY=p.y;}},
 up(p){this.dragY=null;if(this.moved>15)return;if(backHit(p))return go(Menu);for(const it of this.items||[])if(p.y>110&&inside(p,it)){SFX.tap();Round.start(it.g.loc,'challenge',it.g);}}};
// Android back
window.onBack=function(){if(scene===Menu||scene===Title)return false;if(scene===UpdateS){if(UPD.state!=='down')go(UPD.back||Menu);return true;}if(scene===Play||scene===Intro||scene===Result||scene===Banner)go(Round.mode==='story'?MapS:Pick);else go(Menu);return true;};
go(Title);
