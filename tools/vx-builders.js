/* ===== دعائم مدمجة في قطع الأرض (vertexColors + أطلس) ===== */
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
}
function Ae(e,t,o,n,s=1){ /* صبار بأذرع وزهرة */
 vxGeo(e,new f.CapsuleGeometry(.34*s,1.7*s,3,8),0x4a7a3a,t,o+1.25*s,n);
 vxGeo(e,new f.CapsuleGeometry(.17*s,.55*s,3,7),0x548544,t+.52*s,o+1.15*s,n,0,0,1.25);
 vxGeo(e,new f.CapsuleGeometry(.15*s,.6*s,3,7),0x4a7a3a,t+.78*s,o+1.62*s,n);
 vxGeo(e,new f.CapsuleGeometry(.15*s,.45*s,3,7),0x548544,t-.5*s,o+.95*s,n,0,0,-1.25);
 vxGeo(e,new f.CapsuleGeometry(.13*s,.5*s,3,7),0x4a7a3a,t-.72*s,o+1.35*s,n);
 vxGeo(e,new f.ConeGeometry(.17*s,.3*s,7),0xe86a9a,t,o+2.62*s,n);
}
function Fe(e,t,o,n,s=1){ /* صخور متجمعة */
 let r=je(t,n);
 vxGeo(e,new f.DodecahedronGeometry(s,0),0x9c8468,t,o+s*.45,n,r,r*3,0,1,.72,1);
 vxGeo(e,new f.DodecahedronGeometry(s*.55,0),0x8a7358,t+s*.8,o+s*.26,n+s*.3,0,r*5,0,1,.7,1);
 vxGeo(e,new f.DodecahedronGeometry(s*.38,0),0xaa9274,t-s*.7,o+s*.18,n+s*.5,r*2,0,0,1,.75,1);
}
function Gt(e,t,o,n){ /* مشعل: عمود + وعاء + لهب */
 vxGeo(e,new f.CylinderGeometry(.07,.1,1.5,6),0x5a4020,t,o+.75,n);
 vxGeo(e,new f.CylinderGeometry(.24,.1,.3,7),0x8a6a2a,t,o+1.62,n);
 vxGeo(e,new f.ConeGeometry(.2,.62,7),0xff8a26,t,o+2.05,n);
 vxGeo(e,new f.ConeGeometry(.11,.44,7),0xffd94a,t,o+2.1,n);
}
function ae(e,t,o,n,s=1){ /* هرم مدرّج بحجر منقوش + قمة ذهبية + مدخل وطريق */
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
}
function _t(e,t,o,n,s=1){ /* مسلة منقوشة بقمة ذهبية وقاعدة مدرجة */
 let g=vxGlyphs(e);
 vxGeo(g,new f.BoxGeometry(3*s,.7*s,3*s),0xd8c096,t,o+.35*s,n);
 vxGeo(g,new f.BoxGeometry(2.4*s,1.1*s,2.4*s),0xe2cc9c,t,o+1.2*s,n);
 vxGeo(g,new f.CylinderGeometry(.52*s,.95*s,9*s,4),0xecd4a0,t,o+6.2*s,n,0,Math.PI/4,0);
 vxGeo(e,new f.ConeGeometry(.78*s,1.35*s,4),0xffd24a,t,o+11.35*s,n,0,Math.PI/4,0);
}
function re(e,t,o,n,s=1,a=0){ /* أبو الهول: جسد أسد + كفوف + غطاء نيمس مخطط */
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
}
function ce(e,t,o,n,s=1,a=0){ /* معبد: صرحان + أعمدة بتيجان لوتس + قدس أقداس + تماثيل */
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
}
function Ne(e,t,o,n,s=1,a=0){ /* بيت قروي طوب لبن: قبة/سطح + عوارض + مظلة + جرار */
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
}
function Oe(e,t,o,n,s=0){ /* مدخل كهف صخري */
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
}
/* ===== شخصيات مفصلية (الاتجاه الأمامي +Z دائمًا) ===== */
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
function Xe(e){let hex="#"+e.toString(16).padStart(6,"0");
 let styles=[{robe:"#7a4a8a",skin:"#a0663a",style:0,beard:true},
  {robe:"#2a6a8a",skin:"#8a5527",style:1},
  {robe:"#a83a2a",skin:"#b57a45",style:2,beard:true}];
 let o=styles[Math.abs(e)%3];o.robe=o.robe||hex;return vxHumanoid(o);}
