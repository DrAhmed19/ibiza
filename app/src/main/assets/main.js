// ===== جزيرة الحفلات — screens & flow (Arabic, modern UI) =====
const GAME_NAME='جزيرة الحفلات';
const AR={parking:['الموقف','فرمل!','اضغط حتى توقف السيارة بالموقف'],checkin:['الاستقبال','التقط!','اضغط لما يوصل المفتاح لإيدك'],mp3:['مشغّل الأغاني','التقط!','اسحب حتى تلزمه قبل ما يوقع'],
 phone:['رقم التلفون','احفظ!','احفظ الرقم وبعدين اكتبه'],coconuts:['جوز الهند','التقط!','اسحب السلة وجمّع جوز الهند'],dishes:['الصحون','وازن!','اسحب يمين ويسار حتى ما توقع الصحون'],
 beads:['القلائد','التقط!','اسحب حتى تلزم القلائد'],shower:['الدوش','رشّ الماي!','اسحب الماي على الناس'],tug:['شد الحبل','اسحب!','انقر بأسرع ما تگدر!'],shark:['القرش','اسبح!','انقر بسرعة حتى توصل للساحل'],
 ball:['كرة الشاطئ','خلّيها طايرة!','انقر على الكرة'],dive:['الغطس','اغطس!','اضغط لما تصير الحلقة جوّاك'],hurdles:['الحواجز','اقفز!','اضغط حتى تقفز فوق الحاجز'],pool:['العوّامات','اقفز!','انقر حتى تنط من عوّامة لعوّامة'],
 climb:['تسلّق الجرف','تسلّق!','انقر يمين ويسار بالتناوب'],fireworks:['الألعاب النارية','فجّرها!','انقر الصاروخ لما يوصل فوق'],glow:['العصي المضيئة','اجمعها!','انقر كل العصي'],crowd:['فوق الجمهور','التقطه!','اسحب الجمهور تحته'],
 bouncer:['البودي گارد','اقفز!','اضغط حتى تقفز فوق الحبل'],drinks:['العصائر','التقط!','اضغط لما يوصل الكوب لإيدك'],pour:['الصب','صُب!','اضغط مطوّل وارفع إصبعك عند الخط'],cans:['العلب','اسحقها!','انقر العلب أول ما تطلع'],push:['ادفعه برّا','ادفعه!','انقر بأسرع ما تگدر!']};
GAMES.forEach(g=>{const a=AR[g.id];if(a){g.name=a[0];g.verb=a[1];g.hint=a[2];}});
const LOCS=[
 {name:'الفندق',host:'helen',bg:'bg_hotel',col:['#ff9ec7','#ff4f8b'],intro:['أهلاً بيك بالفندق!','نورت يا حلو. اربح 7 ألعاب هنا وأعطيك تذكرة لأحلى مكان بالعصرية...','جاهز؟'],outro:'سويتها! سمعت الناس بدت تتجمع على الشاطئ... روح شوف شكو.'},
 {name:'الشاطئ',host:'angelina',bg:'bg_beach',col:['#7de3ff','#1fa6e0'],intro:['أهلاً بيك بالشاطئ!','الشمس حارة والألعاب أحر. اربح 7 وأگلك وين الوناسة الحقيقية.','جاهز؟'],outro:'كفو عليك! واحد اسمه ديك ينتظرك فوق الجرف...'},
 {name:'الجرف',host:'dick',bg:'bg_cliff',col:['#ffd27d','#ff8a00'],boss:'climb',intro:['ها، إنت النجم الجديد هالسنة؟','بس ما تگدر تكون بلياقتي وسرعتي!','تعال الحگني إذا تگدر!'],outro:'والله طلعت قوي... الكلوب فاتح الليلة. روح!'},
 {name:'الكلوب',host:'lucy',bg:'bg_club',col:['#c59bff','#8a4dff'],intro:['أهلاً بيك بالكلوب!','آني لوسي، والموسيقى تمشي بعروقي. تعرف ترقص؟','خلّي أشوف شعندك وأعطيك دخول VIP.'],outro:'جانت وناسة! طاقتك تجنن. الحلبة هي الجاية...'},
 {name:'الحلبة',host:'chuck',bg:'bg_title',col:['#ff9b9b','#e53935'],boss:'push',mix:true,intro:['شوف شوف... تحسب نفسك ماشي صح؟','آني ملك هالمكان من 5 سنين.','اربح 7 ألعاب، وبعدها واجهني!'],outro:'مستحيل! إنت ملك حفلات الجزيرة الجديد!'}];
