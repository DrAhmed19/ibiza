// ===== Vector art helpers (all drawn in code => sharp at any resolution) =====
const TAU=Math.PI*2;
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function lg(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;}
function rg(c,x,y,r0,r1,stops){const g=c.createRadialGradient(x,y,r0,x,y,r1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;}
function shadow(c,x,y,w,a){c.save();c.fillStyle=`rgba(0,0,0,${a||.22})`;c.beginPath();c.ellipse(x,y,w,w*.22,0,0,TAU);c.fill();c.restore();}
function ellipse(c,x,y,rx,ry,fill,stroke,lw){c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);if(fill){c.fillStyle=fill;c.fill();}if(stroke){c.lineWidth=lw||3;c.strokeStyle=stroke;c.stroke();}}
const OUT='#2b1631';
function txt(c,s,x,y,size,fill,align,stroke,sw){c.save();c.font=`900 ${size}px "Arial Black","Segoe UI",system-ui,sans-serif`;c.textAlign=align||'center';c.textBaseline='middle';c.lineJoin='round';
 if(stroke!==false){c.lineWidth=sw||size*.18;c.strokeStyle=stroke||OUT;c.strokeText(s,x,y);}c.fillStyle=fill||'#fff';c.fillText(s,x,y);c.restore();}
function wrapText(c,s,x,y,w,size,fill,lh){c.save();c.font=`800 ${size}px system-ui,sans-serif`;const words=s.split(' ');let line='',yy=y;const lines=[];
 for(const wd of words){const t=line?line+' '+wd:wd;if(c.measureText(t).width>w&&line){lines.push(line);line=wd;}else line=t;}lines.push(line);
 c.fillStyle=fill||'#2b1631';c.textAlign='center';c.textBaseline='top';lines.forEach((l,i)=>c.fillText(l,x,yy+i*size*(lh||1.25)));c.restore();return lines.length*size*(lh||1.25);}
// ---- scenery
function sky(c,W,H,top,bot){c.fillStyle=lg(c,0,0,0,H,[top||'#2ec5ff',bot||'#bff3ff']);c.fillRect(0,0,W,H);}
function sun(c,x,y,r,t){c.save();c.fillStyle=rg(c,x,y,r*.2,r*2.6,['rgba(255,240,150,.9)','rgba(255,220,120,.25)','rgba(255,220,120,0)']);c.beginPath();c.arc(x,y,r*2.6,0,TAU);c.fill();
 ellipse(c,x,y,r,r,lg(c,x,y-r,x,y+r,['#fff7b0','#ffc93c']));c.restore();}
function cloud(c,x,y,s,a){c.save();c.globalAlpha=a||.95;c.fillStyle='#fff';[[0,0,40],[38,-14,34],[72,2,32],[30,10,36]].forEach(p=>{c.beginPath();c.arc(x+p[0]*s,y+p[1]*s,p[2]*s,0,TAU);c.fill();});c.restore();}
function sea(c,W,y,H,t){c.fillStyle=lg(c,0,y,0,H,['#14b6d8','#0a7fb0','#075a86']);c.fillRect(0,y,W,H-y);c.save();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=4;c.lineCap='round';
 for(let i=0;i<14;i++){const yy=y+20+i*((H-y)/14);const off=(t*40*(1+i*.1)+i*97)%240;c.beginPath();for(let x=-240+off;x<W;x+=240){c.moveTo(x,yy);c.quadraticCurveTo(x+20,yy-6,x+40,yy);}c.stroke();}c.restore();}
