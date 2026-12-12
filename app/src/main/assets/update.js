// ===== In-game updates (GitHub Releases) =====
const UPD={state:'idle',latest:null,cur:{code:0,name:'dev'},prog:{done:0,total:0,t0:0,spd:0,lastD:0,lastT:0},err:'',back:null,avail:false,
 init(){if(window.Android){try{this.cur={code:Android.versionCode(),name:Android.versionName()};}catch(e){}}},
 check(silent){if(!window.Android){this.state='none';return;}this.silent=silent;this.state='checking';Android.check();},
 onCheck(json,err){if(err||!json){this.state=this.silent?'idle':'error';this.err=err||'';return;}
  try{const r=JSON.parse(json);const n=parseInt((r.tag_name||'').split('.').pop())||0;const a=(r.assets||[]).find(x=>/\.apk$/i.test(x.name));
   this.latest={code:n,name:(r.tag_name||'').replace(/^v/,''),url:a&&a.browser_download_url,size:a?a.size:0,date:(r.published_at||'').slice(0,10),notes:(r.body||'').split(/\r?\n/).map(s=>s.replace(/^[-*•\s]+/,'').trim()).filter(Boolean)};
   this.avail=n>this.cur.code&&!!this.latest.url;this.state=this.avail?'avail':'none';if(this.silent&&this.avail&&(scene===Title||scene===Menu))this.open();}catch(e){this.state='error';this.err='PARSE';}},
 open(){this.back=(scene===UpdateS)?this.back:scene;if(this.state==='idle'||this.state==='error')this.check(false);go(UpdateS);},
 start(){this.state='down';this.prog={done:0,total:this.latest.size||0,t0:T,spd:0,lastD:0,lastT:T};Android.download(this.latest.url);SFX.whoosh();},
 onProgress(d,t){const p=this.prog;p.done=d;if(t>0)p.total=t;const dt=T-p.lastT;if(dt>.25){const inst=(d-p.lastD)/dt;p.spd=p.spd?p.spd*.7+inst*.3:inst;p.lastD=d;p.lastT=T;}},
 onDone(){this.state='ready';SFX.win();burst(W/2,H*.45,80,PARTY,800);setTimeout(()=>this.install(),700);},
 onCancel(){this.state='avail';},onError(e){this.state='error';this.err=e;SFX.bad();},
 install(){if(!Android.canInstall()){this.state='perm';return;}this.state='ready';Android.install();}};
function mb(b){return (b/1048576).toFixed(b<10485760?2:1)+' MB';}
function fmtT(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function arText(c,s,x,y,size,col,maxW){c.save();c.direction='rtl';c.textAlign='right';c.textBaseline='middle';c.font=`700 ${size}px system-ui,sans-serif`;c.fillStyle=col;
 const words=s.split(' ');let line='',lines=[];for(const w of words){const t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){lines.push(line);line=w;}else line=t;}lines.push(line);
 lines.forEach((l,i)=>c.fillText(l,x,y+i*size*1.35));c.restore();return lines.length*size*1.35;}
function icon(c,kind,x,y,r,t){c.save();c.translate(x,y);
 if(kind==='rocket'){c.rotate(-.6+Math.sin(t*3)*.05);c.translate(0,Math.sin(t*6)*4);for(let i=0;i<4;i++)ellipse(c,(Math.random()-.5)*12,r*.9+i*14,14-i*3,14-i*3,i<2?'#fff3a0':'#ff8a00');
  c.fillStyle=lg(c,-r*.4,0,r*.4,0,['#ffffff','#dfe6f2']);c.strokeStyle=OUT;c.lineWidth=5;c.beginPath();c.moveTo(0,-r);c.quadraticCurveTo(r*.55,-r*.4,r*.4,r*.6);c.lineTo(-r*.4,r*.6);c.quadraticCurveTo(-r*.55,-r*.4,0,-r);c.fill();c.stroke();
  ellipse(c,0,-r*.15,r*.2,r*.2,'#2ff5ff',OUT,4);c.fillStyle='#ff4f8b';[-1,1].forEach(d=>{c.beginPath();c.moveTo(d*r*.38,r*.2);c.lineTo(d*r*.7,r*.75);c.lineTo(d*r*.38,r*.6);c.closePath();c.fill();c.stroke();});}
 if(kind==='check'){const k=Math.min(1,(t||1));ellipse(c,0,0,r*k,r*k,lg(c,0,-r,0,r,['#7dffb2','#14b87a']),OUT,6);c.strokeStyle='#fff';c.lineWidth=r*.18;c.lineCap='round';c.beginPath();c.moveTo(-r*.4,0);c.lineTo(-r*.1,r*.32);c.lineTo(r*.45,-r*.3);c.stroke();}
 if(kind==='shield'){c.fillStyle=lg(c,0,-r,0,r,['#ffd54f','#ff9f1c']);c.strokeStyle=OUT;c.lineWidth=6;c.beginPath();c.moveTo(0,-r);c.lineTo(r*.85,-r*.6);c.quadraticCurveTo(r*.8,r*.5,0,r);c.quadraticCurveTo(-r*.8,r*.5,-r*.85,-r*.6);c.closePath();c.fill();c.stroke();txt(c,'!',0,0,r,'#fff');}
 if(kind==='error'){ellipse(c,0,0,r,r,lg(c,0,-r,0,r,['#ff9b9b','#e53935']),OUT,6);txt(c,'×',0,-2,r*1.3,'#fff',null,false);}
 c.restore();}