function poolFor(i){const L=LOCS[i];return GAMES.filter(g=>!g.boss&&(L.mix?true:g.loc===i));}
// ---------- modern UI kit ----------
function glass(c,x,y,w,h,r,a){c.save();c.fillStyle=`rgba(20,10,45,${a==null?.55:a})`;rr(c,x,y,w,h,r);c.fill();c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=2;c.stroke();c.fillStyle='rgba(255,255,255,.07)';rr(c,x+3,y+3,w-6,h*.45,r);c.fill();c.restore();}
function pill(c,b,label,col,icon,size){const p=b.hit&&T-b.hit<.12;c.save();const y=b.y+(p?3:0);
 c.shadowColor=col?col[1]:'#ff4f8b';c.shadowBlur=24;c.shadowOffsetY=8;c.fillStyle=lg(c,0,y,0,y+b.h,col||['#ff7eb6','#ff2f7a']);rr(c,b.x,y,b.w,b.h,b.h/2);c.fill();c.shadowBlur=0;c.shadowOffsetY=0;
 c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2.5;rr(c,b.x+1.5,y+1.5,b.w-3,b.h-3,b.h/2);c.stroke();
 c.fillStyle=lg(c,0,y,0,y+b.h*.5,['rgba(255,255,255,.45)','rgba(255,255,255,0)']);rr(c,b.x+6,y+4,b.w-12,b.h*.48,b.h/2.4);c.fill();
 const s=size||b.h*.46;if(icon){c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.arc(b.x+b.w-b.h/2,y+b.h/2,b.h*.36,0,TAU);c.fill();c.font=`${b.h*.4}px system-ui`;c.textAlign='center';c.textBaseline='middle';c.fillText(icon,b.x+b.w-b.h/2,y+b.h/2+2);
  txt(c,label,b.x+(b.w-b.h)/2+6,y+b.h/2,s,'#fff',null,'rgba(0,0,0,.25)',6);}else txt(c,label,b.x+b.w/2,y+b.h/2,s,'#fff',null,'rgba(0,0,0,.25)',6);c.restore();}
function hitBtn(p,list){for(const b of list)if(inside(p,b)){b.hit=T;SFX.tap();return b;}return null;}
function logoAR(c,x,y,s){c.save();c.translate(x,y);c.scale(s,s);const k=1+Math.sin(T*2)*.015;c.scale(k,k);
 c.shadowColor='#ff2f7a';c.shadowBlur=40;txt(c,'جزيرة',0,-58,120,lg(c,0,-120,0,0,['#fff7c2','#ffb300']),null,'#3a0a3a',22);c.shadowBlur=0;
 txt(c,'الحفلات',0,58,130,lg(c,0,0,0,120,['#ffffff','#ff7eb6','#ff2f7a']),null,'#3a0a3a',22);
 c.save();c.translate(-205,-95);c.rotate(T*.6);for(let i=0;i<5;i++){c.rotate(TAU/5);ellipse(c,0,-20,13,22,'#ff7eb6','#3a0a3a',4);}ellipse(c,0,0,10,10,'#ffd54f','#3a0a3a',4);c.restore();c.restore();}
