/* ===== ترقية بصرية: أطلس مرسوم إجرائيًا + شخصيات مفصلية + حركات =====
   كل الخامات CanvasTexture مولّدة بالكود (أوفلاين بالكامل، بدون أصول خارجية). */
function vxCanvas(w,h,fn){let c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"),w,h);
 let t=new f.CanvasTexture(c);t.wrapS=t.wrapT=f.RepeatWrapping;t.colorSpace=f.SRGBColorSpace;t.anisotropy=4;return t;}
function vxSpeckle(g,w,h,n,cols,a0,a1,s0,s1){for(let i=0;i<n;i++){g.globalAlpha=a0+Math.random()*(a1-a0);
 g.fillStyle=cols[(Math.random()*cols.length)|0];let s=s0+Math.random()*(s1-s0);
 g.fillRect(Math.random()*w,Math.random()*h,s,s);}g.globalAlpha=1;}
/* حبيبات رمل/حجر فاتحة تُضرب في لون الرؤوس (vertexColors) */
var vxTexGrain=vxCanvas(256,256,(g,w,h)=>{g.fillStyle="#f2ead8";g.fillRect(0,0,w,h);
 vxSpeckle(g,w,h,3400,["#c9b183","#fffaf0","#a98f5c","#e6d9ba"],.35,.85,1,4);
 g.globalAlpha=.10;g.strokeStyle="#b39a68";for(let y=0;y<h;y+=14){g.beginPath();
  for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x*.05+y)*3);g.stroke();}g.globalAlpha=1;});
/* كتل حجرية بملاط + نقوش هيروغليفية مبسطة للمعابد والأهرام والمسلات */
var vxTexStone=vxCanvas(256,256,(g,w,h)=>{g.fillStyle="#e9dcbc";g.fillRect(0,0,w,h);
 vxSpeckle(g,w,h,1500,["#d3bd8d","#f7efdb","#bfa678"],.2,.55,1,3);
 let bh=64;g.strokeStyle="rgba(120,92,52,.5)";g.lineWidth=3;
 for(let y=0;y<=h;y+=bh){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();
  let off=(y/bh%2)*64;for(let x=off;x<w+128;x+=128){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+bh);g.stroke();}}
 g.strokeStyle="rgba(146,104,44,.55)";g.fillStyle="rgba(146,104,44,.55)";g.lineWidth=2.4;
 let glyph=(x,y,k)=>{g.save();g.translate(x,y);
  if(k===0){g.beginPath();g.arc(0,0,7,0,6.3);g.stroke();g.beginPath();g.arc(0,0,2.4,0,6.3);g.fill();}
  else if(k===1){g.beginPath();g.ellipse(0,0,4.4,6.4,0,0,6.3);g.stroke();g.beginPath();g.moveTo(0,6);g.lineTo(0,15);
   g.moveTo(-6,9);g.lineTo(6,9);g.stroke();}
  else if(k===2){g.beginPath();g.moveTo(-11,0);g.quadraticCurveTo(0,-9,11,0);g.quadraticCurveTo(0,6,-11,0);g.stroke();
   g.beginPath();g.arc(0,-1,3,0,6.3);g.fill();}
  else if(k===3){g.beginPath();for(let i=0;i<4;i++){g.moveTo(-12+i*7,4);g.lineTo(-8+i*7,-4);g.lineTo(-4+i*7,4);}g.stroke();}
  else if(k===4){g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(9,-2,4,7);g.lineTo(-6,7);
   g.quadraticCurveTo(-8,-3,0,-9);g.stroke();g.beginPath();g.arc(2,-4,1.8,0,6.3);g.fill();}
  else{g.beginPath();g.moveTo(-8,8);g.lineTo(0,-9);g.lineTo(8,8);g.closePath();g.stroke();}
  g.restore();};
 for(let r=0;r<4;r++)for(let c=0;c<4;c++)glyph(32+c*64+(r%2)*18,32+r*bh,(r*4+c)%6);});
