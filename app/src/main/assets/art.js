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
// ---- people
const SKIN=['#f2c29b','#d9a074','#a86b45','#f6d3b3'];
function person(c,x,y,s,o){o=o||{};c.save();c.translate(x,y);c.scale((o.flip?-1:1)*s,s);const sk=o.skin||SKIN[0],top=o.top||'#ff4f8b',bot=o.bottom||'#2a73ff',hair=o.hair||'#3b2314';
 const la=o.la!=null?o.la:.35,ra=o.ra!=null?o.ra:-.35,ll=o.ll||0,rl=o.rl||0,bob=o.bob||0;c.translate(0,bob);
 c.lineCap='round';c.lineJoin='round';
 const limb=(px,py,ang,len,col,w)=>{c.save();c.translate(px,py);c.rotate(ang);c.strokeStyle=OUT;c.lineWidth=w+6;c.beginPath();c.moveTo(0,0);c.lineTo(0,len);c.stroke();c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(0,0);c.lineTo(0,len);c.stroke();c.restore();};
 // legs
 limb(-14,-60,ll,62,sk,18);limb(14,-60,rl,62,sk,18);
 // shorts / skirt
 c.fillStyle=bot;c.strokeStyle=OUT;c.lineWidth=4;rr(c,-30,-82,60,34,10);c.fill();c.stroke();
 // back arm
 limb(-30,-140,la,64,sk,16);
 // torso
 if(o.female){c.fillStyle=sk;rr(c,-26,-150,52,72,22);c.fill();c.stroke();c.fillStyle=top;rr(c,-28,-138,56,24,10);c.fill();c.stroke();}
 else{c.fillStyle=o.shirt===false?sk:top;rr(c,-30,-152,60,76,20);c.fill();c.stroke();if(o.shirt===false){c.strokeStyle='rgba(120,60,30,.35)';c.lineWidth=3;c.beginPath();c.moveTo(-10,-130);c.quadraticCurveTo(0,-124,10,-130);c.stroke();}}
 limb(30,-140,ra,64,sk,16);
 // head
 c.translate(0,-178);ellipse(c,0,0,30,32,sk,OUT,4);
 c.fillStyle=hair;c.strokeStyle=OUT;c.lineWidth=4;c.beginPath();
 if(o.female){c.moveTo(-34,40);c.quadraticCurveTo(-44,-30,0,-36);c.quadraticCurveTo(44,-30,34,40);c.quadraticCurveTo(26,10,22,-12);c.quadraticCurveTo(0,-6,-22,-12);c.quadraticCurveTo(-26,10,-34,40);}
 else{c.moveTo(-31,-4);c.quadraticCurveTo(-34,-40,0,-38);c.quadraticCurveTo(34,-40,31,-4);c.quadraticCurveTo(20,-18,0,-16);c.quadraticCurveTo(-18,-20,-31,-4);}
 c.fill();c.stroke();
 if(o.glasses){c.fillStyle='#1b1b2f';rr(c,-26,-6,22,13,6);c.fill();rr(c,4,-6,22,13,6);c.fill();c.fillRect(-6,-2,12,3);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(-22,-4,6,3);c.fillRect(8,-4,6,3);}
 else{ellipse(c,-11,-2,4,5,OUT);ellipse(c,11,-2,4,5,OUT);}
 c.strokeStyle=OUT;c.lineWidth=3.5;c.beginPath();if(o.sad){c.arc(0,18,9,TAU*.6,TAU*.9);}else{c.arc(0,8,10,.2*Math.PI,.8*Math.PI);}c.stroke();
 if(o.female){ellipse(c,-17,8,6,4,'rgba(255,90,120,.35)');ellipse(c,17,8,6,4,'rgba(255,90,120,.35)');}
 c.restore();}
const CHARS={
 hero:{name:'YOU',top:'#ffffff',bottom:'#1f7aff',hair:'#3b2314',glasses:true,shirt:false},
 helen:{name:'HELEN',female:true,top:'#ff4f8b',bottom:'#ff4f8b',hair:'#f4c542',skin:SKIN[3]},
 angelina:{name:'ANGELINA',female:true,top:'#22c3a6',bottom:'#22c3a6',hair:'#6b2f1a',skin:SKIN[1]},
 dick:{name:'DICK',top:'#ff8a00',bottom:'#ff8a00',hair:'#f4c542',shirt:false,skin:SKIN[1]},
 lucy:{name:'LUCY',female:true,top:'#8a4dff',bottom:'#1c1c2e',hair:'#ff3d6e',skin:SKIN[0]},
 chuck:{name:'CHUCK',top:'#e53935',bottom:'#222',hair:'#111',glasses:true,skin:SKIN[2]},
};
// ---- confetti / particles
const parts=[];function burst(x,y,n,cols,sp){for(let i=0;i<n;i++){const a=Math.random()*TAU,v=(sp||400)*(.4+Math.random());parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-200,life:1+Math.random()*.6,c:cols[i%cols.length],r:5+Math.random()*7,rot:Math.random()*6});}}
function stepParts(c,dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue;}p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=dt*8;
 c.save();c.globalAlpha=Math.min(1,p.life*2);c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle=p.c;c.fillRect(-p.r,-p.r*.5,p.r*2,p.r);c.restore();}}
const PARTY=['#ff4f8b','#ffd54f','#22c3a6','#2a73ff','#8a4dff','#ff8a00'];