function sand(c,W,y,H){c.fillStyle=lg(c,0,y,0,H,['#ffe2a3','#f7c878']);c.fillRect(0,y,W,H-y);c.save();c.fillStyle='rgba(200,140,60,.18)';for(let i=0;i<70;i++){const x=(i*173)%W,yy=y+((i*97)%(H-y));c.beginPath();c.ellipse(x,yy,10,3,0,0,TAU);c.fill();}c.restore();}
function palm(c,x,y,s,t,flip){c.save();c.translate(x,y);c.scale(flip?-s:s,s);const sw=Math.sin((t||0)*1.3)*.04;
 c.strokeStyle='#8a5a2b';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(30,-160,10,-300);c.stroke();
 c.strokeStyle='#6d4420';c.lineWidth=3;for(let i=1;i<12;i++){const yy=-i*25;c.beginPath();c.moveTo(-10+i*.8,yy);c.lineTo(12+i*.8,yy-4);c.stroke();}
 c.translate(10,-300);c.rotate(sw);const L=[[-2.7,150],[-2.2,170],[-1.6,140],[-.9,170],[-.4,150],[-3.1,120],[.0,120]];
 L.forEach(([a,l],i)=>{c.save();c.rotate(a);c.fillStyle=i%2?'#2fae4f':'#22943f';c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.5,-40,l,22);c.quadraticCurveTo(l*.5,0,0,8);c.fill();c.restore();});
 ellipse(c,-8,10,14,14,'#7a4a1c');ellipse(c,12,14,14,14,'#8a5622');c.restore();}