const UpdateS={btns:[],
 draw(c){const U=UPD;cover(c,IMG.bg_title,.5,.6);
  const cw=Math.min(W*.8,1000),ch=H*.86,cx=W/2-cw/2,cy=H*.07;c.fillStyle='rgba(0,0,0,.25)';rr(c,cx,cy+12,cw,ch,40);c.fill();
  c.fillStyle='#fff';rr(c,cx,cy,cw,ch,40);c.fill();c.lineWidth=7;c.strokeStyle=OUT;c.stroke();
  c.save();rr(c,cx,cy,cw,150,40);c.clip();c.fillStyle=lg(c,cx,0,cx+cw,0,['#ff4f8b','#ff9f1c']);c.fillRect(cx,cy,cw,150);for(let i=0;i<8;i++)ellipse(c,cx+((i*173+T*30)%cw),cy+((i*61)%150),30+i*4,30+i*4,'rgba(255,255,255,.12)');c.restore();
  const st=U.state,L=U.latest;const title={checking:'جاري الفحص...',avail:'تحديث جديد!',down:'جاري التحميل',ready:'جاهز!',perm:'خطوة وحدة بعد',none:'عندك آخر نسخة',error:'خطأ بالاتصال',idle:'التحديثات'}[st];
  const ik={avail:'rocket',down:'rocket',checking:'rocket',ready:'check',none:'check',perm:'shield',error:'error',idle:'rocket'}[st];
  icon(c,ik,cx+110,cy+80,58,st==='ready'?Math.min(1,UpdateS.t*4):T);txt(c,title,cx+cw-40,cy+62,54,'#fff','right');
  // version chips
  const chip=(x,y,s,col)=>{c.font='900 26px system-ui';const w=c.measureText(s).width+40;c.fillStyle=col;rr(c,x,y-22,w,44,22);c.fill();txt(c,s,x+w/2,y,26,'#fff',null,false);return w;};
  let vx=cx+40;vx+=chip(vx,cy+118,'v'+U.cur.name,'rgba(0,0,0,.3)')+12;if(L&&st!=='none'&&st!=='error'&&st!=='checking'){txt(c,'➜',vx+18,cy+118,30,'#fff',null,false);chip(vx+44,cy+118,'v'+L.name,'#14b87a');}
  const bx=cx+40,by=cy+180,bw=cw-80;this.btns=[];
  if(st==='checking'){for(let i=0;i<3;i++)ellipse(c,W/2-50+i*50,cy+ch/2+40,16+Math.sin(T*8+i)*5,16+Math.sin(T*8+i)*5,PARTY[i]);arText(c,'جاري البحث عن تحديث...',W/2+170,cy+ch/2+110,30,OUT,600);}
  if(st==='avail'||st==='none'){const info=[['الحجم',L?mb(L.size):'-'],['التاريخ',L?L.date:'-'],['النسخة',L?L.name:'-']];
   info.forEach((r,i)=>{const w=(bw-40)/3,x=bx+i*(w+20);c.fillStyle='#f3efff';rr(c,x,by,w,78,20);c.fill();txt(c,r[0],x+w/2,by+24,18,'#8a7fb0',null,false);txt(c,r[1],x+w/2,by+54,28,OUT,null,false);});
   const ny=by+100,nh=ch-(ny-cy)-140;c.fillStyle='#fff7ec';rr(c,bx,ny,bw,nh,24);c.fill();c.strokeStyle='#ffd9a8';c.lineWidth=3;c.stroke();arText(c,st==='none'?'عندك آخر نسخة ✓ هذا اللي بيها:':'شنو الجديد:',bx+bw-24,ny+30,28,'#ff4f8b',bw);
   c.save();c.beginPath();c.rect(bx,ny+50,bw,nh-56);c.clip();this.ns=this.ns||0;let yy=ny+78-this.ns;const y0=yy;(L?L.notes:[]).forEach((n,i)=>{ellipse(c,bx+bw-30,yy,13,13,PARTY[i%6]);txt(c,'✓',bx+bw-30,yy+1,16,'#fff',null,false);yy+=arText(c,n,bx+bw-56,yy,25,OUT,bw-90)+8;});c.restore();this.nmax=Math.max(0,(yy-y0)-(nh-80));this.ns=Math.min(this.ns,this.nmax);if(this.nmax>0)txt(c,'▼',bx+30,ny+nh-24,22,'#ffb36b',null,false);
   if(st==='avail'){this.btns=[{id:'go',l:'حدّث هسه',x:W/2-30-360,y:cy+ch-112,w:360,h:88,c:['#7dffb2','#14b87a']},{id:'later',l:'بعدين',x:W/2+30,y:cy+ch-112,w:300,h:88,c:['#e0e4ee','#9aa4b8']}];}
   else this.btns=[{id:'later',l:'رجوع',x:W/2-160,y:cy+ch-112,w:320,h:88,c:['#9fd7ff','#2a73ff']}];}
  if(st==='down'){const p=U.prog,f=p.total?Math.min(1,p.done/p.total):0,y=by+112;txt(c,Math.floor(f*100)+'%',W/2,by+46,80,'#8a4dff',null,OUT,10);
   c.fillStyle='#ece8f7';rr(c,bx,y,bw,50,25);c.fill();c.save();rr(c,bx,y,Math.max(50,bw*f),50,25);c.clip();c.fillStyle=lg(c,bx,0,bx+bw,0,['#ff4f8b','#ff9f1c','#ffd54f']);c.fillRect(bx,y,bw,50);
    c.fillStyle='rgba(255,255,255,.28)';for(let x=-60+(T*120%60);x<bw+60;x+=60){c.beginPath();c.moveTo(bx+x,y);c.lineTo(bx+x+30,y);c.lineTo(bx+x,y+50);c.lineTo(bx+x-30,y+50);c.fill();}c.restore();c.strokeStyle=OUT;c.lineWidth=4;rr(c,bx,y,bw,50,25);c.stroke();
   const left=p.spd>0?(p.total-p.done)/p.spd:0;[['تم تحميل',mb(p.done)+' / '+mb(p.total)],['السرعة',p.spd>0?mb(p.spd)+'/s':'...'],['الوقت الباقي',p.spd>0?fmtT(left):'...']].forEach((r,i)=>{const w=(bw-40)/3,x=bx+i*(w+20);c.fillStyle='#f3efff';rr(c,x,y+70,w,84,20);c.fill();txt(c,r[0],x+w/2,y+96,18,'#8a7fb0',null,false);txt(c,r[1],x+w/2,y+128,26,OUT,null,false);});
   arText(c,'لا تطلع من اللعبة لحد ما يخلص التحميل',W/2+260,y+180,24,'#8a7fb0',600);this.btns=[{id:'cancel',l:'إلغاء',x:W/2-150,y:cy+ch-112,w:300,h:88,c:['#ff9b9b','#e53935']}];}
  if(st==='ready'){txt(c,'اكتمل التحميل',W/2,cy+ch*.42,52,'#14b87a',null,false);arText(c,'اضغط تثبيت وبعدها وافق على التحديث',W/2+250,cy+ch*.55,30,OUT,560);this.btns=[{id:'install',l:'تثبيت',x:W/2-180,y:cy+ch-120,w:360,h:96,c:['#7dffb2','#14b87a']}];}
  if(st==='perm'){const h=arText(c,'حتى يتثبت التحديث، لازم تسمح للعبة بتثبيت التطبيقات. اضغط فتح الإعدادات، فعّل الخيار، وارجع اضغط تثبيت.',bx+bw-20,by+50,32,OUT,bw-40);
   this.btns=[{id:'settings',l:'فتح الإعدادات',x:W/2-30-380,y:cy+ch-112,w:380,h:88,c:['#ffe066','#ff9f1c']},{id:'install',l:'تثبيت',x:W/2+30,y:cy+ch-112,w:300,h:88,c:['#7dffb2','#14b87a']}];}
  if(st==='error'){arText(c,'ما گدرنا نتصل بالسيرفر. تأكد من الإنترنت وجرب مرة ثانية.',bx+bw-20,by+80,32,OUT,bw-40);txt(c,U.err,W/2,by+200,22,'#9aa4b8',null,false);
   this.btns=[{id:'retry',l:'جرّب مرة ثانية',x:W/2-30-320,y:cy+ch-112,w:320,h:88},{id:'later',l:'رجوع',x:W/2+30,y:cy+ch-112,w:280,h:88,c:['#e0e4ee','#9aa4b8']}];}
  this.btns.forEach(b=>pill(c,b,b.l,b.c||['#ffe066','#ff9f1c'],null,36));},
 move(p){if(ptr.down&&this.dy!=null){this.ns=Math.max(0,Math.min(this.nmax||0,(this.ns||0)-(p.y-this.dy)));this.dy=p.y;}},up(){this.dy=null;},
 down(p){this.dy=p.y;const U=UPD;for(const b of this.btns)if(inside(p,b)){SFX.tap();
  if(b.id==='go')U.start();if(b.id==='later')go(U.back&&U.back!==UpdateS?U.back:Menu);if(b.id==='cancel')Android.cancel();if(b.id==='install')U.install();if(b.id==='settings')Android.openInstallSettings();if(b.id==='retry')U.check(false);}}};
UPD.init();setTimeout(()=>UPD.check(true),1200);
