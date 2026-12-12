// ===== Skin: AI-painted art, Arabic fonts, sprite characters =====
const IMG={};const IMG_LIST=['bg_title','bg_hotel','bg_beach','bg_night','bg_cliff','bg_club','hero_idle','hero_up','helen','angelina','dick','lucy','chuck'];
function loadAssets(onProg,onDone){let n=0;const tot=IMG_LIST.length+1;const tick=()=>{n++;onProg(n/tot);if(n>=tot)onDone();};
 IMG_LIST.forEach(k=>{const im=new Image();im.onload=tick;im.onerror=tick;im.src='img/'+k+'.webp';IMG[k]=im;});
 (document.fonts&&document.fonts.load?Promise.all([document.fonts.load('40px Lalezar','جزيرة'),document.fonts.load('900 30px Cairo','عربي')]):Promise.resolve()).then(tick,tick);}
function ok(im){return im&&im.complete&&im.naturalWidth>0;}
function cover(c,im,fy,dark){if(!ok(im)){c.fillStyle='#123';c.fillRect(0,0,W,H);return;}const s=Math.max(W/im.naturalWidth,H/im.naturalHeight);const w=im.naturalWidth*s,h=im.naturalHeight*s;c.drawImage(im,(W-w)/2,(H-h)*(fy==null?.5:fy),w,h);if(dark){c.fillStyle=`rgba(10,5,30,${dark})`;c.fillRect(0,0,W,H);}}
// ---- fonts: Lalezar for display, Cairo for body; RTL when Arabic
const AR_RE=/[؀-ۿ]/;
txt=function(c,s,x,y,size,fill,align,stroke,sw){s=String(s);c.save();c.font=`${size}px Lalezar, "Cairo", system-ui, sans-serif`;c.direction=AR_RE.test(s)?'rtl':'ltr';c.textAlign=align||'center';c.textBaseline='middle';c.lineJoin='round';
 const yy=y+size*.06;if(stroke!==false){c.lineWidth=sw||size*.16;c.strokeStyle=stroke||OUT;c.strokeText(s,x,yy);}c.fillStyle=fill||'#fff';c.fillText(s,x,yy);c.restore();};