// ---- people (detailed, shaded, modest clothing)
const SKIN=['#f6cfab','#e0a77b','#b0744c','#f9dcc2'];
function shade(col,k){const n=parseInt(col.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return '#'+((1<<24)|(f(r)<<16)|(f(g)<<8)|f(b)).toString(16).slice(1);}
function gfill(c,col,y0,y1){return lg(c,0,y0,0,y1,[shade(col,.18),col,shade(col,-.22)]);}
function person(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale((o.flip?-1:1)*s,s);
 const sk=o.skin||SKIN[0],top=o.top||'#ff4f8b',bot=o.bottom||'#2a73ff',hair=o.hair||'#3b2314',shoe=o.shoe||'#ffffff';
 const la=o.la!=null?o.la:.3,ra=o.ra!=null?o.ra:-.3,ll=o.ll||0,rl=o.rl||0,bob=o.bob||0,F=!!o.female;c.translate(0,bob);
 c.lineCap='round';c.lineJoin='round';c.lineWidth=4;c.strokeStyle=OUT;
 shadow(c,0,2,46,.18);
 // ---- legs (fully covered: trousers / long skirt)
 const leg=(px,ang)=>{c.save();c.translate(px,-74);c.rotate(ang);
  c.fillStyle=gfill(c,bot,-6,70);rr(c,-12,-6,24,74,10);c.fill();c.stroke();
  c.fillStyle=gfill(c,shoe,64,84);c.beginPath();c.ellipse(5,72,17,10,0,0,TAU);c.fill();c.stroke();c.fillStyle=shade(shoe,-.35);c.fillRect(-10,74,30,4);c.restore();};
 if(F&&o.dress!==false){leg(-12,ll);leg(12,rl);
  // long skirt down to the ankles
  c.fillStyle=gfill(c,bot,-96,-6);c.beginPath();c.moveTo(-26,-96);c.lineTo(26,-96);c.quadraticCurveTo(44,-40,46,-8);c.quadraticCurveTo(0,0,-46,-8);c.quadraticCurveTo(-44,-40,-26,-96);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=3;[-20,0,20].forEach(xx=>{c.beginPath();c.moveTo(xx*.6,-88);c.lineTo(xx*1.3,-12);c.stroke();});c.strokeStyle=OUT;c.lineWidth=4;}
 else{leg(-13,ll);leg(13,rl);c.fillStyle=gfill(c,bot,-96,-66);rr(c,-30,-96,60,32,10);c.fill();c.stroke();c.fillStyle=shade(bot,-.3);c.fillRect(-28,-94,56,6);}
 // ---- arm (sleeve to the wrist + hand)
 const arm=(px,ang,front)=>{c.save();c.translate(px,-150);c.rotate(ang);
  c.fillStyle=gfill(c,o.sleeve||top,0,70);rr(c,-10,-6,20,F||o.long?66:34,10);c.fill();c.stroke();
  if(!(F||o.long)){c.fillStyle=gfill(c,sk,26,66);rr(c,-8,24,16,40,8);c.fill();c.stroke();}
  c.fillStyle=gfill(c,sk,58,82);c.beginPath();c.arc(0,68,11,0,TAU);c.fill();c.stroke();
  if(o.holding&&front){c.restore();return;}c.restore();};
 arm(-30,la,false);
 // ---- torso
 c.fillStyle=gfill(c,top,-160,-86);c.beginPath();c.moveTo(-30,-156);c.quadraticCurveTo(0,-166,30,-156);c.lineTo(F?28:32,-92);c.quadraticCurveTo(0,-84,F?-28:-32,-92);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.22)';c.beginPath();c.moveTo(-20,-150);c.quadraticCurveTo(-24,-120,-16,-96);c.lineTo(-24,-96);c.quadraticCurveTo(-30,-124,-26,-150);c.fill();
 if(o.logo){c.fillStyle=o.logo;c.beginPath();c.arc(6,-126,10,0,TAU);c.fill();}
 if(o.vest){c.fillStyle=o.vest;c.beginPath();c.moveTo(-30,-156);c.lineTo(-8,-156);c.lineTo(-12,-92);c.lineTo(-31,-94);c.closePath();c.fill();c.stroke();c.beginPath();c.moveTo(30,-156);c.lineTo(8,-156);c.lineTo(12,-92);c.lineTo(31,-94);c.closePath();c.fill();c.stroke();}
 if(o.belt){c.fillStyle=o.belt;c.fillRect(-30,-100,60,9);}
 // collar
 c.fillStyle=gfill(c,sk,-166,-150);c.beginPath();c.moveTo(-10,-160);c.lineTo(10,-160);c.lineTo(0,-148);c.closePath();c.fill();
 arm(30,ra,true);
 // ---- head
 c.translate(0,-196);
 const hx=o.hijab;
 if(!hx&&F){c.fillStyle=gfill(c,hair,-30,60);c.beginPath();c.moveTo(-34,-6);c.quadraticCurveTo(-44,40,-30,56);c.lineTo(30,56);c.quadraticCurveTo(44,40,34,-6);c.closePath();c.fill();c.stroke();}
 if(hx){c.fillStyle=gfill(c,hx,-46,70);c.beginPath();c.moveTo(-40,0);c.quadraticCurveTo(-46,-48,0,-48);c.quadraticCurveTo(46,-48,40,0);c.quadraticCurveTo(46,46,34,60);c.quadraticCurveTo(0,70,-34,60);c.quadraticCurveTo(-46,46,-40,0);c.fill();c.stroke();}
 // ears
 if(!hx){c.fillStyle=sk;[-33,33].forEach(ex=>{c.beginPath();c.ellipse(ex,4,7,10,0,0,TAU);c.fill();c.stroke();});}
 c.fillStyle=lg(c,0,-36,0,40,[shade(sk,.12),sk,shade(sk,-.12)]);c.beginPath();c.ellipse(0,2,32,36,0,0,TAU);c.fill();c.stroke();
 // hair top
 if(!hx){c.fillStyle=gfill(c,hair,-42,0);c.beginPath();
  if(F){c.moveTo(-34,6);c.quadraticCurveTo(-40,-42,0,-42);c.quadraticCurveTo(40,-42,34,6);c.quadraticCurveTo(22,-16,4,-20);c.quadraticCurveTo(-14,-8,-34,6);}
  else{c.moveTo(-33,-2);c.quadraticCurveTo(-38,-44,2,-42);c.quadraticCurveTo(38,-42,33,-2);c.lineTo(28,-12);c.quadraticCurveTo(14,-24,-2,-18);c.lineTo(-10,-26);c.quadraticCurveTo(-22,-14,-33,-2);}
  c.fill();c.stroke();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=4;c.beginPath();c.arc(-6,-14,24,-2.6,-1.7);c.stroke();c.strokeStyle=OUT;c.lineWidth=4;}
 // face
 const ey=0;
 if(o.glasses){c.fillStyle='#1b1b2f';rr(c,-28,ey-9,24,16,7);c.fill();rr(c,4,ey-9,24,16,7);c.fill();c.fillRect(-6,ey-5,12,3);c.fillStyle='rgba(120,200,255,.55)';c.fillRect(-24,ey-6,8,4);c.fillRect(8,ey-6,8,4);}
 else{[-12,12].forEach(ex=>{c.fillStyle='#fff';c.beginPath();c.ellipse(ex,ey,8,o.sad?6:9,0,0,TAU);c.fill();c.lineWidth=2.5;c.stroke();
   c.fillStyle=o.eye||'#3b6fd8';c.beginPath();c.arc(ex+1,ey+1,5.5,0,TAU);c.fill();c.fillStyle='#111';c.beginPath();c.arc(ex+1,ey+1,3,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(ex+3,ey-2,1.8,0,TAU);c.fill();
   if(F){const d=ex<0?-1:1;c.lineWidth=3;c.beginPath();c.moveTo(ex+d*6,ey-7);c.lineTo(ex+d*11,ey-11);c.moveTo(ex+d*8,ey-4);c.lineTo(ex+d*13,ey-6);c.stroke();}});}
 c.lineWidth=3.5;c.strokeStyle=shade(hair,-.2);[-12,12].forEach(ex=>{c.beginPath();c.moveTo(ex-8,ey-15+(o.sad?(ex<0?3:-3)*-1:0));c.quadraticCurveTo(ex,ey-19,ex+8,ey-15);c.stroke();});
 c.strokeStyle=shade(sk,-.35);c.lineWidth=3;c.beginPath();c.moveTo(0,ey+6);c.quadraticCurveTo(4,ey+13,-1,ey+15);c.stroke();
 c.fillStyle='rgba(255,100,120,.28)';c.beginPath();c.ellipse(-19,ey+14,7,4,0,0,TAU);c.ellipse(19,ey+14,7,4,0,0,TAU);c.fill();
 c.strokeStyle=OUT;c.lineWidth=3.5;
 if(o.sad){c.beginPath();c.arc(0,ey+30,9,TAU*.6,TAU*.9);c.stroke();}
 else if(o.happy){c.fillStyle='#7a1f2b';c.beginPath();c.moveTo(-11,ey+20);c.quadraticCurveTo(0,ey+36,11,ey+20);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(-7,ey+20,14,4);}
 else{c.beginPath();c.arc(0,ey+16,9,.2*Math.PI,.8*Math.PI);c.stroke();}
 if(F&&!hx){c.fillStyle=o.flower||'#ff7eb6';c.save();c.translate(-26,-26);for(let i=0;i<5;i++){c.rotate(TAU/5);c.beginPath();c.ellipse(0,-7,5,8,0,0,TAU);c.fill();}c.fillStyle='#ffd54f';c.beginPath();c.arc(0,0,4,0,TAU);c.fill();c.restore();}
 if(o.cap){c.fillStyle=gfill(c,o.cap,-50,-14);c.beginPath();c.moveTo(-34,-12);c.quadraticCurveTo(-34,-50,0,-50);c.quadraticCurveTo(34,-50,34,-12);c.closePath();c.fill();c.stroke();c.beginPath();c.ellipse(26,-14,26,8,0,0,TAU);c.fill();c.stroke();}
 c.restore();}
const CHARS={
 hero:{name:'YOU',top:'#ffffff',bottom:'#1f7aff',hair:'#3b2314',glasses:true,logo:'#ff4f8b',shoe:'#ff4f8b'},
 helen:{name:'HELEN',female:true,top:'#ff4f8b',bottom:'#8a4dff',hair:'#e0a530',skin:SKIN[3],eye:'#2e9b6a',flower:'#ffd54f'},
 angelina:{name:'ANGELINA',female:true,top:'#22c3a6',bottom:'#1f7aff',hair:'#6b2f1a',skin:SKIN[1],eye:'#6b3b1a'},
 dick:{name:'DICK',top:'#ff8a00',bottom:'#2b3a55',hair:'#f4c542',skin:SKIN[1],cap:'#e53935',shoe:'#333'},
 lucy:{name:'LUCY',female:true,top:'#8a4dff',bottom:'#1c1c2e',hair:'#ff3d6e',skin:SKIN[0],eye:'#8a4dff',flower:'#7dffb2'},
 chuck:{name:'CHUCK',top:'#e53935',bottom:'#222',hair:'#111',glasses:true,skin:SKIN[2],vest:'#222',long:true,shoe:'#111'},
};
// ---- confetti / particles
const parts=[];function burst(x,y,n,cols,sp){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(sp||400)*(.4+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-200,life:1+Math.random()*.6,c:cols[i%cols.length],r:5+Math.random()*7,rot:Math.random()*6});}}
function stepParts(c,dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue;}p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=dt*8;
 c.save();c.globalAlpha=Math.min(1,p.life*2);c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle=p.c;c.fillRect(-p.r,-p.r*.5,p.r*2,p.r);c.restore();}}
