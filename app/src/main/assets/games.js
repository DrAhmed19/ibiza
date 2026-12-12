// ===== Micro-games (touch-native redesign of the original 2007 mini-games) =====
function end(g,win){if(g.done)return;g.done=win?'win':'lose';g.doneT=g.t;win?SFX.good():SFX.bad();if(!win)shake=.35;}
function hotelBG(c,inside){if(inside){c.fillStyle=lg(c,0,0,0,H,['#ffe6c7','#f5c99b']);c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.35)';for(let x=40;x<W;x+=140){c.fillRect(x,0,60,H*.62);}
 c.fillStyle=lg(c,0,H*.62,0,H,['#c98a52','#a8693a']);c.fillRect(0,H*.62,W,H*.38);return;}
 sky(c,W,H);sun(c,W*.82,120,50);cloud(c,W*.15,110,1.2);cloud(c,W*.55,70,.9,.8);}
const GAMES=[
// ---------------- HOTEL ----------------
{id:'parking',name:'PARKING',verb:'BRAKE!',hint:'TAP TO BRAKE',loc:0,dur:5,
 init(g){g.x=-260;g.v=(460+Math.random()*120)*g.sp;g.brake=false;g.zone=W*.62+Math.random()*W*.12;g.zw=150;g.wall=g.zone+g.zw+90;},
 update(g,dt){if(g.done&&g.done==='lose'&&g.crash)return;if(g.brake)g.v=Math.max(0,g.v-1150*g.sp*dt);g.x+=g.v*dt;const front=g.x+240;
  if(front>=g.wall){g.x=g.wall-240;g.v=0;g.crash=true;SFX.boom();burst(g.wall,H*.66,24,['#999','#555','#ffd54f']);end(g,false);}
  if(g.brake&&g.v===0&&!g.done){end(g,front>=g.zone&&front<=g.zone+g.zw);}},
 draw(g,c){hotelBG(c);const gy=H*.72;c.fillStyle=lg(c,0,gy,0,H,['#55606e','#3b4450']);c.fillRect(0,gy,W,H-gy);c.fillStyle='#d9d2c3';c.fillRect(0,gy-8,W,14);c.fillStyle='rgba(255,255,255,.7)';for(let x=0;x<W;x+=120)c.fillRect(x,gy+H*.17,60,8);
  // barrier at the end of the parking lane
  c.fillStyle=lg(c,g.wall,0,g.wall+60,0,['#e8e8e8','#b8b8b8']);rr(c,g.wall,gy-110,60,124,10);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();
  c.fillStyle='#ff3d3d';for(let i=0;i<3;i++){c.save();c.beginPath();c.rect(g.wall,gy-110,60,124);c.clip();c.translate(g.wall,gy-100+i*40);c.rotate(-.5);c.fillRect(-20,0,120,14);c.restore();}
  for(let x=g.wall+60;x<W;x+=46){c.fillStyle='#ff8a00';c.beginPath();c.moveTo(x+10,gy);c.lineTo(x+23,gy-50);c.lineTo(x+36,gy);c.fill();c.fillStyle='#fff';c.fillRect(x+17,gy-30,12,8);}
  // parking zone
  c.fillStyle=g.done==='win'?'rgba(80,255,140,.55)':'rgba(255,255,255,.35)';c.fillRect(g.zone,gy+4,g.zw,H-gy);c.fillStyle='#fff';c.fillRect(g.zone,gy+4,8,H-gy);c.fillRect(g.zone+g.zw-8,gy+4,8,H-gy);
  txt(c,'P',g.zone+g.zw/2,gy+70,64,'#2a73ff');
  car(c,g.x,gy+10,g.brake,g.crash,g.t);},
 down(g){if(!g.brake){g.brake=true;SFX.tap();}}},
{id:'checkin',name:'CHECK IN',verb:'CATCH!',hint:'TAP WHEN THE KEY IS IN YOUR HAND',loc:0,dur:4.5,
 init(g){g.kx=W+80;g.v=-(700+Math.random()*250)*g.sp;g.hand=W*.25;g.wait=.4+Math.random()*.8;},
 update(g,dt){if(g.done)return;g.wait-=dt;if(g.wait>0)return;g.kx+=g.v*dt;if(g.kx<-80)end(g,false);},
 draw(g,c){hotelBG(c,true);const dy=H*.5;
  person(c,W*.78,dy+40,1.25,Object.assign({},CHARS.helen,{ra:-1.2}));
  c.fillStyle=lg(c,0,dy,0,dy+40,['#ffffff','#e9e4dc']);rr(c,-20,dy,W+40,40,12);c.fill();c.lineWidth=3;c.strokeStyle='rgba(80,60,40,.5)';c.stroke();
  c.fillStyle=lg(c,0,dy+40,0,H,['#f4efe6','#d8cdbb','#b9a98f']);c.fillRect(0,dy+40,W,H);c.fillStyle='rgba(200,160,90,.35)';for(let x=40;x<W;x+=260)c.fillRect(x,dy+40,6,H);
  c.fillStyle='#c9a24a';rr(c,W/2-150,dy+90,300,64,14);c.fill();txt(c,'الاستقبال',W/2,dy+122,40,'#fff',null,'#7a5a1a',6);
  // hand catch zone
  const ok=Math.abs(g.kx-g.hand)<70;c.save();c.globalAlpha=.9;ellipse(c,g.hand,dy-6,80,30,ok?'rgba(80,255,140,.5)':'rgba(255,255,255,.4)');c.restore();
  hand(c,g.hand,dy+20,g.done==='win');
  if(!(g.done==='win')){key(c,g.kx,dy-10,g.t);}else key(c,g.hand,dy-24,0);},
 down(g){if(g.done)return;SFX.tap();end(g,Math.abs(g.kx-g.hand)<70);}},
{id:'mp3',name:'MP3 PLAYER',verb:'CATCH!',hint:'DRAG TO CATCH IT',loc:0,dur:5,
 init(g){g.px=W/2;g.ox=W*(.15+Math.random()*.7);g.oy=-60;g.vx=(Math.random()<.5?-1:1)*(80+Math.random()*120)*g.sp;g.vy=0;g.delay=.6;},
 update(g,dt){if(g.done)return;g.delay-=dt;if(g.delay>0)return;g.vy+=520*g.sp*dt;g.oy+=g.vy*dt;g.ox+=g.vx*dt;if(g.ox<60||g.ox>W-60)g.vx*=-1;
  const cy=H-230;if(g.oy>=cy&&g.oy<cy+40&&Math.abs(g.ox-g.px)<85){end(g,true);burst(g.ox,g.oy,20,PARTY);}if(g.oy>H-60){end(g,false);burst(g.ox,H-60,14,['#333','#aaa']);}},
 draw(g,c){hotelBG(c);// building with balconies
  c.fillStyle=lg(c,0,0,W,0,['#ffd8a8','#ffc28a']);c.fillRect(W*.05,40,W*.9,H);for(let x=W*.1;x<W*.9;x+=W*.2){c.fillStyle='#7fd3ff';rr(c,x,90,W*.12,120,10);c.fill();c.fillStyle='#fff';c.fillRect(x-10,200,W*.14,14);}
  c.fillStyle=lg(c,0,H-110,0,H,['#ffe2a3','#f7c878']);c.fillRect(0,H-110,W,110);
  if(g.delay>0)person(c,g.ox,212,.6,Object.assign({},CHARS.helen,{ra:-2.6}));
  const caught=g.done==='win';person(c,g.px,H-40,1.1,Object.assign({},CHARS.hero,{la:caught?-2.8:-2.4,ra:caught?2.8:2.4}));
  mp3(c,caught?g.px:g.ox,caught?H-250:g.oy,g.t);},
 move(g,p){g.px=Math.max(60,Math.min(W-60,p.x));},down(g,p){g.px=Math.max(60,Math.min(W-60,p.x));}},
{id:'phone',name:'PHONE NUMBER',verb:'MEMORIZE!',hint:'REMEMBER THE NUMBER, THEN TYPE IT',loc:0,dur:7,
 init(g){const n=Math.min(6,3+Math.floor((g.sp-1)/.2));g.num='';for(let i=0;i<n;i++)g.num+=Math.floor(Math.random()*10);g.show=1.4+n*.25;g.typed='';g.keys=[];
  const kw=110,kh=86,ox=W*.62,oy=150;const L='123456789 0⌫';for(let i=0;i<12;i++){if(L[i]===' ')continue;g.keys.push({x:ox+(i%3)*(kw+14),y:oy+Math.floor(i/3)*(kh+14),w:kw,h:kh,l:L[i]});}},
 update(g,dt){g.show-=dt;},
 draw(g,c){c.fillStyle=lg(c,0,0,W,H,['#ff9ec7','#8a4dff']);c.fillRect(0,0,W,H);for(let i=0;i<8;i++){ellipse(c,(i*233+g.t*20)%W,(i*137)%H,60,60,'rgba(255,255,255,.08)');}
  person(c,W*.2,H-20,1.5,Object.assign({},CHARS.helen,{ra:-2.3}));
  // note card
  if(g.show>0){c.save();c.translate(W*.25,180);c.rotate(-.06);c.fillStyle='#fffbe6';rr(c,-20,-70,400,150,18);c.fill();c.lineWidth=5;c.strokeStyle=OUT;c.stroke();txt(c,'اتصل بيّ ♥',180,-30,30,'#ff4f8b',null,false);txt(c,g.num,180,30,70,'#2b1631',null,false);c.restore();
   c.fillStyle='rgba(255,255,255,.8)';rr(c,W*.25,330,360*(g.show/(1.4+g.num.length*.25)),12,6);c.fill();}
  // phone
  c.fillStyle='#1d1d2b';rr(c,W*.6,40,400,H-80,40);c.fill();c.fillStyle='#0f0f18';rr(c,W*.6+14,54,372,82,20);c.fill();
  const disp=g.typed+(g.show>0?'':'_');txt(c,g.show>0?'...':disp,W*.6+200,96,52,'#7dffb2',null,false);
  g.keys.forEach(k=>{c.fillStyle=g.show>0?'#2c2c40':(k.hit>0?'#ffd54f':'#3a3a55');rr(c,k.x,k.y,k.w,k.h,22);c.fill();txt(c,k.l,k.x+k.w/2,k.y+k.h/2,40,'#fff',null,false);if(k.hit>0)k.hit-=.03;});},
 down(g,p){if(g.done||g.show>0)return;for(const k of g.keys){if(inside(p,k)){k.hit=1;SFX.tap();if(k.l==='⌫'){g.typed=g.typed.slice(0,-1);return;}g.typed+=k.l;
  if(!g.num.startsWith(g.typed))end(g,false);else if(g.typed===g.num)end(g,true);return;}}}},
{id:'coconuts',name:'CATCHING COCONUTS',verb:'CATCH!',hint:'DRAG THE BASKET',loc:0,dur:5.5,
 init(g){g.bx=W/2;g.nuts=[];g.need=3;g.got=0;g.spawn=.3;g.left=3;},
 update(g,dt){if(g.done)return;g.spawn-=dt;if(g.spawn<=0&&g.left>0){g.left--;g.spawn=(.9+Math.random()*.6)/g.sp;g.nuts.push({x:W*(.2+Math.random()*.6),y:150,vy:0,r:0});}
  for(const n of g.nuts){if(n.gone)continue;n.vy+=700*g.sp*dt;n.y+=n.vy*dt;n.r+=dt*6;if(n.y>H-170&&n.y<H-120&&Math.abs(n.x-g.bx)<90){n.gone=1;g.got++;SFX.good();burst(n.x,n.y,10,['#7a4a1c','#fff']);if(g.got>=g.need)end(g,true);}
   if(n.y>H-40){n.gone=1;end(g,false);}}},
 draw(g,c){sky(c,W,H,'#38b6ff','#d4f7ff');sun(c,W*.12,110,46);sea(c,W,H*.55,H,g.t);sand(c,W,H-120,H);palm(c,W*.3,H-110,1.25,g.t);palm(c,W*.72,H-100,1.15,g.t+1,true);
  for(const n of g.nuts)if(!n.gone){c.save();c.translate(n.x,n.y);c.rotate(n.r);ellipse(c,0,0,26,24,lg(c,0,-24,0,24,['#9a6230','#5e3612']),OUT,4);ellipse(c,-6,-6,4,4,'#3a200a');ellipse(c,6,-6,4,4,'#3a200a');c.restore();}
  basket(c,g.bx,H-110,g.got);txt(c,g.got+' / '+g.need,W-120,H-60,44,'#fff');},
 move(g,p){g.bx=Math.max(90,Math.min(W-90,p.x));},down(g,p){g.bx=Math.max(90,Math.min(W-90,p.x));}},
{id:'dishes',name:'BALANCING DISHES',verb:'BALANCE!',hint:'DRAG LEFT / RIGHT TO KEEP IT STRAIGHT',loc:0,dur:5,winOnTimeout:true,
 init(g){g.a=(Math.random()-.5)*.1;g.av=(Math.random()<.5?-1:1)*.25;g.x=W/2;g.px=null;g.plates=6+Math.floor(g.sp*2);},
 update(g,dt){if(g.done)return;const push=g.px!=null?(g.px-g.x):0;g.av+=(Math.sin(g.a)*3.2*g.sp+(Math.random()-.5)*1.4*g.sp)*dt;g.av-=push*.006*dt*60*.05;g.av*=.995;g.a+=g.av*dt;
  if(g.px!=null)g.x+=(g.px-g.x)*Math.min(1,dt*6);if(Math.abs(g.a)>.62){end(g,false);for(let i=0;i<g.plates;i++)burst(g.x+Math.sin(g.a)*i*30,H-300-i*20,3,['#fff','#cfe8ff']);}},
 draw(g,c){hotelBG(c,true);
  const bx=g.done==='lose'?g.x:g.x;person(c,bx,H-30,1.25,Object.assign({},CHARS.hero,{shirt:true,top:'#fff',bottom:'#222',la:-2.9+g.a*.5,ra:-.2}));
  if(g.done!=='lose'){c.save();c.translate(bx,H-30-1.25*215);c.rotate(g.a);c.fillStyle='#c0c7d4';rr(c,-110,-10,220,16,8);c.fill();c.strokeStyle=OUT;c.lineWidth=4;c.stroke();
   for(let i=0;i<g.plates;i++){const y=-22-i*22;ellipse(c,0,y,80-i*3,11,'#fff',OUT,3.5);ellipse(c,0,y-2,50-i*2,5,'#e3efff');}c.restore();}
  // tilt meter
  c.fillStyle='rgba(0,0,0,.35)';rr(c,W/2-200,40,400,26,13);c.fill();const m=Math.max(-1,Math.min(1,g.a/.62));c.fillStyle=Math.abs(m)>.7?'#ff4f4f':'#7dffb2';ellipse(c,W/2+m*190,53,18,18,c.fillStyle,OUT,4);},
 down(g,p){g.px=p.x;},move(g,p){if(ptr.down)g.px=p.x;},up(g){g.px=null;}},
];
// --- small props
function car(c,x,y,brake,crash,t){c.save();c.translate(x,y);const wob=brake&&!crash?Math.sin(t*60)*2:0;c.rotate(crash?-.05:0);
 c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(120,8,130,14,0,0,TAU);c.fill();
 c.fillStyle=lg(c,0,-110,0,-20,['#ff5a6e','#d81e3c']);c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.moveTo(10,-30);c.lineTo(10,-70);c.quadraticCurveTo(20,-80,60,-82);c.lineTo(80,-120);c.quadraticCurveTo(90,-130,120,-130);c.lineTo(170,-130);c.quadraticCurveTo(190,-128,205,-85);c.quadraticCurveTo(236,-80,238,-60);c.lineTo(238,-30);c.closePath();c.fill();c.stroke();
 c.fillStyle='#9fe6ff';c.beginPath();c.moveTo(92,-84);c.lineTo(104,-118);c.lineTo(140,-118);c.lineTo(140,-84);c.closePath();c.fill();c.beginPath();c.moveTo(150,-84);c.lineTo(150,-118);c.lineTo(170,-118);c.quadraticCurveTo(182,-112,192,-84);c.closePath();c.fill();
 c.fillStyle='#ffe066';rr(c,222,-68,16,12,4);c.fill();if(brake){c.fillStyle='#ff2020';rr(c,6,-66,12,14,4);c.fill();}
 [55,185].forEach(wx=>{ellipse(c,wx,-26,26,26,'#222',OUT,4);ellipse(c,wx,-26,11,11,'#ccc');});
 if(brake&&!crash){c.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<4;i++){ellipse(c,30-i*24+wob,-6-i*6,12+i*4,8+i*3,'rgba(220,220,220,.6)');}}c.restore();}
