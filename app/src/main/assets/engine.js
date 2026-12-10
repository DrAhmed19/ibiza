// ===== Engine: sizing, input, scenes, audio, save =====
const cv=document.getElementById('c'),ctx=cv.getContext('2d');let W=1280,H=720,S=1,DPR=1,T=0;
function resize(){DPR=Math.min(window.devicePixelRatio||1,3);const w=innerWidth,h=innerHeight;S=h/720;W=Math.max(960,w/S);if(w/S<960){S=w/960;W=960;}H=h/S;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);cv.style.width=w+'px';cv.style.height=h+'px';}
addEventListener('resize',resize);resize();
// input
const ptr={x:0,y:0,down:false,sx:0,sy:0,st:0};let scene=null;
function toL(e){return{x:e.clientX/S,y:e.clientY/S};}
cv.addEventListener('pointerdown',e=>{audioInit();const p=toL(e);Object.assign(ptr,p,{down:true,sx:p.x,sy:p.y,st:T,id:e.pointerId});scene&&scene.down&&scene.down(p);});
cv.addEventListener('pointermove',e=>{const p=toL(e);if(ptr.down&&e.pointerId!==ptr.id)return;Object.assign(ptr,p);scene&&scene.move&&scene.move(p);});
const up=e=>{if(e.pointerId!==ptr.id)return;const p=toL(e);ptr.down=false;const sw={dx:p.x-ptr.sx,dy:p.y-ptr.sy,dt:T-ptr.st};scene&&scene.up&&scene.up(p,sw);};
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function go(s){scene=s;s.t=0;s.init&&s.init();}
// buttons
function button(c,b,label,col,size){const pressed=b.hit&&b.hit>0;c.save();const y=b.y+(pressed?4:0);c.fillStyle='rgba(0,0,0,.25)';rr(c,b.x,b.y+8,b.w,b.h,b.h/2.4);c.fill();
 c.fillStyle=lg(c,0,y,0,y+b.h,col||['#ffe066','#ff9f1c']);rr(c,b.x,y,b.w,b.h,b.h/2.4);c.fill();c.lineWidth=5;c.strokeStyle=OUT;c.stroke();
 c.fillStyle='rgba(255,255,255,.35)';rr(c,b.x+10,y+6,b.w-20,b.h*.32,b.h/5);c.fill();txt(c,label,b.x+b.w/2,y+b.h/2+2,size||b.h*.42,'#fff',null,OUT,8);c.restore();}
function inside(p,b){return p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h;}
// audio (tiny synth)
let AC=null;function audioInit(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();}
let soundOn=true;
function tone(f,d,type,vol,delay,slide){if(!AC||!soundOn)return;const t=AC.currentTime+(delay||0);const o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+d);
 g.gain.setValueAtTime(vol||.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d);}
const SFX={tap:()=>tone(660,.08,'triangle',.15),good:()=>{tone(880,.1,'square',.08);tone(1320,.15,'square',.08,.08);},bad:()=>tone(220,.35,'sawtooth',.1,0,90),
 win:()=>[523,659,784,1046].forEach((f,i)=>tone(f,.18,'square',.08,i*.09)),lose:()=>[392,330,262].forEach((f,i)=>tone(f,.25,'sawtooth',.08,i*.15)),
 tick:()=>tone(1200,.04,'square',.05),whoosh:()=>tone(300,.2,'triangle',.1,0,1200),boom:()=>tone(120,.4,'sawtooth',.15,0,40)};
// save
const SAVE=(()=>{try{return JSON.parse(localStorage.getItem('ibiza_save'))||{};}catch(e){return{};}})();
SAVE.unlocked=SAVE.unlocked||1;SAVE.best=SAVE.best||{};SAVE.played=SAVE.played||{};
function save(){try{localStorage.setItem('ibiza_save',JSON.stringify(SAVE));}catch(e){}}
// loop
let last=performance.now(),shake=0;
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;T+=dt;
 ctx.setTransform(DPR*S,0,0,DPR*S,0,0);ctx.save();if(shake>0){shake-=dt;ctx.translate((Math.random()-.5)*shake*40,(Math.random()-.5)*shake*40);}
 if(scene){scene.t+=dt;scene.update&&scene.update(dt);scene.draw(ctx);}stepParts(ctx,dt);ctx.restore();requestAnimationFrame(frame);}
requestAnimationFrame(frame);