const PARTY=['#ff4f8b','#ffd54f','#22c3a6','#2a73ff','#8a4dff','#ff8a00'];

// ---- richer scenery
function island(c,x,y,w,col){c.fillStyle=col||'#5fae8f';c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.2,y-w*.18,x+w*.45,y-w*.12);c.quadraticCurveTo(x+w*.7,y-w*.26,x+w,y);c.closePath();c.fill();}
function sparkle(c,W,y0,y1,t){c.save();c.fillStyle='rgba(255,255,255,.85)';for(let i=0;i<40;i++){const x=(i*211.7)%W,y=y0+((i*97.3)%(y1-y0));const a=Math.max(0,Math.sin(t*3+i*1.7));if(a<.6)continue;c.globalAlpha=(a-.6)*2.5;c.beginPath();c.moveTo(x-10,y);c.lineTo(x,y-3);c.lineTo(x+10,y);c.lineTo(x,y+3);c.fill();}c.restore();}
function umbrella(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.strokeStyle='#eee';c.lineWidth=6;c.beginPath();c.moveTo(0,0);c.lineTo(6,-150);c.stroke();
 const cols=[col,'#fff'];for(let i=0;i<6;i++){c.fillStyle=cols[i%2];c.beginPath();c.moveTo(6,-170);c.lineTo(-100+i*34,-130);c.quadraticCurveTo(-83+i*34,-140,-66+i*34,-130);c.closePath();c.fill();}c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();c.moveTo(-100,-130);c.quadraticCurveTo(6,-200,104,-130);c.stroke();c.restore();}