function key(c,x,y,t){c.save();c.translate(x,y);c.rotate(Math.sin(t*20)*.2);ellipse(c,-20,0,20,20,'#ffd54f',OUT,5);ellipse(c,-20,0,8,8,'#8a4dff');c.fillStyle='#ffd54f';c.strokeStyle=OUT;c.lineWidth=5;rr(c,-2,-7,56,14,6);c.fill();c.stroke();c.fillRect(36,4,8,14);c.fillRect(46,4,6,10);
 c.fillStyle='#ff4f8b';rr(c,-48,14,30,22,6);c.fill();c.restore();}
function hand(c,x,y,closed){c.save();c.translate(x,y);c.fillStyle=SKIN[0];c.strokeStyle=OUT;c.lineWidth=5;rr(c,-50,-10,100,60,26);c.fill();c.stroke();if(!closed){for(let i=0;i<4;i++){rr(c,-44+i*24,-46,20,46,10);c.fill();c.stroke();}}rr(c,-30,40,60,80,10);c.fillStyle='#fff';c.fill();c.stroke();c.restore();}
function mp3(c,x,y,t){c.save();c.translate(x,y);c.rotate(Math.sin(t*8)*.6);c.fillStyle=lg(c,0,-40,0,40,['#ffffff','#cfd8e6']);c.strokeStyle=OUT;c.lineWidth=5;rr(c,-26,-40,52,80,12);c.fill();c.stroke();c.fillStyle='#2a73ff';rr(c,-18,-32,36,28,5);c.fill();ellipse(c,0,18,14,14,'#e8edf5',OUT,3);
 c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.moveTo(-10,-40);c.bezierCurveTo(-30,-80,30,-90,14,-40);c.stroke();c.restore();}
function basket(c,x,y,n){c.save();c.translate(x,y);for(let i=0;i<n;i++)ellipse(c,-34+i*34,-34,22,20,'#7a4a1c',OUT,3);c.fillStyle=lg(c,0,-40,0,40,['#e0a35a','#b0702e']);c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.moveTo(-90,-40);c.lineTo(90,-40);c.lineTo(70,30);c.lineTo(-70,30);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(90,50,10,.6)';c.lineWidth=3;for(let i=-60;i<=60;i+=30){c.beginPath();c.moveTo(i,-38);c.lineTo(i*.8,28);c.stroke();}c.restore();}