function sparks(c,n){c.save();for(let i=0;i<n;i++){const x=(i*197.3+T*20*(1+i%3))%W,y=H-((i*131.7+T*40*(1+i%4))%H);c.globalAlpha=.25+.5*Math.abs(Math.sin(T*2+i));c.fillStyle=i%2?'#ffe9a8':'#ffd0ea';c.beginPath();c.arc(x,y,2+i%3,0,TAU);c.fill();}c.restore();}
// ---------- Loading ----------
const Loading={p:0,ready:false,tips:['نصيحة: كل 3 ربحات تزيد السرعة!','نصيحة: البوس يحتاج تركيز، لا تستعجل.','نصيحة: جرّب وضع التحدي وكسّر رقمك القياسي.'],
 init(){loadAssets(v=>this.p=v,()=>{this.ready=true;this.rt=T;});},
 update(){if(this.ready&&T-this.rt>.6)go(Title);},
 draw(c){c.fillStyle=lg(c,0,0,0,H,['#2b0b4a','#7a1f6a','#ff7a59']);c.fillRect(0,0,W,H);if(ok(IMG.bg_title)){c.globalAlpha=Math.min(1,this.p*1.2);cover(c,IMG.bg_title,.5,.35);c.globalAlpha=1;}sparks(c,30);
  logoAR(c,W/2,H*.36,.9);const bw=Math.min(560,W*.5),bx=W/2-bw/2,by=H*.74;glass(c,bx-6,by-6,bw+12,34,17,.5);
  c.save();rr(c,bx,by,Math.max(22,bw*this.p),22,11);c.clip();c.fillStyle=lg(c,bx,0,bx+bw,0,['#ffd54f','#ff7eb6','#8a7dff']);c.fillRect(bx,by,bw,22);c.fillStyle='rgba(255,255,255,.35)';for(let x=-40+(T*80%40);x<bw;x+=40)c.fillRect(bx+x,by,14,22);c.restore();
  txt(c,Math.round(this.p*100)+'%',W/2,by+60,34,'#fff',null,'rgba(0,0,0,.35)',6);body(c,this.tips[Math.floor(T/2.5)%3],W/2,by+105,24,'rgba(255,255,255,.85)');}};
// ---------- Title ----------
const Title={init(){this.b={x:0,y:0,w:360,h:100};},
 draw(c){cover(c,IMG.bg_title,.55);c.fillStyle=lg(c,0,H*.4,0,H,['rgba(20,5,40,0)','rgba(20,5,40,.75)']);c.fillRect(0,0,W,H);sparks(c,20);
  person(c,W*.14,H+20,1.9,Object.assign({},CHARS.hero,{la:-2.8,ra:2.8,bob:-Math.abs(Math.sin(T*3))*18}));person(c,W*.86,H+20,1.9,Object.assign({},CHARS.helen,{bob:-Math.abs(Math.sin(T*3+1))*14}));
  logoAR(c,W/2,H*.3,1);this.b.x=W/2-180;this.b.y=H*.66+Math.sin(T*3)*4;pill(c,this.b,'العب',['#7dffb2','#14b87a'],'▶',50);
  body(c,'ريماك حديث للّعبة الكلاسيكية • الأصل © 2007 Gameloft',W/2,H-26,16,'rgba(255,255,255,.7)');},
 down(p){if(hitBtn(p,[this.b])){SFX.win();go(Menu);}}};