function towel(c,x,y,w,col){c.save();c.translate(x,y);c.transform(1,0,-.4,1,0,0);c.fillStyle=col;rr(c,0,0,w,w*.35,6);c.fill();c.fillStyle='rgba(255,255,255,.6)';for(let i=1;i<4;i++)c.fillRect(i*w/4,0,w/14,w*.35);c.restore();}
function shell(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=col||'#ffb3c7';c.beginPath();c.moveTo(-10,4);c.quadraticCurveTo(0,-14,10,4);c.closePath();c.fill();c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.5;for(let i=-6;i<=6;i+=4){c.beginPath();c.moveTo(0,3);c.lineTo(i,-6);c.stroke();}c.restore();}
function beachBG(c,t,o){o=o||{};const hz=o.hz||H*.46;sky(c,W,hz+40,'#1fb0f0','#bff0ff');sun(c,W*.85,hz*.35,48);cloud(c,(W*.1+t*12)%(W+300)-150,hz*.3,1.1);cloud(c,(W*.6+t*8)%(W+300)-150,hz*.18,.8,.85);
 island(c,W*.05,hz,W*.3,'#7cc4a4');island(c,W*.55,hz,W*.22,'#93d1b6');sea(c,W,hz,H,t);sparkle(c,W,hz+10,o.sandY||H*.74,t);
 if(o.sand!==false){const sy=o.sandY||H*.74;c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(0,sy-6);for(let x=0;x<=W;x+=40)c.lineTo(x,sy-6+Math.sin(x*.05+t*2)*5);c.lineTo(W,sy+10);c.lineTo(0,sy+10);c.fill();
  c.fillStyle=lg(c,0,sy,0,sy+40,['#e8c58a','#ffe2a3']);c.fillRect(0,sy,W,40);sand(c,W,sy+30,H);[[.1,1],[.36,.8],[.62,1.1],[.9,.9]].forEach(([fx,ss],i)=>shell(c,W*fx,sy+60+i*13,ss*1.4,['#ffb3c7','#fff1c1','#c7e8ff','#ffd0a8'][i]));}}