var vxTexWater=vxCanvas(256,256,(g,w,h)=>{g.fillStyle="#2e7f96";g.fillRect(0,0,w,h);
 for(let i=0;i<90;i++){g.globalAlpha=.12+Math.random()*.3;g.strokeStyle=i%3?"#bfeef5":"#1c5a70";
  g.lineWidth=1+Math.random()*2;let y=Math.random()*h,x=Math.random()*w,l=14+Math.random()*46;
  g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y-3-Math.random()*4,x+l,y);g.stroke();}
 g.globalAlpha=1;});
vxTexWater.repeat.set(46,46);
function vxTexFace(skin,hair,opts){opts=opts||{};return vxCanvas(256,256,(g,w,h)=>{
 g.fillStyle=skin;g.fillRect(0,0,w,h);
 vxSpeckle(g,w,h,500,["rgba(0,0,0,.5)","rgba(255,255,255,.6)"],.03,.08,1,2);
 /* الوجه عند u=0.25 (اتجاه +Z في SphereGeometry) */
 let cx=w*.25;
 g.fillStyle=hair;g.fillRect(0,0,w,58);g.fillRect(w*.55,0,w*.45,h); /* شعر خلفي */
 g.beginPath();g.ellipse(cx,66,44,30,0,Math.PI,0);g.fill(); /* خط الشعر */
 g.fillStyle=skin;g.beginPath();g.ellipse(cx,128,40,58,0,0,6.3);g.fill();
 let shade=g.createLinearGradient(cx-40,0,cx+40,0);
 shade.addColorStop(0,"rgba(90,40,10,.28)");shade.addColorStop(.5,"rgba(255,240,210,.10)");
 shade.addColorStop(1,"rgba(90,40,10,.28)");g.fillStyle=shade;
 g.beginPath();g.ellipse(cx,128,40,58,0,0,6.3);g.fill();
 if(opts.beard){g.fillStyle=hair;g.beginPath();g.ellipse(cx,168,30,26,0,0,Math.PI);g.fill();}
 /* حواجب + عيون بكحل فرعوني */
 g.strokeStyle="#1c1006";g.lineWidth=5;g.lineCap="round";
 for(let s of[-1,1]){g.beginPath();g.moveTo(cx+s*10,104);g.quadraticCurveTo(cx+s*24,97,cx+s*36,102);g.stroke();}
 for(let s of[-1,1]){let ex=cx+s*21;
  g.fillStyle="#fff8ec";g.beginPath();g.ellipse(ex,118,11,6.4,0,0,6.3);g.fill();
  g.fillStyle=opts.eye||"#241203";g.beginPath();g.arc(ex,118,4.6,0,6.3);g.fill();
  g.fillStyle="#fff";g.beginPath();g.arc(ex-1.6,116.4,1.5,0,6.3);g.fill();
  g.strokeStyle="#140a02";g.lineWidth=3.4;g.beginPath();
  g.moveTo(ex-11,118);g.quadraticCurveTo(ex,110,ex+11,118);
  g.lineTo(ex+s*17,114);g.stroke();}
 /* أنف + فم */
 g.strokeStyle="rgba(96,44,14,.8)";g.lineWidth=3;g.beginPath();
 g.moveTo(cx,122);g.lineTo(cx-3,140);g.quadraticCurveTo(cx,145,cx+5,141);g.stroke();
 g.strokeStyle=opts.lips||"#8a3b26";g.lineWidth=4;g.beginPath();
 g.moveTo(cx-13,158);g.quadraticCurveTo(cx,164,cx+13,158);g.stroke();
 g.fillStyle="rgba(200,90,50,.20)";
 for(let s of[-1,1]){g.beginPath();g.ellipse(cx+s*29,142,9,6,0,0,6.3);g.fill();}
 if(opts.gold){g.strokeStyle="#e8b93c";g.lineWidth=4;g.beginPath();
  g.moveTo(cx-40,74);g.quadraticCurveTo(cx,58,cx+40,74);g.stroke();}
});}
function vxTexCloth(base,stripe,trim){return vxCanvas(256,256,(g,w,h)=>{
 g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let x=0;x<w;x+=32){g.fillStyle=stripe;g.globalAlpha=.34;g.fillRect(x,0,11,h);}
 g.globalAlpha=1;vxSpeckle(g,w,h,700,["rgba(0,0,0,.6)","rgba(255,255,255,.7)"],.03,.09,1,2);
 g.fillStyle=trim;g.fillRect(0,0,w,20);g.fillRect(0,h-24,w,24);
 g.fillStyle="rgba(255,220,120,.9)";
 for(let x=8;x<w;x+=24){g.beginPath();g.arc(x,10,4,0,6.3);g.fill();
  g.save();g.translate(x,h-12);g.rotate(Math.PI/4);g.fillRect(-4,-4,8,8);g.restore();}
});}
var vxTexWrap=vxCanvas(256,256,(g,w,h)=>{g.fillStyle="#cfc0a0";g.fillRect(0,0,w,h);
 for(let y=0;y<h;y+=26){g.fillStyle=y%52?"#bfae8c":"#ddd0b2";g.fillRect(0,y,w,22);
  g.fillStyle="rgba(96,74,40,.55)";g.fillRect(0,y+22,w,4);
  g.save();g.translate(0,y+11);g.rotate(.03);g.fillStyle="rgba(120,96,58,.35)";
  g.fillRect(-10,-2,w+20,3);g.restore();}
 vxSpeckle(g,w,h,900,["#8a744c","#efe4c8","#6e5836"],.15,.4,1,4);});