// ---------- Menu ----------
const Menu={btns(){const bw=Math.min(440,W*.34),x=W*.58-bw/2;return[{id:'story',l:'القصة',i:'🏝️',x,y:H*.2,w:bw,h:96},{id:'challenge',l:'التحدي',i:'🏆',x,y:H*.2+116,w:bw,h:96,c:['#7ec8ff','#2a6dff']},
  {id:'upd',l:'التحديثات',i:'⬇️',x,y:H*.2+232,w:bw,h:96,c:['#7dffb2','#14b87a']},{id:'sound',l:soundOn?'الصوت: شغّال':'الصوت: مطفي',i:soundOn?'🔊':'🔇',x,y:H*.2+348,w:bw,h:96,c:['#d8b4ff','#8a4dff']}];},
 draw(c){cover(c,IMG.bg_title,.5,.25);c.fillStyle=lg(c,0,0,W,0,['rgba(20,5,40,.1)','rgba(20,5,40,.65)']);c.fillRect(0,0,W,H);sparks(c,16);
  person(c,W*.2,H+10,2.4,Object.assign({},CHARS.hero,{bob:-Math.abs(Math.sin(T*2.4))*10}));logoAR(c,W*.22,H*.17,.5);
  this.bs=this.btns();this.bs.forEach(b=>{pill(c,b,b.l,b.c,b.i,44);if(b.id==='upd'&&UPD.avail){const r=20+Math.sin(T*6)*3;ellipse(c,b.x+18,b.y+14,r+12,r,'#ff2f5a','#fff',3);txt(c,'جديد',b.x+18,b.y+14,20,'#fff',null,false);}});
  // progress card
  const cx=W*.86,cy=H*.24;glass(c,cx-110,cy-70,220,300,24);txt(c,'تقدّمك',cx,cy-38,30,'#ffd54f');LOCS.forEach((L,i)=>{const y=cy+10+i*48;const open=i<SAVE.unlocked,done=SAVE.best['loc'+i];
   body(c,L.name,cx+70,y,22,open?'#fff':'rgba(255,255,255,.4)','', 'right');txt(c,done?'★':open?'○':'🔒',cx-70,y,28,done?'#ffd54f':'#fff',null,false);});
  body(c,'v'+UPD.cur.name,W-60,H-24,16,'rgba(255,255,255,.7)');},
 down(p){const b=hitBtn(p,this.bs||[]);if(!b)return;if(b.id==='story')go(MapS);if(b.id==='challenge')go(Pick);if(b.id==='upd')UPD.open();if(b.id==='sound')soundOn=!soundOn;}};
// ---------- Location select (cards) ----------
const MapS={sx:0,cards(){const cw=Math.min(300,W*.2),ch=H*.62,gap=26,tot=LOCS.length*cw+(LOCS.length-1)*gap;const x0=Math.max(40,(W-tot)/2)-this.sx;this.maxS=Math.max(0,tot-(W-80));
  return LOCS.map((L,i)=>({i,x:x0+(LOCS.length-1-i)*(cw+gap),y:H*.2,w:cw,h:ch}));},
 draw(c){cover(c,IMG.bg_title,.5,.55);sparks(c,14);txt(c,'اختر المكان',W/2,H*.1,64,'#ffd54f',null,'#3a0a3a',14);
  this.cs=this.cards();this.cs.forEach(k=>{const L=LOCS[k.i],open=k.i<SAVE.unlocked,done=SAVE.best['loc'+k.i];const lift=open?Math.sin(T*2+k.i)*5:0,y=k.y+lift;
   c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=30;c.shadowOffsetY=12;rr(c,k.x,y,k.w,k.h,28);c.fillStyle='#000';c.fill();c.restore();
   c.save();rr(c,k.x,y,k.w,k.h,28);c.clip();const im=IMG[L.bg];if(ok(im)){const s=k.h/im.naturalHeight;const w=im.naturalWidth*s;c.drawImage(im,k.x+k.w/2-w/2,y,w,k.h);}
    c.fillStyle=lg(c,0,y+k.h*.35,0,y+k.h,['rgba(0,0,0,0)','rgba(15,5,35,.92)']);c.fillRect(k.x,y,k.w,k.h);if(!open){c.fillStyle='rgba(20,20,30,.6)';c.fillRect(k.x,y,k.w,k.h);}c.restore();
   c.save();rr(c,k.x,y,k.w,k.h,28);c.lineWidth=4;c.strokeStyle=open?lg(c,0,y,0,y+k.h,L.col):'rgba(255,255,255,.3)';c.stroke();c.restore();
   if(open)person(c,k.x+k.w/2,y+k.h-70,.85,CHARS[L.host]);avatar(c,L.host,k.x+k.w-40,y+40,28,L.col[1]);
   txt(c,L.name,k.x+k.w/2,y+k.h-40,46,'#fff',null,'rgba(0,0,0,.4)',8);txt(c,(k.i+1)+'',k.x+36,y+40,40,'#fff',null,'rgba(0,0,0,.4)',8);
   if(!open)txt(c,'🔒',k.x+k.w/2,y+k.h*.42,80,'#fff',null,false);if(done)txt(c,'★',k.x+36,y+92,50,'#ffd54f');});
  backBtn(c);},
 down(p){this.dx=p.x;this.mv=0;},move(p){if(ptr.down&&this.dx!=null){const d=p.x-this.dx;this.sx=clamp(this.sx+d,0,this.maxS||0);this.mv+=Math.abs(d);this.dx=p.x;}},
 up(p){this.dx=null;if(this.mv>12)return;if(backHit(p))return go(Menu);for(const k of this.cs||[])if(inside(p,k)){if(k.i>=SAVE.unlocked){toast('اربح المكان اللي قبله أول');return;}SFX.tap();Dialog.open(k.i);}}};
