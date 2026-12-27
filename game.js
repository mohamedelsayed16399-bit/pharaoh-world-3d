import*as d from"three";import*as B from"three";function et(e){let t=e>>>0;return function(){t|=0,t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296}}function W(e,t){let o=Math.sin(e*127.1+t*311.7)*43758.5453;return o-Math.floor(o)}function Ce(e){return e*e*(3-2*e)}function Ge(e,t){let o=Math.floor(e),n=Math.floor(t),s=e-o,a=t-n,r=W(o,n),h=W(o+1,n),c=W(o,n+1),l=W(o+1,n+1),p=Ce(s),u=Ce(a);return r+(h-r)*p+(c-r)*u+(r-h-c+l)*p*u}function bt(e,t,o=4){let n=0,s=.5,a=1,r=0;for(let h=0;h<o;h++)n+=Ge(e*a,t*a)*s,r+=s,s*=.5,a*=2;return n/r}function Le(e,t){let o=0,n=.5,s=1,a=0;for(let r=0;r<4;r++){let h=1-Math.abs(Ge(e*s,t*s)*2-1);o+=h*h*n,a+=n,n*=.5,s*=2.1}return o/a}var Y=(e,t,o)=>e<t?t:e>o?o:e,ot=(e,t,o)=>e+(t-e)*o;import*as f from"three";import{mergeGeometries as ne}from"three/addons/utils/BufferGeometryUtils.js";var Be=new f.Matrix4,Se=new f.Quaternion,Ie=new f.Euler,De=new f.Vector3(1,1,1),_e=new f.Vector3,Dt=new f.Color;function $(e,t){e.index&&(e=e.toNonIndexed());
 e.computeBoundingBox();let bb=e.boundingBox,sz=new f.Vector3();bb.getSize(sz);
 let sc=Math.max(sz.x,sz.y,sz.z)/2.6,uv=e.attributes.uv;
 if(uv&&sc>0)for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*sc,uv.getY(i)*sc);
 Dt.setHex(t);let o=e.attributes.position.count,n=new Float32Array(o*3),pos=e.attributes.position;
 for(let s2=0;s2<o;s2++){let j2=.93+je(Math.round(pos.getX(s2)*3.1),
   Math.round((pos.getY(s2)+pos.getZ(s2))*3.1))*.14;
  n[s2*3]=Dt.r*j2;n[s2*3+1]=Dt.g*j2;n[s2*3+2]=Dt.b*j2;}
 return e.setAttribute("color",new f.BufferAttribute(n,3)),e}function ut(e,t,o,n,s=0,a=1,r=1,h=1){return Ie.set(0,s,0),Se.setFromEuler(Ie),_e.set(t,o,n),De.set(a,r,h),Be.compose(_e,Se,De),e.applyMatrix4(Be),e}var z=(e,t,o,n,s,a,r,h=0)=>ut($(new f.BoxGeometry(e,t,o),n),s,a,r,h),rt=(e,t,o,n,s,a,r,h,c=0)=>ut($(new f.CylinderGeometry(e,t,o,n),s),a,r,h,c),se=(e,t,o,n,s,a,r)=>ut($(new f.ConeGeometry(e,t,o),n),s,a,r),ie=(e,t,o,n,s,a=1,r=1,h=1)=>ut($(new f.SphereGeometry(e,7,5),t),o,n,s,0,a,r,h);/* ===== ترقية بصرية: أطلس مرسوم إجرائيًا + شخصيات مفصلية + حركات =====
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

var vxGlyphMat=new f.MeshLambertMaterial({vertexColors:true,map:vxTexStone});
/* ===== سماء متدرجة + توهج شمس/قمر + سحب منتفخة + ماء مموج ===== */
var vxCloudMat=new f.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.7,
 emissive:0xa8b4c8});
function vxGlowTex(inner,outer){return vxCanvas(128,128,(g,w,h)=>{
 let gr=g.createRadialGradient(64,64,2,64,64,64);
 gr.addColorStop(0,inner);gr.addColorStop(.35,outer);gr.addColorStop(1,"rgba(0,0,0,0)");
 g.fillStyle=gr;g.fillRect(0,0,w,h);});}
function vxSkyInit(env,scene){
 let dome=new f.Mesh(new f.SphereGeometry(780,24,14),new f.ShaderMaterial({
  side:f.BackSide,depthWrite:false,fog:false,
  uniforms:{top:{value:new f.Color(0x3a7ac8)},hor:{value:new f.Color(0xf2d8a8)}},
  vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
  fragmentShader:"uniform vec3 top;uniform vec3 hor;varying vec3 vP;"+
   "void main(){float h=normalize(vP).y;float m=pow(max(h,0.0),0.55);"+
   "vec3 c=mix(hor,top,m);c=mix(c,hor*0.82,smoothstep(0.0,-0.25,h));gl_FragColor=vec4(pow(c,vec3(0.4545)),1.0);}"}));
 dome.renderOrder=-2;dome.frustumCulled=false;scene.add(dome);env.dome=dome;
 let glow=new f.Sprite(new f.SpriteMaterial({map:vxGlowTex("rgba(255,244,200,1)",
  "rgba(255,180,80,.45)"),transparent:true,depthWrite:false,fog:false}));
 glow.scale.set(300,300,1);scene.add(glow);env.sunGlow=glow;
 let mglow=new f.Sprite(new f.SpriteMaterial({map:vxGlowTex("rgba(230,238,255,.95)",
  "rgba(150,175,230,.35)"),transparent:true,depthWrite:false,fog:false}));
 mglow.scale.set(150,150,1);scene.add(mglow);env.moonGlow=mglow;
 /* سحب: عناقيد كرات مفلطحة بدل الصناديق */
 env.clouds.clear();
 for(let p=0;p<13;p++){let cl=new f.Group(),n=3+(Math.random()*3|0);
  for(let q=0;q<n;q++){let m=new f.Mesh(vxSPHLO,vxCloudMat);
   m.position.set((q-n/2)*9+Math.random()*5,Math.random()*2.4,(Math.random()-.5)*10);
   m.scale.set(8+Math.random()*8,3.6+Math.random()*2,6+Math.random()*5);cl.add(m);}
  cl.position.set((Math.random()-.5)*700,112+Math.random()*42,(Math.random()-.5)*700);
  env.clouds.add(cl);}
 env.water.material=new f.MeshLambertMaterial({map:vxTexWater,transparent:true,
  opacity:.8,color:0xcfeef5});
 env.sun.shadow.bias=-0.0006;env.sun.shadow.normalBias=1.2;
}
var vxSkyTmp=new f.Color(),vxSkyTmp2=new f.Color();
function vxSkyUpdate(env,cam){
 if(!env.dome)return;
 env.dome.position.set(cam.position.x,0,cam.position.z);
 env.sunGlow.position.copy(env.sunBall.position);
 env.sunGlow.material.opacity=env.sunBall.visible?.95:0;
 env.moonGlow.position.copy(env.moonBall.position);
 env.moonGlow.material.opacity=env.moonBall.visible?.8:0;
 let bg=env.scene.background;
 if(bg&&bg.isColor){
  let day=Math.max(0,Math.min(1,env.sun.position.y/160+.25));
  vxSkyTmp.copy(bg).lerp(new f.Color(0x3f8fe0),.78*day);
  vxSkyTmp2.copy(bg).lerp(new f.Color(0xf7e3b0),.68*day);
  env.dome.material.uniforms.top.value.copy(vxSkyTmp);
  env.dome.material.uniforms.hor.value.copy(vxSkyTmp2);}
 vxTexWater.offset.set(performance.now()*.000006,performance.now()*.000004);
}
/* ===== سيف الخوبش في منظور الشخص الأول ===== */
var vxVMGroup=null,vxVMSwing=9,vxVMPrevCd=0,vxVMBob=0,vxVMLastPos=null;
function vxVMBuild(){
 let g=new f.Group();
 let skin=vxM("vmSkin",{color:0xa0663a}),gold=vxGold(0x664400),
  bronze=vxM("khopesh",{color:0xd8a83a,emissive:0x442c00}),
  edge=vxM("khopeshEdge",{color:0xffe9a8,emissive:0x665511});
 let arm=vxPivot(g,.05,-.32,.18);arm.rotation.x=.9;
 vxP(arm,vxCAP,skin,0,-.16,0,.11,.3,.11);
 vxP(arm,vxTOR,gold,0,-.3,0,.075,.075,.075,Math.PI/2,0,0);
 vxEll(g,skin,0,-.02,.02,.055,.07,.06);
 let sword=vxPivot(g,0,0,0);sword.rotation.set(-.35,-.55,-.5);
 vxP(sword,vxCYL,vxDark(0x3a2410),0,-.1,0,.028,.24,.028);
 vxP(sword,vxTOR,gold,0,.03,0,.055,.055,.055,Math.PI/2,0,0);
 vxP(sword,vxBOX,bronze,0,.2,0,.055,.34,.016);
 let blade=vxP(sword,new f.TorusGeometry(.3,.032,6,16,2.1),bronze,.3,.36,0,1,1,.32,0,0,2.25);
 vxP(sword,new f.TorusGeometry(.335,.013,5,16,2.1),edge,.3,.36,0,1,1,.5,0,0,2.25);
 vxEll(sword,gold,0,-.24,0,.04,.05,.04,true);
 g.position.set(.26,-.46,-.7);g.rotation.set(-.18,-.28,.1);g.scale.setScalar(.44); // fix: سيف أصغر لا يحجب الرؤية
 g.traverse(o=>{if(o.isMesh){o.castShadow=false;o.renderOrder=999;
  o.material=o.material.clone();o.material.depthTest=false;}});
 k.add(It);It.add(g);vxVMGroup=g;return g;}
function vxVM(dt){window.__vxFrames=(window.__vxFrames||0)+1;
 if(!vxVMGroup)vxVMBuild();
 let g=vxVMGroup;g.visible=!!yt&&!i.dead;
 if(!g.visible)return;
 if(i.atkCd>vxVMPrevCd+.1)vxVMSwing=0;
 vxVMPrevCd=i.atkCd;vxVMSwing+=dt;
 let sp=0;
 if(vxVMLastPos&&dt>0)sp=Math.hypot(i.pos.x-vxVMLastPos.x,i.pos.z-vxVMLastPos.z)/dt;
 vxVMLastPos={x:i.pos.x,z:i.pos.z};
 vxVMBob+=dt*(2+Math.min(sp,9)*1.5);
 let amp=Math.min(1,sp/5),now=performance.now()/1000;
 let p=Math.min(1,vxVMSwing/.38),sw=Math.sin(p*Math.PI);
 g.position.set(.17-sw*.2,-.37+Math.sin(vxVMBob*2)*.016*amp+Math.sin(now*1.8)*.006+sw*.12,
  -.7-sw*.12);
 g.rotation.set(-.18-sw*1.35,-.28+sw*.7,.1-sw*.9);
}
/* ===== مشهد حي خلف القائمة الرئيسية ===== */
var vxMenuInit=false,vxMenuAng=.6;
function vxMenu(dt){window.__vxFrames=(window.__vxFrames||0)+1;
 if(!vxMenuInit){vxMenuInit=true;j.time=.37;j.weather="clear";j.weatherT=9999;Ht();}
 vxMenuAng+=dt*.045;
 let cx=0,cz=12,gy=b(cx,cz);
 It.position.set(cx+Math.sin(vxMenuAng)*33,gy+14.5,cz+Math.cos(vxMenuAng)*33);
 It.lookAt(cx,gy+2.5,cz-6);
 j.update(dt,It,false);j.time=.37;
 v.update(dt,i,false,false,()=>{},()=>{});
 vt.render(k,It);
}
/* ===== خطاف لقطات/فحص: ?auto&shot=lineup|walk|pyramid|temple|sphinx|village ===== */
function vxShot(kind){
 setInterval(()=>{i.hp=100;},400);
 if(kind==="lineup"||kind==="walk"){
  for(let c of v.list)k.remove(c.mesh);v.list=[];
  let types=[["scorpion",-.25,6],["ibis",-.09,6.2],["scarab",.27,6],
   ["mummy",-.27,8.6],["hyena",-.1,8.8],["camel",.13,9.2],["croc",.31,8.6]];
  types.forEach(([tp,a,R])=>{
   let x=i.pos.x-Math.sin(i.yaw)*0+Math.sin(a)*R,z=i.pos.z-Math.cos(a)*R;
   v.add(tp,x,z,b(x,z));let c=v.list[v.list.length-1];
   c.dmg=0;c.hp=9999;c.mesh.rotation.y=Math.atan2(i.pos.x-x,i.pos.z-z);
   if(kind==="lineup")c.speed=0;else{c.t=1e9;
    c.ang=Math.atan2(i.pos.z-z,i.pos.x-x);}});
  let vil=Xe(8018570),vx2=i.pos.x+.62,vz2=i.pos.z-6.1;
  vil.position.set(vx2,b(vx2,vz2),vz2);vil.rotation.y=Math.atan2(i.pos.x-vx2,i.pos.z-vz2);
  k.add(vil);v.npcs.push({mesh:vil,hx:vx2,hz:vz2,t:0,speed:0,name:"فحص",phrase:"",ang:Math.PI/2-Math.atan2(i.pos.x-vx2,i.pos.z-vz2)});
  let bx=i.pos.x-.8,bz=i.pos.z-12.5;
  v.add("boss",bx,bz,b(bx,bz));let boss=v.list[v.list.length-1];
  boss.dmg=0;boss.hp=9999;boss.mesh.rotation.y=Math.atan2(i.pos.x-bx,i.pos.z-bz);
  if(kind==="lineup")boss.speed=0;else{boss.t=1e9;boss.ang=Math.atan2(i.pos.z-bz,i.pos.x-bx);}
  let cat=Jo();cat.position.set(i.pos.x+1.35,b(i.pos.x+1.35,i.pos.z-4.6),i.pos.z-4.6);
  cat.rotation.y=Math.atan2(-1.35,4.6);k.add(cat);window.__vxCat=cat;
  i.pitch=-.09;return;}
 if(kind==="village"){
  let best=null,bd=1e18;
  for(let cx=-4;cx<=4;cx++)for(let cz=-4;cz<=4;cz++){let m=oo(cx,cz);
   if(m){let d=Math.hypot(m.x,m.z);if(d<bd){bd=d;best=m;}}}
  if(best){i.pos.set(best.x,b(best.x,best.z+30)+3,best.z+30);i.yaw=0;i.pitch=-.05;Ht();}
  return;}
 let best=null,bd=1e18;
 for(let cx=-4;cx<=4;cx++)for(let cz=-4;cz<=4;cz++){let m=Pt(cx,cz);
  if(m&&m.type===kind){let d=Math.hypot(m.x,m.z);if(d<bd){bd=d;best=m;}}}
 if(best){let dist=kind==="pyramid"?62:kind==="temple"?40:44;
  i.pos.set(best.x+6,b(best.x+6,best.z+dist)+3.2,best.z+dist);
  i.yaw=.1;i.pitch=-.04;Ht();}
}
setTimeout(()=>{window.__vx={v:v,i:i,k:k,It:It,j:j,vt:vt,b:b,Pt:Pt,oo:oo,
 Xe:Xe,Ke:Ke,Ue:Ue,We:We,anim:vxAnim,shot:vxShot,attack:Ao,Ht:Ht};},0);

function vxHumanoid(o){ /* قروي/تاجر: نسب بشرية، رداء بأطلس، وجه مرسوم */
 let g=new f.Group(),skin=o.skin||"#a0663a",skinM=vxM("skin"+skin,{color:new f.Color(skin).getHex()});
 let robeM=vxM("robe"+o.robe,{map:vxTexCloth(o.robe,o.stripe||"rgba(255,240,210,.8)","#c9a227")});
 let clothM=vxM("cloth"+o.robe,{map:vxTexCloth(o.robe,"#f3e6c8","#c9a227")});
 vxBlob(g,.46,.4);
 let body=vxPivot(g,0,.92,0);
 let torso=vxPivot(body,0,0,0);
 vxP(torso,vxCYL,robeM,0,.3,0,.21,.62,.165);
 vxEll(torso,robeM,0,.56,0,.215,.2,.16);
 vxP(torso,vxTOR,vxGold(),0,.68,0,.17,.17,.13,Math.PI/2.25,0,0);
 vxP(torso,vxTOR,vxM("teal",{color:0x1a7a7a}),0,.63,0,.185,.185,.14,Math.PI/2.25,0,0);
 vxP(body,vxCYL,clothM,0,-.1,0,.235,.34,.19); /* إزار */
 vxP(body,vxTOR,vxGold(),0,.05,0,.225,.225,.18,Math.PI/2,0,0);
 let head=vxPivot(torso,0,.82,0);
 vxP(head,vxCYL,skinM,0,-.03,0,.062,.14,.062);
 vxEll(head,vxSkinMat(skin,o.hair||"#1c1006",{beard:o.beard,gold:true}),0,.13,0,.135,.155,.14);
 if(o.style===1){ /* غطاء رأس مخطط */
  vxEll(head,clothM,0,.2,-.015,.155,.13,.16);
  for(let sx of[-1,1])vxP(head,vxBOX,clothM,sx*.15,.02,-.02,.07,.3,.17);
  vxP(head,vxTOR,vxGold(),0,.24,0,.145,.145,.15,Math.PI/2.15,0,0);
 }else if(o.style===2){ /* عمامة */
  vxP(head,vxTOR,vxM("turban",{color:0xf3e6c8}),0,.22,0,.14,.17,.15,Math.PI/2.1,0,0);
  vxEll(head,vxM("turban",{color:0xf3e6c8}),0,.27,0,.13,.09,.13);
 }else{ /* شعر + عصابة ذهبية */
  vxEll(head,vxDark(0x1c1006),0,.19,-.03,.145,.12,.15);
  vxP(head,vxTOR,vxGold(),0,.215,0,.142,.142,.148,Math.PI/2.12,0,0);}
 let armL=vxLimb(torso,-.24,.62,0,.3,.27,.058,.05,skinM);
 let armR=vxLimb(torso,.24,.62,0,.3,.27,.058,.05,skinM);
 for(let A of[armL,armR]){vxP(A.j,vxTOR,vxGold(),0,-.1,0,.068,.068,.068,Math.PI/2,0,0);
  vxEll(A.end,skinM,0,-.05,.01,.05,.075,.055);}
 let legL=vxLimb(g,-.11,.92,0,.44,.42,.082,.062,skinM);
 let legR=vxLimb(g,.11,.92,0,.44,.42,.082,.062,skinM);
 for(let L of[legL,legR])vxP(L.end,vxBOX,vxDark(0x6e4520),0,-.045,.055,.1,.035,.24);
 g.userData={kind:"villager",seed:Math.random()*10,
  j:{body:body,bodyY:.92,torso:torso,head:head,armL:armL,armR:armR,legL:legL,legR:legR}};
 return g;}
function vxQuadLeg(parent,x,y,z,len1,len2,r,mat,mat2){
 return vxLimb(parent,x,y,z,len1,len2,r,r*.78,mat,mat2);}
function vxTuft(e,t,o,n,s,green){for(let i=0;i<6;i++){let a=i/6*6.28+je(t,n)*3;
 vxGeo(e,new f.ConeGeometry(.055*s,.66*s,4),green,t+Math.cos(a)*.16*s,o+.32*s,n+Math.sin(a)*.16*s,
  Math.sin(a)*.35,0,Math.cos(a)*.35);}}
function vxReeds(e,t,o,n,s){for(let i=0;i<5;i++){let dx=(je(t+i,n)-.5)*.7,dz=(je(n,t+i)-.5)*.7;
 vxGeo(e,new f.CylinderGeometry(.025*s,.04*s,1.7*s,5),0x4a7a3a,t+dx,o+.85*s,n+dz,(je(i,t)-.5)*.16,0,(je(t,i)-.5)*.16);
 vxGeo(e,new f.CapsuleGeometry(.06*s,.24*s,3,6),0x7a4a26,t+dx*1.1,o+1.72*s,n+dz*1.1);}}
function vxBush(e,t,o,n,s){vxGeo(e,new f.SphereGeometry(.55*s,8,6),0x7a7a3e,t,o+.36*s,n,0,je(t,n)*3,0,1,.68,1);
 vxGeo(e,new f.SphereGeometry(.38*s,7,5),0x8f8a48,t+.4*s,o+.28*s,n+.2*s,0,0,0,1,.7,1);
 for(let i=0;i<5;i++)vxGeo(e,new f.SphereGeometry(.07*s,5,4),0xc44a3a,
  t+(je(t+i,n)-.5)*.9*s,o+(.35+je(n,t+i)*.35)*s,n+(je(i,n)-.5)*.9*s);}
function vxFalcon(){ /* حورس: صقر مخطط الريش بمنقار ذهبي */
 let g=new f.Group(),feather=vxM("falconFeather",{map:vxTexFur("#3a4a6a","#1c2638","#6a82a8",true)}),
  cream=vxM("falconCream",{map:vxTexFur("#f0e2c4","#c9b088","#fff6e0",true)});
 let body=vxPivot(g,0,0,0);
 vxEll(body,cream,0,-.04,0,.24,.26,.5);
 vxEll(body,feather,0,.1,-.08,.25,.2,.48);
 let head=vxPivot(body,0,.2,.42);
 vxEll(head,cream,0,.06,.05,.17,.18,.19);
 vxEll(head,feather,0,.14,-.02,.175,.13,.18);
 vxP(head,vxCONE,vxGold(0x664400),0,.0,.26,.06,.24,.06,Math.PI/2.1,0,0);
 vxP(head,vxCONE,vxDark(0x2a2a34),0,-.09,.34,.04,.15,.04,Math.PI/1.5,0,0);
 for(let sx of[-1,1]){vxEll(head,vxM("falconEye",{color:0x1c1006,emissive:0x442200}),
   sx*.11,.09,.15,.04,.045,.03,true);
  vxP(head,vxBOX,vxDark(0x1c2638),sx*.1,-.06,.16,.05,.14,.03,.2,0,sx*.2);}
 vxP(body,vxTOR,vxGold(0x664400),0,.12,.34,.19,.19,.19,.65,0,0);
 let tail=vxPivot(body,0,.02,-.46);
 vxP(tail,vxBOX,feather,0,0,-.3,.34,.04,.62,.14,0,0);
 for(let i=0;i<3;i++)vxP(tail,vxBOX,cream,0,.025,-.18-i*.18,.3,.02,.07,.14,0,0);
 let wl=vxPivot(body,-.2,.14,.05),wr=vxPivot(body,.2,.14,.05);
 for(let w of[wl,wr]){let sx=w===wl?-1:1;
  vxEll(w,feather,sx*.5,0,-.04,.55,.05,.3);
  vxEll(w,feather,sx*1.08,-.01,-.14,.52,.04,.22);
  for(let i=0;i<3;i++)vxP(w,vxBOX,feather,sx*(1.42+i*.1),-.015,-.26+i*.13,.4,.03,.1,0,sx*(.3-i*.2),0);}
 for(let sx of[-1,1]){vxP(body,vxCAP,vxGold(),sx*.1,-.3,.05,.055,.16,.055,.5,0,0);
  for(let i=0;i<3;i++)vxP(body,vxCONE,vxDark(0x2a2a34),sx*.1+(i-1)*.05,-.42,.16,.02,.1,.02,Math.PI/2.4,0,(i-1)*.4);}
 g.userData={wl:wl,wr:wr,t:0,cd:2,mode:0,tgt:null,kind:"vulture",seed:3,
  j:{body:body,bodyY:0,head:head,tail:tail}};
 k.add(g);g.visible=false;return g;}