function Ke(){ /* مومياء: لفائف بأطلس، عيون متوهجة، ذراعان ممدودتان */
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
 return g;}
function Ue(){ /* أنوبيس: رأس ابن آوى، ياقة ذهبية، صولجان عنخ متوهج */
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
 return g;}
function vxQuadLeg(parent,x,y,z,len1,len2,r,mat,mat2){
 return vxLimb(parent,x,y,z,len1,len2,r,r*.78,mat,mat2);}
function We(){ /* جمل: سنام + سرج مزركش + رقبة مفصلية، مشية البعير */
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
 return g;}
function Je(){ /* ضبع: كتفان عاليان، فراء مرقط، فك قوي */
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
 return g;}
function Ve(){ /* تمساح النيل: قشور، فك بأسنان، ذيل متموج */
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
 return g;}
function qe(){ /* جعران: قبة قزحية + أجنحة + قرص شمس */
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
 return g;}
function Ye(){ /* عقرب: ذيل معقوف بإبرة متوهجة + كلابات */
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
 return g;}
function Ze(){ /* أبو منجل: رقبة طويلة + منقار مقوس + ساقان نحيلتان */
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
 return g;}
function $e(){ /* نسر: أجنحة ريشية عريضة + طوق أبيض + منقار معقوف */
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
 return g;}
function Jo(){ /* باستت: قطة سوداء بقلادة ذهبية وعيون خضراء */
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
 return g;}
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
function Fo(){ /* جعران مقدس متوهج (children[1..2] = الجناحان كما تتوقع jo) */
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
 return g;}
function os(){ /* صندوق كنز خشبي بأحزمة ذهبية (children[1] = الغطاء) */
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
 g.userData.lid=lid;return g;}
function ts(){ /* قافلة التاجر: جمل محمّل + تاجر + بضاعة + نور ذهبي */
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
 g.userData.orb=orb;return g;}
function bo(){ /* فلوكة النيل: هيكل منحني + شراع لاتيني مثلث */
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
 return g;}
/* ===== الأرض: ألوان أغنى + ميل صخري + بقع + دعائم نباتية ===== */
function Go(e,t,o,n){
 let s=K(t,o),a=bt(t*.002+300,o*.002+300,3),nz=Math.min(1,Math.max(0,bt(t*.045,o*.045,2)*.7+bt(t*.16+9,o*.16+9,2)*.55-.12));
 if(e<1.1&&s<30)n.copy(new f.Color(0x4c8a3e)).lerp(new f.Color(0x74b04e),nz);
 else if((s<48||a>.6)&&e<15)n.copy(new f.Color(0x7cab50)).lerp(new f.Color(0xd4c084),
   Y((e-2.5)/11,0,1)*.75).lerp(new f.Color(0x4a7a3a),nz*.35);
 else if(e>56)n.copy(new f.Color(0xe8dcc0));
 else if(e>36)n.copy(new f.Color(0x9a7f5e)).lerp(new f.Color(0xb89a70),nz);
 else n.copy(new f.Color(0xdcb878)).lerp(new f.Color(0xc49a58),nz)
   .lerp(new f.Color(0xeccf96),bt(t*.008+40,o*.008+40,2)*.5);
 return n;}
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
function io(e,t,o){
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
 return{terrain:l,props:U,props2:U2};}
