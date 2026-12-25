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
 g.position.set(.17,-.37,-.7);g.rotation.set(-.18,-.28,.1);g.scale.setScalar(.66);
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