function body(c,s,x,y,size,col,maxW,align){c.save();c.font=`900 ${size}px Cairo, system-ui, sans-serif`;c.direction='rtl';c.textAlign=align||'center';c.textBaseline='middle';c.fillStyle=col||'#fff';
 const words=String(s).split(' ');let line='',lines=[];for(const w of words){const t=line?line+' '+w:w;if(maxW&&c.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;}lines.push(line);
 lines.forEach((l,i)=>c.fillText(l,x,y+i*size*1.45));c.restore();return lines.length*size*1.45;}
arText=function(c,s,x,y,size,col,maxW){return body(c,s,x,y,size,col,maxW,'right');};
wrapText=function(c,s,x,y,w,size,fill){return body(c,s,x,y+size*.7,size,fill||OUT,w,'center');};
// ---- characters as painted sprites
const NAME2KEY={YOU:'hero',HELEN:'helen',ANGELINA:'angelina',DICK:'dick',LUCY:'lucy',CHUCK:'chuck'};
const AR_NAMES={hero:'أنت',helen:'هيلين',angelina:'أنجلينا',dick:'ديك',lucy:'لوسي',chuck:'تشاك'};
function charImg(key,o){if(key==='hero'){const up=(o.la!=null&&o.la<-2&&o.ra>2);return IMG[up?'hero_up':'hero_idle'];}return IMG[key];}
person=function(c,x,y,s,o){o=o||{};const key=NAME2KEY[o.name]||'hero';const im=charImg(key,o);if(!ok(im))return;
 const h=240*s,w=h*im.naturalWidth/im.naturalHeight;c.save();c.translate(x,y+(o.bob||0));
 const sway=(o.ll||0)*.18;c.rotate(sway);if(o.flip)c.scale(-1,1);
 shadow(c,0,-2,w*.42,.25);
 if(o.sad){c.filter='saturate(.45) brightness(.85)';c.rotate(.05);}
 c.drawImage(im,-w/2,-h,w,h);c.filter='none';c.restore();};
function avatar(c,key,x,y,r,ring){const im=IMG[key==='hero'?'hero_idle':key];c.save();c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=lg(c,0,y-r,0,y+r,['#fff6d6','#ffd2e6']);c.fill();c.clip();
 if(ok(im)){const w=r*2.6,h=w*im.naturalHeight/im.naturalWidth;c.drawImage(im,x-w/2,y-r*.95,w,h);}c.restore();c.lineWidth=6;c.strokeStyle=ring||'#fff';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();}
// ---- painted backgrounds replace the code-drawn scenery
let BGCTX=null;const SCEN={sky:1,sun:1,cloud:1,palm:1,island:1,sparkle:1,umbrella:1,towel:1,shell:1,sand:1,sea:1};
const GBG={parking:['bg_hotel',.35],checkin:['bg_hotel',.5,.55],mp3:['bg_hotel',.2],phone:['bg_hotel',.5,.45],coconuts:['bg_night',.6],dishes:['bg_night',.7],
 beads:['bg_beach',.6],shower:['bg_beach',.6],tug:['bg_beach',.6],shark:['bg_beach',.25],ball:['bg_beach',.6],dive:['bg_cliff',.1],hurdles:['bg_beach',.4],pool:['bg_hotel',.6],climb:['bg_cliff',0],
 fireworks:['bg_night',.1,.35],glow:['bg_club',.6,.3],crowd:['bg_club',.6],bouncer:['bg_club',.6],drinks:['bg_club',.5],pour:['bg_club',.5,.25],cans:['bg_club',.6,.2],push:['bg_title',.6,.2]};
const KEEP_SEA={shark:1};
['sky','sun','cloud','palm','island','sparkle','umbrella','towel','shell','sand','sea'].forEach(fn=>{const orig=window[fn];window[fn]=function(){if(BGCTX&&!(fn==='sea'&&KEEP_SEA[BGCTX]))return;return orig.apply(this,arguments);};});
hotelBG=function(c){};beachBG=function(c){};cliffBG=function(c){};
const _club=clubBG;clubBG=function(c,t){if(BGCTX){c.save();c.globalAlpha=.55;c.globalCompositeOperation='lighter';['#ff2fa0','#2ff5ff','#ffe02f'].forEach((col,i)=>{const a=Math.sin(t*1.3+i*1.7)*.5,x=W*(.2+i*.3);c.save();c.translate(x,0);c.rotate(a);c.fillStyle=lg(c,0,0,0,H,[col+'66',col+'00']);c.beginPath();c.moveTo(-8,0);c.lineTo(8,0);c.lineTo(110,H);c.lineTo(-110,H);c.fill();c.restore();});c.restore();
 c.fillStyle='rgba(8,2,15,.85)';const fy=H*.8;for(let i=0;i<Math.ceil(W/70);i++){const x=i*70+20,b=Math.abs(Math.sin(t*6+i))*14,yy=fy+40-b;c.beginPath();c.arc(x,yy-70,18,0,TAU);c.fill();rr(c,x-22,yy-52,44,90,16);c.fill();}return;}_club(c,t);};
function drawGameBG(c,id){const b=GBG[id];if(!b)return;cover(c,IMG[b[0]],b[1],b[2]||0);}
// patch a few games whose scenery was hand-drawn
(function(){const G=id=>GAMES.find(g=>g.id===id);
 const mp=G('mp3');const md=mp.draw;mp.draw=function(g,c){const fr=c.fillRect;let skip=0;c.fillRect=function(x,y,w,h){if(skip<1&&w>W*.8&&y<60){skip++;return;}return fr.apply(c,arguments);};md.call(this,g,c);c.fillRect=fr;
  c.save();c.fillStyle='rgba(255,255,255,.9)';c.strokeStyle=OUT;c.lineWidth=4;rr(c,W*.05,214,W*.9,16,8);c.fill();c.stroke();for(let x=W*.06;x<W*.94;x+=36){c.fillRect(x,230-60,6,60);}c.restore();};
 const fw=G('fireworks');const fd=fw.draw;fw.draw=function(g,c){const fr=c.fillRect;let n=0;c.fillRect=function(x,y,w,h){if(n++===0&&w>=W)return;return fr.apply(c,arguments);};fd.call(this,g,c);c.fillRect=fr;};
 const pl=G('pool');const pd=pl.draw;pl.draw=function(g,c){pd.call(this,g,c);};
})();