function vxTexFur(base,dark,light,spots){return vxCanvas(256,256,(g,w,h)=>{
 g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<1500;i++){g.globalAlpha=.10+Math.random()*.25;
  g.strokeStyle=Math.random()<.5?dark:light;g.lineWidth=1+Math.random()*1.6;
  let x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);
  g.lineTo(x+2-Math.random()*4,y+7+Math.random()*9);g.stroke();}
 g.globalAlpha=1;
 if(spots)for(let i=0;i<70;i++){g.globalAlpha=.35+Math.random()*.4;g.fillStyle=dark;
  g.beginPath();g.ellipse(Math.random()*w,Math.random()*h,4+Math.random()*9,3+Math.random()*6,Math.random()*3,0,6.3);g.fill();}
 g.globalAlpha=1;});}
function vxTexScales(base,dark,light){return vxCanvas(256,256,(g,w,h)=>{
 g.fillStyle=dark;g.fillRect(0,0,w,h);
 for(let y=0;y<h+24;y+=22)for(let x=-24;x<w+24;x+=26){let ox=(y/22%2)*13;
  g.fillStyle=base;g.beginPath();g.ellipse(x+ox,y,14,12,0,0,6.3);g.fill();
  g.fillStyle=light;g.globalAlpha=.5;g.beginPath();g.ellipse(x+ox-3,y-4,7,5,-.5,0,6.3);g.fill();g.globalAlpha=1;}
});}
var vxTexWood=vxCanvas(256,256,(g,w,h)=>{g.fillStyle="#8a5c30";g.fillRect(0,0,w,h);
 for(let x=0;x<w;x+=42){g.fillStyle=x%84?"#96682f":"#7c5026";g.fillRect(x,0,40,h);
  g.fillStyle="rgba(40,20,4,.7)";g.fillRect(x+40,0,2,h);}
 for(let i=0;i<130;i++){g.globalAlpha=.14+Math.random()*.2;g.strokeStyle="#5a3a16";
  let x=Math.random()*w;g.beginPath();g.moveTo(x,0);
  g.bezierCurveTo(x+4,h*.3,x-4,h*.6,x+2,h);g.stroke();}
 g.globalAlpha=1;});
var vxMatCache={};
function vxM(key,opts){if(!vxMatCache[key])vxMatCache[key]=new f.MeshLambertMaterial(opts);return vxMatCache[key];}
function vxSkinMat(skin,hair,opts){let k="face"+skin+hair+JSON.stringify(opts||{});
 return vxM(k,{map:vxTexFace(skin,hair,opts)});}
var vxSPH=new f.SphereGeometry(1,16,12),vxSPHLO=new f.SphereGeometry(1,11,8),
 vxBOX=new f.BoxGeometry(1,1,1),vxCYL=new f.CylinderGeometry(1,1,1,12),
 vxCYL6=new f.CylinderGeometry(1,1,1,6),vxCONE=new f.ConeGeometry(1,1,10),
 vxCAP=new f.CapsuleGeometry(.5,1,4,10),vxTOR=new f.TorusGeometry(1,.16,8,20);
