// ===== BEACH / CLIFF / CLUB / ARENA micro-games =====
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function dragX(g,p,m){g.px=clamp(p.x,m||80,W-(m||80));}
GAMES.push(
// ---------------- BEACH (1) ----------------
{id:'beads',name:'CATCHING BEADS',verb:'CATCH!',hint:'DRAG TO CATCH THE NECKLACES',loc:1,dur:5.5,
 init(g){g.px=W/2;g.items=[];g.left=3;g.got=0;g.spawn=.2;},
 update(g,dt){if(g.done)return;g.spawn-=dt;if(g.spawn<=0&&g.left>0){g.left--;g.spawn=(1+Math.random()*.5)/g.sp;const fromL=Math.random()<.5;g.items.push({x:fromL?W*.12:W*.88,y:H*.32,vx:(fromL?1:-1)*(150+Math.random()*260)*g.sp,vy:-380,r:0});}
  for(const n of g.items){if(n.gone)continue;n.vy+=620*g.sp*dt;n.x+=n.vx*dt;n.y+=n.vy*dt;n.r+=dt*5;if(n.x<40||n.x>W-40)n.vx*=-1;
   if(n.vy>0&&Math.abs(n.y-(H-300))<40&&Math.abs(n.x-g.px)<80){n.gone=1;g.got++;SFX.good();burst(n.x,n.y,12,PARTY);if(g.got>=3)end(g,true);}if(n.y>H-40){n.gone=1;end(g,false);}}},
 draw(g,c){beachBG(c,g.t,{sandY:H*.7});umbrella(c,W*.08,H-60,1,'#ff4f8b');
  person(c,W*.12,H*.62,.8,Object.assign({},CHARS.angelina,{ra:-2.4}));person(c,W*.88,H*.62,.8,Object.assign({},CHARS.dick,{flip:true,ra:-2.4}));
  person(c,g.px,H-40,1.15,Object.assign({},CHARS.hero,{la:-2.7,ra:2.7,happy:g.got>0}));for(let i=0;i<g.got;i++)necklace(c,g.px,H-250+i*6,34,0);
  for(const n of g.items)if(!n.gone)necklace(c,n.x,n.y,30,n.r);txt(c,g.got+' / 3',W-110,H-60,44,'#fff');},
 down(g,p){dragX(g,p);},move(g,p){dragX(g,p);}},
{id:'shower',name:'BEACH SHOWER',verb:'HOSE DOWN!',hint:'DRAG THE WATER ONTO THE SANDY PEOPLE',loc:1,dur:5.5,
 init(g){const n=3;g.ppl=[];const ks=['angelina','dick','helen'];for(let i=0;i<n;i++)g.ppl.push({x:W*(.35+i*.22),dirt:1,k:ks[i]});g.aim=null;},
 update(g,dt){if(g.done)return;if(g.aim)for(const p of g.ppl){if(Math.abs(g.aim.x-p.x)<90&&g.aim.y>H-420&&p.dirt>0){p.dirt=Math.max(0,p.dirt-dt*1.6/Math.sqrt(g.sp));if(p.dirt===0){SFX.good();burst(p.x,H-250,14,['#bfefff','#fff']);}}}
  if(g.ppl.every(p=>p.dirt===0))end(g,true);},
 draw(g,c){beachBG(c,g.t,{sandY:H*.62});
  // shower post
  const sx=W*.1,sy=H-40;c.fillStyle=lg(c,sx-10,0,sx+10,0,['#d0d8e4','#8a96a8']);rr(c,sx-10,H*.3,20,H*.7,8);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();
  for(const p of g.ppl){person(c,p.x,sy,1,Object.assign({},CHARS[p.k],{sad:p.dirt>0,happy:p.dirt===0}));if(p.dirt>0){c.save();c.globalAlpha=p.dirt*.85;c.fillStyle='#c79a5a';for(let i=0;i<14;i++){const yy=sy-30-((i*37)%200),xx=p.x-30+((i*23)%60);c.beginPath();c.arc(xx,yy,10+(i%3)*4,0,TAU);c.fill();}c.restore();}
   c.fillStyle='rgba(0,0,0,.35)';rr(c,p.x-50,sy-260,100,12,6);c.fill();c.fillStyle='#2ff5ff';rr(c,p.x-50,sy-260,100*(1-p.dirt),12,6);c.fill();}
  if(g.aim){c.save();c.strokeStyle='rgba(180,240,255,.85)';c.lineWidth=18;c.lineCap='round';c.setLineDash([24,14]);c.lineDashOffset=-g.t*300;c.beginPath();c.moveTo(sx+10,H*.3+10);c.quadraticCurveTo((sx+g.aim.x)/2,H*.15,g.aim.x,g.aim.y);c.stroke();c.restore();for(let i=0;i<3;i++)ellipse(c,g.aim.x+(Math.random()-.5)*60,g.aim.y+(Math.random()-.5)*40,8,8,'rgba(210,250,255,.9)');}
  c.fillStyle='#8a96a8';rr(c,sx-10,H*.3-10,70,22,8);c.fill();c.stroke();},
 down(g,p){g.aim=p;},move(g,p){if(ptr.down)g.aim=p;},up(g){g.aim=null;}},
{id:'tug',name:'TUG OF WAR',verb:'PULL!',hint:'TAP AS FAST AS YOU CAN!',loc:1,dur:5,
 init(g){g.pos=0;g.pull=0;},
 update(g,dt){if(g.done)return;g.pos+=(.17*g.sp-g.pull)*dt;g.pull*=Math.pow(.02,dt);if(g.pos<=-1)end(g,true);if(g.pos>=1)end(g,false);},
 timeout(g){end(g,g.pos<0);},
 draw(g,c){beachBG(c,g.t,{sandY:H*.55});const off=g.pos*W*.25,y=H-120;
  c.fillStyle='rgba(255,255,255,.7)';c.fillRect(W/2-4,H*.6,8,H*.4);
  c.strokeStyle='#c99b54';c.lineWidth=14;c.beginPath();c.moveTo(W*.12+off,y-150);c.lineTo(W*.88+off,y-150);c.stroke();c.strokeStyle='rgba(120,80,30,.6)';c.lineWidth=3;for(let x=W*.12;x<W*.88;x+=22){c.beginPath();c.moveTo(x+off,y-157);c.lineTo(x+off+10,y-143);c.stroke();}
  ellipse(c,W/2+off,y-150,16,22,'#ff2f5a',OUT,4);
  const lean=-.4;person(c,W*.2+off,y,1.1,Object.assign({},CHARS.hero,{la:-1.6,ra:-1.3,ll:.35,rl:-.1,happy:g.pos<0}));person(c,W*.32+off,y,1.05,Object.assign({},CHARS.angelina,{la:-1.6,ra:-1.3,ll:.35,rl:-.1}));
  person(c,W*.8+off,y,1.1,Object.assign({},CHARS.dick,{flip:true,la:-1.6,ra:-1.3,ll:.35,rl:-.1}));person(c,W*.68+off,y,1.05,Object.assign({},CHARS.lucy,{flip:true,la:-1.6,ra:-1.3}));
  txt(c,'أنت',W*.2+off,y-300,34,'#ffd54f');txt(c,'هو',W*.8+off,y-300,34,'#ff4f4f');},
 down(g){if(g.done)return;g.pull=Math.min(g.pull+.5,2.4);SFX.tap();}},
{id:'shark',name:'SHARK',verb:'SWIM!',hint:'TAP FAST TO SWIM TO THE BEACH',loc:1,dur:5.5,
 init(g){g.x=W*.55;g.v=0;g.sx=W+120;g.shore=W*.16;},
 update(g,dt){if(g.done)return;g.v*=Math.pow(.15,dt);g.x-=g.v*dt;g.sx-=(165+60*g.sp)*dt*g.sp*.8;if(g.x<=g.shore){end(g,true);}if(g.sx-g.x<60){end(g,false);burst(g.x,H*.62,30,['#fff','#2ff5ff','#ff4f4f']);}},
 draw(g,c){sky(c,W,H*.5,'#1fb0f0','#bff0ff');sun(c,W*.7,90,44);sea(c,W,H*.45,H,g.t);
  c.fillStyle=lg(c,0,0,g.shore,0,['#ffe2a3','#f7c878']);c.beginPath();c.moveTo(0,H*.4);c.lineTo(g.shore-40,H*.4);c.quadraticCurveTo(g.shore+40,H*.7,g.shore-20,H);c.lineTo(0,H);c.fill();palm(c,g.shore*.4,H*.48,.6,g.t);
  // swimmer
  const y=H*.62+Math.sin(g.t*8)*6;c.save();c.translate(g.x,y);ellipse(c,0,20,90,20,'rgba(255,255,255,.4)');c.rotate(-.1);
  c.fillStyle=CHARS.hero.top;rr(c,-40,-16,90,30,14);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();ellipse(c,-56,-6,26,26,SKIN[0],OUT,4);c.fillStyle='#3b2314';c.beginPath();c.arc(-56,-10,26,Math.PI*.9,Math.PI*2.1);c.fill();
  c.strokeStyle=SKIN[0];c.lineWidth=14;c.lineCap='round';const a=g.t*14;c.beginPath();c.moveTo(-30,-10);c.lineTo(-30-Math.cos(a)*60,-10-Math.abs(Math.sin(a))*60);c.stroke();c.restore();
  // shark fin + body shadow
  c.save();c.translate(g.sx,H*.6+Math.sin(g.t*5)*4);ellipse(c,40,40,120,26,'rgba(30,60,90,.45)');c.fillStyle=lg(c,0,-90,0,0,['#7f93a8','#4f6378']);c.beginPath();c.moveTo(-10,10);c.quadraticCurveTo(20,-90,60,-96);c.quadraticCurveTo(40,-50,70,10);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=5;c.stroke();c.restore();
  const d=clamp((g.sx-g.x)/W,0,1);c.fillStyle='rgba(0,0,0,.3)';rr(c,W/2-200,40,400,20,10);c.fill();c.fillStyle=d<.2?'#ff4f4f':'#7dffb2';rr(c,W/2-200,40,400*d,20,10);c.fill();txt(c,'خطر',W/2,80,22,'#fff');},
 down(g){if(g.done)return;g.v+=170;SFX.tap();}},
{id:'ball',name:'BEACH BALL',verb:'MOVE!',hint:'TAP THE BALL TO KEEP IT UP',loc:1,dur:5,winOnTimeout:true,
 init(g){g.x=W/2;g.y=H*.3;g.vx=(Math.random()-.5)*200;g.vy=0;g.r=0;g.wind=(Math.random()-.5)*120;},
 update(g,dt){if(g.done)return;g.vy+=900*g.sp*.75*dt;g.vx+=g.wind*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;g.r+=g.vx*dt*.01;if(g.x<60||g.x>W-60){g.vx*=-1;g.x=clamp(g.x,60,W-60);}if(g.y<70){g.vy=Math.abs(g.vy);}
  if(g.y>H-120){g.y=H-120;end(g,false);}},
 draw(g,c){beachBG(c,g.t,{sandY:H*.66});umbrella(c,W*.85,H-70,1.1,'#2a73ff');towel(c,W*.08,H-90,190,'#ff4f8b');
  shadow(c,g.x,H-80,60*(1-(H-g.y)/H*.6),.25);c.save();c.translate(g.x,g.y);c.rotate(g.r);const cols=['#ff4f4f','#fff','#2a73ff','#fff','#ffd54f','#fff'];for(let i=0;i<6;i++){c.fillStyle=cols[i];c.beginPath();c.moveTo(0,0);c.arc(0,0,58,i*TAU/6,(i+1)*TAU/6);c.fill();}
  c.beginPath();c.arc(0,0,58,0,TAU);c.strokeStyle=OUT;c.lineWidth=5;c.stroke();ellipse(c,-18,-22,14,9,'rgba(255,255,255,.7)');c.restore();},
 down(g,p){if(g.done)return;if(Math.hypot(p.x-g.x,p.y-g.y)<110){g.vy=-(620+Math.random()*80);g.vx=(g.x-p.x)*6+(Math.random()-.5)*120;SFX.tap();burst(g.x,g.y+50,6,['#fff']);}}},
// ---------------- CLIFF (2) ----------------
{id:'dive',name:'CLIFF DIVING',verb:'DIVE!',hint:'TAP WHEN THE RING IS UNDER YOU',loc:2,dur:5,
 init(g){g.phase=0;g.rx=W*.6;g.ph=Math.random()*6;g.jt=0;g.land=W*.62;},
 update(g,dt){if(g.phase===0){g.ph+=dt*1.5*g.sp;g.rx=W*.62+Math.sin(g.ph)*W*.22;}
  if(g.phase===1){g.jt+=dt;if(g.jt>=1.0&&!g.done){g.phase=2;SFX.boom();burst(g.land,H*.7,40,['#fff','#bfefff','#2ff5ff'],600);end(g,Math.abs(g.rx-g.land)<85);}}},
 draw(g,c){const cx=W*.3;cliffBG(c,g.t,cx);
  ellipse(c,g.rx,H*.72,95,22,null,'#ff4f8b',9);ellipse(c,g.rx,H*.72,95,22,null,'#fff',3);
  const sx=cx-30,sy=H*.24;let x=sx,y=sy,rot=0;if(g.phase>=1){const k=Math.min(1,g.jt/1.0);x=sx+(g.land-sx)*k;y=sy-150*Math.sin(k*Math.PI)*.6+(H*.72-sy)*k*k;rot=k*Math.PI*1.1;}
  if(g.phase<2){c.save();c.translate(x,y);c.rotate(rot);person(c,0,0,.8,Object.assign({},CHARS.hero,{la:-2.9,ra:2.9}));c.restore();}
  person(c,cx*.35,H*.24,.7,Object.assign({},CHARS.dick,{ra:-2.5}));},
 down(g){if(g.phase===0){g.phase=1;SFX.whoosh();}}},
{id:'hurdles',name:'JUMPING HURDLES',verb:'JUMP!',hint:'TAP TO JUMP OVER THE HURDLES',loc:2,dur:5.5,
 init(g){g.y=0;g.vy=0;g.hs=[];for(let i=0;i<3;i++)g.hs.push(W*.7+i*(430+Math.random()*120));g.scroll=0;g.passed=0;},
 update(g,dt){if(g.done)return;const sp=520*g.sp;g.scroll+=sp*dt;for(let i=0;i<g.hs.length;i++)g.hs[i]-=sp*dt;g.vy+=2600*dt;g.y=Math.min(0,g.y+g.vy*dt);if(g.y===0)g.vy=0;
  const hx=W*.22;for(const h of g.hs){if(h>hx-30&&h<hx+30&&g.y>-70){end(g,false);}}if(g.hs.every(h=>h<hx-60))end(g,true);},
 draw(g,c){sky(c,W,H,'#4cc6ff','#e1f8ff');sun(c,W*.8,100,44);cloud(c,W*.3-(g.scroll*.1)%W,120,1);sea(c,W,H*.5,H*.66,g.t);
  c.fillStyle=lg(c,0,H*.66,0,H,['#ff8e5a','#e0643a']);c.fillRect(0,H*.66,W,H);c.fillStyle='#fff';for(let k=0;k<3;k++)c.fillRect(0,H*.74+k*70,W,5);
  for(let x=-(g.scroll%160);x<W;x+=160){c.fillStyle='rgba(255,255,255,.25)';c.fillRect(x,H*.95,80,8);}
  const gy=H*.88;for(const h of g.hs){c.fillStyle='#fff';c.fillRect(h-30,gy-90,8,90);c.fillRect(h+22,gy-90,8,90);c.fillStyle='#ff4f4f';rr(c,h-38,gy-100,76,22,6);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();}
  const run=g.y===0?Math.sin(g.t*18):0;person(c,W*.22,gy+g.y,.9,Object.assign({},CHARS.hero,{ll:run*.6,rl:-run*.6,la:-run*.8,ra:run*.8,happy:true}));},
 down(g){if(g.y===0&&!g.done){g.vy=-1050;SFX.whoosh();}}},
{id:'pool',name:'POOL JUMPING',verb:'JUMP!',hint:'TAP TO HOP FROM FLOAT TO FLOAT',loc:2,dur:6,
 init(g){g.fl=[];for(let i=0;i<5;i++)g.fl.push({x:W*.3+i*260,c:['#ff4f8b','#ffd54f','#22c3a6','#8a4dff','#ff8a00'][i]});g.on=-1;g.hx=W*.15;g.jumps=0;g.jt=-1;g.v=(110+40*g.sp)*g.sp*.8;},
 update(g,dt){if(g.done)return;for(const f of g.fl)f.x-=g.v*dt;if(g.on>=0&&g.jt<0)g.hx=g.fl[g.on].x;
  if(g.jt>=0){g.jt+=dt;g.hx=g.fromX+(g.toX-g.fromX)*Math.min(1,g.jt/.4);if(g.jt>=.4){g.jt=-1;const f=g.fl.find(f=>Math.abs(f.x-g.hx)<95);if(!f){SFX.boom();burst(g.hx,H*.68,30,['#fff','#bfefff']);end(g,false);return;}g.on=g.fl.indexOf(f);g.jumps++;SFX.good();if(g.jumps>=3)end(g,true);}}
  if(g.on>=0&&g.hx<40){end(g,false);}},
 draw(g,c){sky(c,W,H*.3,'#4cc6ff','#e1f8ff');c.fillStyle='#e9f2f7';c.fillRect(0,H*.25,W,H*.12);for(let x=0;x<W;x+=60){c.fillStyle='#cfe0ea';c.fillRect(x,H*.25,2,H*.12);}
  c.fillStyle=lg(c,0,H*.37,0,H,['#4fd6f0','#1aa3d6','#0f86c2']);c.fillRect(0,H*.37,W,H);c.save();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=3;for(let i=0;i<10;i++){c.beginPath();for(let x=0;x<W;x+=30)c.lineTo(x,H*.45+i*40+Math.sin(x*.03+g.t*2+i)*8);c.stroke();}c.restore();
  c.fillStyle='#f0f0f0';c.fillRect(0,H*.37,W*.2,24);
  for(const f of g.fl){const y=H*.68+Math.sin(g.t*3+f.x*.01)*5;ellipse(c,f.x,y+8,95,26,'rgba(0,0,0,.18)');c.lineWidth=0;ellipse(c,f.x,y,92,30,f.c,OUT,5);ellipse(c,f.x,y,44,12,'#2bbbe0',OUT,4);c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(f.x-40,y-12,20,6,-.3,0,TAU);c.fill();}
  let hy=g.on<0&&g.jt<0?H*.37+4:H*.68-8;if(g.jt>=0){const k=Math.min(1,g.jt/.4);hy=(g.on<0?H*.37:H*.68-8)*(1-k)+(H*.68-8)*k-Math.sin(k*Math.PI)*140;}
  person(c,g.hx,hy,.75,Object.assign({},CHARS.hero,{la:g.jt>=0?-2.8:.3,ra:g.jt>=0?2.8:-.3}));txt(c,g.jumps+' / 3',W-110,112,40,'#fff');},
 down(g){if(g.done||g.jt>=0)return;g.jt=0;g.fromX=g.hx;g.toX=g.hx+230;SFX.whoosh();}},
{id:'climb',name:'BOSS: CLIFF CLIMB',verb:'CLIMB!',hint:'TAP LEFT AND RIGHT, ONE AFTER THE OTHER',loc:2,dur:8,boss:true,
 init(g){g.me=0;g.him=0;g.last=null;g.slip=0;},
 update(g,dt){if(g.done)return;g.him+=dt*.135*g.sp;if(g.slip>0)g.slip-=dt;if(g.me>=1)end(g,true);else if(g.him>=1)end(g,false);},
 draw(g,c){sky(c,W,H,'#ff9d6c','#ffe3a8');sun(c,W*.85,100,50);
  const top=330,bot=H-10;const wall=(x0,x1)=>{const xm=(x0+x1)/2;c.strokeStyle='#f2e1b8';c.lineWidth=6;c.beginPath();c.moveTo(xm,0);c.lineTo(xm,H);c.stroke();c.strokeStyle='rgba(120,80,40,.6)';c.lineWidth=2;for(let y=(g.t*0)%30;y<H;y+=30){c.beginPath();c.moveTo(xm-3,y);c.lineTo(xm+3,y+12);c.stroke();}
   for(let i=0;i<10;i++){const hy=top+((i*137)%(bot-top)),hx=xm+((i%2)?40:-40);ellipse(c,hx,hy,14,10,['#ff5a5a','#ffd54f','#2ff5ff','#7dffb2'][i%4],OUT,3);}};
  c.fillStyle='rgba(20,10,30,.25)';c.fillRect(0,0,W,H);wall(W*.18,W*.48);wall(W*.52,W*.82);c.fillStyle='rgba(255,255,255,.85)';rr(c,W*.2,top-40,W*.6,14,7);c.fill();txt(c,'القمة',W/2,40,40,'#ffd54f');
  const yMe=bot-(bot-top)*g.me,yHim=bot-(bot-top)*g.him,cl=Math.sin(g.t*10);
  person(c,W*.33,yMe,.85,Object.assign({},CHARS.hero,{la:-2.8+(g.last==='L'?.4:0),ra:2.8-(g.last==='R'?.4:0),ll:.3,rl:-.3,sad:g.slip>0}));
  person(c,W*.67,yHim,.85,Object.assign({},CHARS.dick,{la:-2.8+cl*.3,ra:2.8-cl*.3}));txt(c,'أنت',W*.33,yMe-210,30,'#ffd54f');txt(c,'ديك',W*.67,yHim-210,30,'#ff4f4f');
  c.save();c.globalAlpha=.35;txt(c,'◀ يسار',W*.08,H/2,56,'#fff');txt(c,'يمين ▶',W*.92,H/2,56,'#fff');c.restore();},
 down(g,p){if(g.done||g.slip>0)return;const s=p.x<W/2?'L':'R';if(s===g.last){g.slip=.35;g.me=Math.max(0,g.me-.03);SFX.bad();return;}g.last=s;g.me+=.05;SFX.tap();}},
// ---------------- CLUB (3) ----------------
{id:'fireworks',name:'FIREWORKS',verb:'EXPLODE!',hint:'TAP THE ROCKETS AT THE TOP',loc:3,dur:6,
 init(g){g.rk=[];g.left=3;g.got=0;g.spawn=.1;},
 update(g,dt){if(g.done)return;g.spawn-=dt;if(g.spawn<=0&&g.left>0){g.left--;g.spawn=(.9+Math.random()*.4)/g.sp;g.rk.push({x:W*(.2+Math.random()*.6),y:H,vy:-(820+Math.random()*120)*Math.sqrt(g.sp),c:PARTY[Math.floor(Math.random()*6)]});}
  for(const r of g.rk){if(r.gone)continue;r.vy+=520*g.sp*dt;r.y+=r.vy*dt;if(r.vy>0&&r.y>H+40){r.gone=1;end(g,false);}}},
 draw(g,c){c.fillStyle=lg(c,0,0,0,H,['#0a0630','#2b0b4a','#5b1f5a']);c.fillRect(0,0,W,H);for(let i=0;i<60;i++){c.fillStyle=`rgba(255,255,255,${.3+.5*Math.abs(Math.sin(g.t+i))})`;c.fillRect((i*137)%W,(i*71)%(H*.6),3,3);}
  c.fillStyle='#08020f';c.beginPath();c.moveTo(0,H);for(let x=0;x<=W;x+=60)c.lineTo(x,H*.86-((x*7)%40));c.lineTo(W,H);c.fill();
  for(const r of g.rk){if(r.gone)continue;c.save();c.translate(r.x,r.y);c.fillStyle=r.c;rr(c,-9,-34,18,44,6);c.fill();c.strokeStyle=OUT;c.lineWidth=3;c.stroke();c.fillStyle='#fff';c.beginPath();c.moveTo(-10,-34);c.lineTo(0,-52);c.lineTo(10,-34);c.fill();
   for(let i=0;i<5;i++)ellipse(c,(Math.random()-.5)*10,16+i*10+Math.random()*6,7-i,7-i,i<2?'#fff3a0':'#ff8a00');c.restore();}
  txt(c,g.got+' / 3',W-110,112,40,'#fff');},
 down(g,p){if(g.done)return;for(const r of g.rk){if(r.gone)continue;if(Math.hypot(p.x-r.x,p.y-r.y)<110){r.gone=1;if(r.y<H*.5){g.got++;SFX.boom();for(let k=0;k<3;k++)burst(r.x,r.y,40,[r.c,'#fff','#ffd54f'],650);if(g.got>=3)end(g,true);}else{SFX.bad();end(g,false);}return;}}}},
{id:'glow',name:'GLOW STICKS',verb:'COLLECT!',hint:'TAP ALL THE GLOW STICKS',loc:3,dur:5,
 init(g){g.st=[];const n=5+Math.floor((g.sp-1)*5);for(let i=0;i<n;i++)g.st.push({x:W*(.1+Math.random()*.8),y:H*(.25+Math.random()*.6),a:Math.random()*3,c:['#7dff4f','#ff2fa0','#2ff5ff','#ffe02f'][i%4]});},
 update(g){if(!g.done&&g.st.every(s=>s.gone))end(g,true);},
 draw(g,c){clubBG(c,g.t);for(const s of g.st){if(s.gone)continue;c.save();c.translate(s.x,s.y+Math.sin(g.t*4+s.a)*6);c.rotate(s.a);c.shadowColor=s.c;c.shadowBlur=30;c.fillStyle=s.c;rr(c,-50,-9,100,18,9);c.fill();c.shadowBlur=0;c.fillStyle='rgba(255,255,255,.7)';rr(c,-44,-5,60,5,3);c.fill();c.restore();}
  txt(c,g.st.filter(s=>s.gone).length+' / '+g.st.length,W-110,112,40,'#fff');},
 down(g,p){if(g.done)return;for(const s of g.st)if(!s.gone&&Math.hypot(p.x-s.x,p.y-s.y)<80){s.gone=1;SFX.good();burst(s.x,s.y,14,[s.c,'#fff']);return;}}},
{id:'crowd',name:'CROWD SURFING',verb:'CATCH!',hint:'DRAG THE CROWD UNDER HIM',loc:3,dur:6,
 init(g){g.px=W/2;g.x=W*.3;g.y=H*.2;g.vx=220*g.sp;g.vy=0;g.got=0;},
 update(g,dt){if(g.done)return;g.vy+=900*g.sp*.7*dt;g.x+=g.vx*dt;g.y+=g.vy*dt;if(g.x<80||g.x>W-80){g.vx*=-1;g.x=clamp(g.x,80,W-80);}
  if(g.vy>0&&g.y>H*.6&&g.y<H*.6+50&&Math.abs(g.x-g.px)<150){g.vy=-(780+Math.random()*120);g.vx=(Math.random()<.5?-1:1)*(160+Math.random()*200)*g.sp;g.got++;SFX.good();burst(g.x,g.y,10,PARTY);if(g.got>=3)end(g,true);}
  if(g.y>H-40)end(g,false);},
 draw(g,c){clubBG(c,g.t);c.save();c.fillStyle='rgba(255,255,255,.12)';rr(c,g.px-170,H*.62,340,40,20);c.fill();c.restore();
  for(let i=-3;i<=3;i++){const hx=g.px+i*48,hy=H*.66+Math.sin(g.t*10+i)*8;c.strokeStyle=SKIN[(i+3)%4];c.lineWidth=16;c.lineCap='round';c.beginPath();c.moveTo(hx,H*.8);c.lineTo(hx,hy);c.stroke();ellipse(c,hx,hy,11,11,SKIN[(i+3)%4],OUT,3);}
  c.save();c.translate(g.x,g.y);c.rotate(Math.PI/2+Math.sin(g.t*4)*.2);person(c,90,0,.75,Object.assign({},CHARS.hero,{la:-2.8,ra:2.8,happy:true}));c.restore();txt(c,g.got+' / 3',W-110,112,40,'#fff');},
 down(g,p){g.px=clamp(p.x,170,W-170);},move(g,p){g.px=clamp(p.x,170,W-170);}},
{id:'bouncer',name:'BOUNCER',verb:'JUMP!',hint:'TAP TO JUMP OVER THE ROPE',loc:3,dur:6,
 init(g){g.y=0;g.vy=0;g.a=-2.6;g.av=2.4*g.sp;g.count=0;g.near=false;},
 update(g,dt){if(g.done)return;g.vy+=2600*dt;g.y=Math.min(0,g.y+g.vy*dt);if(g.y===0)g.vy=0;g.a+=g.av*dt;const ph=(g.a%TAU+TAU)%TAU;const low=Math.abs(ph-Math.PI*.5)<.22;
  if(low&&!g.near){g.near=true;if(g.y>-50){end(g,false);}else{g.count++;SFX.good();if(g.count>=3)end(g,true);}}if(!low)g.near=false;},
 draw(g,c){clubBG(c,g.t);const bx=W*.72,gy=H-40;person(c,bx+150,gy,1.35,Object.assign({},CHARS.chuck,{flip:true,ra:-1.2+Math.sin(g.a)*.8}));
  const cx=W*.5,cy=gy-150,R=260;const ph=g.a;const ry=cy+Math.sin(ph)*130,depth=Math.cos(ph);
  c.strokeStyle='#e01b4f';c.lineWidth=12;c.lineCap='round';c.beginPath();c.moveTo(cx-R,gy-130);c.quadraticCurveTo(cx,ry+130,cx+R,gy-130);if(depth<0)c.stroke();
  person(c,cx,gy+g.y,1,Object.assign({},CHARS.hero,{la:g.y<0?-2.6:.3,ra:g.y<0?2.6:-.3,happy:g.y<0}));if(depth>=0)c.stroke();
  c.fillStyle='#d4af37';c.fillRect(cx-R-12,gy-200,24,200);c.fillRect(cx+R-12,gy-200,24,200);txt(c,g.count+' / 3',W-110,112,40,'#fff');},
 down(g){if(g.y===0&&!g.done){g.vy=-1150;SFX.whoosh();}}},
{id:'drinks',name:'CATCHING DRINKS',verb:'CATCH!',hint:'TAP WHEN THE GLASS REACHES YOUR HAND',loc:3,dur:6,
 init(g){g.gl=[];g.left=3;g.spawn=.3;g.got=0;g.hand=W*.16;},
 update(g,dt){if(g.done)return;g.spawn-=dt;if(g.spawn<=0&&g.left>0){g.left--;g.spawn=(1.1+Math.random()*.5)/g.sp;g.gl.push({x:W+60,v:(520+Math.random()*200)*g.sp,c:['#ff2fa0','#2ff5ff','#ffe02f'][g.left%3]});}
  for(const q of g.gl){if(q.gone)continue;q.x-=q.v*dt;if(q.x<20){q.gone=1;SFX.boom();burst(40,H*.52,16,['#fff','#cfe8ff']);end(g,false);}}},
 draw(g,c){clubBG(c,g.t);const by=H*.55;c.fillStyle=lg(c,0,by,0,by+30,['#c9a46a','#8a6a3a']);rr(c,-20,by,W+40,30,8);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();c.fillStyle=lg(c,0,by+30,0,H,['#3a1f4f','#1a0a2a']);c.fillRect(0,by+30,W,H);
  person(c,W*.85,by+10,1,Object.assign({},CHARS.lucy,{flip:true,ra:-1.5}));
  ellipse(c,g.hand,by-10,70,18,'rgba(125,255,178,.35)');hand(c,g.hand,by+40,false);
  for(const q of g.gl){if(q.gone&&!q.caught)continue;const x=q.caught?g.hand:q.x;c.save();c.translate(x,by-6);c.fillStyle='rgba(220,240,255,.6)';c.strokeStyle=OUT;c.lineWidth=3;c.beginPath();c.moveTo(-22,-80);c.lineTo(22,-80);c.lineTo(16,0);c.lineTo(-16,0);c.closePath();c.fill();c.stroke();c.fillStyle=q.c;c.beginPath();c.moveTo(-19,-56);c.lineTo(19,-56);c.lineTo(15,-4);c.lineTo(-15,-4);c.fill();ellipse(c,8,-90,7,7,'#ff4f4f');c.restore();if(q.caught)break;}
  txt(c,g.got+' / 3',W-110,112,40,'#fff');},
 down(g){if(g.done)return;const q=g.gl.find(q=>!q.gone);if(!q){return;}if(Math.abs(q.x-g.hand)<75){q.gone=1;g.got++;SFX.good();burst(g.hand,H*.45,10,PARTY);if(g.got>=3)end(g,true);}else{SFX.bad();end(g,false);}}},
{id:'pour',name:'POURING DRINKS',verb:'POUR!',hint:'HOLD TO POUR, LET GO AT THE LINE',loc:3,dur:6,
 init(g){g.f=0;g.lo=.62+Math.random()*.15;g.hi=g.lo+.1;g.pour=false;g.rel=0;},
 update(g,dt){if(g.done)return;if(g.pour){g.f+=dt*.42*g.sp;if(g.f>1){g.f=1;end(g,false);burst(W/2,H*.4,20,['#ffb03b','#fff']);}}else if(g.f>=g.lo&&g.f<=g.hi){g.rel+=dt;if(g.rel>.5)end(g,true);}},
 timeout(g){end(g,g.f>=g.lo&&g.f<=g.hi);},
 draw(g,c){clubBG(c,g.t);const gx=W/2,gb=H-90,gh=320,gw=170;
  c.save();c.translate(gx+40,gb-gh-150);c.rotate(g.pour?2.2:1.2);c.fillStyle=lg(c,-30,0,30,0,['#2f7a3f','#4fbf63','#2f7a3f']);rr(c,-30,-40,60,140,18);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();c.fillRect(-12,-90,24,55);c.strokeRect(-12,-90,24,55);c.fillStyle='#ffd54f';c.fillRect(-28,10,56,40);c.restore();
  if(g.pour){c.strokeStyle='#ffb03b';c.lineWidth=12;c.beginPath();c.moveTo(gx-20,gb-gh-110);c.quadraticCurveTo(gx-10,gb-gh,gx,gb-gh*g.f);c.stroke();}
  c.save();c.beginPath();c.moveTo(gx-gw/2,gb-gh);c.lineTo(gx+gw/2,gb-gh);c.lineTo(gx+gw/2-18,gb);c.lineTo(gx-gw/2+18,gb);c.closePath();c.clip();c.fillStyle=lg(c,0,gb-gh*g.f,0,gb,['#ffd06b','#ff9f1c']);c.fillRect(gx-gw,gb-gh*g.f,gw*2,gh);c.fillStyle='#fffbe6';c.fillRect(gx-gw,gb-gh*g.f-12,gw*2,14);c.restore();
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=6;c.beginPath();c.moveTo(gx-gw/2,gb-gh);c.lineTo(gx-gw/2+18,gb);c.lineTo(gx+gw/2-18,gb);c.lineTo(gx+gw/2,gb-gh);c.stroke();
  c.fillStyle='rgba(125,255,178,.35)';c.fillRect(gx-gw/2-30,gb-gh*g.hi,gw+60,gh*(g.hi-g.lo));c.strokeStyle='#7dffb2';c.lineWidth=4;c.setLineDash([12,8]);c.strokeRect(gx-gw/2-30,gb-gh*g.hi,gw+60,gh*(g.hi-g.lo));c.setLineDash([]);
  person(c,W*.2,H-20,1.2,Object.assign({},CHARS.lucy,{ra:-2.4}));},
 down(g){if(!g.done){g.pour=true;g.rel=0;}},up(g){g.pour=false;}},
{id:'cans',name:'SMASHING CANS',verb:'SMASH CANS!',hint:'TAP THE CANS WHEN THEY POP UP',loc:3,dur:6,
 init(g){g.holes=[];for(let i=0;i<6;i++)g.holes.push({x:W*(.22+(i%3)*.28),y:H*(.48+Math.floor(i/3)*.3),up:0,t:0});g.got=0;g.need=5;g.spawn=.2;},
 update(g,dt){if(g.done)return;g.spawn-=dt;if(g.spawn<=0){g.spawn=.5/g.sp;const free=g.holes.filter(h=>h.up===0);if(free.length){const h=free[Math.floor(Math.random()*free.length)];h.up=1;h.t=1.1/g.sp;}}
  for(const h of g.holes){if(h.up===1){h.t-=dt;if(h.t<=0)h.up=0;}if(h.up===2){h.t-=dt;if(h.t<=0)h.up=0;}}if(g.got>=g.need)end(g,true);},
 draw(g,c){clubBG(c,g.t);for(const h of g.holes){ellipse(c,h.x,h.y,90,26,'#0b0414',OUT,4);c.save();c.beginPath();c.rect(h.x-100,h.y-220,200,220);c.clip();
   if(h.up===1){const k=Math.min(1,(1.1/g.sp-h.t)*8);const y=h.y-140*k+20;c.fillStyle=lg(c,h.x-36,0,h.x+36,0,['#b0b8c8','#f2f5fa','#9aa4b8']);rr(c,h.x-36,y,72,120,12);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();c.fillStyle='#ff2f5a';c.fillRect(h.x-36,y+30,72,50);txt(c,'عصير',h.x,y+56,24,'#fff',null,false);}
   if(h.up===2){c.fillStyle='#9aa4b8';c.beginPath();c.moveTo(h.x-40,h.y);c.lineTo(h.x-30,h.y-30);c.lineTo(h.x,h.y-20);c.lineTo(h.x+30,h.y-34);c.lineTo(h.x+40,h.y);c.fill();c.strokeStyle=OUT;c.stroke();}c.restore();}
  txt(c,g.got+' / '+g.need,W-110,112,40,'#fff');},
 down(g,p){if(g.done)return;for(const h of g.holes)if(h.up===1&&Math.abs(p.x-h.x)<90&&p.y<h.y+30&&p.y>h.y-200){h.up=2;h.t=.4;g.got++;SFX.boom();shake=.15;burst(h.x,h.y-80,14,['#ff2f5a','#fff','#9aa4b8']);return;}}},
// ---------------- ARENA (4) ----------------
{id:'push',name:'BOSS: PUSH HIM OUT',verb:'PUSH HIM OUT!',hint:'TAP AS FAST AS YOU CAN!',loc:4,dur:8,boss:true,
 init(g){g.pos=0;g.push=0;},
 update(g,dt){if(g.done)return;g.pos+=(g.push-.2*g.sp)*dt;g.push*=Math.pow(.03,dt);if(g.pos>=1)end(g,true);if(g.pos<=-1)end(g,false);},
 draw(g,c){clubBG(c,g.t);
  const cx=W/2+g.pos*W*.28,gy=H-60;c.fillStyle='#d4af37';rr(c,W*.08,gy-10,W*.84,20,10);c.fill();c.fillStyle='rgba(255,60,60,.6)';c.fillRect(W*.08,gy-14,20,28);c.fillRect(W*.92-20,gy-14,20,28);
  person(c,cx-70,gy,1.25,Object.assign({},CHARS.hero,{la:-1.4,ra:-1.6,ll:.4,rl:-.2,happy:g.pos>0}));person(c,cx+70,gy,1.3,Object.assign({},CHARS.chuck,{flip:true,la:-1.4,ra:-1.6,ll:.4,rl:-.2,sad:g.pos>0}));
  c.fillStyle='rgba(0,0,0,.4)';rr(c,W/2-260,40,520,26,13);c.fill();c.fillStyle='#7dffb2';rr(c,W/2-260,40,260+260*g.pos,26,13);c.fill();ellipse(c,W/2,53,6,20,'#fff');}
 ,down(g){if(g.done)return;g.push=Math.min(g.push+.55,3);SFX.tap();}}
);