let toastMsg=null,toastT=0;function toast(m){toastMsg=m;toastT=T;SFX.bad();}
function drawToast(c){if(toastMsg&&T-toastT<1.8){c.save();c.globalAlpha=Math.min(1,(1.8-(T-toastT))*3);glass(c,W/2-300,H/2-46,600,92,46,.8);txt(c,toastMsg,W/2,H/2,38,'#ffd54f',null,false);c.restore();}}
const backB={x:0,y:22,w:150,h:74};function backBtn(c){backB.x=W-backB.w-24;pill(c,backB,'رجوع',['#ffffff55','#ffffff22'],'➜',30);drawToast(c);}function backHit(p){if(inside(p,backB)){SFX.tap();return true;}return false;}
// ---------- Dialogue ----------
const Dialog={open(i,lines,after){this.loc=i;this.lines=lines||LOCS[i].intro;this.k=0;this.kt=T;this.after=after||(()=>Round.start(i,'story'));go(this);},
 draw(c){const L=LOCS[this.loc];cover(c,IMG[L.bg],.5,.35);sparks(c,10);person(c,W*.2,H+30,2.7,Object.assign({},CHARS[L.host],{bob:Math.sin(T*2)*4}));
  const bw=W*.56,bh=H*.42,bx=W*.38,by=H*.3;glass(c,bx,by,bw,bh,36,.82);c.save();c.fillStyle='rgba(20,10,45,.82)';c.beginPath();c.moveTo(bx,by+bh*.55);c.lineTo(bx-50,by+bh*.72);c.lineTo(bx,by+bh*.78);c.fill();c.restore();
  const tag={x:bx+bw-240,y:by-34,w:220,h:64};pill(c,tag,AR_NAMES[L.host],L.col,null,34);
  const shown=this.lines[this.k];const n=Math.min(shown.length,Math.floor((T-this.kt)*45));body(c,shown.slice(0,n),bx+bw-40,by+80,36,'#fff',bw-80,'right');
  txt(c,'اضغط للمتابعة ◀',bx+150,by+bh-36,26,'#ffd54f',null,false);
  for(let i=0;i<this.lines.length;i++)ellipse(c,bx+bw/2-(this.lines.length-1)*12+i*24,by+bh+26,i===this.k?9:6,i===this.k?9:6,i===this.k?'#ffd54f':'rgba(255,255,255,.5)');},
 down(){SFX.tap();if((T-this.kt)*45<this.lines[this.k].length){this.kt=-99;return;}this.k++;this.kt=T;if(this.k>=this.lines.length)this.after();}};
// ---------- round flow ----------
const Round={start(loc,mode,only){this.bossTime=false;this.spedFor={};this.loc=loc;this.mode=mode;this.only=only;this.lives=4;this.wins=0;this.score=0;this.sp=1;this.need=mode==='story'?7:Infinity;this.next();},
 next(){if(this.bossTime){this.g=GAMES.find(x=>x.id===LOCS[this.loc].boss);return Banner.show('البوس!',()=>Intro.show());}const pool=this.only?[this.only]:poolFor(this.loc);let g;do{g=pool[Math.floor(Math.random()*pool.length)];}while(pool.length>1&&g===this.lastG);this.lastG=g;this.g=g;
  if(this.wins>0&&this.wins%3===0&&!this.spedFor[this.wins]){this.spedFor[this.wins]=1;this.sp+=.18;Banner.show('السرعة تزيد!',()=>Intro.show());}else Intro.show();}};