function vxP(parent,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){let m=new f.Mesh(geo,mat);
 m.position.set(x||0,y||0,z||0);m.scale.set(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz);
 m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;parent.add(m);return m;}
function vxEll(parent,mat,x,y,z,rx,ry,rz,lo){return vxP(parent,lo?vxSPHLO:vxSPH,mat,x,y,z,rx,ry,rz);}
function vxPivot(parent,x,y,z){let g=new f.Group();g.position.set(x,y,z);parent.add(g);return g;}
/* طرف من قطعتين: مفصل علوي + مفصل سفلي + نهاية (يد/قدم) */
function vxLimb(parent,x,y,z,len1,len2,r1,r2,mat,mat2){
 let j=vxPivot(parent,x,y,z);
 vxP(j,vxCAP,mat,0,-len1/2,0,r1*2,len1/2,r1*2);
 let k=vxPivot(j,0,-len1,0);
 vxP(k,vxCAP,mat2||mat,0,-len2/2,0,r2*2,len2/2,r2*2);
 let end=vxPivot(k,0,-len2,0);
 return{j:j,k:k,end:end};}
var vxBlobMat=new f.MeshBasicMaterial({color:0x1a1206,transparent:true,opacity:.34,depthWrite:false});
var vxBlobGeo=new f.CircleGeometry(1,20);
function vxBlob(parent,rx,rz,z){let m=new f.Mesh(vxBlobGeo,vxBlobMat);
 m.rotation.x=-Math.PI/2;m.position.set(0,.045,z||0);m.scale.set(rx,rz,1);m.renderOrder=1;
 parent.add(m);return m;}
function vxGold(e){return vxM("gold"+(e||0),{color:0xe8b93c,emissive:e||0x553a00});}
function vxDark(c){return vxM("c"+c,{color:c});}
/* تحويل هندسة دعائم مدمجة: دوران كامل + مقياس + موضع + لون */
function vxGeo(list,geo,color,x,y,z,rx,ry,rz,sx,sy,sz){
 let g=geo.index?geo.toNonIndexed():geo;
 let m=new f.Matrix4().compose(new f.Vector3(x,y,z),
  new f.Quaternion().setFromEuler(new f.Euler(rx||0,ry||0,rz||0)),
  new f.Vector3(sx===undefined?1:sx,sy===undefined?1:sy,sz===undefined?1:sz));
 g.applyMatrix4(m);list.push($(g,color));return g;}