function Pe(e,t,o,n,s=1){ /* نخلة: جذع منحني بحلقات + سعف متدلي + بلح */
 let lean=Math.sin(t*7+n*3)*.14,x=t,y=o;
 for(let i=0;i<5;i++){let h=.95*s,nx=x+lean*s*(i+1)*.55;
  vxGeo(e,new f.CylinderGeometry((.20-i*.016)*s,(.26-i*.016)*s,h,7),i%2?0x8a6a42:0x77572f,
   (x+nx)/2,y+h/2,n,0,0,-Math.atan2(nx-x,h));
  x=nx;y+=h;}
 let top=y;
 vxGeo(e,new f.SphereGeometry(.34*s,8,6),0x6e5228,x,top,n,0,0,0,1,.8,1);
 for(let i=0;i<10;i++){let a=i/10*Math.PI*2+je(t,n)*2,droop=.38+(i%3)*.2;
  let dir=new f.Vector3(Math.cos(a)*Math.cos(droop),Math.sin(droop)*.55-.62,Math.sin(a)*Math.cos(droop)).normalize();
  let g=new f.ConeGeometry(.4*s,2.9*s,5);g.scale(1,1,.3);
  let q=new f.Quaternion().setFromUnitVectors(new f.Vector3(0,1,0),dir);
  g.applyQuaternion(q);let c=dir.clone().multiplyScalar(1.45*s);
  g.translate(x+c.x,top+.18*s+c.y,n+c.z);
  e.push($(g.toNonIndexed(),i%3?0x4a8a36:0x68b04e));}
 for(let i=0;i<6;i++){let a=i/6*6.28+.5;
  let dir2=new f.Vector3(Math.cos(a)*.75,.75,Math.sin(a)*.75).normalize();
  let g2=new f.ConeGeometry(.3*s,2.1*s,5);g2.scale(1,1,.3);
  g2.applyQuaternion(new f.Quaternion().setFromUnitVectors(new f.Vector3(0,1,0),dir2));
  let c2=dir2.clone().multiplyScalar(.95*s);
  g2.translate(x+c2.x,top+.3*s+c2.y,n+c2.z);
  e.push($(g2.toNonIndexed(),0x5da244));}
 for(let i=0;i<7;i++){let a=i/7*6.28;
  vxGeo(e,new f.SphereGeometry(.11*s,6,5),0xe8862a,x+Math.cos(a)*.3*s,top-.28*s-(i%2)*.16*s,n+Math.sin(a)*.3*s);}
}function Ae(e,t,o,n,s=1){ /* صبار بأذرع وزهرة */
 vxGeo(e,new f.CapsuleGeometry(.34*s,1.7*s,3,8),0x4a7a3a,t,o+1.25*s,n);
 vxGeo(e,new f.CapsuleGeometry(.17*s,.55*s,3,7),0x548544,t+.52*s,o+1.15*s,n,0,0,1.25);
 vxGeo(e,new f.CapsuleGeometry(.15*s,.6*s,3,7),0x4a7a3a,t+.78*s,o+1.62*s,n);
 vxGeo(e,new f.CapsuleGeometry(.15*s,.45*s,3,7),0x548544,t-.5*s,o+.95*s,n,0,0,-1.25);
 vxGeo(e,new f.CapsuleGeometry(.13*s,.5*s,3,7),0x4a7a3a,t-.72*s,o+1.35*s,n);
 vxGeo(e,new f.ConeGeometry(.17*s,.3*s,7),0xe86a9a,t,o+2.62*s,n);
}function Fe(e,t,o,n,s=1){ /* صخور متجمعة */
 let r=je(t,n);
 vxGeo(e,new f.DodecahedronGeometry(s,0),0x9c8468,t,o+s*.45,n,r,r*3,0,1,.72,1);
 vxGeo(e,new f.DodecahedronGeometry(s*.55,0),0x8a7358,t+s*.8,o+s*.26,n+s*.3,0,r*5,0,1,.7,1);
 vxGeo(e,new f.DodecahedronGeometry(s*.38,0),0xaa9274,t-s*.7,o+s*.18,n+s*.5,r*2,0,0,1,.75,1);
}function je(e,t){let o=Math.sin(e*12.9898+t*78.233)*43758.5453;return o-Math.floor(o)}function ae(e,t,o,n,s=1){ /* هرم مدرّج بحجر منقوش + قمة ذهبية + مدخل وطريق */
 let g=vxGlyphs(e),r=1.35*s;
 for(let c=0;c<12;c++){let l=(14.5-c*1.14)*s;
  vxGeo(g,new f.BoxGeometry(l,r,l),c<3?0xf0d8a8:c<8?0xe8cc96:0xdec088,t,o+r/2+c*r,n);
  if(c%3===1)vxGeo(g,new f.BoxGeometry(l+.18*s,.2*s,l+.18*s),0xc8a878,t,o+r*(c+1)-.1*s,n);}
 let h=o+12*r;
 vxGeo(e,new f.ConeGeometry(1.05*s,1.9*s,4),0xffd24a,t,h+.95*s,n,0,Math.PI/4,0);
 /* مدخل شمالي مظلم بإطار وأعمدة ومشاعل ودرجات */
 vxGeo(e,new f.BoxGeometry(1.9*s,2.8*s,.6*s),0x140e06,t,o+1.4*s,n+7.35*s);
 vxGeo(e,new f.BoxGeometry(1.2*s,1.9*s,.2*s),0xff9a2a,t,o+1.05*s,n+7.42*s);
 vxGeo(e,new f.BoxGeometry(2.5*s,.28*s,.8*s),0xffd24a,t,o+2.95*s,n+7.35*s);
 vxGeo(g,new f.BoxGeometry(3.4*s,.55*s,1*s),0xc8a878,t,o+3.05*s,n+7.3*s);
 for(let sx of[-1.9,1.9]){
  vxGeo(g,new f.CylinderGeometry(.3*s,.38*s,3.1*s,8),0xe8cc96,t+sx*s,o+1.55*s,n+7.7*s);
  vxGeo(g,new f.ConeGeometry(.52*s,.6*s,8),0xdec088,t+sx*s,o+3.4*s,n+7.7*s);
  Gt(e,t+sx*1.35*s,o,n+9.2*s);}
 for(let i=0;i<4;i++)vxGeo(g,new f.BoxGeometry((4.6-i*.5)*s,.28*s,1.1*s),0xe2cc9c,
  t,o+.14*s+i*.26*s,n+(9.6-i*.85)*s);
 for(let i=0;i<5;i++)vxGeo(g,new f.BoxGeometry(3.2*s,.22*s,1.7*s),i%2?0xdec096:0xd0b586,
  t,o+.11*s,n+(11.6+i*1.85)*s);
 /* أنقاض متناثرة + تمثالا أبو هول صغيران يحرسان الطريق */
 for(let i=0;i<7;i++){let a=je(t+i*13,n)*6.28,d=(9+je(n,t+i)*5)*s;
  vxGeo(e,new f.DodecahedronGeometry((.35+je(i,t)*.5)*s,0),0xd8c096,
   t+Math.cos(a)*d,o+.25*s,n+Math.abs(Math.sin(a))*d,0,a,0,1,.7,1);}
 re(e,t-4.6*s,o,n+12.5*s,.42*s,0);re(e,t+4.6*s,o,n+12.5*s,.42*s,0);
}function _t(e,t,o,n,s=1){ /* مسلة منقوشة بقمة ذهبية وقاعدة مدرجة */
 let g=vxGlyphs(e);
 vxGeo(g,new f.BoxGeometry(3*s,.7*s,3*s),0xd8c096,t,o+.35*s,n);
 vxGeo(g,new f.BoxGeometry(2.4*s,1.1*s,2.4*s),0xe2cc9c,t,o+1.2*s,n);
 vxGeo(g,new f.CylinderGeometry(.52*s,.95*s,9*s,4),0xecd4a0,t,o+6.2*s,n,0,Math.PI/4,0);
 vxGeo(e,new f.ConeGeometry(.78*s,1.35*s,4),0xffd24a,t,o+11.35*s,n,0,Math.PI/4,0);
}function re(e,t,o,n,s=1,a=0){ /* أبو الهول: جسد أسد + كفوف + غطاء نيمس مخطط */
 let g=vxGlyphs(e),loc=[];
 vxGeo(loc,new f.CapsuleGeometry(1.25*s,3.4*s,4,10),0xe8cc96,0,1.35*s,0,Math.PI/2,0,0,1,1,.82);
 vxGeo(loc,new f.SphereGeometry(1.3*s,10,8),0xe6d0a0,0,1.5*s,-2.1*s,0,0,0,1.05,1,1);
 for(let sx of[-1,1]){
  vxGeo(loc,new f.CapsuleGeometry(.42*s,2.2*s,3,8),0xe8cc96,sx*.85*s,.5*s,2.6*s,Math.PI/2,0,0);
  for(let toe=0;toe<3;toe++)vxGeo(loc,new f.BoxGeometry(.24*s,.3*s,.5*s),0xdec096,
   sx*.85*s+(toe-1)*.3*s,.22*s,4.05*s);
  vxGeo(loc,new f.SphereGeometry(.75*s,9,7),0xe6d0a0,sx*1.25*s,.85*s,-2*s,0,0,0,.7,1,1.25);}
 vxGeo(loc,new f.CapsuleGeometry(.16*s,1.6*s,3,6),0xdec096,1.35*s,.5*s,-2.6*s,1.2,0,.5);
 /* صدر ورأس */
 vxGeo(loc,new f.CapsuleGeometry(.95*s,1.1*s,4,10),0xecd4a0,0,2.6*s,1.9*s,.25,0,0,1,1,.8);
 vxGeo(loc,new f.SphereGeometry(.92*s,12,10),0xf2dcb0,0,4.15*s,2.15*s,0,0,0,.88,1.05,.95);
 vxGeo(loc,new f.BoxGeometry(.34*s,.5*s,.4*s),0xd0b586,0,3.95*s,2.95*s);
 for(let sx of[-1,1]){vxGeo(loc,new f.BoxGeometry(.3*s,.13*s,.12*s),0x2a1a08,sx*.34*s,4.35*s,2.95*s);
  vxGeo(loc,new f.BoxGeometry(.38*s,.1*s,.12*s),0x8a6a34,sx*.34*s,4.58*s,2.93*s);}
 vxGeo(loc,new f.BoxGeometry(.5*s,.12*s,.12*s),0xa87c4a,0,3.62*s,3.02*s);
 /* نيمس مخطط + لحية + صل مقدس */
 for(let i=0;i<5;i++){let yy=5.05*s-i*.34*s,ww=(1.5+i*.16)*s;
  vxGeo(loc,new f.BoxGeometry(ww,.3*s,1.15*s),i%2?0x2456a8:0xe8c25a,0,yy,1.95*s);}
 for(let sx of[-1,1])for(let i=0;i<4;i++)
  vxGeo(loc,new f.BoxGeometry(.34*s,.62*s,1.3*s),i%2?0xe8c25a:0x2456a8,
   sx*(.92+i*.05)*s,(4.35-i*.6)*s,1.95*s);
 vxGeo(loc,new f.CylinderGeometry(.13*s,.2*s,.85*s,6),0x2456a8,0,3.15*s,2.8*s,.15,0,0);
 vxGeo(loc,new f.SphereGeometry(.17*s,7,6),0xffd24a,0,5.32*s,2.6*s);
 vxGeo(loc,new f.TorusGeometry(.34*s,.09*s,6,14),0xe8b93c,0,3.15*s,2.35*s,1.15,0,0,1.5,1,1);
 let m=new f.Matrix4().compose(new f.Vector3(t,o,n),
  new f.Quaternion().setFromEuler(new f.Euler(0,a,0)),new f.Vector3(1,1,1));
 for(let geo of loc){geo.applyMatrix4(m);g.push(geo);}
}function ce(e,t,o,n,s=1,a=0){ /* معبد: صرحان + أعمدة بتيجان لوتس + قدس أقداس + تماثيل */
 let g=vxGlyphs(e),loc=[],gl=[];
 vxGeo(gl,new f.BoxGeometry(17*s,1.1*s,13*s),0xe2cc9c,0,.55*s,0);
 for(let i=0;i<3;i++)vxGeo(gl,new f.BoxGeometry((7-i*1.2)*s,.32*s,1.2*s),0xd8c096,
  0,.16*s+i*.3*s,(7.6-i*.9)*s);
 /* صرحا المدخل */
 for(let sx of[-1,1]){
  vxGeo(gl,new f.CylinderGeometry(1.5*s,2.1*s,8.6*s,4),0xe8cc96,sx*4.6*s,5.4*s,5.2*s,0,Math.PI/4,0,1.5,1,.62);
  vxGeo(gl,new f.BoxGeometry(4.6*s,.6*s,2*s),0xc8a878,sx*4.6*s,9.9*s,5.2*s);
  vxGeo(loc,new f.CylinderGeometry(.09*s,.09*s,3.4*s,5),0x6e5228,sx*4.6*s,11.6*s,5.2*s);
  vxGeo(loc,new f.BoxGeometry(.16*s,1.9*s,1.15*s),sx<0?0xb8322a:0x1a7a7a,sx*4.6*s,12.2*s,5.85*s,.12,0,0);}
 vxGeo(gl,new f.BoxGeometry(5.4*s,1.1*s,2.2*s),0xe2cc9c,0,8.6*s,5.2*s);
 vxGeo(loc,new f.CylinderGeometry(.85*s,.85*s,.3*s,14),0xffd24a,0,8.6*s,6.35*s,Math.PI/2,0,0);
 vxGeo(loc,new f.BoxGeometry(2.6*s,4.6*s,.5*s),0x1a1208,0,3.4*s,5.1*s);
 /* أعمدة الفناء */
 for(let cx=-2;cx<=2;cx++)for(let cz of[2.6,-1.6]){
  if(cz>0&&cx===0)continue;
  let x=cx*3.1*s,z=cz*s;
  vxGeo(gl,new f.CylinderGeometry(.78*s,.9*s,.7*s,9),0xd8c096,x,1.45*s,z);
  vxGeo(gl,new f.CylinderGeometry(.55*s,.68*s,5.6*s,9),0xecd4a0,x,4.6*s,z);
  vxGeo(gl,new f.ConeGeometry(1.05*s,1.1*s,9),0xdec088,x,7.9*s,z,Math.PI,0,0);
  vxGeo(gl,new f.BoxGeometry(1.5*s,.45*s,1.5*s),0xc8a878,x,8.65*s,z);}
 vxGeo(gl,new f.BoxGeometry(15.5*s,.9*s,2*s),0xe2cc9c,0,9.3*s,2.6*s);
 vxGeo(gl,new f.BoxGeometry(15.5*s,.9*s,2*s),0xe2cc9c,0,9.3*s,-1.6*s);
 /* قدس الأقداس */
 vxGeo(gl,new f.BoxGeometry(11*s,6.4*s,5.4*s),0xdec096,0,4.3*s,-4.6*s);
 vxGeo(gl,new f.BoxGeometry(12*s,.8*s,6.2*s),0xc8a878,0,7.9*s,-4.6*s);
 vxGeo(loc,new f.BoxGeometry(2.2*s,3.8*s,.5*s),0x140e06,0,3*s,-1.85*s);
 vxGeo(loc,new f.BoxGeometry(1.4*s,2.6*s,.2*s),0xff9a2a,0,2.4*s,-1.62*s);
 /* تمثالان جالسان يحرسان الباب + مشاعل */
 for(let sx of[-1,1]){let x=sx*3.4*s;
  vxGeo(gl,new f.BoxGeometry(1.7*s,1*s,2.2*s),0xd8c096,x,1.6*s,4.2*s);
  vxGeo(gl,new f.CapsuleGeometry(.62*s,1*s,3,8),0xe8cc96,x,3*s,3.9*s);
  vxGeo(gl,new f.SphereGeometry(.55*s,10,8),0xf2dcb0,x,4.35*s,3.9*s,0,0,0,.9,1.05,.95);
  vxGeo(gl,new f.BoxGeometry(1.35*s,1.5*s,.8*s),0x2456a8,x,4.2*s,3.55*s);
  vxGeo(gl,new f.CapsuleGeometry(.3*s,1.3*s,3,7),0xe8cc96,x-.45*s,2.3*s,4.7*s,Math.PI/2.4,0,0);
  vxGeo(gl,new f.CapsuleGeometry(.3*s,1.3*s,3,7),0xe8cc96,x+.45*s,2.3*s,4.7*s,Math.PI/2.4,0,0);
  Gt(loc,sx*2.2*s,1.1*s,6.6*s);}
 let m=new f.Matrix4().compose(new f.Vector3(t,o,n),
  new f.Quaternion().setFromEuler(new f.Euler(0,a,0)),new f.Vector3(1,1,1));
 for(let geo of loc){geo.applyMatrix4(m);e.push(geo);}
 for(let geo of gl){geo.applyMatrix4(m);g.push(geo);}
}function Ne(e,t,o,n,s=1,a=0){ /* بيت قروي طوب لبن: قبة/سطح + عوارض + مظلة + جرار */
 let g=vxGlyphs(e),loc=[],gl=[],r=je(t,n);
 let wall=[0xd9b98a,0xcda878,0xc19a68][Math.floor(r*3)];
 vxGeo(gl,new f.BoxGeometry(5*s,3*s,4.4*s),wall,0,1.5*s,0);
 vxGeo(gl,new f.BoxGeometry(5.6*s,.45*s,5*s),0xa87c4a,0,3.2*s,0);
 if(r>.45)vxGeo(gl,new f.SphereGeometry(1.9*s,11,7,0,Math.PI*2,0,Math.PI/2),0xf0d8a8,0,3.35*s,0,0,0,0,1,.78,1);
 else for(let i=0;i<4;i++)vxGeo(loc,new f.CylinderGeometry(.11*s,.11*s,5.9*s,6),0x6e4a26,
  0,3.5*s,(-1.8+i*1.2)*s,0,0,Math.PI/2);
 vxGeo(gl,new f.BoxGeometry(5.7*s,.5*s,.35*s),0xc8a878,0,3.55*s,2.45*s);
 vxGeo(loc,new f.BoxGeometry(1.15*s,2.05*s,.16*s),0x6e4520,0,1.05*s,2.26*s);
 vxGeo(loc,new f.SphereGeometry(.09*s,6,5),0xe8b93c,.38*s,1.05*s,2.38*s);
 vxGeo(gl,new f.BoxGeometry(1.5*s,2.4*s,.3*s),0xc8a878,0,1.2*s,2.18*s);
 vxGeo(loc,new f.BoxGeometry(1*s,1*s,.14*s),0xffc46a,1.55*s,1.95*s,2.24*s);
 for(let i=0;i<3;i++)vxGeo(loc,new f.BoxGeometry(.09*s,1*s,.06*s),0x5a3a16,
  (1.25+i*.3)*s,1.95*s,2.33*s);
 /* مظلة مخططة على أعمدة + جرار فخارية */
 for(let sx of[-1.5,1.5])vxGeo(loc,new f.CylinderGeometry(.07*s,.09*s,2.3*s,6),0x6e4a26,sx*s,1.15*s,3.6*s);
 vxGeo(loc,new f.BoxGeometry(3.6*s,.1*s,1.9*s),r>.5?0xb8322a:0x1a7a7a,0,2.42*s,3*s,.22,0,0);
 for(let i=0;i<3;i++){let px=(-2.1+i*.55)*s;
  vxGeo(loc,new f.SphereGeometry(.3*s,8,6),0xa85a30,px,.34*s,2.9*s,0,0,0,1,1.15,1);
  vxGeo(loc,new f.CylinderGeometry(.13*s,.17*s,.28*s,7),0x96502a,px,.78*s,2.9*s);}
 vxGeo(loc,new f.CapsuleGeometry(.34*s,.5*s,3,8),0xdec088,2.3*s,.55*s,2.7*s,.3,0,.2);
 let m=new f.Matrix4().compose(new f.Vector3(t,o,n),
  new f.Quaternion().setFromEuler(new f.Euler(0,a,0)),new f.Vector3(1,1,1));
 for(let geo of loc){geo.applyMatrix4(m);e.push(geo);}
 for(let geo of gl){geo.applyMatrix4(m);g.push(geo);}
}function Oe(e,t,o,n,s=0){ /* مدخل كهف صخري */
 let loc=[];
 vxGeo(loc,new f.DodecahedronGeometry(4.6,0),0x8a7358,-3.4,2.2,0,.4,.7,0,1,.95,.8);
 vxGeo(loc,new f.DodecahedronGeometry(4.6,0),0x7c6650,3.4,2.2,0,0,2.1,.3,1,.95,.8);
 vxGeo(loc,new f.DodecahedronGeometry(4.2,0),0x96805f,0,5.6,-.6,.7,.3,0,1.25,.7,.85);
 vxGeo(loc,new f.BoxGeometry(4.6,4.4,.6),0x0a0603,0,2.1,.4);
 vxGeo(loc,new f.DodecahedronGeometry(1.1,0),0x9c8468,-4.6,.6,2.6,0,1,0,1,.7,1);
 vxGeo(loc,new f.DodecahedronGeometry(.8,0),0x8a7358,4.4,.45,2.8,.5,0,0,1,.7,1);
 Gt(loc,-2.9,0,2.2);Gt(loc,2.9,0,2.2);
 let m=new f.Matrix4().compose(new f.Vector3(t,o,n),
  new f.Quaternion().setFromEuler(new f.Euler(0,s,0)),new f.Vector3(1,1,1));
 for(let geo of loc){geo.applyMatrix4(m);e.push(geo);}
}function Gt(e,t,o,n){ /* مشعل: عمود + وعاء + لهب */
 vxGeo(e,new f.CylinderGeometry(.07,.1,1.5,6),0x5a4020,t,o+.75,n);
 vxGeo(e,new f.CylinderGeometry(.24,.1,.3,7),0x8a6a2a,t,o+1.62,n);
 vxGeo(e,new f.ConeGeometry(.2,.62,7),0xff8a26,t,o+2.05,n);
 vxGeo(e,new f.ConeGeometry(.11,.44,7),0xffd94a,t,o+2.1,n);
}function We(){ /* جمل: سنام + سرج مزركش + رقبة مفصلية، مشية البعير */
 let g=new f.Group(),fur=vxM("camelFur",{map:vxTexFur("#c49a62","#9a743f","#e2c491")}),
  furD=vxM("camelFurD",{map:vxTexFur("#a87f4a","#7c5a2c","#c9a869")});
 vxBlob(g,.72,1.25);
 let body=vxPivot(g,0,1.62,0);
 vxEll(body,fur,0,0,0,.44,.48,1.08);
 vxEll(body,furD,0,-.18,.1,.39,.37,.95);
 vxEll(body,fur,0,.48,-.08,.34,.4,.52); /* سنام */
 let blanket=vxM("blanket",{map:vxTexCloth("#b8322a","#1a7a7a","#e8b93c")});
 vxP(body,vxBOX,blanket,0,.62,-.08,.78,.34,1.0);
 vxP(body,vxBOX,vxDark(0x6e4520),0,.86,-.08,.5,.16,.62);
 vxP(body,vxTOR,vxGold(),0,.95,-.08,.2,.2,.2,Math.PI/2,0,0);
 let neck=vxPivot(body,0,.28,.95);neck.rotation.x=-.62;
 vxP(neck,vxCAP,fur,0,.42,0,.34,.62,.36);
 let head=vxPivot(neck,0,.88,.06);head.rotation.x=.62;
 vxEll(head,fur,0,.05,.08,.17,.2,.3);
 vxEll(head,furD,0,-.03,.36,.13,.14,.2);
 for(let sx of[-1,1]){vxEll(head,vxDark(0x1c1006),sx*.13,.14,.2,.035,.045,.03,true);
  vxP(head,vxCONE,furD,sx*.13,.28,-.05,.07,.18,.05,0,0,-sx*.4);
  vxEll(head,vxDark(0x3a2410),sx*.055,-.06,.53,.03,.025,.03,true);}
 vxP(head,vxTOR,vxDark(0xb8322a),0,-.02,.3,.16,.16,.16,.35,0,0);
 vxP(head,vxBOX,vxGold(),0,-.2,.28,.09,.14,.04);
 let tail=vxPivot(body,0,.3,-1.05);tail.rotation.x=.5;
 vxP(tail,vxCAP,furD,0,-.34,0,.07,.4,.07);
 vxEll(tail,vxDark(0x5a3d1e),0,-.72,0,.08,.16,.08,true);
 let legFL=vxQuadLeg(g,-.32,1.45,.72,.72,.68,.115,fur,furD);
 let legFR=vxQuadLeg(g,.32,1.45,.72,.72,.68,.115,fur,furD);
 let legBL=vxQuadLeg(g,-.32,1.45,-.72,.72,.68,.125,fur,furD);
 let legBR=vxQuadLeg(g,.32,1.45,-.72,.72,.68,.125,fur,furD);
 for(let L of[legFL,legFR,legBL,legBR])vxEll(L.end,furD,0,-.04,.05,.11,.06,.16,true);
 g.userData={kind:"camel",seed:Math.random()*10,legs:[legFL.j,legFR.j,legBL.j,legBR.j],
  j:{body:body,bodyY:1.62,neck:neck,neckBase:-.62,head:head,tail:tail,
     legFL:legFL,legFR:legFR,legBL:legBL,legBR:legBR}};
 return g;}function Ve(){ /* تمساح النيل: قشور، فك بأسنان، ذيل متموج */
 let g=new f.Group(),sc=vxM("crocScales",{map:vxTexScales("#4a6a3a","#2c4423","#7a9a5a")}),
  belly=vxM("crocBelly",{map:vxTexScales("#a8b078","#7a8448","#cdd39a")});
 vxBlob(g,.62,1.7);
 let body=vxPivot(g,0,.42,0);
 vxEll(body,sc,0,0,0,.52,.34,1.25);
 vxEll(body,belly,0,-.14,.1,.44,.24,1.05);
 for(let i=0;i<7;i++)vxP(body,vxCONE,sc,0,.34,.85-i*.3,.09,.2,.14,.25,0,0);
 let head=vxPivot(body,0,.02,1.25);
 vxEll(head,sc,0,0,.18,.34,.22,.5);
 vxP(head,vxCYL,sc,0,-.03,.72,.2,.72,.13,Math.PI/2,0,0);
 for(let sx of[-1,1]){vxEll(head,sc,sx*.17,.18,.22,.09,.09,.11,true);
  vxEll(head,vxM("crocEye",{color:0xffd24a,emissive:0x886600}),sx*.17,.24,.26,.045,.05,.04,true);
  vxEll(head,vxDark(0x1c2a12),sx*.07,.06,1.05,.03,.025,.03,true);}
 let jaw=vxPivot(head,0,-.14,.15);
 vxP(jaw,vxCYL,belly,0,-.02,.5,.16,.85,.08,Math.PI/2,0,0);
 for(let i=0;i<6;i++)for(let sx of[-1,1])
  vxP(jaw,vxCONE,vxDark(0xf8f2dc),sx*.13,.06,.25+i*.14,.028,.11,.028);
 for(let i=0;i<5;i++)for(let sx of[-1,1])
  vxP(head,vxCONE,vxDark(0xf8f2dc),sx*.16,-.16,.35+i*.15,.026,.1,.026,Math.PI,0,0);
 let tailSegs=[],parent=body,pz=-1.15;
 for(let i=0;i<3;i++){let seg=vxPivot(parent,0,-.02,pz);
  vxEll(seg,sc,0,0,-.42,.4-i*.11,.26-i*.06,.5);
  vxP(seg,vxCONE,sc,0,.24-i*.05,-.42,.08,.18,.12,.3,0,0);
  tailSegs.push(seg);parent=seg;pz=-.85;}
 let legFL=vxQuadLeg(g,-.48,.42,.72,.3,.3,.11,sc,sc);
 let legFR=vxQuadLeg(g,.48,.42,.72,.3,.3,.11,sc,sc);
 let legBL=vxQuadLeg(g,-.48,.42,-.72,.3,.3,.12,sc,sc);
 let legBR=vxQuadLeg(g,.48,.42,-.72,.3,.3,.12,sc,sc);
 for(let L of[legFL,legFR,legBL,legBR])for(let i=0;i<3;i++)
  vxP(L.end,vxCONE,vxDark(0xe8e0c8),(i-1)*.06,-.02,.12,.025,.12,.025,Math.PI/2.3,0,(i-1)*.4);
 g.userData={kind:"croc",seed:Math.random()*10,
  j:{body:body,bodyY:.42,head:head,jaw:jaw,tailSegs:tailSegs,
     legFL:legFL,legFR:legFR,legBL:legBL,legBR:legBR}};
 return g;}function qe(){ /* جعران: قبة قزحية + أجنحة + قرص شمس */
 let g=new f.Group(),shell=vxM("scarabShell",{map:vxTexScales("#1a8a7a","#0d4a44","#5ad8c4"),
   emissive:0x063a34}),gold=vxGold(0x664400);
 vxBlob(g,.5,.62);
 let body=vxPivot(g,0,.34,0);
 vxEll(body,shell,0,0,-.08,.42,.3,.55);
 vxP(body,vxBOX,gold,0,.26,-.1,.035,.06,.85);
 for(let sx of[-1,1])for(let i=0;i<3;i++)
  vxP(body,vxTOR,gold,sx*.2,.2-i*.02,.18-i*.26,.16,.16,.16,Math.PI/2.2,0,sx*.5);
 vxEll(body,vxDark(0x14302c),0,-.02,.52,.24,.18,.24);
 for(let sx of[-1,1])vxEll(body,vxM("scarabEye",{color:0xffd24a,emissive:0xaa7700}),
  sx*.12,.08,.68,.04,.04,.03,true);
 let wingL=vxPivot(body,-.16,.22,-.3),wingR=vxPivot(body,.16,.22,-.3);wingL.rotation.y=.55;wingR.rotation.y=-.55;
 let wingM=vxM("scarabWing",{color:0xffd98a,transparent:true,opacity:.55,side:f.DoubleSide,
  emissive:0x664d00});
 vxEll(wingL,wingM,-.36,0,-.16,.4,.03,.26);
 vxEll(wingR,wingM,.36,0,-.16,.4,.03,.26);
 vxEll(body,gold,0,.42,.42,.14,.14,.05);
 let legs=[];
 for(let sx of[-1,1])for(let i=0;i<3;i++){
  let L=vxLimb(g,sx*.36,.3,.34-i*.34,.3,.3,.045,.035,vxDark(0x14302c));
  L.j.rotation.z=sx*1.05;legs.push(L);}
 g.userData={kind:"scarab",seed:Math.random()*10,
  j:{body:body,bodyY:.34,legs:legs,wingL:wingL,wingR:wingR}};
 return g;}function Ke(){ /* مومياء: لفائف بأطلس، عيون متوهجة، ذراعان ممدودتان */
 let g=new f.Group(),wrap=vxM("wrap",{map:vxTexWrap}),
  wrapD=vxM("wrapD",{map:vxTexWrap,color:0xb8a888});
 vxBlob(g,.48,.42);
 let body=vxPivot(g,0,.94,0);body.rotation.x=.14;
 let torso=vxPivot(body,0,0,0);
 vxP(torso,vxCYL,wrap,0,.3,0,.2,.64,.16);
 vxEll(torso,wrap,0,.57,0,.21,.2,.165);
 for(let i=0;i<4;i++)vxP(torso,vxBOX,wrapD,(i-1.5)*.09,.32-(i%2)*.14,.16,.07,.34,.02,.15,0,(i-1.5)*.22);
 vxEll(torso,vxGold(0x664400),0,.52,.155,.09,.11,.035); /* تميمة صدر */
 vxP(body,vxCYL,wrapD,0,-.12,0,.22,.36,.185);
 let head=vxPivot(torso,0,.84,.02);
 vxEll(head,wrap,0,.13,0,.14,.165,.145);
 vxEll(head,vxDark(0x2a1c0c),0,.1,.115,.095,.11,.06);
 for(let sx of[-1,1])vxEll(head,vxM("mummyEye",{color:0xffb02a,emissive:0xcc6600}),
  sx*.045,.15,.155,.02,.026,.014,true);
 vxP(head,vxBOX,wrapD,0,-.02,.1,.13,.09,.1,.25,0,0); /* فك متدلٍّ */
 for(let i=0;i<3;i++)vxP(head,vxBOX,wrapD,(i-1)*.07,.3,-.05,.06,.3,.02,.4,0,(i-1)*.3);
 let armL=vxLimb(torso,-.23,.6,0,.31,.29,.06,.05,wrap,wrapD);
 let armR=vxLimb(torso,.23,.6,0,.31,.29,.06,.05,wrap,wrapD);
 for(let A of[armL,armR])for(let i=0;i<3;i++)
  vxP(A.end,vxCAP,wrapD,(i-1)*.035,-.07,.03,.022,.09,.022,.7,0,(i-1)*.35);
 let legL=vxLimb(g,-.11,.94,0,.45,.43,.085,.065,wrap,wrapD);
 let legR=vxLimb(g,.11,.94,0,.45,.43,.085,.065,wrapD,wrap);
 for(let L of[legL,legR])vxEll(L.end,wrapD,0,-.04,.06,.06,.04,.13,true);
 g.userData={kind:"mummy",seed:Math.random()*10,
  j:{body:body,bodyY:.94,torso:torso,head:head,headRoll:.16,lean:.14,armL:armL,armR:armR,legL:legL,legR:legR}};
 return g;}function Xe(e){let hex="#"+e.toString(16).padStart(6,"0");
 let styles=[{robe:"#7a4a8a",skin:"#a0663a",style:0,beard:true},
  {robe:"#2a6a8a",skin:"#8a5527",style:1},
  {robe:"#a83a2a",skin:"#b57a45",style:2,beard:true}];
 let o=styles[Math.abs(e)%3];o.robe=o.robe||hex;return vxHumanoid(o);}function Ye(){ /* عقرب: ذيل معقوف بإبرة متوهجة + كلابات */
 let g=new f.Group(),shell=vxM("scorpShell",{map:vxTexScales("#8a5a26","#54340f","#c4913f")}),
  dark=vxDark(0x3a2410);
 vxBlob(g,.55,.8);
 let body=vxPivot(g,0,.34,0);
 vxEll(body,shell,0,0,.05,.34,.24,.58);
 vxEll(body,shell,0,.03,.55,.26,.2,.3);
 for(let sx of[-1,1])vxEll(body,vxM("scorpEye",{color:0xff5a3a,emissive:0xaa1c00}),
  sx*.1,.16,.72,.035,.035,.03,true);
 let clawL=vxPivot(body,-.3,0,.62),clawR=vxPivot(body,.3,0,.62);
 for(let C of[clawL,clawR]){let sx=C===clawL?-1:1;
  vxP(C,vxCAP,shell,sx*.14,0,.16,.13,.3,.13,1.1,0,sx*.7);
  vxEll(C,shell,sx*.3,.02,.42,.16,.13,.26);
  vxP(C,vxCONE,dark,sx*.36,.04,.68,.07,.34,.07,Math.PI/2.2,0,sx*.35);
  vxP(C,vxCONE,dark,sx*.2,.04,.66,.06,.3,.06,Math.PI/2.2,0,-sx*.3);}
 let tailSegs=[],parent=body,pz=-.5,py=.08;
 for(let i=0;i<4;i++){let seg=vxPivot(parent,0,py,pz);
  seg.rotation.x=-.52;seg.userData.bx=-.52;
  vxEll(seg,shell,0,.16,-.14,.17-i*.02,.15-i*.015,.22);
  tailSegs.push(seg);parent=seg;pz=-.26;py=.3;}
 let sting=vxPivot(parent,0,.3,-.2);
 vxEll(sting,shell,0,.05,0,.13,.15,.16);
 vxP(sting,vxCONE,vxM("sting",{color:0xff8a3a,emissive:0xcc4400}),0,.24,.1,.055,.34,.055,.8,0,0);
 let legs=[];
 for(let sx of[-1,1])for(let i=0;i<3;i++){
  let L=vxLimb(g,sx*.3,.32,.36-i*.36,.34,.36,.04,.03,dark);
  L.j.rotation.z=sx*1.15;legs.push(L);}
 g.userData={kind:"scorpion",seed:Math.random()*10,
  j:{body:body,bodyY:.34,legs:legs,tailSegs:tailSegs,clawL:clawL,clawR:clawR}};
 return g;}function Ue(){ /* أنوبيس: رأس ابن آوى، ياقة ذهبية، صولجان عنخ متوهج */
 let g=new f.Group(),black=vxM("anubis",{map:vxTexFur("#23202c","#0d0b12","#3d3850")}),
  gold=vxGold(0x553a00),cloth=vxM("bossCloth",{map:vxTexCloth("#1c1a26","#e8b93c","#e8b93c")});
 vxBlob(g,.85,.75);
 let body=vxPivot(g,0,1.55,0);
 let torso=vxPivot(body,0,0,0);
 vxEll(torso,black,0,.55,0,.42,.62,.3);
 vxEll(torso,black,0,1.02,0,.46,.34,.32);
 vxP(torso,vxCYL,cloth,0,.08,0,.4,.5,.3);
 vxP(torso,vxTOR,gold,0,1.22,0,.4,.42,.3,Math.PI/2.3,0,0);
 vxP(torso,vxTOR,vxM("lapis",{color:0x2456a8,emissive:0x0a1c44}),0,1.13,0,.44,.46,.33,Math.PI/2.3,0,0);
 vxEll(torso,gold,0,.92,.27,.16,.2,.06);
 vxP(body,vxCYL,cloth,0,-.28,0,.44,.62,.34);
 vxP(body,vxTOR,gold,0,.02,0,.43,.43,.34,Math.PI/2,0,0);
 vxP(body,vxBOX,gold,0,-.3,.36,.16,.34,.05,.12,0,0);
 let head=vxPivot(torso,0,1.42,0);
 vxP(head,vxCYL,black,0,-.08,0,.15,.3,.15);
 vxEll(head,black,0,.22,0,.24,.27,.27);
 vxP(head,vxCYL,black,0,.13,.36,.11,.52,.085,Math.PI/2.15,0,0); /* خطم طويل */
 vxEll(head,vxDark(0x0d0b12),0,.1,.62,.085,.07,.09,true);
 vxP(head,vxBOX,vxDark(0x3a0d0d),0,.0,.4,.13,.05,.4,.12,0,0);
 for(let sx of[-1,1]){
  vxEll(head,vxM("bossEye",{color:0xffd24a,emissive:0xcc8800}),sx*.11,.3,.21,.04,.05,.025,true);
  let ear=vxPivot(head,sx*.15,.42,-.02);
  vxP(ear,vxCONE,black,0,.34,0,.13,.72,.07,0,0,-sx*.14);
  vxP(ear,vxCONE,gold,0,.3,.045,.07,.5,.03,0,0,-sx*.14);
  vxP(head,vxBOX,cloth,sx*.3,-.05,-.1,.12,.62,.34,0,0,sx*.1);}
 let armL=vxLimb(torso,-.48,1.05,0,.55,.5,.115,.09,black);
 let armR=vxLimb(torso,.48,1.05,0,.55,.5,.115,.09,black);
 for(let A of[armL,armR]){vxP(A.j,vxTOR,gold,0,-.16,0,.13,.13,.13,Math.PI/2,0,0);
  vxP(A.k,vxTOR,gold,0,-.34,0,.105,.105,.105,Math.PI/2,0,0);
  vxEll(A.end,black,0,-.09,.02,.09,.13,.1);}
 /* صولجان العنخ في اليد اليمنى */
 let staff=vxPivot(armR.end,0,-.05,.05);staff.rotation.x=.5;
 vxP(staff,vxCYL,vxDark(0x3a2c14),0,.4,0,.035,3.4,.035);
 vxP(staff,vxTOR,gold,0,2.32,0,.17,.22,.17);
 vxP(staff,vxBOX,gold,0,1.92,0,.07,.5,.07);
 vxP(staff,vxBOX,gold,0,2.02,0,.34,.07,.07);
 vxEll(staff,vxM("staffOrb",{color:0x7a4ae8,emissive:0x4a1acc}),0,2.32,0,.1,.13,.1);
 let legL=vxLimb(g,-.2,1.55,0,.78,.72,.15,.11,black);
 let legR=vxLimb(g,.2,1.55,0,.78,.72,.15,.11,black);
 for(let L of[legL,legR]){vxP(L.k,vxCYL,gold,0,-.3,0,.125,.42,.125);
  vxP(L.end,vxBOX,vxDark(0x2a1c0c),0,-.05,.1,.17,.06,.42);}
 let light=new f.PointLight(0xffaa33,9,11);light.position.set(0,2.6,.6);g.add(light);
 g.userData={kind:"boss",seed:Math.random()*10,
  j:{body:body,bodyY:1.55,torso:torso,head:head,armL:armL,armR:armR,legL:legL,legR:legR}};
 return g;}function O(e,t,o,n,s,a,r,h){let c=new f.Mesh(t,new f.MeshLambertMaterial({color:o}));return c.position.set(n,s,a),r&&(c.rotation.x=r),h&&(c.rotation.z=h),e.add(c),c}function $e(){ /* نسر: أجنحة ريشية عريضة + طوق أبيض + منقار معقوف */
 let g=new f.Group(),feather=vxM("vultureFeather",{map:vxTexFur("#5a4630","#33261a","#8a6f4c")}),
  featherD=vxM("vultureFeatherD",{map:vxTexFur("#3a2e20","#1e160e","#5f4c34")});
 let body=vxPivot(g,0,0,0);
 vxEll(body,feather,0,0,0,.34,.32,.62);
 vxEll(body,featherD,0,-.12,.1,.28,.22,.5);
 vxP(body,vxTOR,vxM("ruff",{color:0xf2ead8}),0,.16,.48,.24,.24,.24,.5,0,0);
 let head=vxPivot(body,0,.3,.55);
 vxEll(head,vxM("vultureHead",{color:0xd8a08a}),0,.08,.08,.15,.16,.19);
 vxP(head,vxCONE,vxDark(0xe8c25a),0,.02,.34,.07,.3,.07,Math.PI/2.1,0,0);
 vxP(head,vxCONE,vxDark(0x8a6a34),0,-.1,.44,.045,.18,.045,Math.PI/1.5,0,0);
 for(let sx of[-1,1])vxEll(head,vxDark(0x1c1006),sx*.1,.14,.2,.035,.04,.03,true);
 let tail=vxPivot(body,0,.02,-.58);
 vxP(tail,vxBOX,featherD,0,0,-.32,.62,.05,.66,.18,0,0);
 let wings=[];
 for(let sx of[-1,1]){let w=vxPivot(body,sx*.3,.14,.05);
  vxEll(w,feather,sx*.75,0,-.05,.82,.07,.42);
  vxEll(w,featherD,sx*1.55,-.01,-.14,.72,.055,.34);
  for(let i=0;i<4;i++)vxP(w,vxBOX,featherD,sx*(2.05+i*.14),-.02,-.3+i*.17,.5,.04,.13,0,sx*(.25-i*.16),0);
  wings.push(w);}
 for(let sx of[-1,1])vxP(body,vxCAP,vxDark(0xe8c25a),sx*.14,-.34,.05,.07,.2,.07,.5,0,0);
 g.scale.setScalar(1.25);
 g.userData={kind:"vulture",seed:Math.random()*10,wings:wings,
  j:{body:body,bodyY:0,head:head,tail:tail}};
 return g;}function Je(){ /* ضبع: كتفان عاليان، فراء مرقط، فك قوي */
 let g=new f.Group(),fur=vxM("hyenaFur",{map:vxTexFur("#a8895c","#5f4a2c","#cbb27f",true)}),
  furD=vxM("hyenaFurD",{map:vxTexFur("#7c6238","#46351c","#a8895c",true)});
 vxBlob(g,.5,.85);
 let body=vxPivot(g,0,.92,0);body.rotation.x=.1;
 vxEll(body,fur,0,.06,.18,.4,.44,.62);
 vxEll(body,fur,0,-.06,-.45,.36,.38,.5);
 vxP(body,vxBOX,furD,0,.44,.05,.16,.3,1.0,.18,0,0); /* عرف */
 let neck=vxPivot(body,0,.28,.72);neck.rotation.x=-.25;
 let head=vxPivot(neck,0,.12,.18);
 vxEll(head,fur,0,0,0,.24,.25,.3);
 vxEll(head,furD,0,-.08,.3,.17,.16,.22);
 vxEll(head,vxDark(0x1c1006),0,-.03,.5,.08,.07,.07,true);
 vxP(head,vxBOX,vxDark(0x4a1414),0,-.2,.32,.2,.06,.34,.18,0,0);
 for(let i=0;i<4;i++)vxP(head,vxCONE,vxDark(0xf3e6c8),(i-1.5)*.07,-.16,.42,.025,.09,.025,Math.PI,0,0);
 let earL=vxPivot(head,-.17,.22,-.05),earR=vxPivot(head,.17,.22,-.05);
 for(let E of[earL,earR])vxEll(E,furD,0,.08,0,.1,.13,.05,true);
 for(let sx of[-1,1])vxEll(head,vxM("hyenaEye",{color:0xffc46a,emissive:0x995500}),
  sx*.12,.08,.22,.04,.045,.03,true);
 let tail=vxPivot(body,0,.12,-.92);tail.rotation.x=.75;
 vxP(tail,vxCAP,furD,0,-.26,0,.09,.32,.09);
 vxEll(tail,vxDark(0x3a2a14),0,-.55,0,.09,.17,.09,true);
 let legFL=vxQuadLeg(g,-.24,.88,.55,.46,.4,.095,fur,furD);
 let legFR=vxQuadLeg(g,.24,.88,.55,.46,.4,.095,fur,furD);
 let legBL=vxQuadLeg(g,-.24,.82,-.58,.42,.38,.1,fur,furD);
 let legBR=vxQuadLeg(g,.24,.82,-.58,.42,.38,.1,fur,furD);
 for(let L of[legFL,legFR,legBL,legBR])vxEll(L.end,furD,0,-.03,.05,.09,.055,.15,true);
 g.userData={kind:"quad",seed:Math.random()*10,
  j:{body:body,bodyY:.92,neck:neck,neckBase:-.25,head:head,tail:tail,tailBase:.75,
     earL:earL,legFL:legFL,legFR:legFR,legBL:legBL,legBR:legBR}};
 return g;}function Ze(){ /* أبو منجل: رقبة طويلة + منقار مقوس + ساقان نحيلتان */
 let g=new f.Group(),white=vxM("ibisWhite",{map:vxTexFur("#f2ead8","#cbbfa4","#ffffff")}),
  black=vxDark(0x22242c);
 vxBlob(g,.36,.5);
 let body=vxPivot(g,0,.92,0);body.rotation.x=.32;
 vxEll(body,white,0,0,0,.27,.3,.52);
 for(let sx of[-1,1])vxEll(body,black,sx*.2,.08,-.18,.13,.16,.42);
 vxP(body,vxBOX,black,0,.05,-.62,.3,.05,.4,.35,0,0);
 let neck=vxPivot(body,0,.2,.42);neck.rotation.x=-.75;
 vxP(neck,vxCAP,white,0,.3,0,.13,.42,.13);
 let head=vxPivot(neck,0,.62,.05);head.rotation.x=.75;
 vxEll(head,white,0,0,0,.11,.12,.16);
 vxP(head,vxCONE,black,0,-.05,.34,.045,.52,.045,Math.PI/1.85,0,0);
 vxP(head,vxCONE,black,0,-.17,.52,.03,.3,.03,Math.PI/1.55,0,0);
 for(let sx of[-1,1])vxEll(head,vxDark(0x1c1006),sx*.08,.04,.1,.028,.032,.025,true);
 let legL=vxLimb(g,-.11,.82,.05,.42,.4,.038,.03,black,black);
 let legR=vxLimb(g,.11,.82,.05,.42,.4,.038,.03,black,black);
 for(let L of[legL,legR])for(let i=0;i<3;i++)
  vxP(L.end,vxCYL,black,(i-1)*.05,-.02,.1,.016,.24,.016,Math.PI/2.2,0,(i-1)*.5);
 g.userData={kind:"ibis",seed:Math.random()*10,
  j:{body:body,bodyY:.92,neck:neck,neckBase:-.75,head:head,headZ:0,legL:legL,legR:legR}};
 return g;}var S=48,Qe=24,mt=0;function st(e){return 90*Math.sin(e*.0035)+45*Math.sin(e*.0011+2)}function K(e,t){return Math.abs(t-st(e))}function Pt(e,t){if(W(e*3.7+11,t*9.1+7)>.22)return null;let n=et((e*73856093^t*19349663)>>>0),s=["pyramid","temple","sphinx","obelisks"];return{x:e*512+n()*300-150+256,z:t*512+n()*300-150+256,type:s[Math.floor(n()*4)],seed:n()*1e3}}function oo(e,t){if(W(e*5.3+31,t*7.7+17)>.18)return null;let n=et((e*2654435761^t*40503)>>>0);return{x:e*384+n()*200-100+192,z:t*384+n()*200-100+192,n:4+Math.floor(n()*5),seed:n()*1e3}}function vo(e,t){if(W(e*9.7+51,t*3.3+71)>.26)return null;let n=et((e*1597334677^t*1013904223)>>>0);return{x:e*768+n()*400-200+384,z:t*768+n()*400-200+384,seed:n()*1e3}}function to(e,t,o,n,s){let a=Math.hypot(t-n.x,o-n.z);if(a>s)return e;let r=n._h??(n._h=so(n.x,n.z)),h=Y(1-a/s,0,1);return ot(e,r,h*h*(3-2*h))}function so(e,t){let o=bt(e*.004+7.3,t*.004+3.1,4)*26-6,n=Le(e*.0016+100.7,t*.0016+55.2),s=Y((n-.58)/.42,0,1);o+=s*s*85;let a=K(e,t);if(a<30){let h=1-a/30;o=ot(o,-5,h*h)}let r=bt(e*.002+300,t*.002+300,3);if(r>.62&&a>40){let h=Y((r-.62)/.1,0,1);o=ot(o,1.2,h*.7)}return o}function b(e,t){if(e>At-200)return-200;let o=so(e,t),n=Math.floor(e/512),s=Math.floor(t/512);for(let h=-1;h<=1;h++)for(let c=-1;c<=1;c++){let l=Pt(n+h,s+c);l&&(o=to(o,e,t,l,60))}let a=Math.floor(e/384),r=Math.floor(t/384);for(let h=-1;h<=1;h++)for(let c=-1;c<=1;c++){let l=oo(a+h,r+c);l&&(o=to(o,e,t,l,45))}return o}var At=5e4,nt=-60,eo=new B.Color(14467208),Ho=new B.Color(13215850),Ro=new B.Color(9075302),zo=new B.Color(6986314),ko=new B.Color(9071173),Co=new B.Color(15262421);function Go(e,t,o,n){
 let s=K(t,o),a=bt(t*.002+300,o*.002+300,3),nz=Math.min(1,Math.max(0,bt(t*.045,o*.045,2)*.7+bt(t*.16+9,o*.16+9,2)*.55-.12));
 if(e<1.1&&s<30)n.copy(new f.Color(0x4c8a3e)).lerp(new f.Color(0x74b04e),nz);
 else if((s<48||a>.6)&&e<15)n.copy(new f.Color(0x7cab50)).lerp(new f.Color(0xd4c084),
   Y((e-2.5)/11,0,1)*.75).lerp(new f.Color(0x4a7a3a),nz*.35);
 else if(e>56)n.copy(new f.Color(0xe8dcc0));
 else if(e>36)n.copy(new f.Color(0x9a7f5e)).lerp(new f.Color(0xb89a70),nz);
 else n.copy(new f.Color(0xdcb878)).lerp(new f.Color(0xc49a58),nz)
   .lerp(new f.Color(0xeccf96),bt(t*.008+40,o*.008+40,2)*.5);
 return n;}var Lo=new B.MeshLambertMaterial({vertexColors:!0,map:vxTexGrain}),no=new B.MeshLambertMaterial({vertexColors:!0,map:vxTexGrain});function io(e,t,o){
 let n=e*S,s=t*S,a=new B.PlaneGeometry(S,S,Qe,Qe);
 a.rotateX(-Math.PI/2);
 let r=a.attributes.position,uv=a.attributes.uv,
  h=new Float32Array(r.count*3),c=new B.Color,rock=new B.Color(0x8a7358),
  heights=new Float32Array(r.count),step=S/Qe,row=Qe+1;
 for(let R=0;R<r.count;R++){
  let I=r.getX(R)+n+S/2,m=r.getZ(R)+s+S/2,G=b(I,m);
  heights[R]=G;
  r.setX(R,I);r.setZ(R,m);r.setY(R,G);
  uv.setXY(R,I/4,m/4);}
 for(let R=0;R<r.count;R++){
  let I=r.getX(R),m=r.getZ(R),G=heights[R];
  Go(G,I,m,c);
  let gx=R%row<row-1?Math.abs(heights[R+1]-G):0,
      gz=R+row<r.count?Math.abs(heights[R+row]-G):0,
      slope=Math.max(gx,gz)/step;
  if(slope>.5&&G>1)c.lerp(rock,Y((slope-.5)*1.4,0,.82));
  let sp=.84+je(Math.round(I*2.7),Math.round(m*2.7))*.32;
  h[R*3]=c.r*sp;h[R*3+1]=c.g*sp;h[R*3+2]=c.b*sp;}
 a.setAttribute("color",new B.BufferAttribute(h,3));a.computeVertexNormals();
 let l=new B.Mesh(a,Lo);l.userData.chunkKey=e+","+t;l.receiveShadow=true;
 let p=[];p.glyphs=[];
 let u=et((e*73856093^t*19349663^2654435769)>>>0),
  w=Math.floor((n+S/2)/512),T=Math.floor((s+S/2)/512);
 for(let R=-1;R<=1;R++)for(let I=-1;I<=1;I++){
  let m=Pt(w+R,T+I);
  if(m&&m.x>=n&&m.x<n+S&&m.z>=s&&m.z<s+S){
   let G=b(m.x,m.z);
   if(m.type==="pyramid"){
    ae(p,m.x,G,m.z,1.4+W(m.seed,1));
    _t(p,m.x+24,G,m.z+10,.9);_t(p,m.x-24,G,m.z+10,.9);
    let X=1.4+W(m.seed,1),tt=m.x,ft=m.z+8.8*X;
    o.caves.some(Ct=>Ct.tomb&&Math.abs(Ct.x-tt)<1&&Math.abs(Ct.z-ft)<1)||o.caves.push(
     {x:tt,y:G,z:ft,id:500+Math.abs(Math.round(m.x*3+m.z*7))%200,tomb:true});
   }else if(m.type==="temple")ce(p,m.x,G,m.z,1.2,W(m.seed,2)*6.28),re(p,m.x+26,G,m.z+8,.8,W(m.seed,3)*6.28);
   else if(m.type==="sphinx")re(p,m.x,G,m.z,1.5,W(m.seed,4)*6.28),ae(p,m.x-34,G,m.z-20,.8);
   else{for(let X=0;X<4;X++)_t(p,m.x+X%2*14-7,G,m.z+Math.floor(X/2)*14-7,1.2);
    ce(p,m.x,G,m.z+30,.8,0);}
   o.monuments.push({x:m.x,z:m.z,type:m.type});}}
 let A=Math.floor((n+S/2)/384),C=Math.floor((s+S/2)/384);
 for(let R=-1;R<=1;R++)for(let I=-1;I<=1;I++){
  let m=oo(A+R,C+I);
  if(m){let G=et(Math.floor(m.seed*1e6)>>>0);
   for(let X=0;X<m.n;X++){let tt=m.x+(G()-.5)*44,ft=m.z+(G()-.5)*44;
    if(tt>=n-6&&tt<n+S+6&&ft>=s-6&&ft<s+S+6)Ne(p,tt,b(tt,ft),ft,.9+G()*.4,G()*6.28);}
   m.x>=n&&m.x<n+S&&m.z>=s&&m.z<s+S&&o.villages.push(m);}}
 let g2=Math.floor((n+S/2)/768),D=Math.floor((s+S/2)/768);
 for(let R=-1;R<=1;R++)for(let I=-1;I<=1;I++){
  let m=vo(g2+R,D+I);
  if(m&&m.x>=n&&m.x<n+S&&m.z>=s&&m.z<s+S){
   let G=b(m.x,m.z);
   G>8&&(Oe(p,m.x,G,m.z,W(m.seed,5)*6.28),o.caves.push({x:m.x,y:G,z:m.z,id:o.caves.length}));}}
 for(let R=0;R<42;R++){
  let I=n+u()*S,m=s+u()*S,G=b(I,m),X=K(I,m),tt=bt(I*.002+300,m*.002+300,3);
  if(G<.35){if(X<26&&u()<.75)vxReeds(p,I,Math.max(G,-.2),m,.8+u()*.6);continue;}
  if((X<44||tt>.6)&&u()<.17)Pe(p,I,G,m,.85+u()*.75);
  else if(X<38&&u()<.55)vxTuft(p,I,G,m,1.25+u()*1.1,u()<.5?0x4a8a3a:0x6aa848);
  else if(G<30&&u()<.09)Ae(p,I,G,m,.7+u()*.8);
  else if(u()<.16)Fe(p,I,G,m,.5+u()*1.7);
  else if(u()<.3)vxBush(p,I,G,m,.7+u()*.8);
  else if(u()<.42)vxTuft(p,I,G,m,.8+u()*.7,0xa89858);}
 let U=null,U2=null;
 if(p.length){U=new B.Mesh(ne(p,false),no);p.forEach(I=>I.dispose());
  U.castShadow=true;U.receiveShadow=true;}
 if(p.glyphs.length){U2=new B.Mesh(ne(p.glyphs,false),vxGlyphMat);p.glyphs.forEach(I=>I.dispose());
  U2.castShadow=true;U2.receiveShadow=true;}
 return{terrain:l,props:U,props2:U2};}function ao(e){let t=[],o=At+e*300,n=0,s=nt,a=5917757,r=4865843;t.push(z(46,2,46,r,o,s-1,n)),t.push(z(46,2,46,r,o,s+11,n)),t.push(z(46,14,2,a,o,s+5,n-23)),t.push(z(46,14,2,a,o,s+5,n+23)),t.push(z(2,14,46,a,o-23,s+5,n)),t.push(z(2,14,46,a,o+23,s+5,n));let h=et(e*777+13);for(let C=0;C<5;C++)t.push(rt(.8,1.1,12,6,a,o-15+h()*30,s+5,n-15+h()*30));let c=[4052735,11693055,4063154];for(let C=0;C<8;C++){let g=c[Math.floor(h()*3)];t.push(Bo($(new B.ConeGeometry(.4+h()*.4,1.6+h()*1.6,5),g),o-18+h()*36,s+.9,n-18+h()*36))}t.push(z(2,1.2,1.4,9067050,o,s+.6,n)),t.push(z(2.2,.4,1.6,16242548,o,s+1.3,n)),Gt(t,o-20,s,n-20),Gt(t,o+20,s,n-20),Gt(t,o-20,s,n+20),Gt(t,o+20,s,n+20);let l=ne(t,!1);t.forEach(C=>C.dispose());let p=new B.Mesh(l,no),u=new B.Group;u.add(p);let w=new B.PointLight(16755005,30,26);w.position.set(o-18,s+3,n-18),u.add(w);let T=new B.PointLight(16755005,30,26);T.position.set(o+18,s+3,n+18),u.add(T);let A=new B.PointLight(6740479,18,20);return A.position.set(o,s+3,n),u.add(A),{mesh:u,x:o,z:n,floor:s+0,treasure:{x:o,z:n}}}function Bo(e,t,o,n){return e.translate(t,o,n),e}import*as E from"three";var Ft=class{constructor(t,o){this.scene=t,this.sun=new E.DirectionalLight(16777215,1.6),this.sun.position.set(100,150,50),o==="high"&&(this.sun.castShadow=!0,this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.camera.left=-80,this.sun.shadow.camera.right=80,this.sun.shadow.camera.top=80,this.sun.shadow.camera.bottom=-80,this.sun.shadow.camera.far=400),t.add(this.sun),t.add(this.sun.target),this.hemi=new E.HemisphereLight(12573183,9071173,.7),t.add(this.hemi),this.amb=new E.AmbientLight(16777215,.15),t.add(this.amb),this.sunBall=new E.Mesh(new E.SphereGeometry(14,10,8),new E.MeshBasicMaterial({color:16771488,fog:!1})),this.moonBall=new E.Mesh(new E.SphereGeometry(9,10,8),new E.MeshBasicMaterial({color:15265023,fog:!1})),t.add(this.sunBall,this.moonBall);let n=new E.BufferGeometry,s=new Float32Array(700*3);for(let p=0;p<700;p++){let u=Math.random()*6.28,w=Math.random()*1.4,T=800;s[p*3]=Math.cos(u)*Math.cos(w)*T,s[p*3+1]=Math.sin(w)*T,s[p*3+2]=Math.sin(u)*Math.cos(w)*T}n.setAttribute("position",new E.BufferAttribute(s,3)),this.stars=new E.Points(n,new E.PointsMaterial({color:16777215,size:1.8,fog:!1,transparent:!0,opacity:0})),t.add(this.stars),this.clouds=new E.Group;let a=new E.MeshLambertMaterial({color:16777215,transparent:!0,opacity:.75});for(let p=0;p<14;p++){let u=new E.Mesh(new E.BoxGeometry(20+Math.random()*30,3,12+Math.random()*18),a);u.position.set((Math.random()-.5)*700,110+Math.random()*40,(Math.random()-.5)*700),this.clouds.add(u)}t.add(this.clouds),this.water=new E.Mesh(new E.PlaneGeometry(900,900,1,1).rotateX(-Math.PI/2),new E.MeshLambertMaterial({color:2779802,transparent:!0,opacity:.72})),this.water.position.y=mt,t.add(this.water);let r=new E.BufferGeometry,h=new Float32Array(600*3);for(let p=0;p<600;p++)h[p*3]=(Math.random()-.5)*120,h[p*3+1]=Math.random()*40,h[p*3+2]=(Math.random()-.5)*120;r.setAttribute("position",new E.BufferAttribute(h,3)),this.sand=new E.Points(r,new E.PointsMaterial({color:14467208,size:.5,transparent:!0,opacity:0})),t.add(this.sand);let c=new E.BufferGeometry,l=new Float32Array(800*3);for(let p=0;p<800;p++)l[p*3]=(Math.random()-.5)*90,l[p*3+1]=Math.random()*50,l[p*3+2]=(Math.random()-.5)*90;c.setAttribute("position",new E.BufferAttribute(l,3)),this.rain=new E.Points(c,new E.PointsMaterial({color:10139864,size:.35,transparent:!0,opacity:0})),t.add(this.rain),this.time=.32,this.weather="clear",this.weatherT=60+Math.random()*90,this.wLevel=0,this.fog=new E.Fog(14469280,60,420),t.fog=this.fog,this.caveDark=0;vxSkyInit(this,t)}isNight(){let t=this.time;return t<.22||t>.78}update(t,o,n){vxSkyUpdate(this,o);this.time=(this.time+t/420)%1;let s=this.time,a=s*Math.PI*2-Math.PI/2,r=Math.sin(a),h=Math.cos(a),c=Y(r*1.6+.15,0,1);if(this.weatherT-=t,this.weatherT<=0){let g=Math.random();this.weather=g<.55?"clear":g<.85?"sandstorm":"rain",this.weatherT=50+Math.random()*100}let l=this.weather==="clear"?0:this.weather==="sandstorm"?1:.8;this.wLevel+=(l-this.wLevel)*Math.min(1,t*.5),this.caveDark+=((n?1:0)-this.caveDark)*Math.min(1,t*3);let p=new E.Color(8894688),u=new E.Color(15242602),w=new E.Color(725030),T=Y(1-Math.abs(r)*3.2,0,1)*(c>0?1:.2),A=new E.Color().copy(w).lerp(p,c).lerp(u,T*.6);this.weather==="sandstorm"&&A.lerp(new E.Color(13213786),this.wLevel*.75),this.weather==="rain"&&A.lerp(new E.Color(5925498),this.wLevel*.6),A.lerp(new E.Color(328970),this.caveDark),this.scene.background=A,this.fog.color.copy(A).lerp(new E.Color(14469280),c*.5);let C=(this.weather==="sandstorm"?120:420)*(this.weather==="rain"?.6:1);if(this.fog.far=ot(C,40,this.caveDark),this.fog.near=ot(60,4,this.caveDark),this.sun.position.set(o.position.x+h*180,r*180+20,o.position.z+60),this.sun.target.position.set(o.position.x,0,o.position.z),this.sun.intensity=ot(c*1.7,.12,1)*(1-this.wLevel*.6)*(1-this.caveDark*.92)+.02,this.sun.color.setHSL(.12,.5,ot(.55,.75,c)),this.hemi.intensity=.48+c*.68,this.hemi.intensity*=1-this.caveDark*.85+.05,this.amb.intensity=.2+(1-this.caveDark)*.06,this.sunBall.position.set(o.position.x+h*700,r*700,o.position.z),this.moonBall.position.set(o.position.x-h*700,-r*700,o.position.z+100),this.sunBall.material.opacity=1,this.sunBall.visible=!n,this.moonBall.visible=!n,this.stars.material.opacity=Y((1-c)*1.2-.2,0,1)*(1-this.caveDark),this.stars.position.set(o.position.x,0,o.position.z),this.clouds.visible=!n,this.clouds.children.forEach((g,D)=>{g.position.x+=t*2,g.position.x-o.position.x>380&&(g.position.x-=760),o.position.x-g.position.x>380&&(g.position.x+=760)}),this.clouds.children.forEach(g=>{Math.abs(g.position.z-o.position.z)>380&&(g.position.z=o.position.z+(Math.random()-.5)*700)}),this.clouds.children.forEach(g=>vxCloudMat.opacity=this.weather==="sandstorm"?.15:.82),this.water.position.x=o.position.x,this.water.position.z=o.position.z,this.water.position.y=mt+Math.sin(performance.now()*.001)*.15,this.water.visible=!n,this.sand.material.opacity=this.weather==="sandstorm"?.85*this.wLevel:0,this.sand.material.opacity>0){let g=this.sand.geometry.attributes.position;for(let D=0;D<g.count;D++){let U=g.getX(D)+t*38;U>60&&(U-=120),g.setX(D,U);let R=g.getY(D)+Math.sin(D+performance.now()*.002)*t*3;R<0&&(R=40),R>42&&(R=0),g.setY(D,R)}g.needsUpdate=!0,this.sand.position.set(o.position.x,0,o.position.z)}if(this.rain.material.opacity=this.weather==="rain"?.8*this.wLevel:0,this.rain.material.opacity>0){let g=this.rain.geometry.attributes.position;for(let D=0;D<g.count;D++){let U=g.getY(D)-t*45;U<0&&(U=50),g.setY(D,U)}g.needsUpdate=!0,this.rain.position.set(o.position.x,0,o.position.z)}}timeIcon(){let t=this.time;return t<.28?"\u{1F305}":t<.45?"\u2600\uFE0F":t<.6?"\u{1F31E}":t<.75?"\u{1F307}":"\u{1F319}"}weatherIcon(){return this.weather==="clear"?"\u{1F324}\uFE0F":this.weather==="sandstorm"?"\u{1F32A}\uFE0F":"\u{1F327}\uFE0F"}},jt=class{constructor(){this.ctx=null,this.wind=null}init(){if(!this.ctx)try{this.ctx=new(window.AudioContext||window.webkitAudioContext);let t=this.ctx.sampleRate*2,o=this.ctx.createBuffer(1,t,this.ctx.sampleRate),n=o.getChannelData(0);for(let r=0;r<t;r++)n[r]=Math.random()*2-1;let s=this.ctx.createBufferSource();s.buffer=o,s.loop=!0;let a=this.ctx.createBiquadFilter();a.type="lowpass",a.frequency.value=400,this.windGain=this.ctx.createGain(),this.windGain.gain.value=.03,s.connect(a),a.connect(this.windGain),this.windGain.connect(this.ctx.destination),s.start()}catch{}}blip(t,o,n="sine",s=.15){if(this.ctx)try{let a=this.ctx.createOscillator(),r=this.ctx.createGain();a.type=n,a.frequency.value=t,r.gain.setValueAtTime(s,this.ctx.currentTime),r.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+o),a.connect(r),r.connect(this.ctx.destination),a.start(),a.stop(this.ctx.currentTime+o)}catch{}}startMusic(){if(this.musicOn||!this.ctx)return;this.musicOn=!0,this.mood="calm",this.step=0;let t=[293.66,311.13,369.99,392,440,466.16,523.25,587.33],o=()=>{if(!this.musicOn)return;let n=this.mood==="battle",s=this.step++;if(!this.muted){let a=n?[0,1,2,1,4,2,1,0][s%8]:[0,2,4,2,3,1,0,4][(s>>0)%8],r=t[a]*(n?1:.5);this.blip(r,n?.22:.7,"triangle",n?.07:.05),s%8===0&&this.blip(t[0]/4,2.4,"sine",.06),n&&s%2===0&&this.blip(70,.12,"square",.06)}this.musicT=setTimeout(o,n?210:520)};o()}setMood(t){this.mood=t}toggleMute(){return this.muted=!this.muted,!this.muted}roar(){this.blip(60,.9,"sawtooth",.18),setTimeout(()=>this.blip(45,.8,"sawtooth",.16),180)}swing(){this.blip(180,.15,"sawtooth",.08)}hit(){this.blip(90,.2,"square",.12)}pickup(){this.blip(880,.12,"sine",.1),setTimeout(()=>this.blip(1320,.15,"sine",.08),80)}hurt(){this.blip(140,.3,"sawtooth",.15)}place(){this.blip(300,.1,"triangle",.1)}setWind(t){this.windGain&&(this.windGain.gain.value=.02+t*.1)}};import*as V from"three";var he=[{name:"\u062D\u062C\u0631 \u0631\u0645\u0644\u064A",color:14071928,icon:"\u{1F7E8}"},{name:"\u062D\u062C\u0631 \u062C\u064A\u0631\u064A",color:15261900,icon:"\u2B1C"},{name:"\u0637\u0648\u0628",color:10512452,icon:"\u{1F7EB}"},{name:"\u062F\u0647\u0628",color:16242548,icon:"\u2728"}],N=2,ro=1400,Nt=class{constructor(t,o,n,s,a){this.scene=t,this.cam=o,this.world=n,this.audio=a,this.pos=new V.Vector3(0,30,20),this.vel=new V.Vector3,this.yaw=0,this.pitch=-.15,this.hp=100,this.gold=0,this.kills=0,this.onGround=!1,this.inCave=!1,this.cave=null,this.buildMode=!1,this.selBlock=0,this.keys={},this.joy={x:0,y:0},this.sprint=!1,this.isTouch=s,this.atkCd=0,this.dead=!1,this.blockMeshes=he.map(r=>{let h=new V.InstancedMesh(new V.BoxGeometry(N,N,N),new V.MeshLambertMaterial({color:r.color}),ro);return h.count=0,h.userData.isBlock=!0,t.add(h),h}),this.placed=[],this._ray=new V.Raycaster,this._bindInput()}ground(t,o){return this.inCave?nt:b(t,o)}support(t,o){let n=this.ground(t,o),s=Math.floor(t/N),a=Math.floor(o/N);for(let r of this.placed)if(Math.floor(r.x/N)===s&&Math.floor(r.z/N)===a){let h=r.y+N/2;h<=this.pos.y+.6&&h>n&&(n=h)}return n}_bindInput(){addEventListener("keydown",t=>{this.keys[t.code]=!0,t.code==="KeyB"&&this.toggleBuild();let o={Digit1:0,Digit2:1,Digit3:2,Digit4:3}[t.code];o!==void 0&&(this.selBlock=o,window.dispatchEvent(new Event("hotbar-update"))),t.code==="KeyH"&&this.goHome()}),addEventListener("keyup",t=>this.keys[t.code]=!1)}attachCanvas(t){this.isTouch||(t.addEventListener("click",()=>{if(document.pointerLockElement!==t){try{var _plp=t.requestPointerLock();if(_plp&&_plp.catch)_plp.catch(()=>{})}catch(_ple){}}}),addEventListener("mousemove",o=>{document.pointerLockElement===t&&(this.yaw-=o.movementX*.0024,this.pitch=Y(this.pitch-o.movementY*.0024,-1.4,1.4))}),addEventListener("mousedown",o=>{document.pointerLockElement===t&&(this.buildMode?o.button===0?this.placeBlock():this.breakBlock():o.button===0&&(this.wantAttack=!0))}))}toggleBuild(){this.buildMode=!this.buildMode,window.dispatchEvent(new Event("hotbar-update"))}goHome(){this.inCave||this.pos.set(0,b(0,20)+2,20)}enterCave(t){this.inCave=!0,this.cave=t,this.pos.set(t.x,nt+2,t.z+18)}exitCave(){this.inCave=!1,this.pos.set(this.worldExit.x,this.worldExit.y+2,this.worldExit.z+7.5)}update(t,o){if(this.dead)return;this.atkCd-=t;let n=0,s=0;(this.keys.KeyW||this.keys.ArrowUp)&&(s-=1),(this.keys.KeyS||this.keys.ArrowDown)&&(s+=1),(this.keys.KeyA||this.keys.ArrowLeft)&&(n-=1),(this.keys.KeyD||this.keys.ArrowRight)&&(n+=1),n+=this.joy.x,s+=this.joy.y;let a=Math.hypot(n,s);a>1&&(n/=a,s/=a),this.sprint=!!this.keys.ShiftLeft||!!this.keys.ShiftRight;let r=(this.sprint?9.5:5.8)*(this.buildMode?.8:1)*(this.mount?1.8:1)*(this.boat?1.5:1)*((this.buffT||0)>0?1.35:1),h=Math.sin(this.yaw),c=Math.cos(this.yaw),l=(n*c-s*h)*r,p=(n*h+s*c)*r;this.vel.x=l,this.vel.z=p,this.vel.y-=22*t,(this.keys.Space||this.wantJump)&&this.onGround&&(this.vel.y=8.5,this.wantJump=!1),this.pos.x+=this.vel.x*t,this.pos.z+=this.vel.z*t,this.pos.y+=this.vel.y*t;let u=this.support(this.pos.x,this.pos.z);if(this.boat&&!this.inCave&&(u=Math.max(u,.1)),this.onGround=!1,this.pos.y<=u+1.7+(this.mountH||0)&&(this.pos.y=u+1.7+(this.mountH||0),this.vel.y=0,this.onGround=!0),!this.inCave&&!this.boat&&u<mt&&this.pos.y<mt+2&&(this.pos.y=Math.min(this.pos.y,mt+1.9),this.vel.y=Math.max(this.vel.y,-1),this.keys.Space&&(this.pos.y+=t*3)),this.inCave&&this.pos.y>nt+9.6&&(this.pos.y=nt+9.6),this.inCave&&this.cave){let w=Math.hypot(this.pos.x-this.cave.x,this.pos.z-this.cave.z);if(w>21){let T=21/w;this.pos.x=this.cave.x+(this.pos.x-this.cave.x)*T,this.pos.z=this.cave.z+(this.pos.z-this.cave.z)*T}}if(this.cam.position.copy(this.pos),this.cam.rotation.set(0,0,0,"YXZ"),this.cam.rotateY(this.yaw),this.cam.rotateX(this.pitch),this.inCave)this.pos.z>this.cave.z+19&&this.exitCave();else for(let w of this.world.caves)if(Math.hypot(this.pos.x-w.x,this.pos.z-w.z)<4.5&&Math.abs(this.pos.y-1.7-w.y)<5){this.worldExit={x:w.x,y:w.y,z:w.z},this.enterCaveById(w.id);break}}enterCaveById(t){this.worldExit=this.worldExit||{x:0,y:30,z:20},window.dispatchEvent(new CustomEvent("enter-cave",{detail:t}))}raycastBlocks(){this._ray.setFromCamera({x:0,y:0},this.cam),this._ray.far=8;let t=[...this.blockMeshes];if(this._chunks)for(let n of this._chunks.values())n.terrain&&t.push(n.terrain);return this._ray.intersectObjects(t,!1)[0]||null}placeBlock(){let t=this.raycastBlocks();if(!t)return;let o=t.face?t.face.normal.clone():new V.Vector3(0,1,0);t.object.userData.isBlock&&t.instanceId!==void 0&&o.transformDirection(t.object.matrixWorld);let n=t.point.clone().addScaledVector(o,N/2),s=Math.round(n.x/N)*N,a=Math.round(n.y/N)*N,r=Math.round(n.z/N)*N;this.placed.length>=ro||Math.abs(s-this.pos.x)<N&&Math.abs(r-this.pos.z)<N&&a<this.pos.y+.5&&a>this.pos.y-3||(this.placed.push({t:this.selBlock,x:s,y:a,z:r}),this.rebuildInstances(),this.audio.place())}breakBlock(){let t=this.raycastBlocks();if(!t||!t.object.userData.isBlock||t.instanceId===void 0)return;let o=this.blockMeshes.indexOf(t.object),n=-1,s=0;for(let a=0;a<this.placed.length;a++)if(this.placed[a].t===o){if(s===t.instanceId){n=a;break}s++}n>=0&&(this.placed.splice(n,1),this.rebuildInstances(),this.audio.hit())}rebuildInstances(){let t=new V.Matrix4,o=[0,0,0,0];for(let n of this.placed)t.makeTranslation(n.x,n.y,n.z),this.blockMeshes[n.t].setMatrixAt(o[n.t]++,t);this.blockMeshes.forEach((n,s)=>{n.count=o[s],n.instanceMatrix.needsUpdate=!0,n.computeBoundingSphere()})}serialize(){return{pos:[this.pos.x,this.pos.y,this.pos.z],hp:this.hp,gold:this.gold,kills:this.kills,placed:this.placed,inCave:this.inCave,caveId:this.cave?this.cave.id:-1}}load(t){this.pos.set(t.pos[0],t.pos[1],t.pos[2]),this.hp=t.hp,this.gold=t.gold,this.kills=t.kills,this.placed=t.placed||[],this.rebuildInstances(),t.inCave&&t.caveId>=0&&window.dispatchEvent(new CustomEvent("enter-cave",{detail:t.caveId}))}};import"three";var co=["\u062D\u0645\u0627\u062F\u0629","\u0639\u0645 \u0631\u0645\u0636\u0627\u0646","\u0633\u062A \u0632\u064A\u0646\u0628","\u0628\u062E\u064A\u062A","\u0641\u062A\u062D\u064A\u0629","\u0639\u0645 \u0633\u064A\u062F","\u0646\u0641\u064A\u0633\u0629","\u0635\u0627\u0628\u0631"],ho=["\u0623\u0647\u0644\u0627\u064B \u064A\u0627 \u0645\u0633\u0627\u0641\u0631!","\u0627\u0644\u0635\u062D\u0631\u0627\u0621 \u062E\u0637\u0631\u0629 \u0628\u0627\u0644\u0644\u064A\u0644\u060C \u062E\u062F \u0628\u0627\u0644\u0643","\u0627\u0644\u0645\u0648\u0645\u064A\u0627\u0648\u0627\u062A \u0628\u062A\u0637\u0644\u0639 \u0628\u0639\u062F \u0627\u0644\u063A\u0631\u0648\u0628","\u0627\u0644\u0646\u064A\u0644 \u0647\u0628\u0629 \u0627\u0644\u062D\u064A\u0627\u0629 \u064A\u0627 \u0627\u0628\u0646\u064A","\u0641\u064A \u0643\u0646\u0648\u0632 \u0645\u062F\u0641\u0648\u0646\u0629 \u0641\u064A \u0627\u0644\u0643\u0647\u0648\u0641","\u0627\u0644\u0623\u0647\u0631\u0627\u0645\u0627\u062A \u0634\u0627\u0647\u062F\u0629 \u0639\u0644\u0649 \u0639\u0638\u0645\u0629 \u0623\u062C\u062F\u0627\u062F\u0646\u0627"],Ot=class{constructor(t,o){this.scene=t,this.world=o,this.list=[],this.npcs=[],this.spawnT=0}groundAt(t,o,n){return n?nt:b(t,o)}spawnVillage(t){let o=et(Math.floor(t.seed*1e6)^99);for(let n=0;n<3;n++){let s=Xe([8018570,4876938,9071162][n%3]),a=t.x+(o()-.5)*20,r=t.z+(o()-.5)*20;s.position.set(a,b(a,r),r),this.scene.add(s),this.npcs.push({mesh:s,hx:t.x,hz:t.z,t:o()*10,speed:.7+o()*.5,name:co[Math.floor(o()*co.length)],phrase:ho[Math.floor(o()*ho.length)],ang:o()*6.28})}}spawnWild(t,o){let n=Math.random(),s=Math.random()*6.28,a=25+Math.random()*35,r=t+Math.cos(s)*a,h=o+Math.sin(s)*a,c=b(r,h);c<.5||(n<.35&&K(r,h)<55?this.add("camel",r,h,c):n<.5&&K(r,h)<26?this.add("croc",st(r)+(K(r,h)<2?0:(h-st(r))*.3),h,Math.max(c,-.5)):n<.62&&K(r,h)<40?this.add("ibis",r,h,c):n<.8&&this.add("scarab",r,h,c))}spawnMummy(t,o){let n=Math.random()*6.28,s=28+Math.random()*14,a=t+Math.cos(n)*s,r=o+Math.sin(n)*s,h=b(a,r);h<.5||this.add("mummy",a,r,h)}spawnBoss(t,o,n,s){if(this.list.some(c=>c.type==="boss"))return;let a=o-Math.sin(s)*(this.dist||32),r=n-Math.cos(s)*(this.dist||32);this.add("boss",a,r,b(a,r));let h=this.list[this.list.length-1];h.home=Math.round(t.x)+","+Math.round(t.z)}spawnScorpions(t){for(let o=0;o<3;o++){let n=t.x+(Math.random()-.5)*30,s=t.z+(Math.random()-.5)*30;this.add("scorpion",n,s,nt)}}add(t,o,n,s){let a,r,h,c,l;t==="camel"?(a=We(),r=40,h=1.2,c=0,l=0):t==="croc"?(a=Ve(),r=50,h=2.2,c=10,l=2):t==="scarab"?(a=qe(),r=8,h=1.8,c=0,l=1):t==="scorpion"?(a=Ye(),r=20,h=2.6,c=6,l=2):t==="vulture"?(a=$e(),r=15,h=3,c=0,l=3):t==="hyena"?(a=Je(),r=30,h=4.2,c=7,l=5):t==="ibis"?(a=Ze(),r=8,h=1,c=0,l=1):t==="boss"?(a=Ue(),r=320,h=2.6,c=13,l=150):(a=Ke(),r=35,h=3.1,c=8,l=4),a.position.set(o,s,n),this.scene.add(a),this.list.push({type:t,mesh:a,hp:r,maxHp:r,speed:h,dmg:c,coins:l,t:Math.random()*10,ang:Math.random()*6.28,atkT:0,cave:t==="scorpion"})}update(t,o,n,s,a,r){for(let c of this.npcs){c.t+=t,c.t>4&&(c.t=0,c.ang=Math.random()*6.28);let l=c.mesh.position.x+Math.cos(c.ang)*c.speed*t,p=c.mesh.position.z+Math.sin(c.ang)*c.speed*t;Math.hypot(l-c.hx,p-c.hz)<22&&(c.mesh.position.x=l,c.mesh.position.z=p),c.mesh.position.y=b(c.mesh.position.x,c.mesh.position.z),c.mesh.rotation.y=-c.ang+Math.PI/2,vxAnim(c,t),c.mesh.position.distanceTo(o.pos)>130&&(this.scene.remove(c.mesh),c.dead=!0)}if(this.npcs=this.npcs.filter(c=>!c.dead),this.airT=(this.airT||0)-t,!s&&this.airT<=0){if(this.airT=9,this.list.filter(c=>c.type==="vulture").length<3){let c=Math.random()*6.28,l=o.pos.x+Math.cos(c)*50,p=o.pos.z+Math.sin(c)*50;this.add("vulture",l,p,b(l,p)+25);let u=this.list[this.list.length-1];u.orbit={x:o.pos.x+Math.cos(c)*30,z:o.pos.z+Math.sin(c)*30,a:c,r:22+Math.random()*10}}if(n&&this.list.filter(c=>c.type==="hyena").length<3){let c=Math.random()*6.28,l=o.pos.x+Math.cos(c)*40,p=o.pos.z+Math.sin(c)*40;b(l,p)>.5&&this.add("hyena",l,p,b(l,p))}}for(let c of this.list){if(c.type!=="vulture")continue;c.orbit.a+=t*.35;let l=c.orbit;l.x+=(o.pos.x-l.x)*t*.05,l.z+=(o.pos.z-l.z)*t*.05;let p=l.x+Math.cos(l.a)*l.r,u=l.z+Math.sin(l.a)*l.r;c.mesh.rotation.y=-l.a,c.mesh.position.set(p,b(p,u)+22+Math.sin(l.a*2)*3,u);let w=c.mesh.userData.wings;if(w){let T=Math.sin(performance.now()*.003+l.a)*.25;w[0].rotation.z=T,w[1].rotation.z=-T,vxAnim(c,t)}}let h=this.list.filter(c=>!c.cave&&c.type!=="mummy"&&c.type!=="vulture"&&c.type!=="hyena"&&c.type!=="boss").length;!s&&h<7&&(this.spawnT-=t,this.spawnT<=0&&(this.spawnT=3,this.spawnWild(o.pos.x,o.pos.z)));for(let c of this.list){let l=c.mesh;if(c.type==="vulture"){l.position.distanceTo(o.pos)>160&&(this.scene.remove(l),c.dead=!0);continue}if(c.type!=="boss"&&!c.cave&&!s&&l.position.distanceTo(o.pos)>150){this.scene.remove(l),c.dead=!0;continue}if(c.cave&&!s){l.visible=!1;continue}else l.visible=!0;let p=o.pos.x-l.position.x,u=o.pos.z-l.position.z,w=Math.hypot(p,u),T=c.type==="hyena"&&n||c.type==="boss"||c.type==="mummy"||c.type==="scorpion"||c.type==="croc"&&w<9;if(T&&w<(c.type==="boss"?70:42)&&w>(c.type==="boss"?3:1.6)?(l.position.x+=p/w*c.speed*t,l.position.z+=u/w*c.speed*t,l.rotation.y=Math.atan2(p,u)):T&&w<=(c.type==="boss"?3.4:1.9)?(c.atkT-=t,c.atkT<=0&&(c.atkT=1.1,a(c.dmg)),l.rotation.y=Math.atan2(p,u)):(c.t-=t,c.t<=0&&(c.t=2+Math.random()*4,c.ang=Math.random()*6.28),l.position.x+=Math.cos(c.ang)*c.speed*.4*t,l.position.z+=Math.sin(c.ang)*c.speed*.4*t,l.rotation.y=-c.ang+Math.PI/2),l.position.y=this.groundAt(l.position.x,l.position.z,c.cave),1){vxAnim(c,t)}c.type==="croc"&&(l.position.y=Math.max(l.position.y,-.4))}this.list=this.list.filter(c=>!c.dead)}attack(t,o){let n=0,s=0,a=!1;for(let r of this.list){if(!r.mesh.visible||Math.abs(r.mesh.position.y-t.pos.y)>7)continue;let h=r.mesh.position.x-t.pos.x,c=r.mesh.position.z-t.pos.z,l=Math.hypot(h,c);if(l>(r.type==="boss"?5.5:3.4))continue;let p=Math.atan2(h,c),u=Math.abs(p-o);u>Math.PI&&(u=6.283-u),u<.9&&(r.hp-=t.dmg||25,a=!0,r.flash=.15,r.type!=="boss"&&(r.mesh.position.x+=h/l*.8,r.mesh.position.z+=c/l*.8),r.hp<=0&&(this.scene.remove(r.mesh),r.dead=!0,n++,r.type==="boss"&&(this.bossKilled=r.home),s+=r.coins+Math.floor(Math.random()*3),void 0))}return this.list=this.list.filter(r=>!r.dead),{hit:a,killed:n,gold:s}}};var x=e=>document.getElementById(e),Tt="ontouchstart"in window||navigator.maxTouchPoints>0,te=Tt&&/Android|iPhone|iPad/i.test(navigator.userAgent),Wt=te?2:3,$t=x("game"),vt=new d.WebGLRenderer({canvas:$t,antialias:!te,powerPreference:"high-performance"});vt.setPixelRatio(Math.min(devicePixelRatio,1.25));vt.toneMapping=d.ACESFilmicToneMapping;vt.toneMappingExposure=1.3;vt.setSize(innerWidth,innerHeight);var k=new d.Scene,It=new d.PerspectiveCamera(72,innerWidth/innerHeight,.1,900);addEventListener("resize",()=>{It.aspect=innerWidth/innerHeight,It.updateProjectionMatrix(),vt.setSize(innerWidth,innerHeight)});var Me=te||new URLSearchParams(location.search).has("lowq")?"low":"high";Me==="high"&&(vt.shadowMap.enabled=!0,vt.shadowMap.type=d.PCFShadowMap);var j=new Ft(k,Me),H=new jt,P={caves:[],villages:[],monuments:[]},gt=new Map,Yt=new Map,i=new Nt(k,It,P,Tt,H);i._chunks=gt;var v=new Ot(k,P);function Ht(){let e=i.inCave?At:i.pos.x,t=i.inCave?0:i.pos.z,o=Math.floor(e/S),n=Math.floor(t/S),s=new Set;for(let a=-Wt;a<=Wt;a++)for(let r=-Wt;r<=Wt;r++){let h=o+a+","+(n+r);if(s.add(h),!gt.has(h)){let c=io(o+a,n+r,P);k.add(c.terrain),c.props&&k.add(c.props),c.props2&&k.add(c.props2),gt.set(h,c)}}for(let[a,r]of gt)s.has(a)||(k.remove(r.terrain),r.terrain.geometry.dispose(),r.props&&(k.remove(r.props),r.props.geometry.dispose()),r.props2&&(k.remove(r.props2),r.props2.geometry.dispose()),gt.delete(a));for(let a of P.villages)!a._spawned&&Math.hypot(a.x-i.pos.x,a.z-i.pos.z)<200&&(a._spawned=!0,v.spawnVillage(a))}var zt={},lt={};addEventListener("enter-cave",e=>{let t=e.detail;if(!Yt.has(t)){let n=ao(t);k.add(n.mesh),Yt.set(t,n),v.spawnScorpions(n)}let o=Yt.get(t);i.inCave=!0,i.cave={x:o.x,z:o.z,id:t},i.pos.set(o.x,o.floor+2,o.z+18),t>=500&&pt("tomb"),M(t>=500?"\u26B1\uFE0F \u062F\u062E\u0644\u062A \u0645\u0642\u0628\u0631\u0629 \u0627\u0644\u0641\u0631\u0639\u0648\u0646! \u0627\u0644\u0643\u0646\u0632 \u0641\u064A \u0627\u0644\u0646\u0635 \u2014 \u0648\u062E\u062F \u0628\u0627\u0644\u0643 \u0645\u0646 \u0627\u0644\u0639\u0642\u0627\u0631\u0628":"\u{1F573}\uFE0F \u062F\u062E\u0644\u062A \u0643\u0647\u0641! \u062F\u0648\u0631 \u0639\u0644\u0649 \u0627\u0644\u0643\u0646\u0632 \u2014 \u0648\u062E\u062F \u0628\u0627\u0644\u0643 \u0645\u0646 \u0627\u0644\u0639\u0642\u0627\u0631\u0628"),Ht()});function ye(){let e=x("hotbar");if(e.innerHTML="",!i.buildMode){e.innerHTML='<div class="slot active">\u2694<small>\u0647\u062C\u0648\u0645</small></div><div class="slot" >\u{1F9F1}<small>B \u0644\u0644\u0628\u0646\u0627\u0621</small></div>';return}he.forEach((t,o)=>{let n=document.createElement("div");n.className="slot"+(o===i.selBlock?" active":""),n.innerHTML=t.icon+"<small>"+t.name+"</small>",n.onclick=()=>{i.selBlock=o,ye()},e.appendChild(n)})}addEventListener("hotbar-update",ye);var le=[{t:"\u0627\u0642\u062A\u0644 3 \u0623\u0639\u062F\u0627\u0621",ok:e=>e.kills>=3,r:20},{t:"\u0627\u062C\u0645\u0639 60 \u{1FA99}",ok:e=>e.gold>=60,r:30},{t:"\u0627\u0642\u062A\u0644 10 \u0623\u0639\u062F\u0627\u0621",ok:e=>e.kills>=10,r:50},{t:"\u0627\u062C\u0645\u0639 200 \u{1FA99}",ok:e=>e.gold>=200,r:80},{t:"\u0627\u0641\u062A\u062D \u0635\u0646\u062F\u0648\u0642 \u0643\u0646\u0632 \u062C\u0646\u0628 \u0623\u062B\u0631",ok:e=>Z.chest,r:40},{t:"\u0627\u0631\u0643\u0628 \u062C\u0645\u0644 (F)",ok:e=>Z.camel,r:40},{t:"\u0627\u062F\u062E\u0644 \u0645\u0642\u0628\u0631\u0629 \u0647\u0631\u0645",ok:e=>Z.tomb,r:70},{t:"\u0627\u0631\u0643\u0628 \u0641\u0644\u0648\u0643\u0629 \u0641\u064A \u0627\u0644\u0646\u064A\u0644",ok:e=>Z.boat,r:60},{t:"\u0627\u0647\u0632\u0645 \u0623\u0646\u0648\u0628\u064A\u0633",ok:e=>Z.boss,r:150}],Vt=0;function So(){let e=le[Vt],t=x("quest");if(!e){t.textContent="\u{1F3C6} \u062E\u0644\u0635\u062A \u0643\u0644 \u0627\u0644\u0645\u0647\u0627\u0645 \u064A\u0627 \u0641\u0631\u0639\u0648\u0646!";return}e.ok(i)&&(i.gold+=e.r,H.pickup(),M("\u2705 \u0645\u0647\u0645\u0629 \u062E\u0644\u0635\u062A: "+e.t+" \u2014 +"+e.r+" \u{1FA99}",4500),Vt++),t.textContent="\u{1F4DC} "+(le[Vt]?le[Vt].t:"\u{1F3C6} \u062E\u0644\u0635\u062A \u0643\u0644 \u0627\u0644\u0645\u0647\u0627\u0645!")}var lo=0;function Io(){let e=x("minimap");if(!e||i.inCave){e&&(e.style.display="none");return}e.style.display="block";let t=e.getContext("2d"),o=32,n=e.width/o,s=160;for(let h=0;h<o;h++)for(let c=0;c<o;c++){let l=i.pos.x+(h-o/2)*(2*s/o),p=i.pos.z+(c-o/2)*(2*s/o),u=b(l,p);t.fillStyle=u<=.3?"#2f7fb5":u<4?"#4f8a3a":u<14?"#d9b866":"#8a7a66",t.fillRect(h*n,c*n,n+1,n+1)}let a=(h,c,l,p)=>{let u=(h-i.pos.x)/(2*s)*e.width+e.width/2,w=(c-i.pos.z)/(2*s)*e.height+e.height/2;u<0||w<0||u>e.width||w>e.height||(t.fillStyle=l,t.beginPath(),t.arc(u,w,p,0,6.3),t.fill())};P.monuments.forEach(h=>a(h.x,h.z,"#ff4",4)),P.villages.forEach(h=>a(h.x,h.z,"#fff",3)),St.forEach(h=>a(h.x,h.z,"#f90",2));for(let h of ct.values())a(h.x,h.z,"#7fffd4",2);for(let h of J)h.state&&a(h.x,h.z,"#6df",3);P.monuments.forEach(h=>{h._lev&&!oe["t"+Math.round(h.x)+","+Math.round(h.z)]&&h._lev.forEach(c=>a(c.x,c.z,c.on?"#4f8":"#f53",2))}),L.tgt&&a(L.tgt.x,L.tgt.z,"#ff2",6),P.caves.forEach(h=>a(h.x,h.z,"#222",3));let r=e.width/2;t.strokeStyle="#f33",t.lineWidth=2,t.beginPath(),t.moveTo(r,r),t.lineTo(r-Math.sin(i.yaw)*12,r-Math.cos(i.yaw)*12),t.stroke(),t.fillStyle="#f33",t.beginPath(),t.arc(r,r,3,0,6.3),t.fill()}function Eo(){performance.now()-lo>500&&(lo=performance.now(),Io()),So();let e=Math.ceil(i.hp/10);x("hearts").textContent="\u2764\uFE0F".repeat(Math.max(0,e))+"\u{1F5A4}".repeat(Math.max(0,10-e)),x("coins").textContent="\u{1FA99} "+i.gold,x("kills").textContent="\u{1F480} "+i.kills,x("clock").textContent=j.timeIcon(),x("weather-icon").textContent=j.weatherIcon();let t=x("compass");if(i.inCave)t.classList.add("hidden");else{let o=null,n=1e9,s=[...P.monuments.map(a=>({x:a.x,z:a.z,n:a.type==="pyramid"?"\u0647\u0631\u0645":a.type==="temple"?"\u0645\u0639\u0628\u062F":a.type==="sphinx"?"\u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644":"\u0645\u0633\u0644\u0627\u062A"})),...P.caves.map(a=>({x:a.x,z:a.z,n:a.tomb?"\u0645\u0642\u0628\u0631\u0629":"\u0643\u0647\u0641"})),...P.villages.map(a=>({x:a.x,z:a.z,n:"\u0642\u0631\u064A\u0629"}))];for(let a of s){let r=Math.hypot(a.x-i.pos.x,a.z-i.pos.z);r<n&&(n=r,o=a)}if(o&&n>25){t.classList.remove("hidden");let r=Math.atan2(o.x-i.pos.x,o.z-i.pos.z)-(i.yaw+Math.PI);for(;r>Math.PI;)r-=6.283;for(;r<-Math.PI;)r+=6.283;let h=["\u2B07\uFE0F","\u2199\uFE0F","\u2B05\uFE0F","\u2196\uFE0F","\u2B06\uFE0F","\u2197\uFE0F","\u27A1\uFE0F","\u2198\uFE0F"],c=Math.round((r+Math.PI)/6.283*8)%8;x("compass-txt").textContent=h[c]+" "+o.n+" \u2014 "+Math.round(n)+"\u0645"}else t.classList.add("hidden")}}var po=null;function M(e,t=3500){let o=x("toast");o.textContent=e,o.classList.remove("hidden"),clearTimeout(po),po=setTimeout(()=>o.classList.add("hidden"),t)}var be="pharaoh-world-save";function wo(){if(!i.dead)try{localStorage.setItem(be,JSON.stringify({p:i.serialize(),time:j.time,treasure:lt,achs:Z,water:i.water,boss:zt,wl:i.wlevel||0}))}catch{}}function Do(){try{return JSON.parse(localStorage.getItem(be))}catch{return null}}setInterval(wo,1e4);if(Tt){let e=x("joystick"),t=x("joy-knob"),o=null;e.addEventListener("touchstart",r=>{o=r.changedTouches[0].identifier},{passive:!0}),addEventListener("touchmove",r=>{for(let h of r.changedTouches)if(h.identifier===o){let c=e.getBoundingClientRect(),l=h.clientX-(c.left+60),p=h.clientY-(c.top+60),u=Math.hypot(l,p);u>45&&(l*=45/u,p*=45/u),t.style.transform=`translate(calc(-50% + ${l}px),calc(-50% + ${p}px))`,i.joy.x=l/45,i.joy.y=p/45}else n===h.identifier&&(i.yaw-=(h.clientX-s)*.005,i.pitch=Math.max(-1.4,Math.min(1.4,i.pitch-(h.clientY-a)*.005)),s=h.clientX,a=h.clientY)},{passive:!0}),addEventListener("touchstart",r=>{for(let h of r.changedTouches)h.clientX>innerWidth*.4&&h.target===$t&&(n=h.identifier,s=h.clientX,a=h.clientY)},{passive:!0});let n=null,s=0,a=0;addEventListener("touchend",r=>{for(let h of r.changedTouches)h.identifier===o&&(o=null,i.joy.x=0,i.joy.y=0,t.style.transform="translate(-50%,-50%)"),h.identifier===n&&(n=null)},{passive:!0}),x("tb-ride").addEventListener("touchstart",r=>{r.preventDefault(),Qt()}),x("tb-jump").addEventListener("touchstart",r=>{r.preventDefault(),i.wantJump=!0}),x("tb-attack").addEventListener("touchstart",r=>{r.preventDefault(),i.wantAttack=!0}),x("tb-build").addEventListener("touchstart",r=>{r.preventDefault(),i.toggleBuild()}),x("tb-break").addEventListener("touchstart",r=>{r.preventDefault(),i.buildMode?i.breakBlock():i.toggleBuild()}),$t.addEventListener("touchstart",r=>{for(let h of r.changedTouches)i.buildMode&&Math.abs(h.clientX-innerWidth/2)<60&&Math.abs(h.clientY-innerHeight/2)<60&&i.placeBlock()},{passive:!0})}i.attachCanvas($t);var it=Do();it&&x("btn-continue").classList.remove("hidden");x("load-fill").style.width="100%";setTimeout(()=>{x("loading").classList.add("hidden"),x("menu").classList.remove("hidden")},400);x("btn-how").onclick=()=>x("how-panel").classList.toggle("hidden");x("btn-start").onclick=()=>{localStorage.removeItem(be),ge(!1)};x("btn-continue").onclick=()=>ge(!0);x("btn-respawn").onclick=()=>{i.dead=!1,i.hp=100,i.gold=Math.floor(i.gold*.8),i.inCave=!1,i.cave=null,i.pos.set(0,b(0,20)+3,20),j.time=.32,x("death-screen").classList.add("hidden"),Ht()};x("btn-resume").onclick=()=>{x("pause").classList.add("hidden"),wt=!1};x("btn-menu").onclick=()=>{wo(),location.reload()};var wt=!1;addEventListener("keydown",e=>{e.code==="Escape"&&yt&&(wt=!wt,x("pause").classList.toggle("hidden",!wt))});document.addEventListener("pointerlockchange",()=>{!Tt&&yt&&!document.pointerLockElement&&!i.dead?(wt=!0,x("pause").classList.remove("hidden")):!Tt&&document.pointerLockElement&&(wt=!1,x("pause").classList.add("hidden"))});var yt=!1,y=new URLSearchParams(location.search);y.has("auto")&&setTimeout(()=>{if(ge(!1),y.has("bd")&&(v.dist=parseFloat(y.get("bd"))),y.has("ride")&&setTimeout(()=>{v.add("camel",i.pos.x+2,i.pos.z,b(i.pos.x+2,i.pos.z)),Qt()},800),y.has("scar")&&setInterval(()=>{let e=[...ct.values()][0];if(e&&ct.size){if(y.get("scar")==="look")return;i.pos.set(e.x,e.y-1.6+1,e.z)}document.title="sc"+xt},500),y.has("tp")&&setInterval(()=>{L.tgt&&i.pos.set(L.tgt.x+10,i.pos.y,L.tgt.z),document.title="tr"+L.n+" "+i.gold},700),y.has("hz")&&setInterval(()=>{document.title="hz "+v.list.filter(e=>e.type==="hyena").length+" g"+i.gold+" v"+F.visible+" cd"+F.userData.cd.toFixed(1)+" t"+(F.userData.tgt?1:0)+" p"+F.position.x.toFixed(0)+","+F.position.z.toFixed(0)+" f"+(window.__f=(window.__f||0)+1)},700),y.has("meteor")&&setInterval(()=>{J.length||(Ut=0);let e=J.find(t=>t.state);e&&y.has("mtp")&&i.pos.set(e.x+1,i.pos.y,e.z),document.title="mt"+J.length+" g"+i.gold},600),y.has("fish")&&setInterval(()=>{if(ht<=0&&!dt){let e=i.pos.x;i.pos.set(e,b(e,st(e)+4)+3,st(e)+4)}else dt&&(ze(),ht=.3);document.title="fish g"+i.gold+" t"+ht.toFixed(1)},600),y.has("catfight")&&setTimeout(()=>{v.add("hyena",i.pos.x+3,i.pos.z+3,b(i.pos.x+3,i.pos.z+3)),window.__c=v.list[v.list.length-1]},4e3),y.has("rank")&&setInterval(()=>{i.gold+=200,document.title="rank "+window.__rank+" g"+i.gold},400),y.has("cat")&&setInterval(()=>{document.title=(window.__c?"hp"+window.__c.hp+(window.__c.dead?"D":"")+" g"+i.gold+" ":"")+(_?"cat "+_.visible+" d"+Math.hypot(_.position.x-i.pos.x,_.position.z-i.pos.z).toFixed(1)+" y"+_.position.y.toFixed(1)+" py"+i.pos.y.toFixed(1):"nocat")},500),y.has("mer")&&setInterval(()=>{q?Rt?(i.gold<40&&(i.gold=100),ke()):i.pos.set(q.x+2,i.pos.y,q.z):Bt=0,document.title="mer "+(q?1:0)+" g"+i.gold},700),y.has("lev")&&setInterval(()=>{if(at)Re();else{let e=P.monuments.find(t=>t._lev&&!oe["t"+Math.round(t.x)+","+Math.round(t.z)]);if(e){let t=e._lev.find(o=>!o.on);t&&i.pos.set(t.x+1,i.pos.y,t.z)}}document.title="lv g"+i.gold},500),y.has("sc9")&&setTimeout(()=>{xt=9,kt.textContent="\u{1FAB2} 9/10"},500),y.has("zoo")&&setTimeout(()=>{for(let e=0;e<3;e++){v.add("vulture",i.pos.x+10,i.pos.z-20,40);let t=v.list[v.list.length-1];t.orbit={x:i.pos.x,z:i.pos.z-12,a:e*2,r:14}}v.add("hyena",i.pos.x-3,i.pos.z-12,b(i.pos.x-3,i.pos.z-12)),v.add("ibis",i.pos.x+3,i.pos.z-9,b(i.pos.x+3,i.pos.z-9))},300),y.has("shot")&&setTimeout(()=>vxShot(y.get("shot")),900),y.has("boat")&&setTimeout(()=>{let e=i.pos.x+2,t=st(e),o=bo();o.position.set(e,.1,t),k.add(o);let n={g:o,x:e,z:t,t:0};Et.push(n),i.pos.set(e,3,t+1),Qt()},1500),y.has("listm")&&setInterval(()=>{document.title=JSON.stringify(P.monuments.filter(e=>e.type==="sphinx").map(e=>[Math.round(e.x),Math.round(e.z)]))},500),y.has("scanm")){let e=[];for(let t=-8;t<=8;t++)for(let o=-8;o<=8;o++){let n=Pt(t,o);n&&n.type===(y.get("scanm")||"sphinx")&&e.push([Math.round(n.x),Math.round(n.z)])}document.title=JSON.stringify(e)}if(y.has("shrine")&&setTimeout(()=>{Mt?He():document.title="noshrine"},3e3),y.has("gold")&&(i.gold=parseInt(y.get("gold"))),y.has("buy"))for(let e=0;e<parseInt(y.get("buy"));e++)ve();y.has("fight")&&setInterval(()=>{i.wantAttack=!0},200),y.has("wx")&&(i.pos.x=parseFloat(y.get("wx"))),y.has("wz")&&(i.pos.z=parseFloat(y.get("wz"))),y.has("t")&&(j.time=parseFloat(y.get("t"))),y.has("w")&&(j.weather=y.get("w"),j.weatherT=300),y.has("yaw")&&(i.yaw=parseFloat(y.get("yaw"))),y.has("pitch")&&(i.pitch=parseFloat(y.get("pitch"))),y.has("entercave")&&setTimeout(()=>{P.caves.length&&window.dispatchEvent(new CustomEvent("enter-cave",{detail:P.caves[0].id}))},800),y.has("build")&&setTimeout(()=>{i.toggleBuild(),i.pitch=-.55,setTimeout(()=>{i.placeBlock(),i.pos.z-=1.5,i.placeBlock(),i.pitch=-.35},400)},800),y.has("touch")&&document.getElementById("touch-ui").classList.remove("hidden"),(y.has("wx")||y.has("wz"))&&(i.pos.y=b(i.pos.x,i.pos.z)+3,Ht())},600);function ge(e){H.init(),H.startMusic(),x("menu").classList.add("hidden"),x("hud").classList.remove("hidden"),Tt&&x("touch-ui").classList.remove("hidden"),kt.style.display="",i.pos.set(0,b(0,20)+3,20),Ht(),e&&it&&(i.load(it.p),j.time=it.time??.32,lt=it.treasure||{},zt=it.boss||{},Z=it.achs||{},i.water=it.water??100,Te(it.wl||0),Ht()),ye(),Eo(),yt=!0,M("\u{1F30D} \u0627\u062A\u0648\u0644\u062F\u062A \u0641\u064A \u0645\u0635\u0631 \u0627\u0644\u0642\u062F\u064A\u0645\u0629 \u2014 \u0627\u0643\u062A\u0634\u0641\u060C \u0627\u0628\u0646\u064A\u060C \u0648\u0627\u0642\u0627\u062A\u0644!",5e3),Tt&&M("\u{1F4F1} \u0639\u0635\u0627 \u064A\u0645\u064A\u0646 \u0644\u0644\u062D\u0631\u0643\u0629\u060C \u0627\u0633\u062D\u0628 \u0634\u0645\u0627\u0644 \u0644\u0644\u0646\u0638\u0631",6e3)}var Jt=[{n:"\u0633\u064A\u0641 \u0646\u062D\u0627\u0633",d:25,c:0},{n:"\u0633\u064A\u0641 \u0628\u0631\u0648\u0646\u0632",d:40,c:40},{n:"\u0633\u064A\u0641 \u062D\u062F\u064A\u062F",d:60,c:120},{n:"\u062E\u0646\u062C\u0631 \u0627\u0644\u0641\u0631\u0639\u0648\u0646 \u0627\u0644\u0630\u0647\u0628\u064A",d:90,c:300}];function Te(e){i.wlevel=e,i.dmg=Jt[e].d}Te(0);function Mo(){return Jt[(i.wlevel||0)+1]}function ve(){let e=Mo();if(!e){M("\u0639\u0646\u062F\u0643 \u0623\u0642\u0648\u0649 \u0633\u0644\u0627\u062D!");return}if(i.gold<e.c){M("\u0645\u062D\u062A\u0627\u062C "+e.c+" \u{1FA99} \u2014 \u0645\u0639\u0627\u0643 "+i.gold);return}i.gold-=e.c,Te(i.wlevel+1),pt("sword"),H.pickup(),M("\u2694\uFE0F \u0627\u0634\u062A\u0631\u064A\u062A "+e.n+" \u2014 \u0636\u0631\u0631 "+e.d,4e3)}addEventListener("keydown",e=>{e.code==="KeyE"&&yt&&(Zt?ve():Mt?He():at?Re():Rt?ke():dt&&ze())});var Mt=null;function He(){let e="s"+Math.round(Mt.x)+","+Math.round(Mt.z),t=performance.now();if(qt[e]&&t-qt[e]<12e4){M("\u{1F3FA} \u0627\u0644\u0645\u0633\u0644\u0629 \u0647\u0627\u062F\u064A\u0629\u060C \u0627\u0633\u062A\u0646\u0649 "+Math.ceil((12e4-(t-qt[e]))/1e3)+" \u062B\u0627\u0646\u064A\u0629",2500);return}qt[e]=t,i.buffT=60,i.hp=100,H.pickup(),M("\u2600\uFE0F \u0628\u0631\u0643\u0629 \u0631\u0639! \u0633\u0631\u0639\u0629 \u0648\u0636\u0631\u0631 \u0623\u0639\u0644\u0649 \u0644\u0645\u062F\u0629 \u062F\u0642\u064A\u0642\u0629 + \u0635\u062D\u0629 \u0643\u0627\u0645\u0644\u0629",5e3)}var qt={},Zt=!1;window.__dbg=()=>({gold:i.gold,hp:i.hp,dmg:i.dmg,boss:v.list.filter(e=>e.type==="boss").map(e=>e.hp),down:zt});function _o(){let e=v.list.find(o=>o.type==="boss"),t=x("bossbar");if(H.setMood(e&&!i.inCave?"battle":"calm"),!e||i.inCave){t.classList.add("hidden");return}t.classList.remove("hidden"),x("bossfill").style.width=Math.max(0,e.hp/e.maxHp*100)+"%"}function Po(e){(i.buffT||0)>0&&(i.buffT-=e,i.dmg=Math.round(Jt[i.wlevel||0].d*1.5),i.buffT<=0&&(i.dmg=Jt[i.wlevel||0].d,M("\u0627\u0646\u062A\u0647\u062A \u0628\u0631\u0643\u0629 \u0631\u0639")))}function Ao(){if(i.atkCd>0)return;i.atkCd=.45,H.swing();let e=v.attack(i,i.yaw+Math.PI);if(e.hit&&H.hit(),e.killed>0){i.gold+=e.gold,i.kills+=e.killed;let t=!!v.bossKilled;if(v.bossKilled&&(zt[v.bossKilled]=1,pt("boss"),v.bossKilled=null,i.hp=100,M("\u{1F3FA} \u0647\u0632\u0645\u062A \u0623\u0646\u0648\u0628\u064A\u0633 \u062D\u0627\u0631\u0633 \u0627\u0644\u0647\u0631\u0645! +150 \u{1FA99} \u0648\u0635\u062D\u062A\u0643 \u0631\u062C\u0639\u062A \u0643\u0627\u0645\u0644\u0629",6e3)),H.pickup(),!t){let o=performance.now();if(Lt=o-uo<8e3?Lt+e.killed:e.killed,uo=o,Lt>=3){let n=Lt*10;i.gold+=n,M(`\u{1F525} \u0643\u0648\u0645\u0628\u0648 x${Lt}! +${e.gold} +${n} \u0628\u0648\u0646\u0635 \u{1FA99}`,2500)}else M(`\u{1F480} \u0642\u062A\u0644\u062A ${e.killed>1?e.killed+" \u0623\u0639\u062F\u0627\u0621":"\u0639\u062F\u0648"}! +${e.gold} \u{1FA99}`)}}}var ct=new Map,xt=0,fo={},kt=document.createElement("div");kt.id="scarab";kt.style.cssText="position:fixed;top:222px;left:10px;z-index:9;background:rgba(20,16,40,.7);color:#7fffd4;padding:4px 10px;border-radius:10px;font-size:14px;border:1px solid #7fffd4;pointer-events:none";kt.textContent="\u{1FAB2} 0/10";kt.style.display="none";document.body.appendChild(kt);function Fo(){ /* جعران مقدس متوهج (children[1..2] = الجناحان كما تتوقع jo) */
 let g=new f.Group(),shell=vxM("sacredShell",{map:vxTexScales("#1a9a8a","#0d4a44","#7af0dc"),
   emissive:0x0a5a50}),gold=vxGold(0x886600);
 let body=vxEll(g,shell,0,0,0,.46,.32,.58);
 let wingM=vxM("sacredWing",{color:0xffd98a,transparent:true,opacity:.6,side:f.DoubleSide,
  emissive:0x886600});
 let wl=vxPivot(g,-.2,.18,-.2);vxEll(wl,wingM,-.5,0,-.15,.55,.035,.34);
 let wr=vxPivot(g,.2,.18,-.2);vxEll(wr,wingM,.5,0,-.15,.55,.035,.34);
 vxEll(g,vxDark(0x14302c),0,-.02,.56,.26,.2,.26);
 vxEll(g,gold,0,.46,.4,.17,.17,.06);
 vxP(g,vxBOX,gold,0,.28,-.08,.04,.07,.9);
 for(let sx of[-1,1])for(let i=0;i<3;i++)
  vxP(g,vxCAP,vxDark(0x14302c),sx*.48,-.18,.3-i*.3,.05,.3,.05,0,0,sx*1.1);
 let light=new f.PointLight(0x2affd8,7,10);light.position.set(0,.4,0);g.add(light);
 return g;}function jo(e){if(i.inCave||i.dead)return;let t=36,o=Math.floor(i.pos.x/t),n=Math.floor(i.pos.z/t);for(let s=-3;s<=3;s++)for(let a=-3;a<=3;a++){let r=o+s,h=n+a,c=r+","+h;if(ct.has(c)||fo[c])continue;let l=Math.abs(Math.sin(r*127.1+h*311.7)*43758.5453)%1;if(l>.4)continue;let p=r*t+l*997%1*t,u=h*t+l*7919%1*t;if(K(p,u)<6)continue;let w=Fo();w.position.set(p,b(p,u)+1.6,u),k.add(w),ct.set(c,{g:w,x:p,z:u,y:w.position.y,t:l*10})}for(let[s,a]of ct){a.t+=e,a.g.position.y=a.y+Math.sin(a.t*2)*.3,a.g.rotation.y+=e*1.5,a.g.children[1].rotation.z=.15+Math.sin(a.t*18)*.4,a.g.children[2].rotation.z=-.15-Math.sin(a.t*18)*.4;let r=Math.hypot(a.x-i.pos.x,a.z-i.pos.z);if(r>140){k.remove(a.g),ct.delete(s);continue}r<2.4&&(k.remove(a.g),ct.delete(s),fo[s]=!0,xt++,H.pickup(),xt>=10?(xt=0,i.gold+=100,i.hp=100,M("\u{1FAB2}\u2728 \u062C\u0645\u0639\u062A 10 \u062C\u0639\u0627\u0631\u064A\u0646! \u0628\u0631\u0643\u0629 \u0627\u0644\u062C\u0639\u0631\u0627\u0646: +100 \u{1FA99} \u0648\u0634\u0641\u0627\u0621 \u0643\u0627\u0645\u0644",5e3)):M("\u{1FAB2} \u062C\u0639\u0631\u0627\u0646 \u0645\u0642\u062F\u0633 "+xt+"/10",1800),kt.textContent="\u{1FAB2} "+xt+"/10")}}var L={n:0,visited:{},tgt:null,beam:null},ee=document.createElement("div");ee.id="trail";ee.style.cssText="position:fixed;top:256px;left:10px;z-index:9;background:rgba(40,28,8,.75);color:#ffd977;padding:4px 10px;border-radius:10px;font-size:13px;border:1px solid #ffd977;pointer-events:none";document.body.appendChild(ee);function No(){let e=new d.Group,t=new d.MeshBasicMaterial({color:16766023,transparent:!0,opacity:.5,fog:!1,depthWrite:!1,side:d.DoubleSide}),o=new d.Mesh(new d.CylinderGeometry(2.5,4,300,14,1,!0),t);o.position.y=150,e.add(o);let n=new d.PointLight(16766023,2,30);return n.position.y=4,e.add(n),e}function Oo(e){if(i.dead)return;if(!L.tgt){let s=null,a=1e9;for(let r of P.monuments){let h=Math.round(r.x)+","+Math.round(r.z);if(L.visited[h])continue;let c=Math.hypot(r.x-i.pos.x,r.z-i.pos.z);c>40&&c<a&&(a=c,s=r)}if(!s)return;L.tgt=s,L.beam&&k.remove(L.beam),L.beam=No(),L.beam.position.set(s.x,b(s.x,s.z),s.z),k.add(L.beam)}let t=L.tgt,o=Math.hypot(t.x-i.pos.x,t.z-i.pos.z);L.beam.children[0].material.opacity=.45+Math.sin(performance.now()/400)*.12;let n=t.type==="pyramid"?"\u0647\u0631\u0645":t.type==="temple"?"\u0645\u0639\u0628\u062F":t.type==="sphinx"?"\u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644":"\u0645\u0633\u0644\u0627\u062A";ee.textContent="\u{1F531} \u062F\u0631\u0628 \u0627\u0644\u0641\u0631\u0639\u0648\u0646 "+L.n+"/5 \u2192 "+n+" "+Math.round(o)+"\u0645",o<14&&(L.visited[Math.round(t.x)+","+Math.round(t.z)]=1,L.n++,k.remove(L.beam),L.beam=null,L.tgt=null,H.pickup(),L.n>=5?(L.n=0,i.gold+=500,i.hp=100,M("\u{1F531}\u{1F451} \u0623\u0643\u0645\u0644\u062A \u062F\u0631\u0628 \u0627\u0644\u0641\u0631\u0639\u0648\u0646! \u0643\u0646\u0632 \u0627\u0644\u0641\u0631\u0639\u0648\u0646: +500 \u{1FA99} \u0648\u0634\u0641\u0627\u0621 \u0643\u0627\u0645\u0644",6e3)):(i.gold+=40*L.n,M("\u{1F531} \u0648\u0635\u0644\u062A \u0627\u0644\u0645\u062D\u0637\u0629 "+L.n+"/5 \u2014 +"+40*L.n+" \u{1FA99}. \u0627\u062A\u0628\u0639 \u0627\u0644\u0639\u0645\u0648\u062F \u0627\u0644\u062F\u0647\u0628\u064A \u0627\u0644\u062A\u0627\u0646\u064A",4e3)))}var F=vxFalcon();;function Wo(e){let t=F.userData;if(i.dead||i.inCave||!yt){F.visible=!1,t.init=0;return}(!F.visible||!t.init)&&(F.position.set(i.pos.x,i.pos.y+3,i.pos.z),t.init=1),F.visible=!0,t.t+=e,t.cd-=e,t.wl.rotation.z=Math.sin(t.t*14)*.6,t.wr.rotation.z=-Math.sin(t.t*14)*.6;vxAnim(F,e);let o=i.pos.x+Math.sin(t.t*1.2)*3,n=i.pos.y+3.2+Math.sin(t.t*2)*.4,s=i.pos.z+Math.cos(t.t*1.2)*3;if(t.tgt&&(t.tgt.dead||!t.tgt.mesh.parent)&&(t.tgt=null),!t.tgt&&t.cd<=0){let u=null,w=24;for(let T of v.list){if(T.dead||!T.mesh.visible||!(T.type==="mummy"||T.type==="scorpion"||T.type==="boss"||T.type==="hyena"||T.type==="croc"))continue;let C=Math.hypot(T.mesh.position.x-i.pos.x,T.mesh.position.z-i.pos.z);C<w&&(w=C,u=T)}u&&(t.tgt=u,t.hitDone=!1)}if(t.tgt){let u=t.tgt;o=u.mesh.position.x,n=u.mesh.position.y+1,s=u.mesh.position.z,F.position.distanceTo(new d.Vector3(o,n,s))<1.6&&!t.hitDone&&(t.hitDone=!0,u.hp-=15,u.flash=.15,H.hit&&H.hit(),u.hp<=0&&(v.scene.remove(u.mesh),u.dead=!0,i.gold+=u.coins,u.type==="boss"&&(zt[u.home]=1,pt("boss"),i.hp=100),M("\u{1F985} \u062D\u0648\u0631\u0633 \u0642\u0636\u0649 \u0639\u0644\u0649 \u0639\u062F\u0648! +"+u.coins+" \u{1FA99}",1800)),t.cd=2.2,t.tgt=null)}let a=t.tgt?16:7,r=o-F.position.x,h=n-F.position.y,c=s-F.position.z,l=Math.hypot(r,h,c)||1,p=Math.min(l,a*e);F.position.x+=r/l*p,F.position.y+=h/l*p,F.position.z+=c/l*p,l>.5&&(F.rotation.y=Math.atan2(r,c))}var J=[],Ut=8;function Vo(){let e=Math.random()*6.28,t=35+Math.random()*35,o=i.pos.x+Math.cos(e)*t,n=i.pos.z+Math.sin(e)*t;if(b(o,n)<.6)return;let s=new d.Group,a=new d.Mesh(new d.SphereGeometry(.7,8,8),new d.MeshBasicMaterial({color:13629183,fog:!1}));s.add(a);let r=new d.Mesh(new d.CylinderGeometry(.05,.6,14,8,1,!0),new d.MeshBasicMaterial({color:9427199,transparent:!0,opacity:.6,fog:!1,side:d.DoubleSide}));r.position.set(-3.5,5,0),r.rotation.z=.55,s.add(r),s.position.set(o+60,b(o,n)+90,n),k.add(s),J.push({g:s,x:o,z:n,y:b(o,n),state:0,t:0})}function qo(e){if(!(i.inCave||i.dead)){Ut-=e,Ut<=0&&(j.isNight()||Ko)&&J.length<3&&(Vo(),Ut=20+Math.random()*25);for(let t=J.length-1;t>=0;t--){let o=J[t];if(o.t+=e,o.state===0){let n=Math.min(1,o.t/2.2);if(o.g.position.set(o.x+60*(1-n),o.y+.6+90*(1-n),o.z),n>=1){o.state=1,o.t=0,k.remove(o.g);let s=new d.Group,a=new d.Mesh(new d.OctahedronGeometry(.7),new d.MeshBasicMaterial({color:9431295,fog:!1}));a.scale.y=1.6,a.position.y=1,s.add(a),s.add(new d.PointLight(6741503,2.5,16)),s.position.set(o.x,o.y,o.z),k.add(s),o.g=s,M("\u{1F320} \u0646\u062C\u0645\u0629 \u0648\u0642\u0639\u062A \u0642\u0631\u064A\u0628! \u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0627\u0644\u0628\u0644\u0648\u0631\u0629 \u0627\u0644\u0632\u0631\u0642\u0627",3500),H.roar}}else{o.g.children[0].rotation.y+=e*2,o.g.children[0].position.y=1+Math.sin(o.t*3)*.2;let n=Math.hypot(o.x-i.pos.x,o.z-i.pos.z);if(n<2.6){k.remove(o.g),J.splice(t,1),i.gold+=60,H.pickup(),M("\u{1F48E} \u0628\u0644\u0648\u0631\u0629 \u0646\u064A\u0632\u0643! +60 \u{1FA99}",3e3);continue}(o.t>120||n>170)&&(k.remove(o.g),J.splice(t,1))}}}}var Ko=new URLSearchParams(location.search).has("meteor"),de=(()=>{let e=new d.Group,t=new d.MeshBasicMaterial({color:16763955,fog:!1}),o=new d.MeshBasicMaterial({color:16738858,fog:!1}),n=new d.Mesh(new d.BoxGeometry(14,2,3),t);e.add(n);let s=new d.Mesh(new d.BoxGeometry(4,2,3),t);s.position.set(8,1.6,0),s.rotation.z=.7,e.add(s);let a=s.clone();a.position.x=-8,a.rotation.z=-.7,e.add(a);let r=new d.Mesh(new d.SphereGeometry(3.2,16,12),o);r.position.y=5,e.add(r);let h=new d.Mesh(new d.RingGeometry(3.6,5.5,24),new d.MeshBasicMaterial({color:16769162,transparent:!0,opacity:.5,fog:!1,side:d.DoubleSide}));return h.position.y=5,e.add(h),e.add(Object.assign(new d.PointLight(16755268,3,200),{})),e.scale.setScalar(4),k.add(e),e.visible=!1,e})(),pe=!1;function Xo(e){let t=j.time,o=t>=.245&&t<=.345&&!i.inCave;if(de.visible=o,!o){t>.4&&(pe=!1);return}let n=(t-.245)/.1;de.position.set(i.pos.x+(n-.5)*500,40+Math.sin(n*Math.PI)*45,i.pos.z-300),de.rotation.y=0,!pe&&!i.dead&&(pe=!0,i.buffT=Math.max(i.buffT||0,45),i.hp=100,M("\u2600\uFE0F \u0645\u0631\u0643\u0628 \u0631\u0639 \u0639\u062F\u0651\u0649 \u0641\u064A \u0627\u0644\u0633\u0645\u0627! \u0628\u0631\u0643\u0629 \u0627\u0644\u0641\u062C\u0631: \u0633\u0631\u0639\u0629 \u0648\u0642\u0648\u0629 45 \u062B\u0627\u0646\u064A\u0629",5e3),H.pickup())}var oe={},at=null;function Yo(){let e=new d.Group,t=new d.Mesh(new d.BoxGeometry(1,1.6,1),new d.MeshLambertMaterial({color:10126432}));t.position.y=.8,e.add(t);let o=new d.Mesh(new d.SphereGeometry(.5,10,8),new d.MeshBasicMaterial({color:16733491,fog:!1}));o.position.y=2.2,e.add(o);let n=new d.PointLight(16733491,1.8,10);return n.position.y=2.2,e.add(n),e.userData={orb:o,l:n},e}function Uo(e){if(at=null,!i.inCave)for(let t of P.monuments){if(t.type!=="temple")continue;let o="t"+Math.round(t.x)+","+Math.round(t.z);if(!oe[o]){if(!t._lev){t._lev=[];for(let n=0;n<3;n++){let s=n*2.094+.5,a=t.x+Math.cos(s)*20,r=t.z+Math.sin(s)*20,h=Yo();h.position.set(a,b(a,r),r),k.add(h),t._lev.push({g:h,x:a,z:r,on:!1})}}for(let n of t._lev)!n.on&&Math.hypot(n.x-i.pos.x,n.z-i.pos.z)<3.5&&!at&&(at={m:t,lv:n,tk:o}),n.g.userData.orb.scale.setScalar(1+Math.sin(performance.now()/300)*.1)}}}function Re(){let{m:e,lv:t,tk:o}=at;t.on=!0,t.g.userData.orb.material.color.set(4521864),t.g.userData.l.color.set(4521864),H.pickup();let n=e._lev.filter(s=>s.on).length;n>=3?(oe[o]=1,i.gold+=200,M("\u{1F3DB}\uFE0F \u0641\u062A\u062D\u062A \u0633\u0631 \u0627\u0644\u0645\u0639\u0628\u062F! \u0627\u0644\u0623\u0630\u0631\u0639 \u0627\u0644\u06403 \u0627\u0634\u062A\u063A\u0644\u062A: +200 \u{1FA99}",5e3)):M("\u{1F513} \u062F\u0631\u0627\u0639 "+n+"/3 \u0627\u0634\u062A\u063A\u0644 \u2014 \u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0627\u0644\u0628\u0627\u0642\u064A \u062D\u0648\u0627\u0644\u064A\u0646 \u0627\u0644\u0645\u0639\u0628\u062F",3e3),at=null}var Lt=0,uo=-1e9,Kt=[[0,"\u0641\u0644\u0627\u062D"],[150,"\u0643\u0627\u062A\u0628"],[400,"\u062C\u0646\u062F\u064A"],[900,"\u0642\u0627\u0626\u062F"],[1800,"\u0643\u0627\u0647\u0646"],[3500,"\u0648\u0632\u064A\u0631"],[7e3,"\u0641\u0631\u0639\u0648\u0646"]],fe=0;function $o(){let e=0;for(let t=0;t<Kt.length;t++)i.gold>=Kt[t][0]&&(e=t);e>fe&&(fe=e,M('\u{1F451} \u062A\u0631\u0642\u064A\u0629! \u0628\u0642\u064A\u062A "'+Kt[e][1]+'" \u0641\u064A \u0645\u0635\u0631 \u0627\u0644\u0642\u062F\u064A\u0645\u0629',4500),H.pickup(),i.hp=100),window.__rank=Kt[fe][1]}var _=null;var Xt=0;function Jo(){ /* باستت: قطة سوداء بقلادة ذهبية وعيون خضراء */
 let g=new f.Group(),fur=vxM("catFur",{map:vxTexFur("#232028","#0d0b12","#3d3850")});
 vxBlob(g,.34,.58);
 let body=vxPivot(g,0,.62,0);
 vxEll(body,fur,0,0,0,.27,.3,.58);
 vxEll(body,fur,0,.05,.42,.28,.32,.34);
 let neck=vxPivot(body,0,.22,.66);neck.rotation.x=-.3;
 let head=vxPivot(neck,0,.14,.1);
 vxEll(head,fur,0,0,0,.21,.2,.22);
 vxEll(head,fur,0,-.06,.17,.13,.11,.13);
 vxEll(head,vxM("catNose",{color:0xc46a7a}),0,-.02,.29,.035,.03,.03,true);
 let earL=vxPivot(head,-.13,.16,-.02),earR=vxPivot(head,.13,.16,-.02);
 for(let E of[earL,earR]){vxP(E,vxCONE,fur,0,.13,0,.1,.3,.06,0,0,E===earL?.18:-.18);
  vxP(E,vxCONE,vxM("catEarIn",{color:0xc46a7a}),0,.11,.035,.05,.18,.03,0,0,E===earL?.18:-.18);}
 for(let sx of[-1,1])vxEll(head,vxM("catEye",{color:0x5ad86a,emissive:0x1a7a2a}),
  sx*.09,.05,.18,.04,.055,.03,true);
 vxP(neck,vxTOR,vxGold(0x664400),0,-.02,.02,.2,.2,.2,.7,0,0);
 vxEll(neck,vxGold(0x664400),0,-.2,.16,.06,.09,.03,true);
 let tail=vxPivot(body,0,.18,-.56);tail.rotation.x=-.9;
 vxP(tail,vxCAP,fur,0,.3,0,.07,.42,.07);
 let tail2=vxPivot(tail,0,.62,0);tail2.rotation.x=.7;
 vxP(tail2,vxCAP,fur,0,.22,0,.06,.3,.06);
 let legFL=vxQuadLeg(g,-.16,.58,.4,.3,.27,.065,fur,fur);
 let legFR=vxQuadLeg(g,.16,.58,.4,.3,.27,.065,fur,fur);
 let legBL=vxQuadLeg(g,-.17,.58,-.42,.3,.27,.075,fur,fur);
 let legBR=vxQuadLeg(g,.17,.58,-.42,.3,.27,.075,fur,fur);
 for(let L of[legFL,legFR,legBL,legBR])vxEll(L.end,fur,0,-.025,.045,.065,.045,.12,true);
 g.scale.setScalar(1.25);
 g.userData={kind:"cat",seed:Math.random()*10,
  j:{body:body,bodyY:.62,neck:neck,neckBase:-.3,head:head,tail:tail,tailBase:-.9,earL:earL,
     legFL:legFL,legFR:legFR,legBL:legBL,legBR:legBR}};
 return g;}function Zo(e){if(i.dead||i.inCave){_&&(_.visible=!1);return}_||(_=Jo(),k.add(_),_.position.set(i.pos.x+2,i.pos.y,i.pos.z+2),M("\u{1F408}\u200D\u2B1B \u0627\u0644\u0642\u0637\u0629 \u0628\u0627\u0633\u062A\u062A \u0627\u0646\u0636\u0645\u062A \u0644\u064A\u0643! \u0628\u062A\u0645\u0634\u064A \u0648\u0631\u0627\u0643 \u0648\u0628\u062A\u0634\u0641\u064A\u0643",4500)),_.visible=!0;let t=i.pos.x-_.position.x,o=i.pos.z-_.position.z,n=Math.hypot(t,o);if(n>3){let s=Math.min(n>25?9999:7,n*2)*e;_.position.x+=t/n*s,_.position.z+=o/n*s,_.rotation.y=Math.atan2(t,o)}if(vxAnim({mesh:_},e),_.position.y=b(_.position.x,_.position.z)+(n>3?Math.abs(Math.sin(performance.now()/120))*.25:0),n<6&&i.hp<100&&(i.hp=Math.min(100,i.hp+1.5*e)),Xt=(Xt||0)-e,Xt<=0){for(let s of v.list)if(!(s.dead||!s.mesh.visible||s.type==="boss")&&(s.type==="mummy"||s.type==="scorpion"||s.type==="hyena"||s.type==="croc")&&Math.hypot(s.mesh.position.x-_.position.x,s.mesh.position.z-_.position.z)<5){s.hp-=10,s.flash=.15,Xt=2.5,H.hit&&H.hit(),s.hp<=0&&(v.scene.remove(s.mesh),s.dead=!0,i.gold+=s.coins,M("\u{1F408}\u200D\u2B1B \u0628\u0627\u0633\u062A\u062A \u062E\u0631\u0628\u0634\u062A \u0639\u062F\u0648! +"+s.coins+" \u{1FA99}",1800));break}}}var ht=0,dt=!1;function Qo(e){if(dt=!1,!(i.inCave||i.dead||i.boat)){if(ht>0){if(ht-=e,K(i.pos.x,i.pos.z)>12){ht=0,M("\u{1F3A3} \u0628\u0639\u062F\u062A \u0639\u0646 \u0627\u0644\u0646\u064A\u0644\u060C \u0627\u0644\u0635\u064A\u062F \u0628\u0627\u0638",2500);return}if(ht<=0){let t=Math.random(),o=t<.15?80:t<.5?35:15,n=t<.15?"\u{1F41F}\u2728 \u0628\u0644\u0637\u064A \u062F\u0647\u0628\u064A \u0646\u0627\u062F\u0631":t<.5?"\u{1F41F} \u0628\u064F\u0648\u0631\u064A":"\u{1F420} \u0633\u0645\u0643\u0629 \u0635\u063A\u064A\u0631\u0629";i.gold+=o,H.pickup(),M(n+"! +"+o+" \u{1FA99}",3e3)}return}K(i.pos.x,i.pos.z)<10&&(dt=!0)}}function ze(){ht=3.5,dt=!1,M("\u{1F3A3} \u0631\u0645\u064A\u062A \u0627\u0644\u0635\u0646\u0627\u0631\u0629... \u0627\u0633\u062A\u0646\u0649 3 \u062B\u0648\u0627\u0646\u064A",2500)}var q=null,Bt=25,Rt=!1;function ts(){ /* قافلة التاجر: جمل محمّل + تاجر + بضاعة + نور ذهبي */
 let g=new f.Group();
 let camel=We();g.add(camel);
 vxP(camel,vxBOX,vxM("sack",{color:0xdec088}),-.62,1.75,-.1,.42,.62,.7,0,0,.12);
 vxP(camel,vxBOX,vxM("sack2",{color:0x8a6a42}),.62,1.75,-.1,.42,.62,.7,0,0,-.12);
 vxP(camel,vxCYL,vxM("jar",{color:0xa85a30}),-.62,2.2,.35,.16,.4,.16);
 let merchant=vxHumanoid({robe:"#5a3a7a",skin:"#8a5527",style:2,beard:true});
 merchant.position.set(2.1,0,.4);merchant.rotation.y=-.5;g.add(merchant);
 g.userData.merchant={mesh:merchant};
 let carpet=vxM("carpet",{map:vxTexCloth("#8a2432","#e8b93c","#1a7a7a")});
 vxP(g,vxBOX,carpet,1.6,.04,1.5,2.6,.07,1.9);
 vxP(g,vxBOX,vxM("crate",{map:vxTexWood}),1.1,.35,1.5,.7,.7,.7,0,.3,0);
 vxP(g,vxBOX,vxM("crate",{map:vxTexWood}),1.85,.3,1.75,.6,.6,.6,0,-.2,0);
 for(let i=0;i<3;i++){vxEll(g,vxM("jar",{color:0xa85a30}),2.35,.3,1.1+i*.45,.2,.3,.2,true);
  vxP(g,vxCYL,vxM("jar",{color:0xa85a30}),2.35,.66,1.1+i*.45,.09,.18,.09);}
 let orb=vxEll(g,vxM("merchantOrb",{color:0xffd94a,emissive:0xcc8800,fog:false}),2.1,3.1,.4,.3,.3,.3);
 let light=new f.PointLight(0xffd94a,16,17);light.position.set(2.1,3,.4);g.add(light);
 g.userData.orb=orb;return g;}function es(e){if(Rt=!1,!(i.inCave||i.dead)){if(Bt-=e,!q&&Bt<=0){let t=i.yaw!==void 0?i.yaw:0,o=i.pos.x+Math.sin(t)*-35+8,n=i.pos.z+Math.cos(t)*-35;if(b(o,n)>1.5){let s=ts();s.position.set(o,b(o,n),n),k.add(s),q={g:s,x:o,z:n,life:100},M("\u{1F42A} \u0642\u0627\u0641\u0644\u0629 \u062A\u0627\u062C\u0631 \u0648\u0635\u0644\u062A \u0642\u0631\u064A\u0628! \u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0627\u0644\u0646\u0648\u0631 \u0627\u0644\u062F\u0647\u0628\u064A (\u0634\u0641\u0627\u0621 + \u0645\u064A\u0629 \u0628\u064040 \u{1FA99})",5e3),H.pickup()}else Bt=10}q&&(q.life-=e,vxAnim(q.g.userData.merchant,e),q.g.userData.orb.position.y=3.05+Math.sin(performance.now()/300)*.3,q.life<=0?(k.remove(q.g),q=null,Bt=150,M("\u{1F42A} \u0627\u0644\u0642\u0627\u0641\u0644\u0629 \u0645\u0634\u064A\u062A",2500)):Math.hypot(q.x-i.pos.x,q.z-i.pos.z)<5&&(Rt=!0))}}function ke(){if(i.gold<40){M("\u0627\u0644\u062A\u0627\u062C\u0631 \u0639\u0627\u064A\u0632 40 \u{1FA99} \u2014 \u0645\u0639\u0627\u0643 "+i.gold);return}i.gold-=40,i.hp=100,i.water=100,H.pickup(),M("\u{1F42A} \u0627\u0634\u062A\u0631\u064A\u062A \u0645\u064A\u0629 \u0648\u0639\u0644\u0627\u062C \u0645\u0646 \u0627\u0644\u062A\u0627\u062C\u0631: \u0635\u062D\u0629 \u0643\u0627\u0645\u0644\u0629 \u0648\u0639\u0637\u0634 \u062E\u0644\u0635",3500)}var St=[];function os(){ /* صندوق كنز خشبي بأحزمة ذهبية (children[1] = الغطاء) */
 let g=new f.Group(),wood=vxM("chestWood",{map:vxTexWood}),gold=vxGold(0x553a00);
 vxBlob(g,.75,.55);
 vxP(g,vxBOX,wood,0,.36,0,1.25,.72,.88);
 let lid=vxPivot(g,0,.72,0);
 vxP(lid,vxCYL,wood,0,.1,0,.46,1.28,.46,0,0,Math.PI/2);
 vxP(lid,vxBOX,wood,0,.02,0,1.28,.16,.9);
 for(let sx of[-.45,0,.45]){vxP(g,vxBOX,gold,sx,.38,.45,.13,.76,.04);
  vxP(lid,vxBOX,gold,sx,.14,0,.13,.5,.94);}
 vxP(g,vxBOX,gold,0,.62,.46,.3,.34,.06);
 vxEll(g,vxM("chestGem",{color:0xff5a3a,emissive:0xaa1c00}),0,.62,.5,.09,.11,.04,true);
 g.userData.lid=lid;return g;}var Z={},ue={boss:["\u{1F3C6} \u0642\u0627\u0647\u0631 \u0623\u0646\u0648\u0628\u064A\u0633",100],boat:["\u{1F3C6} \u0642\u0628\u0637\u0627\u0646 \u0627\u0644\u0646\u064A\u0644",30],camel:["\u{1F3C6} \u0641\u0627\u0631\u0633 \u0627\u0644\u0635\u062D\u0631\u0627\u0621",30],tomb:["\u{1F3C6} \u0645\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u0645\u0642\u0627\u0628\u0631",60],chest:["\u{1F3C6} \u0635\u064A\u0627\u062F \u0627\u0644\u0643\u0646\u0648\u0632",40],sword:["\u{1F3C6} \u0645\u062D\u0627\u0631\u0628 \u0645\u0633\u0644\u062D",50],drink:["\u{1F3C6} \u0627\u0628\u0646 \u0627\u0644\u0646\u064A\u0644",10]};function pt(e){if(Z[e]||!ue[e])return;Z[e]=1;let t=ue[e];i.gold+=t[1],H.pickup(),setTimeout(()=>M(t[0]+" \u2014 \u0625\u0646\u062C\u0627\u0632 \u062C\u062F\u064A\u062F! +"+t[1]+" \u{1FA99} ("+Object.keys(Z).length+"/"+Object.keys(ue).length+")",5e3),600)}var mo=[{q:"\u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644 \u0628\u064A\u0633\u0623\u0644: \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u0645\u0634\u064A \u0639\u0644\u0649 4 \u0627\u0644\u0635\u0628\u062D\u060C \u06482 \u0627\u0644\u0636\u0647\u0631\u060C \u06483 \u0628\u0627\u0644\u0644\u064A\u0644\u061F",a:["\u0627\u0644\u0625\u0646\u0633\u0627\u0646","\u0627\u0644\u062C\u0645\u0644","\u0627\u0644\u0646\u064A\u0644"],c:0},{q:"\u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644 \u0628\u064A\u0633\u0623\u0644: \u0623\u0646\u0627 \u0628\u062C\u0631\u064A \u0645\u0646 \u063A\u064A\u0631 \u0631\u062C\u0644\u064A\u0646\u060C \u0648\u0628\u0633\u0642\u064A \u0627\u0644\u0623\u0631\u0636 \u0643\u0644\u0647\u0627. \u0623\u0646\u0627 \u0645\u064A\u0646\u061F",a:["\u0627\u0644\u0633\u0631\u0627\u0628","\u0627\u0644\u0646\u064A\u0644","\u0627\u0644\u0631\u064A\u062D"],c:1},{q:"\u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644 \u0628\u064A\u0633\u0623\u0644: \u0623\u064A \u062D\u062C\u0631 \u0628\u0646\u0649 \u0627\u0644\u0645\u0635\u0631\u064A\u064A\u0646 \u0628\u064A\u0647 \u0627\u0644\u0623\u0647\u0631\u0627\u0645\u0627\u062A \u0627\u0644\u0643\u0628\u0631\u0649\u061F",a:["\u0627\u0644\u062C\u0631\u0627\u0646\u064A\u062A \u0627\u0644\u0623\u062D\u0645\u0631","\u0627\u0644\u062D\u062C\u0631 \u0627\u0644\u062C\u064A\u0631\u064A","\u0627\u0644\u0631\u062E\u0627\u0645 \u0627\u0644\u0623\u0628\u064A\u0636"],c:1},{q:"\u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644 \u0628\u064A\u0633\u0623\u0644: \u0643\u062A\u0627\u0628\u0629 \u0627\u0644\u0645\u0635\u0631\u064A\u064A\u0646 \u0627\u0644\u0642\u062F\u0645\u0627\u0621 \u0627\u0633\u0645\u0647\u0627 \u0625\u064A\u0647\u061F",a:["\u0627\u0644\u0647\u064A\u0631\u0648\u063A\u0644\u064A\u0641\u064A\u0629","\u0627\u0644\u0645\u0633\u0645\u0627\u0631\u064A\u0629","\u0627\u0644\u0641\u064A\u0646\u064A\u0642\u064A\u0629"],c:0}],Q=null,we=0;function ss(e){let t="r"+Math.round(e.x)+","+Math.round(e.z),o=mo[Math.abs(Math.round(e.x+e.z))%mo.length];Q={k:t,r:o},x("riddle-q").textContent=o.q;let n=x("riddle-a");n.innerHTML="",o.a.forEach((s,a)=>{let r=document.createElement("button");r.textContent=a+1+") "+s,r.onclick=()=>yo(a),n.appendChild(r)}),x("riddle").classList.remove("hidden")}function yo(e){Q&&(e===Q.r.c?(lt[Q.k]=!0,i.gold+=75,H.pickup(),x("riddle").classList.add("hidden"),Q=null,M("\u{1F981} \u0625\u062C\u0627\u0628\u0629 \u0635\u062D! \u0623\u0628\u0648 \u0627\u0644\u0647\u0648\u0644 \u0628\u064A\u062F\u0651\u064A\u0643 75 \u{1FA99}",4500)):(H.hurt(),we=6,M("\u274C \u063A\u0644\u0637! \u0641\u0643\u0651\u0631 \u062A\u0627\u0646\u064A",2e3),x("riddle").classList.add("hidden"),Q=null))}addEventListener("keydown",e=>{if(!Q)return;let t={Digit1:0,Digit2:1,Digit3:2}[e.code];t!==void 0&&yo(t)});function ns(e){if(we-=e,!(i.inCave||i.dead)){if(Q){let t=P.monuments.find(o=>"r"+Math.round(o.x)+","+Math.round(o.z)===Q.k);(!t||Math.hypot(t.x-i.pos.x,t.z-i.pos.z)>24)&&(x("riddle").classList.add("hidden"),Q=null);return}if(!(we>0))for(let t of P.monuments){if(t.type!=="sphinx")continue;let o="r"+Math.round(t.x)+","+Math.round(t.z);if(!lt[o]&&Math.hypot(t.x-i.pos.x,t.z-i.pos.z)<14){ss(t);break}}}}var Et=[];function bo(){ /* فلوكة النيل: هيكل منحني + شراع لاتيني مثلث */
 let g=new f.Group(),wood=vxM("boatWood",{map:vxTexWood}),
  woodD=vxM("boatWoodD",{map:vxTexWood,color:0xb89878});
 vxP(g,vxCYL,wood,0,.32,0,.95,5.4,.5,Math.PI/2,0,0);
 vxP(g,vxBOX,woodD,0,.62,0,1.55,.14,4.7);
 vxP(g,vxCONE,wood,0,.85,3.0,.42,1.5,.3,Math.PI/2.6,0,0);
 vxP(g,vxCONE,wood,0,.85,-3.0,.42,1.5,.3,-Math.PI/2.6,0,0);
 vxEll(g,vxGold(0x664400),0,1.5,3.55,.13,.13,.13,true);
 for(let sx of[-1,1])vxP(g,vxBOX,vxGold(),sx*.82,.68,0,.09,.16,4.9);
 for(let i=0;i<4;i++)vxP(g,vxBOX,woodD,0,.72,-1.8+i*1.15,1.3,.09,.34);
 vxP(g,vxCYL,vxDark(0x5a4020),0,3.1,.5,.07,5.6,.07,0,0,.06);
 vxP(g,vxCYL,vxDark(0x5a4020),0,4.1,.1,.05,6.4,.05,1.12,0,0); /* عارضة لاتينية */
 let sailGeo=new f.BufferGeometry();
 sailGeo.setAttribute("position",new f.BufferAttribute(new Float32Array([
  0,6.9,2.75, 0,1.35,2.95, 0,1.55,-2.75,
  0,6.9,2.75, 0,1.55,-2.75, .55,3.6,-.2]),3));
 sailGeo.setAttribute("uv",new f.BufferAttribute(new Float32Array([
  0,1, 0,0, 1,0, 0,1, 1,0, .5,.5]),2));
 sailGeo.computeVertexNormals();
 let sail=new f.Mesh(sailGeo,vxM("sail",{map:vxTexCloth("#f3e6c8","#d8c49a","#b8322a"),
  side:f.DoubleSide}));
 sail.castShadow=true;g.add(sail);
 vxP(g,vxBOX,vxM("sailStripe",{color:0xb8322a,side:f.DoubleSide}),0,1.62,.1,.03,.3,5.5);
 for(let i=0;i<2;i++){vxEll(g,vxM("jar",{color:0xa85a30}),-.4+i*.8,.95,-1.9,.24,.34,.24,true);
  vxP(g,vxCYL,vxM("jar",{color:0xa85a30}),-.4+i*.8,1.36,-1.9,.1,.2,.1);}
 let lamp=vxEll(g,vxM("boatLamp",{color:0xffc46a,emissive:0xcc7700}),0,1.6,-2.9,.14,.18,.14,true);
 let light=new f.PointLight(0xffaa44,6,9);light.position.set(0,1.8,-2.9);g.add(light);
 return g;}function is(e){if(i.inCave)return;if(K(i.pos.x,i.pos.z)<90&&!i.boat&&Et.filter(o=>Math.hypot(o.x-i.pos.x,o.z-i.pos.z)<140).length<1){let o=i.pos.x+(Math.random()<.5?-1:1)*(30+Math.random()*30),n=st(o),s=bo();s.position.set(o,.1,n),s.rotation.y=Math.PI/2,k.add(s),Et.push({g:s,x:o,z:n,t:Math.random()*6})}for(let o=Et.length-1;o>=0;o--){let n=Et[o];if(n.t+=e,(!i.boat||i.boat!==n)&&Math.hypot(n.x-i.pos.x,n.z-i.pos.z)>400){k.remove(n.g),Et.splice(o,1);continue}i.boat===n&&(n.x=i.pos.x,n.z=i.pos.z,n.g.rotation.y=i.yaw+Math.PI);let s=i.boat===n?-Math.sin(i.yaw)*1.8:0,a=i.boat===n?-Math.cos(i.yaw)*1.8:0;n.g.position.set(n.x+s,.1+Math.sin(n.t*2)*.08,n.z+a),n.g.rotation.z=Math.sin(n.t*1.6)*.04}}function Qt(){if(i.boat){let o=i.boat;i.boat=null,i.mountH=0,M("\u26F5 \u0646\u0632\u0644\u062A \u0645\u0646 \u0627\u0644\u0641\u0644\u0648\u0643\u0629");return}if(!i.mount&&!i.inCave){let o=null,n=8;for(let s of Et){let a=Math.hypot(s.x-i.pos.x,s.z-i.pos.z);a<n&&(n=a,o=s)}if(o){i.boat=o,pt("boat"),i.mountH=.3,M("\u26F5 \u0631\u0643\u0628\u062A \u0627\u0644\u0641\u0644\u0648\u0643\u0629! \u0623\u0628\u062D\u0631 \u0641\u064A \u0627\u0644\u0646\u064A\u0644 \u0628\u0633\u0631\u0639\u0629 \u2014 F \u0644\u0644\u0646\u0632\u0648\u0644",4e3);return}}if(i.mount){let o=i.mount;i.mount=null,i.mountH=0,v.list.push({type:"camel",mesh:o,hp:40,maxHp:40,speed:1.2,dmg:0,coins:0,t:0,ang:0,atkT:0,cave:!1}),o.position.x=i.pos.x+Math.sin(i.yaw)*2,o.position.z=i.pos.z+Math.cos(i.yaw)*2,M("\u{1F42A} \u0646\u0632\u0644\u062A \u0645\u0646 \u0627\u0644\u062C\u0645\u0644");return}if(i.inCave)return;let e=null,t=6;for(let o of v.list){if(o.type!=="camel")continue;let n=o.mesh.position.distanceTo(i.pos);n<t&&(t=n,e=o)}if(!e){M("\u{1F42A} \u0645\u0641\u064A\u0634 \u062C\u0645\u0644 \u0642\u0631\u064A\u0628 \u2014 \u0642\u0631\u0651\u0628 \u0645\u0646 \u062C\u0645\u0644 \u0648\u0627\u0636\u063A\u0637 F");return}e.dead=!0,v.list=v.list.filter(o=>o!==e),i.mount=e.mesh,pt("camel"),i.mountH=1.3,i.vel.y=0,M("\u{1F42A} \u0631\u0643\u0628\u062A \u0627\u0644\u062C\u0645\u0644! \u0633\u0631\u0639\u0629 \u0623\u0639\u0644\u0649 \u2014 F \u0623\u0648 \u0632\u0631\u0627\u0631 \u{1F42A} \u0644\u0644\u0646\u0632\u0648\u0644",4e3)}addEventListener("keydown",e=>{e.code==="KeyF"&&yt&&Qt()});function as(e2){if(!i.mount)return;let e=i.mount;e.position.set(i.pos.x,b(i.pos.x,i.pos.z),i.pos.z),e.rotation.y=i.yaw+Math.PI;vxAnim({mesh:e},e2||.016)}function rs(e){if(i.dead)return;performance.now()-(i._lastHit||0)>6e3&&i.hp<100&&(i.water===void 0||i.water>0)&&(i.hp=Math.min(100,i.hp+2.5*e)),i.water===void 0&&(i.water=100);let t=b(i.pos.x,i.pos.z)<.5&&!i.inCave,o=!j.isNight()&&!i.inCave;j.weather==="rain"&&(i.water=Math.min(100,i.water+3*e)),t?(i.water=Math.min(100,i.water+25*e),i._drink||(i._drink=1,pt("drink"),M("\u{1F4A7} \u0628\u062A\u0634\u0631\u0628 \u0645\u0646 \u0627\u0644\u0646\u064A\u0644",1500))):(i._drink=0,i.water=Math.max(0,i.water-e*(o?.3:.12)*(i.sprint?1.6:1)*(j.weather==="sandstorm"?1.8:1))),i.water<=0&&(i._thT=(i._thT||0)+e,i._thT>2&&(i._thT=0,go(4),M("\u{1F975} \u0639\u0637\u0634\u0627\u0646! \u062F\u0648\u0651\u0631 \u0639\u0644\u0649 \u0627\u0644\u0646\u064A\u0644 \u0623\u0648 \u0648\u0627\u062D\u0629",2e3)));let n=Math.round(i.water);x("water").textContent="\u{1F4A7} "+n+"%",x("water").style.color=n<25?"#ff6a5a":"#9fdcff"}function cs(e){if(Uo(e),es(e),Qo(e),Zo(e),$o(),Xo(e),qo(e),Wo(e),Oo(e),jo(e),ns(e),Po(e),is(e),rs(e),as(e),!i.inCave){for(let t of P.monuments){if(t._chest)continue;t._chest=!0;let o="c"+Math.round(t.x)+","+Math.round(t.z);if(lt[o])continue;let n=t.x+(t.type==="pyramid"?16:12),s=t.z+(t.type==="pyramid"?16:12),a=os();a.position.set(n,b(n,s),s),k.add(a),St.push({g:a,key:o,x:n,z:s,t:Math.random()*6})}for(let t=St.length-1;t>=0;t--){let o=St[t];if(o.t+=e,o.g.children[1].position.y=.74+Math.sin(o.t*3)*.03,Math.hypot(o.x-i.pos.x,o.z-i.pos.z)<2.6){lt[o.key]=!0,k.remove(o.g),St.splice(t,1);let s=40+Math.floor(Math.random()*60);i.gold+=s,H.pickup(),pt("chest"),M("\u{1F9F0} \u0641\u062A\u062D\u062A \u0635\u0646\u062F\u0648\u0642 \u0643\u0646\u0632! +"+s+" \u{1FA99}",4e3)}}}}function hs(){if(i.inCave&&i.cave){let o=Yt.get(i.cave.id);if(o&&!lt[i.cave.id]&&Math.hypot(i.pos.x-o.treasure.x,i.pos.z-o.treasure.z)<3){lt[i.cave.id]=!0;let n=i.cave.id>=500?90:25;i.gold+=n,H.pickup(),M("\u{1F4B0} \u0644\u0642\u064A\u062A \u0643\u0646\u0632 \u0627\u0644\u0641\u0631\u0627\u0639\u0646\u0629! +"+n+" \u{1FA99}",4e3)}}let e="";Zt=!1;for(let o of v.npcs)if(o.mesh.position.distanceTo(i.pos)<4){Zt=!0;let n=Mo();e="\u{1F4AC} "+o.name+': "'+o.phrase+'"'+(n?" \u2014 [E] "+n.n+" \u0628\u0640 "+n.c+" \u{1FA99}":" \u2014 \u0639\u0646\u062F\u0643 \u0623\u0642\u0648\u0649 \u0633\u0644\u0627\u062D");break}Mt=null;for(let o of P.monuments)if(o.type==="obelisks"&&Math.hypot(o.x-i.pos.x,o.z-i.pos.z)<14){Mt=o,e||(e="\u2600\uFE0F \u0645\u0633\u0644\u0629 \u0631\u0639 \u2014 \u0627\u0636\u063A\u0637 [E] \u0623\u0648 \u0627\u0636\u063A\u0637 \u0647\u0646\u0627 \u0644\u0644\u0628\u0631\u0643\u0629");break}if(dt&&!e&&(e="\u{1F3A3} \u0636\u0641\u0629 \u0627\u0644\u0646\u064A\u0644 \u2014 \u0627\u0636\u063A\u0637 [E] \u0623\u0648 \u0647\u0646\u0627 \u0644\u0635\u064A\u062F \u0627\u0644\u0633\u0645\u0643"),Rt&&!e&&(e="\u{1F42A} \u062A\u0627\u062C\u0631 \u0627\u0644\u0642\u0627\u0641\u0644\u0629 \u2014 \u0627\u0636\u063A\u0637 [E] \u0623\u0648 \u0647\u0646\u0627: \u0634\u0641\u0627\u0621 + \u0645\u064A\u0629 \u0628\u064040 \u{1FA99}"),at&&!e&&(e="\u{1F534} \u062F\u0631\u0627\u0639 \u0627\u0644\u0645\u0639\u0628\u062F \u2014 \u0627\u0636\u063A\u0637 [E] \u0623\u0648 \u0627\u0636\u063A\u0637 \u0647\u0646\u0627 \u0644\u062A\u0634\u063A\u064A\u0644\u0647"),!i.inCave&&!i.dead){for(let o of P.monuments)if(o.type==="pyramid"&&!zt[Math.round(o.x)+","+Math.round(o.z)]&&Math.hypot(o.x-i.pos.x,o.z-i.pos.z)<60&&!v.list.some(n=>n.type==="boss")){v.spawnBoss(o,i.pos.x,i.pos.z,i.yaw),H.roar(),M("\u2620\uFE0F \u0623\u0646\u0648\u0628\u064A\u0633 \u062D\u0627\u0631\u0633 \u0627\u0644\u0647\u0631\u0645 \u0635\u062D\u064A! \u0627\u0647\u0632\u0645\u0647 \u0639\u0634\u0627\u0646 \u0627\u0644\u0643\u0646\u0632",5e3);break}}_o();let t=x("interact-tip");e?(t.textContent=e,t.classList.remove("hidden")):t.classList.add("hidden")}function go(e){i.dead||(i.hp-=e,H.hurt(),i._lastHit=performance.now(),i.hp<=0&&(i.dead=!0,x("death-stats").innerHTML=`\u062C\u0645\u0639\u062A \u{1FA99} ${i.gold} \u062F\u0647\u0628 \u2022 \u0642\u062A\u0644\u062A \u{1F480} ${i.kills}<br>\u0641\u0642\u062F\u062A 20% \u0645\u0646 \u0627\u0644\u062F\u0647\u0628`,x("death-screen").classList.remove("hidden"),document.pointerLockElement&&document.exitPointerLock()))}var xo=performance.now(),me=0,xe=0,Ee=0;function To(e){requestAnimationFrame(To);let t=Math.min(.05,(e-xo)/1e3);xo=e,(!yt?vxMenu(t):(!(!yt||wt)&&(i.update(t,gt),i.wantAttack&&(i.wantAttack=!1,i.buildMode?i.placeBlock():Ao()),v.update(t,i,j.isNight(),i.inCave,go,o=>{}),j.isNight()&&!i.inCave&&v.list.filter(n=>n.type==="mummy").length<4&&Math.random()<t/18&&v.spawnMummy(i.pos.x,i.pos.z),j.update(t,It,i.inCave),H.setWind(j.weather==="sandstorm"?j.wLevel:0),Ht(),hs(),cs(t),Eo(),me+=1/Math.max(t,.001),xe++,Ee+=t,Ee>.5&&(x("fps").textContent=Math.round(me/xe),me=0,xe=0,Ee=0),vxVM(t),vt.render(k,It))))}requestAnimationFrame(To);x("interact-tip").addEventListener("click",()=>{Zt?ve():Mt?He():at?Re():Rt?ke():dt&&ze()});x("music-btn").addEventListener("click",()=>{let e=H.toggleMute();x("music-btn").textContent=e?"\u{1F3B5}":"\u{1F507}"});
;document.addEventListener("pointerlockerror",function(e){if(e&&e.preventDefault)e.preventDefault()});