function clubBG(c,t){c.fillStyle=lg(c,0,0,0,H,['#14062b','#2b0b4a','#0a0418']);c.fillRect(0,0,W,H);
 c.save();c.globalCompositeOperation='lighter';['#ff2fa0','#2ff5ff','#ffe02f','#7d4dff'].forEach((col,i)=>{const a=Math.sin(t*1.3+i*1.7)*.6,x=W*(.15+i*.23);c.save();c.translate(x,0);c.rotate(a);c.fillStyle=lg(c,0,0,0,H,[col+'aa',col+'00']);c.beginPath();c.moveTo(-10,0);c.lineTo(10,0);c.lineTo(120,H);c.lineTo(-120,H);c.fill();c.restore();});c.restore();
 const bx=W/2,by=70;c.strokeStyle='#999';c.lineWidth=3;c.beginPath();c.moveTo(bx,0);c.lineTo(bx,by-40);c.stroke();ellipse(c,bx,by,42,42,rg(c,bx-12,by-12,4,46,['#fff','#b8c0d8','#5a6078']));
 c.save();c.beginPath();c.arc(bx,by,42,0,TAU);c.clip();for(let i=-5;i<6;i++)for(let j=-5;j<6;j++){c.fillStyle=((i+j+Math.floor(t*6))%3===0)?'rgba(255,255,255,.9)':'rgba(255,255,255,.15)';c.fillRect(bx+i*9,by+j*9,7,7);}c.restore();
 // LED floor
 const fy=H*.78;for(let x=0;x<W;x+=80)for(let y=fy;y<H;y+=40){const k=(Math.floor(x/80)+Math.floor(y/40)+Math.floor(t*4))%4;c.fillStyle=['#ff2fa0','#2ff5ff','#ffe02f','#7d4dff'][k]+'55';c.fillRect(x+2,y+2,76,36);}
 // crowd silhouettes
 c.fillStyle='#08020f';for(let i=0;i<Math.ceil(W/70);i++){const x=i*70+20,b=Math.abs(Math.sin(t*6+i))*14,yy=fy+10-b;c.beginPath();c.arc(x,yy-70,18,0,TAU);c.fill();rr(c,x-22,yy-52,44,70,16);c.fill();if(i%3===0){c.save();c.lineWidth=10;c.lineCap='round';c.strokeStyle='#08020f';c.beginPath();c.moveTo(x+14,yy-40);c.lineTo(x+30,yy-95-b);c.stroke();c.restore();}}}
function cliffBG(c,t,cx){cx=cx||W*.32;sky(c,W,H,'#ff9d6c','#ffe3a8');sun(c,W*.8,H*.3,60);cloud(c,(W*.5+t*10)%(W+300)-150,90,1);sea(c,W,H*.62,H,t);sparkle(c,W,H*.64,H,t);
 c.fillStyle=lg(c,0,0,cx,0,['#7a4b33','#a86a44','#8a5537']);c.beginPath();c.moveTo(0,H);c.lineTo(0,H*.2);c.lineTo(cx*.7,H*.18);c.lineTo(cx,H*.24);c.lineTo(cx*.92,H*.5);c.lineTo(cx*1.05,H*.7);c.lineTo(cx*.95,H);c.closePath();c.fill();c.strokeStyle=OUT;c.lineWidth=5;c.stroke();
 c.strokeStyle='rgba(60,30,15,.45)';c.lineWidth=4;for(let i=0;i<9;i++){const y=H*.28+i*H*.08;c.beginPath();c.moveTo(cx*.1+(i%3)*30,y);c.lineTo(cx*.5+(i%2)*40,y+16);c.stroke();}
 c.fillStyle='#4caf50';c.beginPath();c.moveTo(0,H*.2);c.lineTo(cx*.7,H*.18);c.lineTo(cx,H*.24);c.lineTo(cx,H*.255);c.lineTo(0,H*.235);c.fill();}
function necklace(c,x,y,r,t,col){c.save();c.translate(x,y);c.rotate(t);const cols=col||['#ff2fa0','#ffd54f','#2ff5ff','#7dffb2'];for(let i=0;i<14;i++){const a=i/14*TAU;c.fillStyle=cols[i%cols.length];c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r*.75,r*.2,0,TAU);c.fill();c.strokeStyle=OUT;c.lineWidth=2;c.stroke();}c.restore();}