function vxGlyphs(e){return e.glyphs||e;}
/* ===== محرّك الحركة: مشي مفصلي بأطوار متقابلة + خمول + وميض إصابة ===== */
function vxAnim(c,dt){
 let mesh=c.mesh||c,u=mesh.userData,j=u.j;if(!j)return;
 let now=performance.now()/1000,seed=u.seed||0;
 if(u._lx===undefined){u._lx=mesh.position.x;u._lz=mesh.position.z;u._ph=Math.random()*6.28;u._amp=0;}
 let dx=mesh.position.x-u._lx,dz=mesh.position.z-u._lz;
 u._lx=mesh.position.x;u._lz=mesh.position.z;
 let sp=dt>0?Math.hypot(dx,dz)/dt:0;if(sp>14)sp=0; /* قفزة انتقال لا تُحسب سرعة */
 let kind=u.kind||"biped";
 /* سعة وطور متناسبان مع طول الخطوة لكل نوع حتى لا تنزلق الأقدام */
 let stride={camel:.9,ibis:.7,scarab:.8,scorpion:1.5,croc:1.7,boss:2.1,
   quad:2.3,cat:1.6,mummy:1.9}[kind]||2.2;
 let target=Math.min(1,sp/stride);
 u._amp+=(target-u._amp)*Math.min(1,dt*7);
 let amp=u._amp;
 let rate={camel:2.05,ibis:3.4,scarab:5.5,scorpion:4.6,croc:3.4,boss:1.9,
   quad:2.7,cat:3.6,mummy:2.5}[kind]||2.7;
 u._ph+=dt*(sp>.05?Math.max(1.1,sp*rate):1.6);
 let ph=u._ph,s=Math.sin(ph),co=Math.cos(ph);
 let idle=1-amp;
 if(j.body){let base=j.bodyY||0;
  j.body.position.y=base+Math.abs(Math.sin(ph))*.055*amp+Math.sin(now*1.9+seed)*.008*idle;
  j.body.rotation.z=s*.045*amp*(kind==="camel"?1.7:1);
  j.body.rotation.x=(j.lean||0)+amp*.09;}
 if(j.torso){j.torso.rotation.y=s*.07*amp;
  let br=1+Math.sin(now*2.1+seed)*.012*idle;j.torso.scale.set(1,br,1);}
 if(j.head){j.head.rotation.y=Math.sin(now*.55+seed*2)*.5*idle+s*.05*amp;
  j.head.rotation.x=(j.headTilt||0)+Math.sin(now*1.3+seed)*.05*idle-co*.04*amp;
  j.head.rotation.z=(j.headRoll||0)+s*.03*amp;}
 let legSwing=(L,p,a)=>{if(!L)return;let pp=ph+p;
  L.j.rotation.x=-Math.sin(pp)*.72*a;
  L.k.rotation.x=(.06+Math.max(0,-Math.sin(pp+.95))*.95)*a+.03;
  if(L.end)L.end.rotation.x=(Math.sin(pp)*.5-Math.max(0,-Math.sin(pp+.95))*.4)*a;};
 let armSwing=(A,p,a,base,elbow)=>{if(!A)return;let pp=ph+p;
  A.j.rotation.x=(base||0)+Math.sin(pp)*.58*a;
  A.k.rotation.x=-(elbow===undefined?.55:elbow)-Math.max(0,Math.sin(pp))*.38*a;};
 if(kind==="biped"||kind==="villager"){
  legSwing(j.legL,0,amp);legSwing(j.legR,Math.PI,amp);
  armSwing(j.armL,0,amp,-.04);armSwing(j.armR,Math.PI,amp,-.04);
  if(j.armL)j.armL.j.rotation.z=.10+Math.sin(now*1.7+seed)*.03*idle;
  if(j.armR)j.armR.j.rotation.z=-.10-Math.cos(now*1.6+seed)*.03*idle;
 }else if(kind==="mummy"){
  legSwing(j.legL,0,amp*.5);legSwing(j.legR,Math.PI,amp*.5);
  for(let A of[j.armL,j.armR])if(A){
   A.j.rotation.x=-1.28+s*.10*(amp+.3)+Math.sin(now*.9+seed+(A===j.armL?0:2))*.06;
   A.k.rotation.x=-.18+Math.sin(now*1.4+seed)*.10;}
  if(j.armL)j.armL.j.rotation.z=.22;if(j.armR)j.armR.j.rotation.z=-.22;
  if(j.body)j.body.rotation.z=s*.09*(amp+.25);
 }else if(kind==="boss"){
  legSwing(j.legL,0,amp*.85);legSwing(j.legR,Math.PI,amp*.85);
  armSwing(j.armL,0,amp,-.05,.5);
  if(j.armR){j.armR.j.rotation.x=-.30+s*.16*amp;j.armR.k.rotation.x=-.30;
   j.armR.j.rotation.z=-.16;}
  if(j.armL)j.armL.j.rotation.z=.14;
 }else if(kind==="quad"||kind==="cat"){
  legSwing(j.legFL,0,amp);legSwing(j.legBR,0,amp);
  legSwing(j.legFR,Math.PI,amp);legSwing(j.legBL,Math.PI,amp);
  if(j.neck)j.neck.rotation.x=(j.neckBase||0)+co*.07*amp+Math.sin(now*1.2+seed)*.04*idle;
  if(j.tail){j.tail.rotation.y=Math.sin(now*(kind==="cat"?2.2:3.1)+seed)*.45;
   j.tail.rotation.x=(j.tailBase||0)+s*.08*amp;}
  if(j.earL&&Math.sin(now*.7+seed*3)>.96)j.earL.rotation.z=.5;else if(j.earL)j.earL.rotation.z=0;
 }else if(kind==="camel"){
  legSwing(j.legFL,0,amp*.8);legSwing(j.legBL,0,amp*.8); /* مشية البعير: نفس الجهة معًا */
  legSwing(j.legFR,Math.PI,amp*.8);legSwing(j.legBR,Math.PI,amp*.8);
  if(j.neck){j.neck.rotation.z=s*.07*amp;j.neck.rotation.x=(j.neckBase||0)+co*.05*amp;}
  if(j.tail)j.tail.rotation.y=Math.sin(now*2.4+seed)*.5;
 }else if(kind==="croc"){
  let legs=[j.legFL,j.legFR,j.legBL,j.legBR];
  legs.forEach((L,idx)=>{if(!L)return;let side=idx%2?1:-1,p=ph+(idx===0||idx===3?0:Math.PI);
   L.j.rotation.x=-Math.sin(p)*.4*amp;L.j.rotation.z=side*.85;
   L.k.rotation.x=.5+Math.max(0,-Math.sin(p+.9))*.5*amp;});
  if(j.body)j.body.rotation.y=s*.09*amp;
  (j.tailSegs||[]).forEach((t2,idx)=>{t2.rotation.y=Math.sin(ph-idx*.75)*.34*(amp+.18);});
  if(j.jaw)j.jaw.rotation.x=(c.atkT>.82?.55:.04)+Math.sin(now*.8+seed)*.02;
 }else if(kind==="ibis"){
  legSwing(j.legL,0,amp*.9);legSwing(j.legR,Math.PI,amp*.9);
  if(j.neck)j.neck.rotation.x=(j.neckBase||0)+Math.sin(ph*2)*.10*amp+Math.sin(now*.9+seed)*.05*idle;
  if(j.head)j.head.position.z=(j.headZ||0)+Math.sin(ph*2+.6)*.045*amp;
 }else if(kind==="scorpion"){
  (j.legs||[]).forEach((L,idx)=>{let p=ph*1.6+idx*1.05;
   L.j.rotation.y=Math.sin(p)*.4*(amp+.15);L.j.rotation.x=-Math.sin(p)*.22*(amp+.1);});
  (j.tailSegs||[]).forEach((t2,idx)=>{t2.rotation.x=(t2.userData.bx||0)+Math.sin(now*2.2+seed-idx*.6)*.09;});
  if(j.clawL)j.clawL.rotation.y=.25+Math.sin(now*2.6+seed)*.18;
  if(j.clawR)j.clawR.rotation.y=-.25-Math.cos(now*2.4+seed)*.18;
 }else if(kind==="scarab"){
  (j.legs||[]).forEach((L,idx)=>{L.j.rotation.y=Math.sin(ph*1.8+idx*1.1)*.5*(amp+.1);});
  if(j.wingL){let fl=amp*(0.25+Math.abs(Math.sin(now*38))*.55);
   j.wingL.rotation.z=-.28+fl;j.wingR.rotation.z=.28-fl;}
 }else if(kind==="vulture"){
  if(j.head)j.head.rotation.x=.25+Math.sin(now*1.1+seed)*.12;
  if(j.tail)j.tail.rotation.x=.15+Math.sin(now*1.7+seed)*.06;
 }
 /* اندفاعة هجوم */
 if(c.atkT!==undefined&&c.atkT>.86&&j.body){
  let lunge=(c.atkT-.86)/.24;j.body.rotation.x+=lunge*.34;
  if(j.armR&&(kind==="biped"||kind==="villager"))j.armR.j.rotation.x-=lunge*1.5;}
 /* وميض الإصابة (المواد تُستنسخ مرة واحدة لكل مخلوق) */
 if(c.flash!==undefined){
  if(c.flash>0){c.flash-=dt;
   if(!u._mats){u._mats=[];mesh.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive){
     o.material=o.material.clone();u._mats.push([o.material,o.material.emissive.getHex()]);}});}
   let e=Math.max(0,c.flash/.15);
   for(let[mt,base]of u._mats){mt.emissive.setHex(base);
    mt.emissive.r+=e*.85;mt.emissive.g+=e*.25;mt.emissive.b+=e*.18;}
  }else if(u._mats&&u._flashOn){for(let[mt,base]of u._mats)mt.emissive.setHex(base);}
  u._flashOn=c.flash>0;}
}