function locBG(c){const L=LOCS[Round.loc];const bk=(GBG[Round.g&&Round.g.id]||[L.bg])[0];cover(c,IMG[bk],.5,.5);}
const Intro={show(){go(this);SFX.whoosh();},update(){if(this.t>1.35)Play.begin();},
 draw(c){locBG(c);c.fillStyle=lg(c,0,0,0,H,['rgba(30,5,60,.2)','rgba(30,5,60,.7)']);c.fillRect(0,0,W,H);
  const k=Math.min(1,this.t*4),s=.3+k*.7+Math.sin(this.t*12)*.03*(1-k);c.save();c.translate(W/2,H*.42);c.rotate(-.04);c.scale(s,s);c.shadowColor='#ff2f7a';c.shadowBlur=40;txt(c,Round.g.verb,0,0,150,lg(c,0,-80,0,80,['#fff7c2','#ffb300']),null,'#3a0a3a',22);c.restore();
  const hb={x:W/2-340,y:H*.62,w:680,h:70};glass(c,hb.x,hb.y,hb.w,hb.h,35,.6);body(c,Round.g.hint,W/2,hb.y+35,28,'#fff');txt(c,Round.g.name,W/2,H*.2,40,'#ffd54f',null,'rgba(0,0,0,.4)',8);hud(c);}};
const Banner={show(m,after){this.m=m;this.after=after;go(this);SFX.win();},update(){if(this.t>1.3)this.after();},
 draw(c){locBG(c);c.fillStyle='rgba(255,60,120,.55)';c.fillRect(0,0,W,H);c.save();c.translate(W/2,H/2);c.rotate(-.06);c.fillStyle='rgba(20,5,40,.85)';c.fillRect(-W,-80,W*2,160);const s=1+Math.sin(this.t*10)*.05;c.scale(s,s);txt(c,this.m,0,0,120,'#ffd54f',null,'#3a0a3a',18);c.restore();hud(c);}};
function hud(c){const R=Round;glass(c,20,16,280,70,35,.55);for(let i=0;i<4;i++){const on=i<R.lives;c.save();c.translate(58+i*62,51);c.scale(on?1:.8,on?1:.8);txt(c,'♥',0,0,58,on?'#ff3d6e':'rgba(255,255,255,.25)',null,on?'#fff':false,5);c.restore();}
 const bx=W-300;glass(c,bx,16,280,70,35,.55);if(R.mode==='story'){if(R.bossTime)txt(c,'البوس',bx+140,51,40,'#ff6b6b');else for(let i=0;i<R.need;i++){const x=bx+40+i*34;ellipse(c,x,51,12,12,i<R.wins?'#ffd54f':'rgba(255,255,255,.25)',i<R.wins?'#fff':null,3);}}
 else txt(c,R.score+'',bx+140,51,44,'#ffd54f');}
const Play={begin(){const R=Round;this.g={sp:R.sp,t:0,done:null};R.g.init(this.g);go(this);},
 update(dt){const g=this.g,G=Round.g;g.t+=dt;G.update(g,dt);const dur=G.dur/Math.sqrt(g.sp);if(!g.done&&g.t>=dur){if(G.timeout)G.timeout(g);else end(g,!!G.winOnTimeout);}if(g.done&&g.t-g.doneT>1.0)Result.show(g.done==='win');},
 draw(c){const g=this.g,G=Round.g;BGCTX=G.id;drawGameBG(c,G.id);G.draw(g,c);BGCTX=null;const dur=G.dur/Math.sqrt(g.sp),f=Math.max(0,1-g.t/dur);
  if(!g.done){const x=W/2,y=56,r=38;ellipse(c,x,y,r+8,r+8,'rgba(20,10,45,.6)');c.save();c.lineWidth=10;c.lineCap='round';c.strokeStyle='rgba(255,255,255,.2)';c.beginPath();c.arc(x,y,r,0,TAU);c.stroke();
   c.strokeStyle=f<.3?'#ff3d6e':'#ffd54f';c.beginPath();c.arc(x,y,r,-Math.PI/2,-Math.PI/2+TAU*f);c.stroke();c.restore();txt(c,Math.ceil(dur*f)+'',x,y,40,'#fff',null,false);}
  if(g.done){const k=Math.min(1,(g.t-g.doneT)*5);c.save();c.translate(W/2,H*.32);c.scale(.5+k*.5,.5+k*.5);txt(c,g.done==='win'?'رهيب!':'أوووف!',0,0,120,g.done==='win'?'#7dffb2':'#ff4f6e',null,'#3a0a3a',18);c.restore();}
  hud(c);},
 down(p){const G=Round.g;G.down&&G.down(this.g,p);},move(p){const G=Round.g;G.move&&G.move(this.g,p);},up(p,s){const G=Round.g;G.up&&G.up(this.g,p,s);}};
const WORDS_W=['رهيب','كفو','وحش'],WORDS_L=['خسارة','ضعيف','حظ أوفر'];
const Result={show(win){const R=Round;this.win=win;if(win){R.wins++;R.score+=Math.round(100*R.sp);burst(W/2,H/2,60,PARTY,700);SFX.win();}else{R.lives--;SFX.lose();}this.word=(win?WORDS_W:WORDS_L)[Math.floor(Math.random()*3)];go(this);},
 update(){if(this.t<1.4)return;const R=Round;if(R.lives<=0)return End.show(false);if(this.win&&R.g.boss)return End.show(true);if(!this.win&&R.g.boss)return R.next();
  if(R.wins>=R.need){if(LOCS[R.loc].boss&&R.mode==='story'&&!R.bossTime){R.bossTime=true;return R.next();}return End.show(true);}R.next();},
 draw(c){locBG(c);c.fillStyle=this.win?'rgba(20,184,122,.45)':'rgba(120,20,50,.55)';c.fillRect(0,0,W,H);sparks(c,this.win?24:0);
  person(c,W/2,H+20,2.3,Object.assign({},CHARS.hero,{sad:!this.win,la:this.win?-2.8:0,ra:this.win?2.8:0,bob:this.win?-Math.abs(Math.sin(T*10))*30:0}));
  c.save();c.translate(W/2,H*.2);c.rotate(-.05);txt(c,this.word+'!',0,0,120,this.win?'#ffd54f':'#fff',null,'#3a0a3a',18);c.restore();hud(c);}};
const End={show(win){this.win=win;const R=Round;if(R.mode==='story'&&win){SAVE.best['loc'+R.loc]=1;if(SAVE.unlocked<=R.loc+1&&R.loc+1<LOCS.length)SAVE.unlocked=R.loc+2;save();}
  if(R.mode==='challenge'){const k=R.only.id;if((SAVE.best[k]||0)<R.score){SAVE.best[k]=R.score;save();}}go(this);win?SFX.win():SFX.lose();if(win)burst(W/2,H*.3,120,PARTY,900);},
 btns(){return[{id:'again',l:'العب مرة ثانية',i:'↻',x:W/2+20,y:H-150,w:400,h:96,c:['#7dffb2','#14b87a']},{id:'map',l:'القائمة',i:'☰',x:W/2-420,y:H-150,w:400,h:96,c:['#7ec8ff','#2a6dff']}];},
 draw(c){const R=Round,L=LOCS[R.loc];cover(c,IMG[L.bg],.5,.45);sparks(c,this.win?30:0);
  if(this.win)person(c,W*.15,H+20,2.2,Object.assign({},CHARS.hero,{la:-2.8,ra:2.8,bob:-Math.abs(Math.sin(T*6))*20}));person(c,W*.85,H+20,2,Object.assign({},CHARS[L.host],{flip:true,sad:this.win&&R.loc>=2}));
  const pw=Math.min(760,W*.55),px=W/2-pw/2,py=H*.12;glass(c,px,py,pw,H*.56,36,.75);
  txt(c,this.win?(R.mode==='story'?'خلّصت '+L.name+'!':'خلّصت!'):'انتهت اللعبة',W/2,py+70,70,this.win?'#ffd54f':'#ff6b8a',null,'#3a0a3a',14);
  txt(c,R.mode==='story'?('الربحات: '+R.wins):('نقاطك: '+R.score),W/2,py+160,48,'#fff',null,'rgba(0,0,0,.3)',8);
  if(R.mode==='challenge')txt(c,'أفضل رقم: '+(SAVE.best[R.only.id]||0),W/2,py+225,34,'#7dffb2',null,false);if(this.win&&R.mode==='story')body(c,L.outro||'',W/2,py+230,26,'#fff',pw-80);
  this.bs=this.btns();this.bs.forEach(b=>pill(c,b,b.l,b.c,b.i,38));},
 down(p){const b=hitBtn(p,this.bs||[]);if(!b)return;const R=Round;if(b.id==='again')R.mode==='story'?Round.start(R.loc,'story'):Round.start(R.loc,'challenge',R.only);else go(R.mode==='story'?MapS:Pick);}};
// ---------- Challenge list ----------
const Pick={sy:0,
 draw(c){cover(c,IMG.bg_club,.5,.55);const cols=W>1350?4:3,bw=Math.min(340,(W-140-(cols-1)*22)/cols),bh=120,x0=W/2-(cols*bw+(cols-1)*22)/2;
  this.max=Math.max(0,140+Math.ceil(GAMES.length/cols)*(bh+22)-H+30);this.sy=clamp(this.sy,0,this.max);
  this.items=GAMES.map((g,i)=>({g,x:x0+(cols-1-(i%cols))*(bw+22),y:130+Math.floor(i/cols)*(bh+22)-this.sy,w:bw,h:bh}));
  c.save();c.beginPath();c.rect(0,112,W,H);c.clip();this.items.forEach(it=>{if(it.y>H||it.y<-bh)return;const L=LOCS[it.g.loc];
   c.save();rr(c,it.x,it.y,it.w,it.h,24);c.clip();const im=IMG[(GBG[it.g.id]||[L.bg])[0]];if(ok(im)){const s=it.w/im.naturalWidth;c.drawImage(im,it.x,it.y-im.naturalHeight*s*.3,it.w,im.naturalHeight*s);}
   c.fillStyle=lg(c,it.x,0,it.x+it.w,0,['rgba(15,5,35,.25)','rgba(15,5,35,.9)']);c.fillRect(it.x,it.y,it.w,it.h);c.restore();
   c.save();rr(c,it.x,it.y,it.w,it.h,24);c.lineWidth=3;c.strokeStyle=it.g.boss?'#ff6b6b':'rgba(255,255,255,.4)';c.stroke();c.restore();
   txt(c,it.g.name,it.x+it.w-22,it.y+44,Math.min(36,bw/9),'#fff','right','rgba(0,0,0,.4)',6);body(c,L.name+(it.g.boss?' • بوس':''),it.x+it.w-22,it.y+88,18,it.g.boss?'#ffb3b3':'#ffd54f','', 'right');
   txt(c,'★ '+(SAVE.best[it.g.id]||0),it.x+60,it.y+it.h/2,30,'#ffd54f',null,'rgba(0,0,0,.4)',6);});c.restore();
  c.fillStyle=lg(c,0,0,0,112,['rgba(15,5,35,.95)','rgba(15,5,35,.6)']);c.fillRect(0,0,W,112);txt(c,'التحدي',W/2,58,58,'#ffd54f',null,'#3a0a3a',12);backBtn(c);},
 down(p){this.dragY=p.y;this.moved=0;},move(p){if(ptr.down&&this.dragY!=null){const d=p.y-this.dragY;this.sy-=d;this.moved+=Math.abs(d);this.dragY=p.y;}},
 up(p){this.dragY=null;if(this.moved>15)return;if(backHit(p))return go(Menu);for(const it of this.items||[])if(p.y>112&&inside(p,it)){SFX.tap();Round.start(it.g.loc,'challenge',it.g);}}};
window.onBack=function(){if(scene===Menu||scene===Title||scene===Loading)return false;if(scene===UpdateS){if(UPD.state!=='down')go(UPD.back||Menu);return true;}if(scene===Play||scene===Intro||scene===Result||scene===Banner)go(Round.mode==='story'?MapS:Pick);else go(Menu);return true;};
go(Loading);
