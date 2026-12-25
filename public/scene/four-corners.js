/* Four corners: embeddable build. Needs window.THREE (r128). Usage: FourCorners.mount(element,{texts,assets,theme,showCopy,topInset}) */
/* Models for the desk hero drafts: furniture, bike, rack and the avatar. */
(function(){
const T=THREE,PI=Math.PI;
/* Change BIKE to match the real frame. */
const BIKE={frame:0xa30d16,second:0x141416,decal:'#f6f6f4',tape:0x111113,saddle:0x111113};
const C={oak:0xddc29c,oakD:0xc6a479,white:0xf6f4ef,wall:0xf3efe8,beige:0xdbcdb8,sage:0x93a78d,leaf:0x5d8c57,char:0x2c2c2f,black:0x151516,terra:0xc77c5c,skin:0xcf9274,hair:0x1a110b};
const cache={};
const M=(c,o)=>{const k=c+'|'+JSON.stringify(o||0);return cache[k]||(cache[k]=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.82,metalness:0},o||{})))};
const chrome=()=>M(0xdcdfe3,{roughness:.28,metalness:.75}),silver=()=>M(0xcfd2d6,{roughness:.42,metalness:.4});
function add(p,geo,m,x,y,z,ud){const o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);o.castShadow=o.receiveShadow=true;if(ud)Object.assign(o.userData,ud);p.add(o);return o}
function grp(p,x,y,z,ry){const g=new T.Group();g.position.set(x||0,y||0,z||0);g.rotation.y=ry||0;p.add(g);return g}
function rgeo(w,h,d,r){r=Math.max(.001,Math.min(r,w/2-.001,h/2-.001));const b=Math.min(r*.6,d/2-.0005),x=w/2-b,y=h/2-b,c=Math.max(r-b,.0005),s=new T.Shape();
  s.moveTo(-x+c,-y);s.lineTo(x-c,-y);s.quadraticCurveTo(x,-y,x,-y+c);s.lineTo(x,y-c);s.quadraticCurveTo(x,y,x-c,y);s.lineTo(-x+c,y);s.quadraticCurveTo(-x,y,-x,y-c);s.lineTo(-x,-y+c);s.quadraticCurveTo(-x,-y,-x+c,-y);
  const g=new T.ExtrudeGeometry(s,{depth:d-2*b,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:6});g.translate(0,0,-(d-2*b)/2);return g}
/* rounded box; axis = the thin direction whose faces keep rounded corners */
function rbox(p,w,h,d,r,m,x,y,z,ud,axis){let g;if(axis==='y'){g=rgeo(w,d,h,r);g.rotateX(PI/2)}else if(axis==='x'){g=rgeo(d,h,w,r);g.rotateY(PI/2)}else g=rgeo(w,h,d,r);return add(p,g,m,x,y,z,ud)}
const cyl=(p,rt,rb,h,m,x,y,z,seg,ud)=>add(p,new T.CylinderGeometry(rt,rb,h,seg||28),m,x,y,z,ud);
const ball=(p,r,m,x,y,z,ud)=>add(p,new T.SphereGeometry(r,24,18),m,x,y,z,ud);
function rod(p,a,b,r,m,ud){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),o=cyl(p,r,r,d.length(),m,0,0,0,12,ud);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
function tube(p,pts,r,m,ud){return add(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),40,r,10),m,0,0,0,ud)}
function capG(r,len){const pts=[];for(let i=0;i<=7;i++){const a=-PI/2+i/7*PI/2;pts.push(new T.Vector2(Math.cos(a)*r,Math.sin(a)*r-len/2))}for(let i=0;i<=7;i++){const a=i/7*PI/2;pts.push(new T.Vector2(Math.cos(a)*r,Math.sin(a)*r+len/2))}return new T.LatheGeometry(pts,18)}
let seed=11;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;

/* ---------- textures ---------- */
function tex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rep){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rep[0],rep[1])}return t}
/* the same, drawn over several short turns (see kick): `draw` is a generator that pauses now and then */
function*texG(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;yield*draw(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
function rr(g,x,y,w,h,r,stroke){g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);stroke?g.stroke():g.fill()}
const icons=['#3b82f6','#f97316','#22c55e','#ef4444','#eab308','#a855f7','#f5f5f5','#06b6d4','#ec4899','#84cc16','#f59e0b','#60a5fa'];
const woodTex=(planks)=>tex(512,512,(g,w,h)=>{g.fillStyle='#dec49f';g.fillRect(0,0,w,h);
  if(planks)for(let r=0;r<8;r++){g.fillStyle=`rgba(${r%3?150:255},${r%3?110:240},${r%3?60:210},${.03+rnd()*.05})`;g.fillRect(0,r*64,w,64)}
  for(let i=0;i<220;i++){g.strokeStyle=`rgba(120,82,40,${.03+rnd()*.06})`;g.lineWidth=.6+rnd()*1.4;const y=rnd()*h,x=rnd()*w,l=60+rnd()*260;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+rnd()*4-2,x+l*.6,y+rnd()*4-2,x+l,y+rnd()*3-1.5);g.stroke()}
  if(planks){g.fillStyle='rgba(95,62,28,.28)';for(let r=0;r<8;r++){g.fillRect(0,r*64,w,1.5);g.fillRect(((r*197)%512),r*64,1.5,64)}}},[.5,.5]);
function workScreen(){return tex(1280,704,(g,w,h)=>{
  g.fillStyle='#1c1c1f';g.fillRect(0,0,w,h);
  /* design tool, left */
  const dw=800;g.fillStyle='#2a2a2e';g.fillRect(0,0,dw,40);['#ff5f57','#febc2e','#28c840'].forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(20+i*20,20,6,0,7);g.fill()});
  g.fillStyle='#3a3a40';rr(g,96,8,150,24,6);g.fillStyle='#bdbdc4';g.font='600 13px Inter,system-ui,sans-serif';g.fillText('Key metrics · Draft',108,25);
  g.fillStyle='#232327';g.fillRect(0,40,150,h-40);g.fillRect(dw-150,40,150,h-40);
  g.font='500 11px Inter,system-ui,sans-serif';['Dashboard','  Header','  KPI cards','  Cash flow','  Chart','Analytics','  Filters','  List','Components','  Metric card'].forEach((t,i)=>{g.fillStyle=i===3?'#3b82f6':'transparent';if(i===3)rr(g,8,58+i*24,134,20,4);g.fillStyle=i===3?'#fff':t[0]===' '?'#8d8d96':'#c9c9d0';g.fillText(t,16,72+i*24)});
  for(let i=0;i<9;i++){g.fillStyle='#34343a';rr(g,dw-138,58+i*34,126,i%3===0?10:22,4)}
  g.fillStyle='#e7e5e0';g.fillRect(150,40,dw-300,h-40);
  const frame=(x,y,fw,fh,label,body)=>{g.fillStyle='#8a8a90';g.font='500 11px Inter,system-ui,sans-serif';g.fillText(label,x,y-6);g.fillStyle='#fff';rr(g,x,y,fw,fh,8);g.save();g.translate(x,y);body();g.restore()};
  const line=(x,y,l,c)=>{g.fillStyle=c||'#d7d7dc';rr(g,x,y,l,6,3)};
  frame(170,78,290,250,'Dashboard',()=>{line(14,14,90,'#b9b9c0');for(let i=0;i<3;i++){g.strokeStyle='#d7d7dc';g.lineWidth=1.5;rr(g,14+i*90,34,82,56,6,true);line(22+i*90,44,36);line(22+i*90,60,52,'#9d9da6');line(22+i*90,74,28,i===1?'#f0a9a0':'#9fd6ae')}
    g.strokeStyle='#d7d7dc';rr(g,14,102,262,134,6,true);g.strokeStyle='#3b82f6';g.lineWidth=2.5;g.beginPath();[[24,210],[62,188],[100,196],[138,160],[176,168],[214,132],[262,118]].forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();for(let i=0;i<4;i++)line(24,124+i*26,244,'#efeff2')});
  frame(480,78,150,300,'Mobile',()=>{line(14,16,70,'#b9b9c0');g.strokeStyle='#d7d7dc';g.lineWidth=1.5;rr(g,12,36,126,64,8,true);line(22,48,50);line(22,64,84,'#9d9da6');line(22,80,40,'#9fd6ae');for(let i=0;i<6;i++){g.fillStyle='#e3e3e8';g.beginPath();g.arc(24,128+i*28,8,0,7);g.fill();line(40,120+i*28,60);line(40,132+i*28,36,'#e7e7ec');line(112,124+i*28,24,'#b9b9c0')}});
  frame(170,372,290,290,'Analytics',()=>{line(14,14,70,'#b9b9c0');for(let i=0;i<4;i++){g.fillStyle='#ececf0';rr(g,14+i*66,34,58,20,10)}for(let i=0;i<7;i++){const bh=30+((i*37)%70);g.fillStyle=i===4?'#3b82f6':'#d7d7dc';rr(g,24+i*36,190-bh,22,bh,4)}for(let i=0;i<3;i++){line(14,212+i*24,120);line(220,212+i*24,54,'#b9b9c0')}});
  frame(480,424,150,238,'Metric card',()=>{g.strokeStyle='#a78bfa';g.setLineDash([5,4]);g.lineWidth=1.5;rr(g,10,12,130,214,8,true);g.setLineDash([]);for(let i=0;i<3;i++){g.strokeStyle='#d7d7dc';rr(g,20,22+i*66,110,56,6,true);line(28,32+i*66,40);line(28,48+i*66,70,'#9d9da6');line(28,62+i*66,30,['#9fd6ae','#f0a9a0','#f3d08a'][i])}});
  g.strokeStyle='#3b82f6';g.lineWidth=2;g.strokeRect(169,77,292,252);g.fillStyle='#3b82f6';[[169,77],[461,77],[169,329],[461,329]].forEach(p=>g.fillRect(p[0]-4,p[1]-4,8,8));
  /* Claude Code, right */
  const x0=dw+2;g.fillStyle='#191817';g.fillRect(x0,0,w-x0,h);g.fillStyle='#232120';g.fillRect(x0,0,w-x0,40);
  g.strokeStyle='#d97757';g.lineWidth=3;g.lineCap='round';for(let i=0;i<6;i++){const a=i*PI/6;g.beginPath();g.moveTo(x0+26+Math.cos(a)*9,20+Math.sin(a)*9);g.lineTo(x0+26-Math.cos(a)*9,20-Math.sin(a)*9);g.stroke()}
  g.fillStyle='#ece9e2';g.font='600 15px Inter,system-ui,sans-serif';g.fillText('Claude Code',x0+46,25);g.fillStyle='#7d7972';g.font='500 12px Inter,system-ui,sans-serif';g.fillText('key-metrics-prototype',x0+150,25);
  g.fillStyle='#2b2927';rr(g,x0+20,60,w-x0-40,64,10);g.fillStyle='#ece9e2';g.font='500 14px Inter,system-ui,sans-serif';g.fillText('Build the key metrics card as a working',x0+34,86);g.fillText('prototype, with hover and empty states.',x0+34,106);
  const row=(y,c,t,s)=>{g.fillStyle=c;g.beginPath();g.arc(x0+30,y-5,5,0,7);g.fill();g.fillStyle='#d6d2ca';g.font='500 14px Inter,system-ui,sans-serif';g.fillText(t,x0+46,y);if(s){g.fillStyle='#7d7972';g.font='500 12px ui-monospace,Menlo,monospace';g.fillText(s,x0+46,y+19)}};
  row(162,'#7fb77e','Read design tokens','tokens.json · 3 frames');row(214,'#7fb77e','Write MetricCard.tsx','+84 lines');
  g.fillStyle='#211f1e';rr(g,x0+44,240,w-x0-70,150,8);const cols=['#c98a6b','#8fb4d9','#b9b4aa','#9cc59a'];for(let i=0;i<7;i++){g.fillStyle='#55514b';g.font='500 11px ui-monospace,Menlo,monospace';g.fillText(String(i+12),x0+54,262+i*19);let x=x0+82+(i%3)*14;for(let k=0;k<3;k++){const l=30+((i*53+k*31)%80);g.fillStyle=cols[(i+k)%4];rr(g,x,253+i*19,l,7,3);x+=l+8}}
  row(424,'#7fb77e','Run preview','localhost · 2 states checked');row(478,'#d97757','Add the empty state…');
  g.strokeStyle='#4a4641';g.lineWidth=1.5;g.lineCap='butt';rr(g,x0+20,h-78,w-x0-40,54,12,true);g.fillStyle='#7d7972';g.font='500 14px Inter,system-ui,sans-serif';g.fillText('Reply to Claude',x0+38,h-46);g.fillStyle='#d97757';rr(g,w-62,h-66,30,30,8)})}
/* the iPad wallpaper is the site's dark mode: near black with the same two blue glows from the top */
function laptopScreen(){return tex(512,320,(g,w,h)=>{g.fillStyle='#0f0f0f';g.fillRect(0,0,w,h);const glow=(cx,cy,rx,ry,c,a)=>{g.save();g.translate(cx,cy);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.7,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(-rx,-rx,2*rx,2*rx);g.restore()};g.globalCompositeOperation='lighter';glow(w*.72,-h*.06,w*.75,h*.58*1.6,'34,52,128',.85);glow(w*.18,0,w*.55,h*.44*1.6,'22,34,92',.8);glow(w*.8,h*.02,w*.22,h*.2*1.6,'190,205,250',.1);g.globalCompositeOperation='source-over';for(let r=0;r<4;r++)for(let c=0;c<7;c++){g.fillStyle=icons[(r*7+c*3)%12];rr(g,96+c*48,46+r*50,28,28,8)}g.fillStyle='rgba(255,255,255,.28)';rr(g,160,278,192,26,9)})}
function posterTex(i){return tex(256,352,(g,w,h)=>{g.fillStyle='#f1eee8';g.fillRect(0,0,w,h);const G=(a,b,c)=>{const q=g.createLinearGradient(0,60,w,h-40);q.addColorStop(0,a);q.addColorStop(.5,b);q.addColorStop(1,c);return q};
  if(i===0){g.fillStyle=G('#2b6fd6','#f2c230','#e2452f');g.beginPath();g.moveTo(40,50);g.bezierCurveTo(150,20,120,120,216,60);g.lineTo(216,300);g.lineTo(40,300);g.fill();g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(92,130,62,110);g.beginPath();g.arc(160,190,26,-1.2,1.2);g.stroke();g.beginPath();g.moveTo(92,130);g.lineTo(72,100);g.lineTo(140,100);g.stroke()}
  if(i===1){g.fillStyle=G('#f2b530','#ee6a2c','#d43a4b');g.beginPath();g.ellipse(128,110,34,44,0,0,7);g.fill();g.beginPath();g.ellipse(128,200,58,52,0,0,7);g.fill();g.beginPath();g.ellipse(128,275,46,34,0,0,7);g.fill();g.fillRect(108,40,40,40)}
  if(i===2){g.fillStyle='#f4d21f';g.fillRect(50,150,150,150);g.fillRect(70,70,60,90);g.strokeStyle='#d8392b';g.lineWidth=6;g.strokeRect(84,60,62,200);g.strokeStyle='#2b54c9';g.strokeRect(120,130,58,150);g.beginPath();g.arc(186,200,26,-1.3,1.3);g.stroke()}})}
const cardTex=()=>tex(160,208,(g,w,h)=>{g.fillStyle='#161616';g.fillRect(0,0,w,h);g.fillStyle='#c79a5d';g.font='700 46px Inter,system-ui,sans-serif';g.textAlign='center';g.fillText('NEVER',w/2,92);g.fillText('SETTLE',w/2,146)});
const rugTex=()=>tex(960,608,(g,w,h)=>{g.fillStyle='#f2ecdf';g.fillRect(0,0,w,h);for(let i=0;i<7000;i++){g.fillStyle=`rgba(${i%2?130:255},${i%2?112:250},${i%2?90:238},${.04+rnd()*.06})`;g.fillRect(rnd()*w,rnd()*h,2+rnd()*3,1+rnd()*2)}
  const m=64,iw=w-2*m,ih=h-2*m,nx=6,ny=3,dw=iw/nx;g.strokeStyle='rgba(58,52,46,.78)';g.lineWidth=5;g.lineJoin='miter';
  g.save();g.beginPath();g.rect(m,m,iw,ih);g.clip();for(let i=-ny;i<=nx+ny;i++){g.beginPath();g.moveTo(m+i*dw,m);g.lineTo(m+(i+ny)*dw,m+ih);g.moveTo(m+i*dw,m);g.lineTo(m+(i-ny)*dw,m+ih);g.stroke()}g.restore();
  g.lineWidth=5;g.strokeRect(m,m,iw,ih);g.lineWidth=3;g.strokeStyle='rgba(58,52,46,.5)';g.strokeRect(m-22,m-22,iw+44,ih+44)});
const jerseyTex=()=>tex(256,256,(g,w,h)=>{const cs=['#f3a79d','#a5d6ef','#cbb8ec','#f6c6a8','#bfe3f4'];for(let x=0;x<w;x+=6){g.fillStyle=cs[(x*7+((x/6)%3|0))%5];g.fillRect(x,0,6,h)}for(let i=0;i<70;i++){g.fillStyle=cs[i%5];g.globalAlpha=.6;g.fillRect(rnd()*w,rnd()*h,4+rnd()*10,30+rnd()*90)}g.globalAlpha=1;g.fillStyle='#17171a';g.fillRect(96,70,64,10);g.fillRect(96,86,40,10);g.fillRect(96,182,64,10)},[2.2,2.2]);
const keysTex=()=>tex(256,80,(g,w,h)=>{g.fillStyle='#e9e9ea';g.fillRect(0,0,w,h);g.fillStyle='#fbfbfb';for(let r=0;r<4;r++)for(let c=0;c<14;c++)rr(g,5+c*17.6,5+r*18,14.5,14.5,3)});
const decalTex=(col,font,txt)=>tex(512,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle=col||BIKE.decal;g.font=(font||'800 50px')+' Inter,system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(txt||'COLNAGO',w/2,h/2+3)});
const enc=c=>{c/=255;return Math.round(255*(c<=.0031308?c*12.92:1.055*Math.pow(c,1/2.4)-.055))},css=h=>`rgb(${enc(h>>16&255)},${enc(h>>8&255)},${enc(h&255)})`;
const faceTex=()=>texG(1024,512,function*(g,w,h){const sk=css(C.skin),cx=256,bd='#2a1e18';g.fillStyle=sk;g.fillRect(0,0,w,h);
  for(const s of[-1,1]){const q=g.createRadialGradient(cx+s*96,258,4,cx+s*96,258,50);q.addColorStop(0,'rgba(196,104,90,.2)');q.addColorStop(1,'rgba(196,104,90,0)');g.fillStyle=q;g.fillRect(cx+s*96-56,200,112,112)}
  /* upper edge of the beard, from just in front of the ear down the cheek to the moustache (x = distance from the centre line) */
  const E=[[246,256],[220,266],[192,278],[164,288],[136,296],[108,302],[84,305],[66,306],[52,300],[34,294],[16,291],[0,292]];
  const yAt=x=>{x=Math.abs(x);if(x>=E[0][0])return E[0][1];for(let i=1;i<E.length;i++)if(x>=E[i][0]){const a=E[i],b=E[i-1],k=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}return E[E.length-1][1]};
  g.save();g.beginPath();g.moveTo(cx-212,512);for(let x=-212;x<=212;x+=3)g.lineTo(cx+x,yAt(x));g.lineTo(cx+212,512);g.closePath();g.clip();
  g.fillStyle='rgba(44,31,23,.46)';g.fillRect(0,0,w,h);for(let i=0;i<14000;i++){if(i%700===699)yield;g.fillStyle=i%2?'rgba(90,66,50,.3)':'rgba(20,14,10,.36)';g.fillRect(cx-246+rnd()*492,236+rnd()*276,2,2)}
  {const q=g.createRadialGradient(cx,440,10,cx,440,190);q.addColorStop(0,'rgba(30,21,16,.62)');q.addColorStop(.6,'rgba(30,21,16,.35)');q.addColorStop(1,'rgba(30,21,16,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}
  g.restore();
  /* moustache: a full band under the nose that stops at the mouth corners */
  g.fillStyle='rgba(36,25,19,.5)';g.beginPath();g.moveTo(cx-40,308);g.quadraticCurveTo(cx-28,292,cx,294);g.quadraticCurveTo(cx+28,292,cx+40,308);g.quadraticCurveTo(cx+20,303,cx,304);g.quadraticCurveTo(cx-20,303,cx-40,308);g.fill();
  for(let i=0;i<700;i++){const x=(rnd()-.5)*80,y=294+rnd()*12;g.fillStyle='rgba(20,14,10,.3)';g.fillRect(cx+x,y,2,2)}
  /* chin patch right under the lower lip */
  g.fillStyle='rgba(32,22,17,.28)';g.beginPath();g.ellipse(cx,350,12,7,0,0,7);g.fill();
  /* clear skin at the mouth corners, between moustache and chin, as in the photo */
  {const sr=C.skin>>16&255,sg=C.skin>>8&255,sb=C.skin&255;for(const s of[-1,1]){g.save();g.translate(cx+s*45,324);g.scale(.65,1);const q=g.createRadialGradient(0,0,1,0,0,18);q.addColorStop(0,`rgba(${sr},${sg},${sb},.75)`);q.addColorStop(.5,`rgba(${sr},${sg},${sb},.45)`);q.addColorStop(1,`rgba(${sr},${sg},${sb},0)`);g.fillStyle=q;g.fillRect(-20,-20,40,40);g.restore()}}
  /* the beard thins out towards the ears instead of stopping on a hard line */
  for(let i=0;i<9000;i++){if(i%500===0)yield;const s=rnd()<.5?-1:1,d=rnd(),x=s*(212+d*44),y=yAt(x)+rnd()*(512-yAt(x));g.fillStyle=`rgba(44,31,23,${(.62*(1-d)).toFixed(3)})`;g.fillRect(cx+x,y,2,2)}
  /* stubble fringe so the edge reads as a short beard, not a mask */
  for(let i=0;i<3200;i++){if(i%500===0)yield;const x=-244+rnd()*488,y0=yAt(x),d=rnd()*18,y=y0-d;g.fillStyle=`rgba(46,32,24,${(.5*(1-d/18)).toFixed(3)})`;g.fillRect(cx+x,y,2,2)}
  /* smile: open mouth, upper teeth, lower lip */
  g.fillStyle='#4e1e1b';g.beginPath();g.moveTo(cx-37,310);g.quadraticCurveTo(cx,306,cx+37,310);g.quadraticCurveTo(cx+24,336,cx,337);g.quadraticCurveTo(cx-24,336,cx-37,310);g.fill();
  g.fillStyle='#f7f3ec';g.beginPath();g.moveTo(cx-32,311);g.quadraticCurveTo(cx,307,cx+32,311);g.quadraticCurveTo(cx+25,322,cx,323);g.quadraticCurveTo(cx-25,322,cx-32,311);g.fill();
  g.strokeStyle='rgba(120,100,90,.35)';g.lineWidth=1;for(const dx of[-14,0,14]){g.beginPath();g.moveTo(cx+dx,309);g.lineTo(cx+dx,321);g.stroke()}
  g.strokeStyle='#b0685c';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(cx-25,335);g.quadraticCurveTo(cx,342,cx+25,335);g.stroke()});
const rollTex=()=>tex(128,128,(g,w,h)=>{g.fillStyle='#d19a58';g.fillRect(0,0,w,h);g.strokeStyle='#7a431f';g.lineWidth=8;g.lineCap='round';g.beginPath();for(let a=0;a<PI*6.4;a+=.1){const r=4+a*2.75,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r;a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
  g.strokeStyle='rgba(255,252,244,.92)';g.lineWidth=7;g.beginPath();g.moveTo(22,40);g.bezierCurveTo(60,20,50,70,100,44);g.moveTo(26,80);g.bezierCurveTo(60,62,70,108,104,82);g.stroke()});
/* washed navy denim for the cap: twill lines and faded flecks */
const denimTex=()=>{const t=tex(256,256,(g,w,h)=>{g.fillStyle='#30496a';g.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++){const v=Math.random();g.fillStyle=v<.5?'rgba(20,34,58,.22)':'rgba(150,172,200,.16)';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1)}
  g.strokeStyle='rgba(18,30,52,.16)';g.lineWidth=1;for(let i=-h;i<w;i+=4){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke()}
  for(let i=0;i<14;i++){const q=g.createRadialGradient(Math.random()*w,Math.random()*h,0,Math.random()*w,Math.random()*h,40+Math.random()*50);q.addColorStop(0,'rgba(170,190,215,.12)');q.addColorStop(1,'rgba(170,190,215,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);return t};
/* the cap crown as one piece of fabric: denim, six panel seams meeting at the button, eyelets, a stitched hem
   and the white mountain on the front panel (u=.25 faces forward on a three.js sphere) */
const capTex=th=>tex(1024,512,(g,w,h)=>{g.fillStyle='#30496a';g.fillRect(0,0,w,h);
  for(let i=0;i<9000;i++){const v=Math.random();g.fillStyle=v<.5?'rgba(20,34,58,.2)':'rgba(150,172,200,.14)';g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1)}
  g.strokeStyle='rgba(18,30,52,.14)';g.lineWidth=1;for(let i=-h;i<w;i+=4){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke()}
  for(let i=0;i<22;i++){const x=Math.random()*w,y=Math.random()*h,q=g.createRadialGradient(x,y,0,x,y,50+Math.random()*70);q.addColorStop(0,'rgba(170,190,215,.12)');q.addColorStop(1,'rgba(170,190,215,0)');g.fillStyle=q;g.fillRect(0,0,w,h)}
  for(let k=0;k<6;k++){const x=((.25+k/6)%1)*w;g.strokeStyle='rgba(16,26,44,.55)';g.lineWidth=3;g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke();
    g.strokeStyle='rgba(160,180,205,.35)';g.lineWidth=1.5;g.setLineDash([5,5]);for(const d of[-6,6]){g.beginPath();g.moveTo(x+d,h*.06);g.lineTo(x+d,h);g.stroke()}g.setLineDash([]);
    if(k!==0&&k!==5){const ex=((.25+k/6+1/12)%1)*w;g.fillStyle='rgba(16,26,44,.85)';g.beginPath();g.arc(ex,h*.3,5,0,7);g.fill();g.strokeStyle='rgba(120,145,175,.6)';g.lineWidth=2;g.beginPath();g.arc(ex,h*.3,7,0,7);g.stroke()}}
  g.strokeStyle='rgba(160,180,205,.35)';g.lineWidth=1.5;g.setLineDash([5,5]);g.beginPath();g.moveTo(0,h-10);g.lineTo(w,h-10);g.stroke();g.setLineDash([]);
  const cx=.25*w,cy=.62*h,sx=150/256,sy=150/128;g.strokeStyle='#f2f2ef';g.lineWidth=6;g.lineCap='round';g.lineJoin='round';
  for(const pts of[[[18,112],[66,58],[82,60],[114,20],[128,22],[150,50]],[[82,60],[74,98]],[[124,66],[152,38],[166,38],[214,108]],[[122,28],[104,70]]]){g.beginPath();pts.forEach(([x,y],i)=>{const X=cx+(x+12-128)*sx,Y=cy+(y-64)*sy;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.stroke()}});
/* the white mountain outline stitched on the front of the cap */
const mountTex=()=>tex(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#f4f4f2';g.lineWidth=11;g.lineCap='round';g.lineJoin='round';
  for(const pts of[[[18,112],[66,58],[82,60],[114,20],[128,22],[150,50]],[[82,60],[74,98]],[[124,66],[152,38],[166,38],[214,108]],[[122,28],[104,70]]]){g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x+12,y):g.moveTo(x+12,y));g.stroke()}});
const patchTex=()=>tex(128,96,(g,w,h)=>{g.fillStyle='#efe9da';rr(g,2,2,w-4,h-4,14);g.strokeStyle='#2f5d40';g.lineWidth=3;rr(g,7,7,w-14,h-14,10,true);g.fillStyle='#e0a23a';g.beginPath();g.arc(92,32,9,0,7);g.fill();
  g.fillStyle='#6f9a7a';g.beginPath();g.moveTo(52,76);g.lineTo(84,40);g.lineTo(112,76);g.fill();g.fillStyle='#2f5d40';g.beginPath();g.moveTo(16,76);g.lineTo(52,24);g.lineTo(88,76);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(52,24);g.lineTo(62,39);g.lineTo(55,36);g.lineTo(50,42);g.lineTo(44,36);g.lineTo(42,39);g.fill()});
const blobTex=()=>tex(128,128,(g,w,h)=>{const q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(40,30,20,.34)');q.addColorStop(.6,'rgba(40,30,20,.12)');q.addColorStop(1,'rgba(40,30,20,0)');g.fillStyle=q;g.fillRect(0,0,w,h)});
let _blob,_wood,_planks;
const wood=()=>new T.MeshStandardMaterial({map:_wood||(_wood=woodTex(false)),roughness:.7});
const planks=()=>new T.MeshStandardMaterial({map:_planks||(_planks=woodTex(true)),roughness:.78});
function blob(p,w,d,x,z,o){const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:_blob||(_blob=blobTex()),transparent:true,depthWrite:false,opacity:o||1}));m.rotation.x=-PI/2;m.position.set(x||0,.004,z||0);m.userData.skip=true;m.renderOrder=1;p.add(m);return m}

/* ---------- props (origin on the floor, front faces +z) ---------- */
function Desk(p,x,z,ry){const g=grp(p,x,0,z,ry),Y=.76;blob(g,2.2,1.2);
  rbox(g,1.8,.04,.8,.035,wood(),0,Y-.02,0,{say:'Standing desk, literally.'},'y');
  rbox(g,1.5,.07,.62,.02,M(C.white),0,Y-.075,0);
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=cyl(g,.03,.019,.7,M(C.oakD),sx*.78,.35,sz*.3,16);l.rotation.set(sz*.06,0,-sx*.06)}
  /* iMac */
  const im=grp(g,.1,Y,-.2);rbox(im,.24,.014,.18,.03,silver(),0,.007,.0,null,'y');const neck=rbox(im,.11,.27,.018,.01,silver(),0,.135,-.045);neck.rotation.x=.16;
  rbox(im,.7,.48,.03,.022,silver(),0,.44,0,{say:'Back to the pixels.',outfit:'designer'});
  add(im,new T.PlaneGeometry(.676,.385),new T.MeshBasicMaterial({color:0x0b0b0d}),0,.482,.0156).userData.outfit='designer';
  const scr=add(im,new T.PlaneGeometry(.64,.352),new T.MeshBasicMaterial({map:workScreen()}),0,.484,.0162);scr.userData.outfit='designer';scr.castShadow=false;
  ball(im,.011,M(0x9a9da2),0,.247,.016);
  /* keyboard, mouse */
  rbox(g,.36,.012,.12,.012,silver(),.1,Y+.006,.16,null,'y');const kp=add(g,new T.PlaneGeometry(.34,.1),new T.MeshStandardMaterial({map:keysTex(),roughness:.6}),.1,Y+.0125,.16);kp.rotation.x=-PI/2;kp.castShadow=false;
  const ms=ball(g,.034,M(C.white,{roughness:.4}),.37,Y+.012,.17);ms.scale.set(.82,.45,1.3);
  /* arm lamp */
  const lp=grp(g,-.54,Y,-.3,-.9);cyl(lp,.075,.08,.018,M(C.white),0,.009,0);rod(lp,[0,.01,0],[-.03,.3,-.02],.009,M(C.white));rod(lp,[-.03,.3,-.02],[.13,.5,.03],.009,M(C.white));ball(lp,.016,M(C.oakD),-.03,.3,-.02);
  const hd=cyl(lp,.03,.09,.12,M(C.white),.17,.47,.05,28);hd.rotation.set(.35,0,-.75);
  const bulb=add(lp,new T.SphereGeometry(.032,14,10),new T.MeshBasicMaterial({color:0xf3f0e8}),.2,.43,.065);bulb.castShadow=false;
  const pl=new T.PointLight(0xffd9a0,0,4.2,1.6);pl.position.set(.22,.38,.1);lp.add(pl);
  /* plant in an oak pot */
  const pot=cyl(g,.105,.08,.15,M(C.oak),-.74,Y+.075,-.2,24,{say:'Touching grass.'});
  [[0,.24,0,.1],[-.07,.2,.04,.075],[.07,.21,-.03,.08],[.02,.31,.03,.07],[-.04,.29,-.05,.065],[.06,.27,.06,.055]].forEach((b,i)=>ball(g,b[3],M(i%2?C.leaf:C.sage),-.74+b[0],Y+b[1],-.2+b[2],{say:'Touching grass.'}));
  /* bottle, card, notebook, cup */
  cyl(g,.034,.034,.19,M(C.white,{roughness:.5}),-.58,Y+.095,.0,24);cyl(g,.026,.034,.03,M(C.white,{roughness:.5}),-.58,Y+.2,.0,24);cyl(g,.019,.019,.03,M(C.black),-.58,Y+.228,.0,18,{say:'Hydrate.'});
  rbox(g,.09,.02,.04,.006,M(C.oak),-.2,Y+.01,-.1);const card=add(g,new T.PlaneGeometry(.1,.13),new T.MeshStandardMaterial({map:cardTex(),roughness:.9}),-.2,Y+.08,-.09);card.rotation.x=-.2;
  const nb=rbox(g,.3,.016,.21,.012,M(0x3a4352),-.52,Y+.008,.2,{say:'Notes to self.'},'y');nb.rotation.y=.14;
  cyl(g,.04,.034,.075,M(C.white,{roughness:.5}),-.22,Y+.038,.2,24);cyl(g,.034,.034,.004,M(0x4a3020),-.22,Y+.073,.2,24);
  /* laptop on a stand */
  const lt=grp(g,.63,Y,-.06,-.14);const st=rbox(lt,.3,.012,.2,.01,silver(),0,.07,0,null,'y');st.rotation.x=.42;rbox(lt,.28,.09,.014,.006,silver(),0,.045,-.085);
  const lb=rbox(lt,.38,.014,.25,.014,silver(),0,.076,.004,null,'y');lb.rotation.x=.42;const ls=add(lt,new T.PlaneGeometry(.36,.228),new T.MeshBasicMaterial({map:laptopScreen()}),0,.0845,.0075);ls.rotation.x=-PI/2+.42;ls.castShadow=false;
  /* compact camera */
  const cm=grp(g,.7,Y,.24,-.4);rbox(cm,.115,.07,.04,.012,M(C.black,{roughness:.5}),0,.035,0,{outfit:'photo',say:'Good light today.'});cyl(cm,.026,.026,.03,M(0x2a2a2d,{roughness:.35,metalness:.4}),0,.035,.03,24,{outfit:'photo'}).rotation.x=PI/2;rbox(cm,.115,.012,.04,.005,silver(),0,.074,0);
  g.userData={light:pl,bulb,screen:scr};return g}
function Posters(p,x,y,z,ry){const g=grp(p,x,y,z,ry);rbox(g,1.04,.06,.03,.012,M(C.oak),0,.23,.015);
  for(let i=0;i<3;i++){const q=add(g,new T.PlaneGeometry(.28,.385),new T.MeshStandardMaterial({map:posterTex(i),roughness:1}),-.32+i*.32,0,.012);q.rotation.z=(i-1)*-.02;q.castShadow=false}return g}
/* Herman Miller Sayl style task chair, all black, after the reference photo:
   tall frameless-looking suspension back that fans down into the seat, flat Y-frame on the back,
   corner caps, thick fabric seat on a shell, T-arms on curved posts, five-star base with twin-wheel casters */
function saylTex(){return tex(512,512,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#fff';g.lineCap='butt';const C=16,R=17;
  for(let i=0;i<=C;i++){const x=i/C*w;g.lineWidth=9;g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}
  for(let k=1;k<R;k++){const f=Math.pow(k/R,1.5),y0=h-f*h;g.lineWidth=4+6*(1-k/R);g.beginPath();for(let x=0;x<=w;x+=8){const y=y0+Math.sin(x/w*PI)*26*(1-f*.6);x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
  g.lineWidth=14;g.strokeRect(0,0,w,h)})}
function ribbon(p,pts,wd,th,m,ud){const cv=new T.CatmullRomCurve3(pts.map(q=>new T.Vector3(...q))),n=40,pos=[],idx=[],up=new T.Vector3(0,0,1);
  for(let i=0;i<=n;i++){const t=i/n,P=cv.getPoint(t),Tg=cv.getTangent(t),S=new T.Vector3().crossVectors(Tg,up).normalize(),N=new T.Vector3().crossVectors(S,Tg).normalize(),hw=wd(t)/2,ht=th/2;
    for(const [a,b] of[[-1,-1],[1,-1],[1,1],[-1,1]])pos.push(P.x+S.x*hw*a+N.x*ht*b,P.y+S.y*hw*a+N.y*ht*b,P.z+S.z*hw*a+N.z*ht*b)}
  for(let i=0;i<n;i++)for(let k=0;k<4;k++){const a=i*4+k,b=i*4+(k+1)%4,c=a+4,d=b+4;idx.push(a,b,c,b,d,c)}
  idx.push(0,2,1,0,3,2);const L=n*4;idx.push(L,L+1,L+2,L,L+2,L+3);
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();return add(p,geo,m,0,0,0,ud)}
function Chair(p,x,z,ry){const g=grp(p,x,0,z,ry);g.userData.prop=true;blob(g,.95,.95);
  const blk=M(0x0f0f11,{roughness:.4}),mat=M(0x121214,{roughness:.55}),fab=M(0x0b0b0c,{roughness:.98}),say={say:'Back to work.'};
  /* base: five tapered legs that dip slightly, twin-wheel casters, hub and column */
  cyl(g,.05,.058,.07,blk,0,.105,0,24);
  for(let i=0;i<5;i++){const a=i*PI*2/5+PI/5,sx=Math.sin(a),sz=Math.cos(a),e=.33;
    tube(g,[[sx*.04,.1,sz*.04],[sx*.16,.09,sz*.16],[sx*e,.075,sz*e]],.017,blk);ball(g,.018,blk,sx*e,.072,sz*e);
    const c=grp(g,sx*(e+.012),0,sz*(e+.012),a+PI/2);rbox(c,.034,.03,.055,.01,blk,0,.06,0);
    for(const s of[-1,1]){const wh=cyl(c,.035,.035,.018,blk,s*.013,.035,0,22);wh.rotation.z=PI/2}}
  cyl(g,.026,.026,.2,M(0x2c2c30,{roughness:.3,metalness:.5}),0,.235,0,18);cyl(g,.034,.03,.1,blk,0,.17,0,18);
  /* seat shell, mechanism, tension knob */
  rbox(g,.24,.06,.26,.025,mat,0,.385,-.01);rbox(g,.46,.03,.44,.06,mat,0,.415,0);
  const kn=add(g,new T.TorusGeometry(.032,.01,10,24),blk,.235,.385,.07);kn.rotation.y=PI/2;rod(g,[.235,.385,.04],[.235,.385,.1],.007,blk);rod(g,[.235,.355,.07],[.235,.415,.07],.007,blk);rod(g,[.12,.385,.07],[.235,.385,.07],.008,blk);
  /* seat cushion: thick, rounded, black fabric */
  rbox(g,.47,.065,.45,.09,fab,0,.448,.005,{seat:true,say:'Back to work.'},'y');
  /* back surface: tapered, cupped, gentle lumbar S-curve; lattice fans down into the seat */
  const P=(u,v)=>{const hw=.19+.08*Math.pow(v,1.3)+.07*Math.pow(1-v,4);return[u*hw,.47+v*.6-.035*(1-u*u)*Math.pow(v,6),-.215-.1*v+.025*Math.sin(v*PI)+u*u*(.04+.03*v+.1*Math.pow(1-v,3))]};
  const N=24,M2=20,pos=[],uv=[],idx=[];for(let j=0;j<=M2;j++)for(let i=0;i<=N;i++){const u=i/N*2-1,v=j/M2,q=P(u,v);pos.push(...q);uv.push(i/N,v)}
  for(let j=0;j<M2;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;idx.push(a,c,b,b,c,d)}
  const bg=new T.BufferGeometry();bg.setAttribute('position',new T.Float32BufferAttribute(pos,3));bg.setAttribute('uv',new T.Float32BufferAttribute(uv,2));bg.setIndex(idx);bg.computeVertexNormals();
  const lt=saylTex(),bm=new T.MeshStandardMaterial({color:0x0f0f11,roughness:.5,alphaMap:lt,alphaTest:.5,side:T.DoubleSide}),back=add(g,bg,bm,0,0,0,say);
  back.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,alphaMap:lt,alphaTest:.5});
  /* edge band around the sides and top, slightly behind the lattice */
  const edge=(f)=>{const a=[];for(let k=0;k<=16;k++){const q=f(k/16);a.push([q[0],q[1],q[2]-.006])}return a};
  for(const s of[-1,1])tube(g,edge(v=>P(s,v*.97+.03)),.008,blk);tube(g,edge(u=>P(u*2-1,1)),.012,blk);
  /* bottom band wraps the seat back */
  tube(g,[[-.2,.47,-.12],[-.17,.47,-.2],[-.08,.47,-.225],[0,.47,-.23],[.08,.47,-.225],[.17,.47,-.2],[.2,.47,-.12]],.016,mat);
  /* Y frame: two flat arms from the top corners curve in and meet, one thick stem runs down into the seat shell */
  const off=(q,d)=>[q[0],q[1],q[2]-d],J=off(P(0,.4),.05);
  for(const s of[-1,1]){ribbon(g,[off(P(s*.98,.99),.03),off(P(s*.78,.8),.05),off(P(s*.42,.58),.055),J],t=>.05-.012*t,.022,blk,say);
    const cap=ball(g,.036,blk,...off(P(s*1.0,1.0),.02));cap.scale.set(1.15,.85,1.1)}
  ribbon(g,[J,off(P(0,.24),.05),off(P(0,.06),.045),[0,.43,-.2],[0,.4,-.12]],t=>.055+.015*t,.026,blk,say);
  /* T arms on curved posts */
  for(const s of[-1,1]){tube(g,[[s*.12,.39,-.03],[s*.22,.4,-.04],[s*.255,.48,-.05],[s*.26,.6,-.035],[s*.258,.645,-.02]],.018,blk);
    rbox(g,.075,.026,.25,.013,mat,s*.258,.655,.0)}
  return g}
const printTex=()=>tex(256,256,(g,w,h)=>{g.fillStyle='#f4f3f0';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=7)for(let x=(y/7%2)*3.5;x<w;x+=7){const d=Math.max(0,1-Math.abs(y-150)/90)*Math.max(0,1-Math.abs(x-128)/150);if(d>.05){g.fillStyle=`rgba(96,104,116,${d*.75})`;g.beginPath();g.arc(x,y,1+d*2,0,7);g.fill()}}},[2.2,2.2]);
/* a jersey on a hanger; len is the drop from collar to hem */
function Tee(col,map,len){len=len||.555;const s=new T.Shape();s.moveTo(-.045,0);s.quadraticCurveTo(0,-.05,.045,0);s.quadraticCurveTo(.12,-.012,.19,-.05);s.lineTo(.255,-.165);s.quadraticCurveTo(.235,-.185,.205,-.19);s.lineTo(.168,-.13);s.quadraticCurveTo(.155,-len*.6,.158,-len);s.quadraticCurveTo(0,-len-.03,-.158,-len);s.quadraticCurveTo(-.155,-len*.6,-.168,-.13);s.lineTo(-.205,-.19);s.quadraticCurveTo(-.235,-.185,-.255,-.165);s.lineTo(-.19,-.05);s.quadraticCurveTo(-.12,-.012,-.045,0);
  const g=new T.ExtrudeGeometry(s,{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3,curveSegments:10});g.translate(0,0,-.015);g.rotateY(PI/2);
  return new T.Mesh(g,map?new T.MeshStandardMaterial({map,roughness:.9}):M(col,{roughness:.95}))}
/* square-section bar between two points */
function bar(p,a,b,w,m,ud){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),o=add(p,new T.CylinderGeometry(w*.7071,w*.7071,d.length(),4),m,0,0,0,ud);o.geometry.rotateY(PI/4);o.position.copy(A).add(B).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
/* riding glasses with a one-piece mirrored lens */
function Glasses(p,x,y,z){const g=grp(p,x,y,z),lm=new T.MeshStandardMaterial({color:0xe2340a,roughness:.16,metalness:.15,side:T.DoubleSide,emissive:0xc23a0c,emissiveIntensity:.45}),fm=M(0x19191b,{roughness:.5});
  add(g,new T.CylinderGeometry(.082,.079,.05,36,1,true,-.95,1.9),lm,0,0,0);const top=add(g,new T.CylinderGeometry(.084,.084,.008,36,1,true,-1,2),fm,0,.027,0);top.material.side=T.DoubleSide;
  for(const s of[-1,1])rod(g,[s*.068,.018,.047],[s*.074,.012,-.07],.0035,fm);ball(g,.007,fm,0,-.018,.08);return g}
function Helmet(p,x,y,z,straps){const g=grp(p,x,y,z),ud={outfit:'rider',say:'Ready to ride.'},A=.228,B=.17,Cc=.27,th=1.7;
  const sh=add(g,new T.SphereGeometry(1,40,24,0,PI*2,0,th),M(0xf7f6f3,{roughness:.32}),0,0,0,ud);sh.scale.set(A,B,Cc);
  const un=add(g,new T.CircleGeometry(Math.sin(th),40),M(0x1b1b1e),0,B*Math.cos(th)+.001,0,ud);un.rotation.x=PI/2;un.scale.set(A,Cc,1);
  const band=add(g,new T.TorusGeometry(Math.sin(th),.03,8,56),M(0x222225),0,B*Math.cos(th),0);band.rotation.x=PI/2;band.scale.set(A,Cc,B*.4);
  /* vents follow the shell */
  [[.62,-.5],[.5,0],[.62,.5],[1.02,-.36],[1.02,.36],[.95,PI-.4],[.95,PI+.4]].forEach(v=>{const t=v[0],ph=v[1],q=new T.Vector3(Math.sin(t)*Math.sin(ph)*A,Math.cos(t)*B,Math.sin(t)*Math.cos(ph)*Cc),n=new T.Vector3(q.x/(A*A),q.y/(B*B),q.z/(Cc*Cc)).normalize();
    const m=rbox(g,.03,.012,.105,.012,M(0x1f1f22),q.x,q.y,q.z,ud,'y');m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);m.position.addScaledVector(n,-.003)});
  if(straps)for(const s of[-1,1]){rod(g,[s*.205,-.02,.05],[s*.15,-.27,.07],.0055,M(0x2a2a2d));rod(g,[s*.205,-.02,-.08],[s*.15,-.27,.07],.0055,M(0x2a2a2d))}
  return g}
function Shades(p,y){const m=new T.MeshStandardMaterial({color:0xe2340a,roughness:.18,metalness:.15,side:T.DoubleSide,emissive:0xc23a0c,emissiveIntensity:.5});const g=grp(p,0,y,0);
  add(g,new T.CylinderGeometry(.223,.219,.078,40,1,true,-1.02,2.04),m,0,0,0,{outfit:'rider'});const fr=add(g,new T.CylinderGeometry(.225,.225,.012,40,1,true,-1.08,2.16),M(0x1c1c1f),0,.038,0);fr.material.side=T.DoubleSide;
  for(const s of[-1,1])rod(g,[s*.19,.03,.115],[s*.205,.035,-.06],.006,M(0x1c1c1f));return g}
function Cap(p,x,y,z){const g=grp(p,x,y,z),R=.212,sy=.8,sz=1.05,th=1.5,ry=R*sy*Math.cos(th),rr=R*Math.sin(th),
    gm=new T.MeshStandardMaterial({map:capTex(th),roughness:.97}),bm=new T.MeshStandardMaterial({map:denimTex(),roughness:.97}),dk=M(0x24395a,{roughness:.97});
  /* crown: one six-panel piece of denim, seams and logo are in its fabric */
  const c=add(g,new T.SphereGeometry(R,64,32,0,PI*2,0,th),gm,0,0,0);c.scale.set(1,sy,sz);ball(g,.016,dk,0,R*sy+.001,0).scale.set(1,.55,1);
  /* curved brim that follows the front of the crown */
  const bs=new T.Shape(),a0=1.0,ex=rr*Math.sin(a0),ez=rr*sz*Math.cos(a0),fz=rr*sz+.135;for(let i=0;i<=20;i++){const a=-a0+i/20*2*a0,px=rr*Math.sin(a),py=rr*sz*Math.cos(a);i?bs.lineTo(px,py):bs.moveTo(px,py)}
  bs.quadraticCurveTo(ex+.035,fz-.005,0,fz);bs.quadraticCurveTo(-ex-.035,fz-.005,-ex,ez);
  const bg=new T.ExtrudeGeometry(bs,{depth:.008,bevelEnabled:true,bevelSize:.004,bevelThickness:.004,bevelSegments:3,curveSegments:24});bg.rotateX(PI/2);
  const pa=bg.attributes.position;for(let i=0;i<pa.count;i++){const X=pa.getX(i),Z=pa.getZ(i),zin=Math.sqrt(Math.max(0,rr*rr-X*X))*sz,t=Math.min(1,Math.max(0,(Z-zin)/(fz-rr*sz)));pa.setY(i,pa.getY(i)-1.1*X*X*t-.022*t*t)}bg.computeVertexNormals();
  const br=add(g,bg,bm,0,ry+.006,0);br.scale.set(.985,1,.985);return g}
/* helmet at shelf size with the glasses in front; hs scales the helmet while it is carried */
function HelmetKit(p,x,y,z){const g=grp(p,x,y,z),hl=Helmet(g,0,.0135,0),gl=Glasses(g,0,.03,.165);gl.rotation.x=-.5;hl.scale.setScalar(.6);
  g.userData.size=k=>{hl.scale.setScalar(k);hl.position.y=.0225*k;gl.position.z=.165+(k-.6)*.32;gl.position.y=.03+(k-.6)*.02};return g}
function Rack(p,x,z,ry){const g=grp(p,x,0,z,ry),wh=M(0xf7f6f2,{roughness:.55}),teak=M(0xb07d4b,{roughness:.6}),W2=.4,H=1.74;blob(g,1.3,1);
  /* two white frames hinged at the top, splayed at the floor */
  for(const sz of[-1,1]){for(const sx of[-1,1])bar(g,[sx*W2,H,sz*.022],[sx*(W2+.012),0,sz*.25],.03,wh);bar(g,[-W2-.014,H,sz*.022],[W2+.014,H,sz*.022],.03,wh,{say:'Top shelf.'});
    bar(g,[-W2-.008,.215,sz*.218],[W2+.008,.215,sz*.218],.022,wh)}
  for(const sx of[-.26,.26])rbox(g,.05,.008,.07,.003,M(0xb9bcc0,{roughness:.4,metalness:.5}),sx,H+.017,0,null,'y');
  /* round wooden rail carried by a short cross-bar on each side */
  for(const sx of[-1,1])bar(g,[sx*(W2+.002),1.49,-.056],[sx*(W2+.002),1.49,.056],.024,wh);const rail=cyl(g,.0165,.0165,2*W2,M(0xd8b98c,{roughness:.6}),0,1.49,0,20);rail.rotation.z=PI/2;
  /* teak tray with a raised rim */
  rbox(g,2*W2-.02,.016,.42,.012,teak,0,.236,0,{say:'Not a seat.'},'y');for(const sz of[-1,1])rbox(g,2*W2-.02,.052,.014,.006,teak,0,.262,sz*.203);for(const sx of[-1,1])rbox(g,.014,.052,.42,.006,teak,sx*(W2-.017),.262,0);
  /* what hangs on it, left to right as in the photo */
  const hang=[[0x121214,.56],[0x451623,.68],[null,0],[0x151517,.76],['print',.6],[0xefe8da,.58],[0x7a231d,.6],['pastel',.5]];
  hang.forEach((q,i)=>{const h=grp(g,-.31+i*.088,1.49,0,(rnd()-.5)*.16);const hk=add(h,new T.TorusGeometry(.021,.004,8,24,PI*1.45),chrome(),0,-.003,0);hk.rotation.z=-.35;rod(h,[0,-.024,0],[0,-.058,0],.004,chrome());
    tube(h,[[0,-.105,-.205],[0,-.08,-.11],[0,-.06,0],[0,-.08,.11],[0,-.105,.205]],.011,M(0xd9b98a,{roughness:.6}));rod(h,[0,-.105,-.2],[0,-.105,.2],.007,M(0xd9b98a,{roughness:.6}));
    if(!q[1])return;const tee=q[0]==='pastel'?Tee(0,jerseyTex(),q[1]):q[0]==='print'?Tee(0,printTex(),q[1]):Tee(q[0],null,q[1]);tee.position.y=-.068;tee.castShadow=true;tee.userData={outfit:'rider',say:'Kit check.'};h.add(tee)});
  return g}
function Bike(p,x,z,ry,lean){const o=grp(p,x,0,z,ry),g=new T.Group();o.add(g);g.rotation.x=lean||0;blob(o,2.1,.7);
  const fr=M(0x2e2f33,{roughness:.62,metalness:.12}),red=M(0xc3111d,{roughness:.32,metalness:.18}),tyre=M(0x111112,{roughness:.95}),carbon=M(0x18181a,{roughness:.55,metalness:.12}),steel=M(0xc9ccd1,{roughness:.28,metalness:.85}),spk=M(0x1c1c1e,{roughness:.5,metalness:.4}),ud={outfit:'rider',say:'Ride later?'},WR=.345;
  /* wheels: slim black tyre, deep matte carbon rim, 24 black spokes, silver disc */
  for(const wx of[-.5,.5]){const w=grp(g,wx,WR,0);add(w,new T.TorusGeometry(.331,.0135,12,72),tyre,0,0,0,ud);
    const rim=add(w,new T.TorusGeometry(.294,.03,12,72),carbon,0,0,0,ud);rim.scale.z=.4;
    const hub=cyl(w,.015,.015,.11,carbon,0,0,0,16);hub.rotation.x=PI/2;for(const s of[-1,1]){const f=cyl(w,.024,.024,.006,carbon,0,0,s*.034,20);f.rotation.x=PI/2}
    for(let i=0;i<24;i++){const a=i*PI/12,b=a+(i%2?.45:-.45),sz=i%2?.034:-.034;rod(w,[Math.cos(b)*.022,Math.sin(b)*.022,sz],[Math.cos(a)*.265,Math.sin(a)*.265,0],.0015,spk)}
    const disc=cyl(w,.078,.078,.003,steel,0,0,-.05,36);disc.rotation.x=PI/2;const dc=cyl(w,.03,.03,.006,carbon,0,0,-.05,20);dc.rotation.x=PI/2}
  const B=[-.07,.3,0],S=[-.2,.8,0],H=[.33,.82,0],Hb=[.365,.66,0];
  rod(g,B,Hb,.03,fr,ud);rod(g,[-.19,.77,0],[.335,.8,0],.021,fr,ud);rod(g,H,Hb,.027,fr,ud);rod(g,B,[-.155,.62,0],.023,fr,ud);rod(g,[-.155,.62,0],S,.022,fr,ud);
  for(const s of[-1,1]){rod(g,[-.5,WR,s*.058],[-.07,.3,s*.03],.012,fr);rod(g,[-.5,WR,s*.058],[-.165,.6,s*.022],.009,fr);rod(g,[.365,.66,s*.035],[.5,WR,s*.058],.014,fr)}
  ball(g,.036,fr,-.07,.3,0);
  /* red accents: a stripe along the top tube and the fork blades */
  for(const s of[-1,1]){rod(g,[-.02,.776,s*.017],[.31,.792,s*.017],.0065,red);const a=[.365+.135*.12,.66-.315*.12,s*(.035+.023*.12)],b=[.365+.135*.78,.66-.315*.78,s*(.035+.023*.78)];a[2]+=s*.011;b[2]+=s*.011;rod(g,a,b,.007,red)}
  /* world-champion bands under the head tube logo */
  ['#2b6cc4','#d4202a','#111111','#f2c200','#1a9a4a'].forEach((c,i)=>{const t0=.18+i*.035,t1=t0+.03,ax=[H[0]+(Hb[0]-H[0])*t0,H[1]+(Hb[1]-H[1])*t0,0],bx=[H[0]+(Hb[0]-H[0])*t1,H[1]+(Hb[1]-H[1])*t1,0];rod(g,ax,bx,.0285,M(parseInt(c.slice(1),16),{roughness:.4}))});
  const clover=add(g,new T.CircleGeometry(.016,20),M(0xf4f4f2,{roughness:.4}),.345,.77,.0);clover.rotation.y=PI/2;clover.position.x+=.028;clover.castShadow=false;
  /* seatpost, saddle with a white logo, saddle bag */
  rod(g,S,[-.226,.915,0],.014,carbon);rbox(g,.05,.022,.04,.008,carbon,-.228,.925,0);
  for(const s of[-1,1])rod(g,[-.31,.938,s*.02],[-.14,.94,s*.018],.0035,steel);
  const sh=new T.Shape();sh.moveTo(.15,.012);sh.quadraticCurveTo(.06,.02,.0,.034);sh.quadraticCurveTo(-.07,.07,-.115,.068);sh.quadraticCurveTo(-.14,.06,-.14,.03);sh.lineTo(-.14,-.03);sh.quadraticCurveTo(-.14,-.06,-.115,-.068);sh.quadraticCurveTo(-.07,-.07,0,-.034);sh.quadraticCurveTo(.06,-.02,.15,-.012);sh.quadraticCurveTo(.158,0,.15,.012);
  const sg=new T.ExtrudeGeometry(sh,{depth:.012,bevelEnabled:true,bevelSize:.007,bevelThickness:.007,bevelSegments:3,curveSegments:14});sg.rotateX(PI/2);const sp=sg.attributes.position;for(let i=0;i<sp.count;i++){const X=sp.getX(i);sp.setY(i,sp.getY(i)+.5*X*X*(X>0?1:.7)-2.2*sp.getZ(i)*sp.getZ(i))}sg.computeVertexNormals();
  add(g,sg,M(BIKE.saddle,{roughness:.55}),-.225,.962,0,ud);const sl=add(g,new T.PlaneGeometry(.075,.022),new T.MeshBasicMaterial({map:decalTex('#f4f4f2','800 54px'),transparent:true,depthWrite:false}),-.29,.985,0);sl.rotation.x=-PI/2;sl.castShadow=false;
  rbox(g,.11,.06,.07,.02,M(0x151516,{roughness:.8}),-.27,.895,0);
  /* cockpit: compact drop bar, black tape, hoods */
  rod(g,[.33,.82,0],[.335,.855,0],.018,carbon);rod(g,[.335,.86,0],[.445,.868,0],.016,carbon);
  for(const s of[-1,1]){tube(g,[[.445,.868,0],[.445,.868,s*.17],[.46,.868,s*.2],[.525,.866,s*.205],[.56,.83,s*.205],[.55,.76,s*.205],[.495,.735,s*.205]],.012,M(BIKE.tape,{roughness:.9}));rbox(g,.036,.078,.03,.012,carbon,.54,.9,s*.205)}
  /* drivetrain */
  const ring=cyl(g,.098,.098,.006,carbon,-.07,.3,.052,40);ring.rotation.x=PI/2;rod(g,[-.07,.3,.062],[.07,.22,.062],.009,carbon);rod(g,[-.07,.3,-.062],[-.21,.38,-.062],.009,carbon);rbox(g,.07,.014,.06,.006,carbon,.07,.22,.1);rbox(g,.07,.014,.06,.006,carbon,-.21,.38,-.1);
  const cog=cyl(g,.052,.03,.03,steel,-.5,WR,.042,24);cog.rotation.x=PI/2;rbox(g,.03,.09,.02,.008,carbon,-.485,.275,.056);
  rod(g,[-.07,.398,.052],[-.5,.395,.05],.004,M(0x2a2a2d));rod(g,[-.07,.202,.052],[-.48,.235,.052],.004,M(0x2a2a2d));
  /* logos: big tonal COLNAGO on the down tube, small white one on the fork */
  const ang=Math.atan2(.36,.435),dl=decalTex('#55575d','900 56px');for(const s of[-1,1]){const d=add(g,new T.PlaneGeometry(.34,.046),new T.MeshBasicMaterial({map:dl,transparent:true,depthWrite:false}),.15,.48,s*.0315);d.rotation.z=ang;if(s<0){d.rotation.y=PI;d.rotation.z=-ang}d.castShadow=false}
  const fa=Math.atan2(WR-.66,.5-.365),fl=decalTex('#eeeeee','800 50px');for(const s of[-1,1]){const d=add(g,new T.PlaneGeometry(.13,.017),new T.MeshBasicMaterial({map:fl,transparent:true,depthWrite:false}),.365+.135*.55,.66-.315*.55,s*(.035+.023*.55+.0145));d.rotation.z=fa;if(s<0){d.rotation.y=PI;d.rotation.z=-fa}d.castShadow=false}
  const bt=cyl(g,.03,.03,.15,M(0x1a1a1c,{roughness:.5}),-.125,.5,0,18);bt.rotation.z=.26;
  /* rear-axle display stand */
  o.userData.stand=()=>{const sm=M(0x202022,{roughness:.5,metalness:.4});for(const s of[-1,1]){rod(o,[-.5,WR,s*.085],[-.74,.014,s*.2],.011,sm);rod(o,[-.5,WR,s*.085],[-.27,.014,s*.2],.011,sm);cyl(o,.02,.02,.03,sm,-.5,WR,s*.078,14).rotation.x=PI/2;for(const fx of[-.74,-.27])ball(o,.015,sm,fx,.014,s*.2)}
    for(const fx of[-.74,-.27])rod(o,[fx,.014,-.2],[fx,.014,.2],.011,sm);return o};return o}
function Sofa(p,x,z,ry,cool){const g=grp(p,x,0,z,ry),f=M(C.beige,{roughness:1}),f2=M(0xe4d8c6,{roughness:1}),seam=M(0xcbbda6,{roughness:1});g.userData.prop=true;g.userData.sofa=true;blob(g,2.2,1.3);
  /* upholstered body: soft radii everywhere, a rounded top to the backrest, channel seams on the back so it reads as fabric from behind */
  rbox(g,1.7,.22,.86,.1,f,0,.29,0);rbox(g,1.7,.68,.22,.1,f,0,.52,-.32);
  for(const s of[-1,1])rbox(g,.2,.34,.86,.1,f,s*.75,.47,0);
  for(const sx of[-.42,0,.42])rbox(g,.012,.34,.004,.002,seam,sx,.6,-.432);
  for(const s of[-1,1])rbox(g,.63,.13,.6,.06,f2,s*.325,.45,.08,{seat:true,say:'Five minutes.'},'y');
  const pw=rbox(g,.36,.34,.12,.06,M(cool?0x8a8f95:C.terra,{roughness:1}),-.42,.68,-.17);pw.rotation.set(-.25,.2,.1);const p2=rbox(g,.34,.32,.12,.06,M(cool?0x8fcde6:C.sage,{roughness:1}),.44,.67,-.17);p2.rotation.set(-.25,-.15,-.08);
  /* slim tapered oak legs */
  for(const sx of[-1,1])for(const sz of[-1,1]){const l=cyl(g,.022,.014,.19,M(C.oakD),sx*.72,.095,sz*.32,14);l.rotation.set(sz*.08,0,-sx*.08)}return g}
function grilleTex(){return tex(256,256,(g,w,h)=>{g.fillStyle='#8d9096';g.fillRect(0,0,w,h);g.fillStyle='#3a3c40';for(let r=0;r<32;r++)for(let c=0;c<32;c++){g.beginPath();g.arc(c*8+(r%2)*4+2,r*8+4,2.1,0,7);g.fill()}},[3,1])}

/* rug drafts: a soft oat wool round, an oat flatweave with the site's cyan bands, a jute weave with a linen border */
const oatTex=()=>tex(768,768,(g,w,h)=>{g.fillStyle='#ece5d8';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const x=rnd()*w,y=rnd()*h,l=rnd();g.fillStyle=`rgba(${l>.5?255:150},${l>.5?252:136},${l>.5?246:116},${.05+rnd()*.08})`;g.beginPath();g.arc(x,y,1.2+rnd()*1.6,0,7);g.fill()}
  g.strokeStyle='rgba(170,152,126,.28)';g.lineWidth=6;g.beginPath();g.arc(w/2,h/2,w/2-34,0,7);g.stroke();g.lineWidth=2;g.beginPath();g.arc(w/2,h/2,w/2-52,0,7);g.stroke()});
const sageTex=()=>tex(608,960,(g,w,h)=>{g.fillStyle='#ebe6da';g.fillRect(0,0,w,h);for(let y=0;y<h;y+=3){g.fillStyle=`rgba(120,108,90,${.03+rnd()*.05})`;g.fillRect(0,y,w,1.5)}
  const band=(y,hh,c)=>{g.fillStyle=c;for(let x=0;x<w;x+=4)g.fillRect(x,y+(x%8?0:1),4,hh)};
  for(const s of[1,-1]){const b=s>0?70:h-70;band(b-s*0,10*s,'#0095cc');band(b+s*26,4*s,'#5d6670');band(b+s*44,22*s,'#a6d8ea');band(b+s*80,4*s,'#5d6670')}
  for(let y=230;y<h-230;y+=100){g.fillStyle='rgba(0,149,204,.35)';g.fillRect(40,y,w-80,3)}
  g.strokeStyle='rgba(225,218,204,1)';g.lineWidth=3;for(let x=6;x<w;x+=10){g.beginPath();g.moveTo(x,0);g.lineTo(x+rnd()*3-1.5,18);g.stroke();g.beginPath();g.moveTo(x,h);g.lineTo(x+rnd()*3-1.5,h-18);g.stroke()}});
const juteTex=()=>tex(960,640,(g,w,h)=>{const m=46;g.fillStyle='#e8e1d3';g.fillRect(0,0,w,h);g.fillStyle='#c4a271';g.fillRect(m,m,w-2*m,h-2*m);
  for(let y=m;y<h-m;y+=10)for(let x=m;x<w-m;x+=20){const o=((y-m)/10%2)*10;g.fillStyle=`rgba(${(y/10)%2?150:226},${(y/10)%2?116:196},${(y/10)%2?72:150},${.28+rnd()*.18})`;rr(g,x+o,y+1,16,8,4)}
  for(let i=0;i<5000;i++){g.fillStyle=`rgba(232,226,214,${.08+rnd()*.12})`;g.fillRect(rnd()*m,rnd()*h,2,1);g.fillRect(w-rnd()*m,rnd()*h,2,1);g.fillRect(rnd()*w,rnd()*m,1,2);g.fillRect(rnd()*w,h-rnd()*m,1,2)}});
const oatRectTex=()=>texG(640,960,function*(g,w,h){g.fillStyle='#ece5d8';g.fillRect(0,0,w,h);for(let i=0;i<30000;i++){if(i%700===699)yield;const l=rnd();g.fillStyle=`rgba(${l>.5?255:150},${l>.5?252:136},${l>.5?246:116},${.05+rnd()*.08})`;g.beginPath();g.arc(rnd()*w,rnd()*h,1.2+rnd()*1.6,0,7);g.fill()}
  g.strokeStyle='rgba(170,152,126,.26)';g.lineWidth=5;rr(g,40,40,w-80,h-80,60,true)});
const shagTex=()=>tex(640,960,(g,w,h)=>{g.fillStyle='#e9e1d2';g.fillRect(0,0,w,h);for(let i=0;i<16000;i++){const x=rnd()*w,y=rnd()*h,a=rnd()*7,l=5+rnd()*9,s=rnd();g.strokeStyle=s>.55?`rgba(255,253,248,${.35+rnd()*.3})`:`rgba(160,142,116,${.12+rnd()*.14})`;g.lineWidth=2+rnd()*2;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}});
function RugSoft(p,x,z,w,d,map,th,cr,edge){const ms=new T.MeshStandardMaterial({map,roughness:1}),me=new T.MeshStandardMaterial({color:edge,roughness:1});const m=add(p,rgeo(w,d,th,cr),[ms,me],x,th/2+.001,z);m.geometry.rotateX(PI/2);m.castShadow=false;m.userData.say='';const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/w+.5,uv.getY(i)/d+.5);return m}
/* reference rugs: a big tonal taupe low-pile with a soft sheen, and an ivory rug with tone-on-tone carved waves */
const taupeTex=()=>tex(1024,896,(g,w,h)=>{g.fillStyle='#c2b49e';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){const y=rnd()*h,l=80+rnd()*400,x=rnd()*w;g.fillStyle=rnd()>.5?`rgba(232,224,210,${.05+rnd()*.08})`:`rgba(120,108,92,${.04+rnd()*.07})`;g.fillRect(x,y,l,1+rnd()*3)}
  for(let i=0;i<22000;i++){g.fillStyle=`rgba(${rnd()>.5?225:140},${rnd()>.5?215:126},${rnd()>.5?200:108},${.05+rnd()*.06})`;g.fillRect(rnd()*w,rnd()*h,2,1)}
  g.strokeStyle='rgba(118,106,90,.35)';g.lineWidth=8;g.strokeRect(4,4,w-8,h-8)});
function waveDraw(g,w,h,base,line,hi){g.fillStyle=base;g.fillRect(0,0,w,h);const N=11;for(let k=0;k<N;k++){const off=k*(h/(N-1))-h*.1,amp=26+((k*37)%30),ph=k*.7;
  const path=dy=>{g.beginPath();for(let x=-10;x<=w+10;x+=8){const y=off+dy+Math.sin(x/150+ph)*amp+Math.sin(x/61+ph*2)*amp*.3;x<0?g.moveTo(x,y):g.lineTo(x,y)}g.stroke()};
  g.lineWidth=9;g.strokeStyle=line;path(0);g.lineWidth=4;g.strokeStyle=hi;path(-6)}}
const ivoryTex=()=>tex(1024,896,(g,w,h)=>{waveDraw(g,w,h,'#eeeae2','rgba(196,186,170,.55)','rgba(255,255,255,.7)');for(let i=0;i<18000;i++){g.fillStyle=`rgba(${rnd()>.5?255:170},${rnd()>.5?255:160},${rnd()>.5?250:146},${.05+rnd()*.06})`;g.fillRect(rnd()*w,rnd()*h,2,2)}});
const ivoryBump=()=>tex(1024,896,(g,w,h)=>waveDraw(g,w,h,'#ffffff','#202020','#ffffff'));
function RugBig(p,x,z,w,d,map,bump,edge){const ms=new T.MeshStandardMaterial({map,roughness:.95});if(bump){ms.bumpMap=bump;ms.bumpScale=.012}const m=add(p,rgeo(w,d,.022,.03),[ms,new T.MeshStandardMaterial({color:edge,roughness:1})],x,.012,z);m.geometry.rotateX(PI/2);m.castShadow=false;m.userData.say='';const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/w+.5,uv.getY(i)/d+.5);return m}
function RugRect(p,x,z,w,d,map){const m=add(p,rgeo(w,d,.014,.02),new T.MeshStandardMaterial({map,roughness:1}),x,.008,z);m.geometry.rotateX(PI/2);m.castShadow=false;m.userData.say='';const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/w+.5,uv.getY(i)/d+.5);return m}
function RugRound(p,x,z,r){const m=add(p,new T.CylinderGeometry(r,r,.016,72),[new T.MeshStandardMaterial({color:0xd9d0c0,roughness:1}),new T.MeshStandardMaterial({map:oatTex(),roughness:1}),new T.MeshStandardMaterial({color:0xd9d0c0})],x,.008,z);m.castShadow=false;m.userData.say='';return m}
function*RugStyle(p,kind){if(kind==='none')return null;if(kind==='round')return RugRound(p,1.42,.8,1.05);if(kind==='sage')return RugRect(p,1.5,.8,1.7,2.4,sageTex());/* rectangles slide under the sofa (front edge at x 2.37) by about 0.4 and stop short of the side table */if(kind==='oatrect')return RugSoft(p,1.92,.8,1.7,1.9,yield*oatRectTex(),.018,.09,0xd9d0c0);if(kind==='shag')return RugSoft(p,1.98,.8,1.55,1.8,shagTex(),.034,.2,0xd6ccba);if(kind==='taupe')return RugBig(p,1.45,.8,2.6,2.2,taupeTex(),null,0xa89c8a);if(kind==='carved')return RugBig(p,1.45,.8,2.6,2.2,ivoryTex(),ivoryBump(),0xdcd5c8);if(kind==='jute')return RugRect(p,.35,.55,2.6,1.7,juteTex());return Rug(p,.3,.55,3,1.9)}
/* soft knitted pouf in the sofa's sage cushion colour */
function knitTex(){return tex(256,128,(g,w,h)=>{g.fillStyle='#93a78d';g.fillRect(0,0,w,h);for(let c=0;c<32;c++)for(let r=0;r<16;r++){const x=c*8,y=r*8;g.fillStyle=`rgba(255,255,255,${.1+rnd()*.06})`;g.beginPath();g.ellipse(x+2,y+4,2,3.6,.5,0,7);g.fill();g.fillStyle=`rgba(40,60,40,${.1+rnd()*.06})`;g.beginPath();g.ellipse(x+6,y+4,2,3.6,-.5,0,7);g.fill()}},[6,2])}
function Pouf(p,x,z){const g=grp(p,x,.018,z);blob(g,.7,.7);const R=.25,H=.36,rt=.09,m=new T.MeshStandardMaterial({map:knitTex(),roughness:1,side:T.DoubleSide}),pts=[new T.Vector2(.001,0),new T.Vector2(R-.03,0)];
  for(let k=0;k<=4;k++){const a=-PI/2+k/4*PI/2;pts.push(new T.Vector2(R-.03+Math.cos(a)*.03,.03+Math.sin(a)*.03))}for(let k=1;k<=6;k++){const t=k/6;pts.push(new T.Vector2(R+Math.sin(t*PI)*.012,.03+t*(H-rt-.03)))}
  for(let k=1;k<=8;k++){const a=k/8*PI/2;pts.push(new T.Vector2(R-rt+Math.cos(a)*rt,H-rt+Math.sin(a)*rt))}pts.push(new T.Vector2(.001,H));
  add(g,new T.LatheGeometry(pts,40),m,0,0,0,{say:'Feet up.'});const s=add(g,new T.TorusGeometry(R*.62,.01,8,40),M(0x84987e,{roughness:1}),0,H-.004,0);s.rotation.x=PI/2;s.castShadow=false;return g}
function SideTable(p,x,z){const g=grp(p,x,0,z),H=.5,oak=M(C.oakD,{roughness:.7});blob(g,.75,.75);
  const top=cyl(g,.25,.25,.032,wood(),0,H-.016,0,48,{say:'Coffee goes here.'});cyl(g,.252,.248,.006,oak,0,H-.034,0,48);
  for(let i=0;i<3;i++){const a=i*PI*2/3+.5;rod(g,[Math.sin(a)*.15,H-.04,Math.cos(a)*.15],[Math.sin(a)*.22,0,Math.cos(a)*.22],.016,oak)}
  for(let i=0;i<3;i++){const a=i*PI*2/3+.5,b=a+PI*2/3;rod(g,[Math.sin(a)*.19,.16,Math.cos(a)*.19],[Math.sin(b)*.19,.16,Math.cos(b)*.19],.008,oak)}
  /* Bose-style 360 speaker: aluminium grille, dark rubber base and top, fabric loop */
  const s=grp(g,.03,H,-.02,.6),dk=M(0x2b2c30,{roughness:.55}),R=.06;
  cyl(s,R,R*1.02,.022,dk,0,.011,0,40);
  cyl(s,R*.985,R*.985,.15,new T.MeshStandardMaterial({map:grilleTex(),roughness:.45,metalness:.35}),0,.097,0,48);
  cyl(s,R,R*.99,.026,dk,0,.185,0,40);cyl(s,R*.86,R*.86,.004,M(0x222326,{roughness:.4}),0,.199,0,40);
  for(let i=0;i<3;i++){const a=i*.7-.7;cyl(s,.008,.008,.003,M(0x5c5e63,{roughness:.5}),Math.sin(a)*.034,.2015,Math.cos(a)*.034,16)}
  ball(s,.004,new T.MeshBasicMaterial({color:0xffffff}),0,.2,-.03);
  tube(s,[[-.035,.198,0],[-.03,.235,0],[0,.252,0],[.03,.235,0],[.035,.198,0]],.006,M(0x2b2c30,{roughness:.9}));
  const lg=add(s,new T.PlaneGeometry(.06,.0075),new T.MeshBasicMaterial({map:decalTex('#e9e9ea','900 52px','BOSE'),transparent:true,depthWrite:false}),0,.183,R+.001);lg.castShadow=false;
  g.userData.speaker=s;return g}
function FloorLamp(p,x,z){const g=grp(p,x,0,z);blob(g,.7,.7);for(let i=0;i<3;i++){const a=i*PI*2/3+.3;rod(g,[Math.sin(a)*.22,0,Math.cos(a)*.22],[Math.sin(a)*.02,1.28,Math.cos(a)*.02],.014,M(C.oakD))}
  const sh=add(g,new T.SphereGeometry(.19,28,20),new T.MeshStandardMaterial({color:0xfbf8f0,roughness:.9,emissive:0xffe2b0,emissiveIntensity:.12}),0,1.43,0);
  const pl=new T.PointLight(0xffd9a0,0,5,1.5);pl.position.set(0,1.43,0);g.add(pl);g.userData={light:pl,shade:sh};return g}
function Plant(p,x,z,s){const g=grp(p,x,0,z);g.scale.setScalar(s||1);blob(g,.8,.8);const pot=add(g,new T.LatheGeometry([[.001,0],[.13,0],[.17,.3],[.16,.32],[.001,.32]].map(q=>new T.Vector2(q[0],q[1])),28),M(C.white,{roughness:.6}),0,0,0,{say:'Touching grass.'});
  for(let i=0;i<7;i++){const a=i*.9,h=.55+rnd()*.5,rr2=.08+rnd()*.16;rod(g,[0,.3,0],[Math.sin(a)*rr2,h,Math.cos(a)*rr2],.008,M(C.leaf));const lf=ball(g,.13,M(i%2?C.leaf:C.sage,{roughness:.7}),Math.sin(a)*(rr2+.05),h+.04,Math.cos(a)*(rr2+.05),{say:'Touching grass.'});lf.scale.set(1,.18,.62);lf.rotation.set(rnd()*.6-.3,a,.5)}return g}
function Rug(p,x,z,w,d,ry){const m=add(p,rgeo(w,d,.014,.02),new T.MeshStandardMaterial({map:rugTex(),roughness:1}),x,.008,z);m.geometry.rotateX(PI/2);m.rotation.y=ry||0;m.castShadow=false;m.userData.say='';const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/w+.5,uv.getY(i)/d+.5);return m}
function Window(p,x,y,z,ry,w,h){const g=grp(p,x,y,z,ry),wh=M(C.white,{roughness:.5});w=w||1;h=h||1.25;rbox(g,w+.1,h+.1,.05,.02,wh,0,0,0);
  const gl=add(g,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:0xe4f1fb}),0,0,.027);gl.castShadow=false;g.userData.glass=gl;rbox(g,.03,h,.03,.008,wh,0,0,.03);rbox(g,w,.03,.03,.008,wh,0,.05,.03);rbox(g,w+.2,.035,.14,.012,wh,0,-h/2-.05,.06,null,'y');
  for(let i=0;i<5;i++)cyl(g,.04,.045,h+.35,new T.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.8,roughness:1}),-w/2-.12+i*.075,-.06,.09,12);return g}
let _rollT;
function Roll(p,x,y,z,ry){const top=new T.MeshStandardMaterial({map:_rollT||(_rollT=rollTex()),roughness:.7}),side=M(0x9a5a25,{roughness:.8});const m=add(p,new T.CylinderGeometry(.044,.047,.04,28),[side,top,side],x,y+.02,z,{outfit:'baker',say:'Still warm.'});m.rotation.y=ry||0;return m}
function Tray(p,x,y,z,ry){const g=grp(p,x,y,z,ry),tm=M(0x3b3b40,{roughness:.45,metalness:.5}),ud={outfit:'baker',say:'Still warm.'};rbox(g,.44,.012,.31,.03,tm,0,.006,0,ud,'y');
  for(const s of[-1,1]){rbox(g,.44,.022,.012,.005,tm,0,.016,s*.15);rbox(g,.012,.022,.31,.005,tm,s*.215,.016,0)}
  for(let i=0;i<6;i++)Roll(g,-.13+(i%3)*.13,.012,-.07+(i/3|0)*.14,i*1.3);return g}
function Kitchen(p,x,z,ry){const g=grp(p,x,0,z,ry),ud={outfit:'baker',say:'Something is in the oven.'};blob(g,2.1,1);
  rbox(g,1.7,.82,.6,.02,wood(),0,.45,0);rbox(g,1.66,.06,.54,.01,M(0x3a3a3d),0,.03,-.01);rbox(g,1.76,.04,.64,.02,M(C.white,{roughness:.45}),0,.88,0,{say:'Counter surfing.'},'y');
  const ox=-.48,blkM=M(0x1b1b1d,{roughness:.3});rbox(g,.62,.075,.02,.012,blkM,ox,.775,.305,ud);for(let i=0;i<3;i++)cyl(g,.016,.016,.012,chrome(),ox-.1+i*.1,.775,.318,14).rotation.x=PI/2;
  const cav=add(g,new T.PlaneGeometry(.58,.47),new T.MeshBasicMaterial({color:0x2a1408}),ox,.475,.302);cav.castShadow=false;const cg=add(g,new T.PlaneGeometry(.52,.4),new T.MeshBasicMaterial({color:0xffa246,transparent:true,opacity:.75}),ox,.47,.3035);cg.castShadow=false;
  for(const yy of[.36,.54])rod(g,[ox-.27,yy,.304],[ox+.27,yy,.304],.004,chrome());
  const door=grp(g,ox,.228,.312);rbox(door,.62,.5,.022,.02,blkM,0,.25,0,ud);const gl=add(door,new T.PlaneGeometry(.46,.27),new T.MeshBasicMaterial({color:0xffb25a,transparent:true,opacity:.5}),0,.24,.0116);gl.castShadow=false;gl.userData.outfit='baker';
  const hb=cyl(door,.01,.01,.5,chrome(),0,.445,.03,10);hb.rotation.z=PI/2;
  for(const dxx of[.1,.62]){rbox(g,.48,.34,.012,.012,M(C.oak),dxx,.62,.303);rbox(g,.48,.34,.012,.012,M(C.oak),dxx,.25,.303);for(const yy of[.62,.25])cyl(g,.012,.012,.012,M(C.black),dxx,yy+.11,.314,12).rotation.x=PI/2}
  const tray=Tray(g,-.45,.9,.1,0);
  const bowl=add(g,new T.LatheGeometry([[.001,0],[.07,0],[.15,.11],[.158,.13],[.14,.13],[.065,.02],[.001,.02]].map(q=>new T.Vector2(q[0],q[1])),32),M(C.white,{roughness:.4}),.31,.9,-.09,ud);bowl.material.side=T.DoubleSide;
  /* floured board with dough, right in front of where I stand */
  rbox(g,.36,.016,.22,.02,wood(),0,.908,.2,ud,'y');const fl2=cyl(g,.15,.15,.002,M(0xffffff,{roughness:1}),0,.918,.2,28,ud);fl2.scale.z=.62;fl2.castShadow=false;const dough=ball(g,.085,M(0xe6cfa2,{roughness:.9}),0,.94,.2,ud);dough.scale.set(1.3,.42,1);
  const pin=cyl(g,.024,.024,.26,M(C.oak),.5,.925,.14,18,ud);pin.rotation.set(0,.5,PI/2);for(const s of[-1,1]){const h=cyl(g,.01,.01,.07,M(C.oakD),.5+Math.cos(.5)*s*.16,.925,.14-Math.sin(.5)*s*.16,10);h.rotation.set(0,.5,PI/2)}
  cyl(g,.05,.05,.15,new T.MeshStandardMaterial({color:0xf3efe6,transparent:true,opacity:.75,roughness:.2}),.66,.975,-.14,20);cyl(g,.052,.052,.02,M(C.oak),.66,1.06,-.14,20);
  /* shelf and pendant */
  rbox(g,1.3,.03,.2,.012,wood(),.1,1.5,-.2,null,'y');[[-.35,C.white],[-.18,C.terra],[0,C.sage]].forEach(q=>cyl(g,.045,.04,.12,M(q[1],{roughness:.6}),.1+q[0],1.575,-.2,20));
  const sp=cyl(g,.05,.04,.07,M(C.white),.55,1.55,-.2,18);[[0,.1,0],[.04,.08,.02],[-.04,.09,-.01]].forEach(b=>ball(g,.05,M(C.leaf),.55+b[0],1.55+b[1],-.2+b[2]));
  rod(g,[-.48,2.42,.1],[-.48,1.95,.1],.004,M(C.black));const dome=add(g,new T.SphereGeometry(.17,28,14,0,PI*2,0,PI/2),new T.MeshStandardMaterial({color:C.white,roughness:.6,side:T.DoubleSide}),-.48,1.8,.1);
  const pb=add(g,new T.SphereGeometry(.04,12,10),new T.MeshBasicMaterial({color:0xf3f0e8}),-.48,1.82,.1);pb.castShadow=false;const pl=new T.PointLight(0xffd9a0,0,4.5,1.5);pl.position.set(-.48,1.72,.1);g.add(pl);g.userData={light:pl,bulb:pb,glow:gl,door,tray,dough};return g}
function PhotoWall(p,x,z,ry){const g=grp(p,x,0,z,ry),L=new T.TextureLoader();blob(g,1.6,.8,0,.1);
  [['img/a5.jpg',-.43,1.8,.36,.46],['img/a2.jpg',0,1.8,.36,.46],['img/p3.jpg',.43,1.8,.36,.46]].forEach(f=>{rbox(g,f[3]+.06,f[4]+.06,.03,.008,M(C.oak),f[1],f[2],-.11);const mt=add(g,new T.PlaneGeometry(f[3]+.02,f[4]+.02),M(0xfbfaf6),f[1],f[2],-.094);mt.castShadow=false;
    const t=L.load((window.CORNERS_ASSETS||{})[f[0]]||f[0],tx=>{const ar=tx.image.width/tx.image.height,ta=(f[3]-.07)/(f[4]-.07);if(ar>ta){tx.repeat.set(ta/ar,1);tx.offset.set((1-ta/ar)/2,0)}else{tx.repeat.set(1,ar/ta);tx.offset.set(0,(1-ar/ta)/2)}});t.encoding=T.sRGBEncoding;t.anisotropy=8;const ph=add(g,new T.PlaneGeometry(f[3]-.07,f[4]-.07),new T.MeshBasicMaterial({map:t,color:0xe8e8e8}),f[1],f[2],-.093,{outfit:'photo',say:'Good light today.'});ph.castShadow=false});
  rbox(g,1.2,.36,.36,.03,wood(),0,.5,.1,{say:'Careful up here.'});for(const sx of[-1,1])for(const sz of[-1,1])cyl(g,.022,.016,.33,M(C.oakD),sx*.5,.165,.1+sz*.12,12);
  const cm=grp(g,-.25,.68,.14,.3);rbox(cm,.17,.1,.07,.016,M(C.black,{roughness:.5}),0,.05,0,{outfit:'photo',say:'Good light today.'});cyl(cm,.042,.042,.07,M(0x2a2a2d,{roughness:.35,metalness:.4}),0,.05,.06,28,{outfit:'photo'}).rotation.x=PI/2;rbox(cm,.17,.018,.07,.006,silver(),0,.105,0);
  for(let i=0;i<3;i++)rbox(g,.24-i*.02,.03,.17,.006,M([0xd9cdb8,C.char,C.terra][i]),.3,.695+i*.03,.1,null,'y').rotation.y=i*.12;return g}
function Cart(p,x,z,ry){const g=grp(p,x,0,z,ry),ud={outfit:'baker',say:'Still warm.'};blob(g,1,.8);
  for(const y of[.2,.7])rbox(g,.7,.025,.42,.03,wood(),0,y,0,y>.5?ud:null,'y');for(const sx of[-1,1])for(const sz of[-1,1]){rod(g,[sx*.32,.06,sz*.18],[sx*.32,.76,sz*.18],.012,M(C.white));ball(g,.03,M(C.black),sx*.32,.03,sz*.18)}
  Tray(g,-.1,.713,0,0).scale.setScalar(.9);
  const pin=cyl(g,.022,.022,.24,M(C.oak),.24,.735,.02,18,ud);pin.rotation.set(0,1.2,PI/2);
  const tq=grp(g,.0,.215,0);cyl(tq,.085,.08,.07,M(C.white),-.15,.035,0,24,ud);ball(tq,.1,M(C.white),-.15,.1,0,ud).scale.set(1,.65,1);cyl(g,.06,.05,.1,M(C.terra,{roughness:.6}),.18,.262,.03,20);return g}

/* ---------- avatar ---------- */
function*Avatar(){
  const g=new T.Group(),body=new T.Group();g.add(body);g.userData.av=true;
  const skin=M(C.skin,{roughness:.72}),shirt=new T.MeshStandardMaterial({color:0xb3cfe4,roughness:.95}),jersey=new T.MeshStandardMaterial({map:jerseyTex(),roughness:.8}),
    pants=M(0x1c2130,{roughness:.95}),hair=M(C.hair,{roughness:1}),hair2=M(0x2e1e14,{roughness:1}),white=M(C.white),beard=M(0x49362a,{roughness:1}),dark=M(0x16110e);
  const legs=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.088,.46,0);body.add(p);
    const k=new T.Group();k.position.set(0,-.2,0);p.add(k);const tro=add(p,new T.CylinderGeometry(.074,.08,.2,20),pants,0,-.1,0),tro2=add(k,new T.CylinderGeometry(.08,.086,.2,20),pants,0,-.1,0),kneeP=ball(k,.079,pants,0,0,0),kneeS=ball(k,.05,skin,0,0,0),sho=add(p,new T.CylinderGeometry(.076,.068,.19,20),M(0x131314,{roughness:.7}),0,-.095,0),calf=add(k,capG(.047,.17),skin,0,-.05,0),sock=add(k,new T.CylinderGeometry(.049,.047,.07,16),white,0,-.17,0);
    const shoe=new T.Group();shoe.position.set(0,-.225,.035);k.add(shoe);rbox(shoe,.1,.062,.21,.03,white,0,.012,0);const sole=rbox(shoe,.106,.02,.215,.012,M(0xc79a66),0,-.02,0),bsole=rbox(shoe,.106,.02,.215,.012,M(0x161617),0,-.02,0);
    const stripes=[];for(const sd of[-1,1])for(let i=0;i<3;i++){const st=rbox(shoe,.006,.034,.012,.002,M(0x2e5fb5),sd*.0505,.014,-.015+i*.026);st.rotation.x=.4;stripes.push(st)}
    return {p,k,tro,tro2,kneeP,kneeS,sho,calf,sock,shoe,sole,bsole,stripes}});
  function setShin(L){const P=L-Math.min(.45,Math.max(0,L-1)*.45);legs.forEach(l=>{l.tro2.scale.y=P;l.tro2.position.y=-.1*P;l.calf.scale.y=L;l.calf.position.y=-.05-(L-1)*.1;l.sock.position.y=-.17-(L-1)*.2;l.shoe.position.y=-.225-(L-1)*.2})}
  yield;
  const torsoG=new T.LatheGeometry([[.001,.44],[.165,.44],[.178,.52],[.172,.68],[.155,.8],[.115,.875],[.07,.905],[.001,.91]].map(q=>new T.Vector2(q[0],q[1])),28);
  const torso=add(body,torsoG,shirt,0,0,0);cyl(body,.06,.066,.09,skin,0,.94,0,18);
  const collar=new T.Group();body.add(collar);for(const s of[-1,1]){const c=rbox(collar,.085,.05,.014,.012,shirt,s*.052,.905,.075);c.rotation.set(-.5,s*.5,s*-.5)}
  const buttons=new T.Group();body.add(buttons);[[.5,.181],[.6,.178],[.7,.172],[.795,.158]].forEach(b=>ball(buttons,.009,M(0xd9d5cc),0,b[0],b[1]));
  const zip=rbox(body,.008,.4,.006,.002,M(0x1a1a1c),0,.67,.176);zip.rotation.x=-.03;
  const arms=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.2,.83,0);body.add(p);
    const sl=add(p,capG(.053,.13),shirt,0,-.1,0),roll=add(p,new T.TorusGeometry(.05,.016,10,20),shirt,0,-.2,0);roll.rotation.x=PI/2;
    const fore=add(p,capG(.041,.13),skin,0,-.285,0),lsl=add(p,capG(.05,.15),shirt,0,-.265,0);ball(p,.048,skin,0,-.4,0);
    if(s>0){cyl(p,.045,.045,.022,M(0x1b1b1d),0,-.335,0,18);cyl(p,.02,.02,.008,silver(),.046,-.335,0,16).rotation.z=PI/2}
    return {p,sl,roll,fore,lsl}});
  const pin=cyl(arms[1].p,.02,.02,.26,M(C.oak),0,-.41,.03,16);pin.rotation.x=PI/2;
  yield;
  /* head */
  const head=new T.Group();head.position.y=1.12;body.add(head);const sk=add(head,new T.SphereGeometry(.2,40,28),new T.MeshStandardMaterial({map:yield*faceTex(),roughness:.72}),0,0,0);sk.scale.set(.96,1.08,.98);const eyes=[];
  for(const s of[-1,1]){ball(head,.036,skin,s*.198,-.01,0).scale.set(.6,1,1);eyes.push(ball(head,.023,M(0x24170f,{roughness:.4}),s*.071,.03,.183));const hl=ball(head,.006,M(0xffffff,{roughness:.2}),s*.073+.006,.035,.2);hl.castShadow=false;
    const eb=rbox(head,.08,.024,.022,.01,M(0x1d140f,{roughness:1}),s*.074,.079,.182);eb.rotation.set(0,s*.35,s*-.14)}
  ball(head,.027,skin,0,-.012,.2).scale.set(1,1.25,1);
  
  const hairTop=new T.Group(),hairLow=new T.Group();head.add(hairTop,hairLow);seed=5;
  const hs=(grp_,r,ts,tl,ps,pl)=>{const m=add(grp_,new T.SphereGeometry(r,40,22,ps,pl,ts,tl),hair,0,0,0);m.scale.set(1,1.05,.98);return m};
  hs(hairTop,.214,0,.96,0,PI*2);hs(hairLow,.211,.9,.66,PI/2+1.02,PI*2-2.04);
  yield;
  /* short hair down the back to the nape and in front of the ears into the beard, as a real cut: visible with or without a hat */
  const beardHair=M(0x2c1f17,{roughness:1}),shell=(r,ps,pl,ts,tl)=>{const m=add(hairLow,new T.SphereGeometry(r,40,20,ps,pl,ts,tl),hair,0,0,0);m.scale.set(.97,1.06,1);return m};
  shell(.206,PI-.02,PI+.04,1.2,1.06);for(const ps of[.04,PI-.16]){const sb=shell(.2035,ps,.12,1.12,.44);sb.material=beardHair}
  /* a few soft curls along the back so the cut reads as curly hair, not a shell */
  for(let i=0;i<60;i++){const th=1.3+rnd()*.55,ph=PI+.1+rnd()*(PI-.2),r=.204;add(hairLow,new T.SphereGeometry(.012+rnd()*.008,8,6),i%3?hair:hair2,-r*Math.cos(ph)*Math.sin(th)*.97,r*Math.cos(th)*1.06,r*Math.sin(ph)*Math.sin(th))}
  /* curls over a solid base, so the hair never shows gaps */
  for(let i=0;i<200;i++){if(i%40===0)yield;const th=Math.acos(1-rnd()*.6),ph=rnd()*PI*2,front=Math.sin(ph)>.3;if(front&&th>.8)continue;const r=.21+(th<.6?.045:th<.9?.018:0);add(hairTop,new T.SphereGeometry((.036+rnd()*.03)*(th>.75?.72:1),10,8),i%3?hair:hair2,-r*Math.cos(ph)*Math.sin(th),r*Math.cos(th)*1.05+.004,r*Math.sin(ph)*Math.sin(th)*.98)}
  /* full-size curls down the sides and back when no hat is on */
  for(let i=0;i<110;i++){if(i%40===0)yield;const th=1.0+rnd()*.36,ph=PI*1.5+(rnd()-.5)*(PI*2-2.25),r=.205;if(Math.abs(Math.cos(ph))>.78&&th>1.12)continue;add(hairTop,new T.SphereGeometry(.02+rnd()*.012,10,8),i%3?hair:hair2,-r*Math.cos(ph)*Math.sin(th),r*Math.cos(th)*1.05,r*Math.sin(ph)*Math.sin(th)*.98)}
  /* small curls below any hat rim: sides and back */
  for(let i=0;i<90;i++){if(i%40===0)yield;const th=1.22+rnd()*.26,ph=PI*1.5+(rnd()-.5)*(PI*2-2.3),r=.207;add(hairLow,new T.SphereGeometry(.022+rnd()*.01,10,8),i%3?hair:hair2,-r*Math.cos(ph)*Math.sin(th),r*Math.cos(th)*1.05,r*Math.sin(ph)*Math.sin(th)*.98)}
  yield;
  /* outfits */
  const helmet=Helmet(head,0,.125,-.018,true),shades=Shades(head,.032);
  const toque=new T.Group();head.add(toque);cyl(toque,.203,.196,.13,M(C.white),0,.165,0,40);ball(toque,.235,M(C.white),0,.315,0).scale.set(1.08,.6,1.08);for(let i=0;i<7;i++){const a=i*PI*2/7;ball(toque,.1,M(C.white),Math.sin(a)*.17,.3,Math.cos(a)*.17)}
  yield;
  const cap=Cap(head,0,.086,-.004);cap.rotation.x=-.1;
  const apron=new T.Group();body.add(apron);const apm=new T.MeshStandardMaterial({color:0xcbb394,roughness:1,side:T.DoubleSide});add(apron,new T.CylinderGeometry(.186,.193,.27,28,1,true,-1.05,2.1),apm,0,.595,0);const flap=new T.Group();flap.position.set(0,.46,0);apron.add(flap);add(flap,new T.CylinderGeometry(.193,.202,.2,28,1,true,-1.05,2.1),apm,0,-.1,0);rbox(apron,.2,.17,.012,.02,apm,0,.78,.158).rotation.x=-.16;
  for(const s of[-1,1])rod(apron,[s*.09,.86,.14],[s*.07,.93,-.02],.006,apm);
  const camG=new T.Group(),camB=new T.Group();body.add(camG);camG.add(camB);rbox(camB,.14,.09,.06,.014,M(C.black,{roughness:.5}),0,.66,.205);cyl(camB,.036,.036,.055,M(0x2a2a2d,{roughness:.35,metalness:.4}),0,.66,.255,24).rotation.x=PI/2;rbox(camB,.14,.014,.06,.005,silver(),0,.708,.205);ball(camB,.012,silver(),.045,.722,.205);
  const straps=[-1,1].map(s=>({s,m:cyl(camG,.005,.005,1,M(0x2a2a2d),0,0,0,8)})),UP=new T.Vector3(0,1,0),sa=new T.Vector3(),sb=new T.Vector3();
  function setCam(dy,dz){camB.position.set(0,dy,dz);for(const q of straps){sa.set(q.s*.085,.9,.03);sb.set(q.s*.065,.705+dy,.2+dz);const d=sb.clone().sub(sa),l=d.length();q.m.position.copy(sa).add(sb).multiplyScalar(.5);q.m.scale.set(1,l,1);q.m.quaternion.setFromUnitVectors(UP,d.normalize())}}setCam(0,0);
  const hit=add(g,new T.BoxGeometry(.66,1.5,.66),new T.MeshBasicMaterial({visible:false}),0,.7,0);hit.castShadow=hit.receiveShadow=false;
  const on=(o,v)=>{o.visible=v};let outfit='designer';
  function setOutfit(n){outfit=n;const r=n==='rider',b=n==='baker',ph=n==='photo';
    torso.material=r?jersey:shirt;arms.forEach(a=>{a.sl.material=r?jersey:shirt;on(a.roll,!r&&!b);on(a.fore,!b);on(a.lsl,b)});
    legs.forEach(l=>{on(l.tro,!r);on(l.tro2,!r);on(l.kneeP,!r);on(l.kneeS,r);on(l.sho,r);on(l.calf,r);on(l.sock,r);on(l.sole,!r);on(l.bsole,r);l.stripes.forEach(s=>on(s,!r))});
    on(collar,!r&&!b);on(buttons,!r&&!b);on(zip,r);on(helmet,r);on(shades,r);on(toque,b);on(apron,b);on(pin,b);on(cap,ph);on(camG,ph);on(hairTop,!r&&!ph&&!b)}
  function setHelmet(v){on(helmet,v);on(shades,v);on(hairTop,!v)}
  setOutfit('designer');
  const setFoot=a=>legs.forEach(l=>{l.shoe.rotation.x=a});
  return {g,body,legs:legs.map(l=>l.p),arms:arms.map(a=>a.p),knees:legs.map(l=>l.k),flap,setShin,setFoot,shoes:legs.map(l=>l.shoe),setHelmet,head,eyes,pin,hit,setCam,setOutfit,get outfit(){return outfit}};
}
window.World={T,C,M,add,grp,rbox,rgeo,cyl,ball,rod,blob,planks,wood,Desk,Posters,Chair,Rack,Bike,Sofa,SideTable,Pouf,RugStyle,FloorLamp,Plant,Rug,Window,Kitchen,PhotoWall,Cart,Avatar,Cap,Helmet,HelmetKit};
})();

/* Four corners: one room, one avatar, four sides of Domenico.
   The same file runs the shared draft and the Framer component: FourCorners.mount(element, {texts, assets, theme, showCopy, topInset}). */
(function(){
const T=THREE,W=World,C=W.C,M=W.M,PI=Math.PI,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,pick=a=>a[Math.random()*a.length|0];
const DESK_KNEE=.62;const ease=q=>q*q*(3-2*q),back=q=>{q=clamp(q,0,1)-1;return 1+q*q*(2.7*q+1.7)},soft=q=>{q=clamp(q,0,1)-1;return 1+q*q*(1.8*q+.8)};

/* ---------- words ---------- */
const DEF={greeting:'Ciao! What are we up to today?',design:'Back to pixels.',bake:'Let’s bake something',ride:'Ready to ride.',shoot:'Good light today.',relax:'Ahh, five minutes.',
  bakeIn:'In they go.',bakeTime:'Twelve more minutes.',bakeOut:'Still warm.',click:'Click.',loading:'Setting up the flat…',
  thinkIdle:['What are we up to today?','Somewhere new?','Coffee first?'],thinkDesign:['What if the card collapsed?','One more iteration.','Is that 8 or 12 px?','Prototype it first.'],
  thinkRide:['Tailwind, please.','Ride to the Albis pass?','Tyres look fine.','Coffee stop halfway?','Legs feel good today.','Lake loop or hills?'],thinkShoot:['One more frame.','Golden hour soon.','Hold still.','That light though.'],thinkRelax:['This is the life.','Five more minutes.','Nap or ride?'],
  grab:['Whoa!','Easy…','Where to?','Wheee'],drop:['Nice spot.','Thanks.','Here works.','Good view.'],
  title:'I’m Domenico,',subIdle:'a neapolitan product designer crafting AI prototypes and building end-to-end digital experiences.',subDesign:'a neapolitan product designer crafting end-to-end digital experiences.',
  subBake:'a neapolitan product designer who usually has something in the oven.',subRide:'a neapolitan product designer with 2,300 km on the road bike this year.',
  subShoot:'a neapolitan product designer with a compact camera always in my pocket.',subRelax:'a neapolitan product designer, currently on a short break.',
  hint:'Pick me up and drag me to an area to take action.',labelDesign:'Design',labelBake:'Bake',labelRide:'Ride',labelShoot:'Shoot',labelRelax:'Relax'};
let TX={};const FITS={none:{},designer:{},baker:{},rider:{},photo:{},relax:{}};
const list=(v,d)=>{const a=(Array.isArray(v)?v:[]).map(x=>typeof x==='string'?x:x&&x.text).filter(Boolean);return a.length?a:d};
function applyTexts(t){t=t||{};const g=k=>typeof t[k]==='string'&&t[k].trim()?t[k]:DEF[k];
  TX={bakeIn:g('bakeIn'),bakeTime:g('bakeTime'),bakeOut:g('bakeOut'),click:g('click'),grab:list(t.grab,DEF.grab),drop:list(t.drop,DEF.drop),title:g('title'),hint:g('hint'),loading:g('loading'),greeting:g('greeting'),labels:{designer:g('labelDesign'),baker:g('labelBake'),rider:g('labelRide'),photo:g('labelShoot'),relax:g('labelRelax')}};
  Object.assign(FITS.none,{hello:g('greeting'),sub:g('subIdle'),think:list(t.thinkIdle,DEF.thinkIdle)});
  Object.assign(FITS.designer,{hello:g('design'),sub:g('subDesign'),think:list(t.thinkDesign,DEF.thinkDesign)});
  Object.assign(FITS.baker,{hello:g('bake'),sub:g('subBake'),think:[TX.bakeTime]});
  Object.assign(FITS.rider,{hello:g('ride'),sub:g('subRide'),think:list(t.thinkRide,DEF.thinkRide)});
  Object.assign(FITS.photo,{hello:g('shoot'),sub:g('subShoot'),think:list(t.thinkShoot,DEF.thinkShoot)});
  Object.assign(FITS.relax,{hello:g('relax'),sub:g('subRelax'),think:list(t.thinkRelax,DEF.thinkRelax)})}

/* ---------- grid navigation with furniture footprints ---------- */
function Nav(n){const cs=.14,x0=n.b[0],z0=n.b[2],nx=Math.ceil((n.b[1]-x0)/cs)+1,nz=Math.ceil((n.b[3]-z0)/cs)+1,g=new Uint8Array(nx*nz),pad=.3;
  const blocked=(x,z)=>{if(x<n.b[0]-.001||x>n.b[1]+.001||z<n.b[2]-.001||z>n.b[3]+.001)return true;for(const r of n.rects)if(x>r[0]-pad&&x<r[1]+pad&&z>r[2]-pad&&z<r[3]+pad)return true;return false};
  for(let i=0;i<nx;i++)for(let j=0;j<nz;j++)g[j*nx+i]=blocked(x0+i*cs,z0+j*cs)?1:0;
  const ci=x=>clamp(Math.round((x-x0)/cs),0,nx-1),cj=z=>clamp(Math.round((z-z0)/cs),0,nz-1),P=(i,j)=>[x0+i*cs,z0+j*cs];
  function near(x,z){if(!blocked(x,z)&&!g[cj(z)*nx+ci(x)])return[x,z];let best=null,bd=1e9;for(let a=0;a<nx;a++)for(let b=0;b<nz;b++)if(!g[b*nx+a]){const p=P(a,b),d=(p[0]-x)**2+(p[1]-z)**2;if(d<bd){bd=d;best=p}}return best||[x,z]}
  function los(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.ceil(d/(cs*.5));for(let s=1;s<k;s++){const t=s/k;if(blocked(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))return false}return true}
  function path(a,b){b=near(b[0],b[1]);a=near(a[0],a[1]);if(los(a,b))return[b];
    const s=ci(a[0])+cj(a[1])*nx,t=ci(b[0])+cj(b[1])*nx,N=nx*nz,gs=new Float32Array(N).fill(1e9),fs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),open=[s],closed=new Uint8Array(N),tx=t%nx,tz=t/nx|0;gs[s]=0;fs[s]=0;
    while(open.length){let bi=0;for(let k=1;k<open.length;k++)if(fs[open[k]]<fs[open[bi]])bi=k;const c=open.splice(bi,1)[0];if(c===t)break;if(closed[c])continue;closed[c]=1;const cx=c%nx,cz=c/nx|0;
      for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){if(!dx&&!dz)continue;const x=cx+dx,z=cz+dz;if(x<0||z<0||x>=nx||z>=nz)continue;const q=x+z*nx;if(g[q]||closed[q])continue;if(dx&&dz&&(g[cx+dx+cz*nx]||g[cx+(cz+dz)*nx]))continue;
        const ng=gs[c]+(dx&&dz?1.414:1);if(ng<gs[q]){gs[q]=ng;fs[q]=ng+Math.hypot(x-tx,z-tz);from[q]=c;open.push(q)}}}
    if(from[t]<0)return[b];const cells=[];for(let c=t;c>=0&&c!==s;c=from[c])cells.push(P(c%nx,c/nx|0));cells.reverse();cells[cells.length-1]=b;
    const out=[];let cur=a,i=0;while(i<cells.length){let j=cells.length-1;while(j>i&&!los(cur,cells[j]))j--;out.push(cells[j]);cur=cells[j];i=j+1}return out}
  return {blocked,near,path}}

/* ---------- the room ---------- */
const BB=[[-3.82,3.7],[-.14,2.5],[-2.62,2.5]];
/* a generator: it pauses between pieces of furniture, so the page can keep scrolling and animating (see kick) */
function*build(root,rug,cool){const wm=M(C.wall,{roughness:1}),r=.035;
  W.rbox(root,7.52,.14,5.12,r,W.planks(),-.06,-.07,-.06,{},'y');
  W.rbox(root,7.52,2.5,.12,r,wm,-.06,1.25,-2.56,{block:true});W.rbox(root,.12,2.5,5,r,wm,-3.76,1.25,0,{block:true},'x');
  W.rbox(root,7.4,.09,.02,.006,M(C.white),0,.045,-2.492);W.rbox(root,.02,.09,5,.006,M(C.white),-3.692,.045,0,null,'x');
  yield;const k=W.Kitchen(root,-2.5,-2.18);yield;const dk=W.Desk(root,-.1,-2.08);yield;W.Posters(root,-.1,1.8,-2.495);yield;const chair=W.Chair(root,.05,-1.5,PI);yield;W.PhotoWall(root,2.5,-2.38);
  yield;const win=W.Window(root,-3.695,1.55,.35,PI/2,1.3,1.1);yield;W.Bike(root,-3.0,.35,PI/2,0).userData.stand();yield;W.Rack(root,-3.3,1.8,PI/2);
  yield;W.Sofa(root,2.8,.8,-PI/2,cool);yield;W.SideTable(root,2.84,1.97);const fl=W.FloorLamp(root,3.2,-.3);yield;W.Plant(root,1.35,-2.1,.95);yield;yield*W.RugStyle(root,rug);
  const A=[-2.5,-1.62],TT=[-2.95,-1.62],O=[-2.97,-1.08];
  /* seats: where I sit, the spot beside the seat I step to first, and where I come from */
  const desk={kind:'desk',x:.05,y:.48,z:-1.5,yaw:PI,ax:.8,az:-1.3,sides:[{x:.82,z:-1.3},{x:-.72,z:-1.3}]};
  const sofa=[.475,1.125].map(z=>({kind:'sofa',x:2.72,y:.515,z,yaw:-PI/2,fx:2.3,fz:z,ax:2.0,az:z}));
  return {lamps:{dk:dk.userData,fl:fl.userData,kt:k.userData,win},chair,desk,sofa,bake:{A,door:k.userData.door,glow:k.userData.glow,tray:k.userData.tray,dough:k.userData.dough,kpos:k.position.clone(),
      home:new T.Vector3(-2.95,.9,-2.08),mouth:new T.Vector3(-2.98,.378,-1.72),inP:new T.Vector3(-2.98,.362,-2.08),
      PLACE:[{d:.9,to:TT,walk:1},{d:.55,to:TT,hy:.95,tr:'home'},{d:.45,to:TT,hy:1.02,tr:'hand'},{d:1.1,to:O,hy:1.0,tr:'hand',door:1,walk:1},{d:.85,to:O,hy:.5,c:1,tr:'hand',door:1},
        {d:.55,to:O,hy:.44,c:1,lean:.22,tr:'mouth',door:1},{d:.6,to:O,hy:.42,c:1,lean:.38,tr:'in',door:1},{d:.75,to:O,tr:'in',door:1,say:'@bakeIn'},{d:.45,to:O,tr:'in'},{d:1.0,to:A,tr:'in',walk:1},{d:2.8,to:A,watch:1,tr:'in',say:'@bakeTime',think:1}],
      TAKE:[{d:1.0,to:O,tr:'in',walk:1},{d:.5,to:O,tr:'in',door:1},{d:.85,to:O,hy:.42,c:1,lean:.38,tr:'in',door:1},{d:.6,to:O,hy:.44,c:1,lean:.22,tr:'mouth',door:1},{d:.55,to:O,hy:.5,c:1,tr:'hand',door:1},
        {d:.8,to:O,hy:1.0,tr:'hand',door:1},{d:1.1,to:TT,hy:1.0,tr:'hand',walk:1},{d:.55,to:TT,hy:.95,tr:'home',say:'@bakeOut'},{d:.4,to:TT},{d:.9,to:A,walk:1}]},
    nav:{b:[-3.35,3.35,-2.2,2.15],rects:[[-3.4,-1.6,-2.5,-1.86],[-1,.8,-2.5,-1.68],[-.2,.3,-1.75,-1.25],[1.9,3.1,-2.5,-2.1],[1.2,1.5,-2.25,-1.95],[2.37,3.23,-.05,1.65],[2.56,3.12,1.69,2.25],[3.05,3.35,-.45,-.15],[-3.55,-3.05,1.38,2.22],[-3.25,-2.8,-.55,1.25]]},
    zones:[{fit:'rider',x:-2.35,z:.4,yaw:-PI/2,ax:-2.95,az:.9,r:1.55},{fit:'designer',x:desk.ax,z:desk.az,seat:desk,ax:0,az:-1.8,r:1.25},{fit:'photo',x:2.5,z:-1.62,yaw:null,ax:2.5,az:-2,r:1.3},{fit:'baker',x:-2.5,z:-1.5,yaw:PI,ax:-2.5,az:-2,r:1.3}]}}

/* ---------- styles ---------- */
const CSS=`/* colours come from the portfolio's design tokens when the scene runs on the site (fallbacks match them) */
.fc-root{--bg:var(--token-65ac7e4a-93a6-4de3-9f03-297e4e15bbe4,#fcfcfc);--ink:var(--token-769b2b36-b762-451a-9ad9-f333c17dfad0,#1a1a1a);--muted:var(--token-0f0ae4b9-e928-41c5-b457-bbd33ae176d3,#4d4d4d);--faint:var(--token-80a5c892-ed04-4b2e-a4af-83b00717f2e1,#787878);position:relative;width:100%;height:100%;overflow:hidden;color:var(--ink);font-family:"Inter Display","Inter",system-ui,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}
.fc-root.fc-dark{--bg:var(--token-65ac7e4a-93a6-4de3-9f03-297e4e15bbe4,#0f0f0f);--ink:var(--token-769b2b36-b762-451a-9ad9-f333c17dfad0,#f2f2f2);--muted:var(--token-0f0ae4b9-e928-41c5-b457-bbd33ae176d3,#999);--faint:var(--token-80a5c892-ed04-4b2e-a4af-83b00717f2e1,#878787)}
.fc-root *{box-sizing:border-box}
.fc-root .scene{position:absolute;inset:0;top:calc(-1 * var(--fc-bleed,0px))}
.fc-root.fc-bleed{overflow:visible}
.fc-root .scene canvas{display:block;width:100%;height:100%;cursor:default;outline:none;touch-action:pan-y}
.fc-root .scene canvas.fc-spot{cursor:pointer}
.fc-root .scene canvas.fc-av{cursor:grab}
.fc-root .scene canvas.grabbing{cursor:grabbing}
.fc-root .bubble{position:absolute;left:0;top:0;padding:8px 13px;border-radius:14px;background:var(--ink);color:var(--bg);font:500 13px/1.3 "Inter Display","Inter",system-ui,sans-serif;width:max-content;max-width:min(240px,calc(100% - 24px));text-wrap:pretty;pointer-events:none;opacity:0;transition:opacity .18s;z-index:4;will-change:transform}
.fc-root .bubble.on{opacity:1}
/* every bubble trails off the same way: two round dots */
.fc-root .bubble::after{content:"";position:absolute;left:var(--tx,50%);bottom:-12px;width:8px;height:8px;border-radius:50%;background:inherit;transform:translateX(-50%)}
.fc-root .bubble::before{content:"";position:absolute;left:var(--tx,50%);bottom:-19px;width:5px;height:5px;border-radius:50%;background:inherit;transform:translateX(-10%)}
.fc-root .bubble.think::after{width:8px;height:8px;bottom:-12px;border-radius:50%;transform:translateX(-50%)}
.fc-root .bubble.think::before{content:"";position:absolute;left:var(--tx,50%);bottom:-19px;width:5px;height:5px;border-radius:50%;background:inherit;transform:translateX(-10%)}
.fc-root .copy{position:absolute;z-index:3;left:var(--fc-g,40px);bottom:var(--fc-gb,36px);width:330px;pointer-events:none;opacity:0;transform:translateY(8px);transition:opacity .6s ease,transform .6s ease}
.fc-root.fc-ready .copy{opacity:1;transform:none}
/* on the site the copy is already painted by the page (fast first paint), so the scene shows it at once; only the phone browser-bar lift glides */
.fc-root.fc-copy-now .copy{opacity:1;transform:none;transition:translate .4s ease}
.fc-root .copy p{margin:0}
.fc-root .copy .hi{font-weight:600;font-size:20px;line-height:1.4}
.fc-root .copy .sub{font-weight:400;font-size:20px;line-height:1.45;color:var(--muted);margin:0 0 16px;overflow-wrap:anywhere}
.fc-root .hint{display:inline-flex;gap:8px;align-items:baseline;font-weight:500;font-size:13px;line-height:1.35;color:var(--faint)}
.fc-root .hint::before{content:"";width:6px;height:6px;border-radius:50%;background:#0095cc;flex:none;transform:translateY(-1px);animation:fcPulse 2.6s ease-in-out infinite}
@keyframes fcPulse{50%{opacity:.5}}
.fc-root .fc-load{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;color:var(--faint);font:500 13px/1.3 "Inter Display","Inter",system-ui,sans-serif;z-index:6;pointer-events:none;transition:opacity .45s ease}
.fc-root .fc-load.out{opacity:0}
.fc-root .fc-load svg{width:132px;height:92px;overflow:visible}
.fc-root .fc-load path{fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round;stroke-dasharray:420;stroke-dashoffset:420;animation:fcDraw 1.8s ease-in-out infinite}
@keyframes fcDraw{50%{stroke-dashoffset:0}100%{stroke-dashoffset:-420}}
.fc-root.fc-narrow .copy{left:var(--fc-gn,20px);right:var(--fc-gn,20px);width:auto;bottom:calc(var(--fc-gnb,24px) + 16px + env(safe-area-inset-bottom,0px));translate:0 calc(-1 * var(--fc-lift,0px))}.fc-vp{position:fixed;left:0;top:0;width:1px;visibility:hidden;pointer-events:none}
.fc-root.fc-narrow .copy .hi,.fc-root.fc-narrow .copy .sub{font-size:17px}
.fc-root.fc-narrow .copy .sub{margin-bottom:10px}
.fc-root.fc-nocopy .copy{display:none}
.fc-root{--chip:rgba(255,255,255,.92);--chipInk:#1a1a1a;--chipLine:rgba(0,0,0,.08)}
.fc-root.fc-dark{--chip:rgba(32,32,32,.92);--chipInk:#f4f4f4;--chipLine:rgba(255,255,255,.1)}
.fc-root .fc-ctl{position:absolute;z-index:5;pointer-events:none;opacity:0;transition:opacity .5s ease}
.fc-root.fc-ready .fc-ctl{opacity:1}
.fc-root .fc-ctl-pins{transition:opacity .6s ease}
.fc-root.fc-ready:not(.fc-built) .fc-ctl-pins{opacity:0}
.fc-root .fc-ic{pointer-events:auto;position:relative;width:40px;height:40px;padding:0;border-radius:50%;border:1px solid var(--chipLine);display:grid;place-items:center;cursor:pointer;background:var(--chip);color:var(--chipInk);box-shadow:0 4px 14px rgba(0,0,0,.12);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);transition:transform .2s ease,background .2s ease,color .2s ease,opacity .25s ease}
.fc-root .fc-ic svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.fc-root .fc-ic:hover{transform:scale(1.08)}
.fc-root .fc-ic:focus-visible{outline:2px solid #0095cc;outline-offset:2px}
.fc-root .fc-ic.on{background:#0095cc;color:#fff;border-color:transparent}
.fc-root .fc-tip{position:absolute;white-space:nowrap;padding:5px 9px;border-radius:8px;background:var(--ink);color:var(--bg);font:500 12px/1.2 "Inter Display","Inter",system-ui,sans-serif;opacity:0;pointer-events:none;transition:opacity .15s ease}
.fc-root .fc-ic:hover .fc-tip,.fc-root .fc-ic:focus-visible .fc-tip{opacity:1}
/* A: pins floating over each spot, styled like the mail button */
.fc-root .fc-ctl-pins{inset:0}
.fc-root .fc-ctl-pins .fc-ic{position:absolute;left:0;top:0;width:36px;height:36px;background:#0095cc;color:#fff;border-color:rgba(255,255,255,.35);box-shadow:0 6px 16px rgba(0,80,120,.28)}
.fc-root .fc-ctl-pins .fc-ic{transition:opacity .25s ease,background .2s ease;will-change:transform}
.fc-root .fc-ctl-pins .fc-ic svg{transition:transform .2s ease}
.fc-root .fc-ctl-pins .fc-ic:hover{transform:none}
.fc-root .fc-ctl-pins .fc-ic:hover svg{transform:scale(1.15)}
.fc-root .fc-ctl-pins .fc-ic::after{content:"";position:absolute;left:50%;bottom:-5px;width:9px;height:9px;background:#0095cc;transform:translateX(-50%) rotate(45deg);border-radius:2px;z-index:-1}
.fc-root .fc-ctl-pins .fc-ic.here{opacity:0;pointer-events:none}
.fc-root .fc-ctl-pins .fc-tip{bottom:calc(100% + 8px);left:50%;transform:translateX(-50%)}
/* B: a rail on the right edge */
.fc-root .fc-ctl-rail{right:var(--fc-g,40px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:10px}
.fc-root .fc-ctl-rail .fc-tip{right:calc(100% + 10px);top:50%;transform:translateY(-50%)}
.fc-root.fc-narrow .fc-ctl-rail{right:var(--fc-gn,20px);gap:8px}
/* C: a row inside the intro text */
.fc-root .fc-ctl-row{position:static;display:flex;gap:8px;margin-top:14px}
.fc-root .fc-ctl-row .fc-tip{bottom:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.fc-root.fc-narrow .fc-ic{width:38px;height:38px}
.fc-root{--slot:rgba(255,255,255,.95);--slotLine:rgba(0,0,0,.1);--panel:rgba(245,245,245,.82);--edge:rgba(0,0,0,.14);--faintInk:#8a8a8a}
.fc-root.fc-dark{--slot:rgba(36,36,36,.96);--slotLine:rgba(255,255,255,.1);--panel:rgba(22,22,22,.78);--edge:rgba(0,0,0,.55);--faintInk:#7a7a7a}
@keyframes fcPop{0%{transform:scale(1)}35%{transform:scale(.88)}70%{transform:scale(1.08)}100%{transform:scale(1)}}
.fc-root .fc-ic.pop{animation:fcPop .38s ease}
.fc-root .fc-ctl-hotbar,.fc-root .fc-ctl-arc,.fc-root .fc-ctl-tabs{right:var(--fc-g,40px);top:50%;transform:translateY(-50%);display:flex;flex-direction:column}
.fc-root.fc-narrow .fc-ctl-hotbar,.fc-root.fc-narrow .fc-ctl-arc,.fc-root.fc-narrow .fc-ctl-tabs{right:var(--fc-gn,20px)}
.fc-root .fc-ctl-hotbar .fc-tip,.fc-root .fc-ctl-arc .fc-tip{right:calc(100% + 12px);top:50%;transform:translateY(-50%)}
/* 1: hotbar, numbered inventory slots in a framed panel */
.fc-root .fc-ctl-hotbar{gap:6px;padding:6px;border-radius:16px;background:var(--panel);border:1px solid var(--slotLine);box-shadow:0 10px 30px rgba(0,0,0,.18);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.fc-root .fc-ctl-hotbar .fc-ic{width:46px;height:46px;border-radius:11px;background:var(--slot);border:1.5px solid var(--slotLine);box-shadow:inset 0 -3px 0 var(--slotLine);backdrop-filter:none}
.fc-root .fc-ctl-hotbar .fc-ic:hover{transform:translateY(-1px)}
.fc-root .fc-ctl-hotbar .fc-ic .fc-num{position:absolute;left:5px;top:3px;font:500 9px/1 "JetBrains Mono",ui-monospace,monospace;color:var(--faintInk)}
.fc-root .fc-ctl-hotbar .fc-ic.on{background:var(--slot);color:#0095cc;border-color:#0095cc;box-shadow:inset 0 -3px 0 rgba(0,149,204,.25),0 0 0 3px rgba(0,149,204,.22),0 0 16px rgba(0,149,204,.35)}
.fc-root .fc-ctl-hotbar .fc-ic.on .fc-num{color:#0095cc}
.fc-root.fc-narrow .fc-ctl-hotbar .fc-ic{width:40px;height:40px}
/* 2: coin arc, chunky tokens with thickness that press down */
.fc-root .fc-ctl-arc{gap:12px;align-items:flex-end}
.fc-root .fc-ctl-arc .fc-ic{width:46px;height:46px;background:var(--slot);border:1px solid var(--slotLine);box-shadow:0 4px 0 var(--edge),0 10px 20px rgba(0,0,0,.16);transition:transform .15s ease,box-shadow .15s ease,background .2s,color .2s}
.fc-root .fc-ctl-arc .fc-ic:nth-child(2),.fc-root .fc-ctl-arc .fc-ic:nth-child(4){margin-right:22px}
.fc-root .fc-ctl-arc .fc-ic:nth-child(3){margin-right:32px}
.fc-root .fc-ctl-arc .fc-ic:hover{transform:translateY(-2px);box-shadow:0 6px 0 var(--edge),0 12px 22px rgba(0,0,0,.18)}
.fc-root .fc-ctl-arc .fc-ic:active{transform:translateY(3px);box-shadow:0 1px 0 var(--edge),0 4px 10px rgba(0,0,0,.14)}
.fc-root .fc-ctl-arc .fc-ic.on{background:#0095cc;color:#fff;border-color:transparent;box-shadow:0 4px 0 #006d96,0 10px 22px rgba(0,110,150,.35)}
.fc-root.fc-narrow .fc-ctl-arc{gap:10px}
.fc-root.fc-narrow .fc-ctl-arc .fc-ic{width:40px;height:40px}
.fc-root.fc-narrow .fc-ctl-arc .fc-ic:nth-child(2),.fc-root.fc-narrow .fc-ctl-arc .fc-ic:nth-child(4){margin-right:14px}
.fc-root.fc-narrow .fc-ctl-arc .fc-ic:nth-child(3){margin-right:20px}
/* 3: action tabs, solid buttons with a pressed edge; the active one slides out with its label */
.fc-root .fc-ctl-tabs{gap:8px;align-items:flex-end}
.fc-root .fc-ctl-tabs .fc-ic{width:auto;height:42px;border-radius:12px;display:flex;align-items:center;gap:0;padding:0 12px;background:var(--slot);border:1px solid var(--slotLine);box-shadow:0 3px 0 var(--edge),0 8px 18px rgba(0,0,0,.14);transition:transform .15s ease,box-shadow .15s ease,background .2s,color .2s,padding .25s ease}
.fc-root .fc-ctl-tabs .fc-ic .fc-tip{position:static;opacity:1;background:none;color:inherit;padding:0;max-width:0;overflow:hidden;font:600 13px/1 "Inter Display","Inter",system-ui,sans-serif;transition:max-width .3s ease,margin .3s ease}
.fc-root .fc-ctl-tabs .fc-ic:hover .fc-tip,.fc-root .fc-ctl-tabs .fc-ic.on .fc-tip,.fc-root .fc-ctl-tabs .fc-ic:focus-visible .fc-tip{max-width:90px;margin-left:8px}
.fc-root .fc-ctl-tabs .fc-ic:hover{transform:translateX(-3px)}
.fc-root .fc-ctl-tabs .fc-ic:active{transform:translateY(2px);box-shadow:0 1px 0 var(--edge),0 4px 10px rgba(0,0,0,.12)}
.fc-root .fc-ctl-tabs .fc-ic.on{background:#0095cc;color:#fff;border-color:transparent;box-shadow:0 3px 0 #006d96,0 8px 20px rgba(0,110,150,.32);transform:translateX(-6px)}
.fc-root.fc-narrow .fc-ctl-tabs .fc-ic{height:38px;padding:0 10px}
.fc-root.fc-narrow .fc-ctl-tabs .fc-ic:hover .fc-tip{max-width:0;margin-left:0}
@media (prefers-reduced-motion:reduce){.fc-root .hint::before,.fc-root .fc-load path{animation:none;stroke-dashoffset:0}}
/* case-study bubble: shows while I'm at the desk; same colours and nub as my speech bubbles */
.fc-root.fc-case-host{position:absolute;left:0;top:0;width:0;height:0;overflow:visible;z-index:2147483000;pointer-events:none}
.fc-root .fc-case{position:absolute;left:0;top:0;width:min(384px,calc(100vw - 32px));z-index:5;opacity:0;scale:.6;transform-origin:var(--tx,50%) calc(100% + 16px);pointer-events:none;transition:opacity .28s ease .08s,scale .6s cubic-bezier(.22,1.25,.36,1) .08s;will-change:transform;--cInk:var(--bg);--cMuted:#999;--cTag:#878787;--cLine:rgba(255,255,255,.08);--cAccent:var(--token-4ac05c9b-2da2-4a05-ad6b-7654de3036c2,#007dab);--cLive:var(--token-f833cef5-1415-4eeb-a121-31a35b63b365,#2eb873)}
/* blue = the site's "Get in touch" circle token, so the link and dots always match the mail button */
.fc-root.fc-dark .fc-case{--cMuted:#4d4d4d;--cTag:#787878;--cLine:#e6e6e6;--cAccent:var(--token-4ac05c9b-2da2-4a05-ad6b-7654de3036c2,#0095cc)}
.fc-root .fc-case.on{opacity:1;scale:1;pointer-events:auto}
.fc-root.fc-cs-hide .bubble{opacity:0!important}
.fc-case .card{position:relative;padding:16px;border-radius:20px;background:var(--ink);color:var(--cInk);box-shadow:0 10px 30px rgba(20,20,30,.14),0 2px 6px rgba(20,20,30,.08)}
/* trails off like my thought bubbles: two round dots, no pointed tail */
.fc-case .card::after{content:"";position:absolute;left:var(--tx,50%);bottom:-12px;width:8px;height:8px;border-radius:50%;background:inherit;transform:translateX(-50%)}
.fc-case .card::before{content:"";position:absolute;left:var(--tx,50%);bottom:-19px;width:5px;height:5px;border-radius:50%;background:inherit;transform:translateX(-10%)}
.fc-case .head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:16px}
.fc-case .eyebrow{display:flex;align-items:center;gap:8px;font:600 12px/16px "Inter Display","Inter",system-ui,sans-serif;white-space:nowrap}
.fc-case .eyebrow i{width:7px;height:7px;border-radius:50%;background:var(--cLive);box-shadow:0 0 0 3px color-mix(in srgb,var(--cLive) 20%,transparent)}
/* two separate arrow buttons: the dock's pill shape and behaviour, in the card's own (inverted) tones: 10% fill, 12% edge, muted icon that turns full ink on hover */
.fc-case .head{min-height:24px}
.fc-case .fc-arrows{display:flex;align-items:center;gap:4px;margin:0}
.fc-case .fc-arrows button{position:relative;box-sizing:border-box;width:32px;height:24px;margin:0;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.1);color:#999;display:grid;place-items:center;padding:0;cursor:pointer;transition:background-color .2s ease,color .2s ease,transform .15s ease;-webkit-tap-highlight-color:transparent}
.fc-root.fc-dark .fc-case .fc-arrows button{border-color:rgba(0,0,0,.12);background:rgba(0,0,0,.06);color:#4d4d4d}
.fc-case .fc-arrows button svg{display:block;width:16px;height:16px}
/* small to look at, generous to tap: 36x44 hit area */
.fc-case .fc-arrows button::after{content:"";position:absolute;inset:-10px -2px}
.fc-case .fc-arrows button:hover{background:rgba(255,255,255,.18);color:var(--cInk)}
.fc-root.fc-dark .fc-case .fc-arrows button:hover{background:rgba(0,0,0,.12);color:var(--cInk)}
.fc-case .fc-arrows button:active{transform:scale(.94)}
.fc-case .fc-arrows button:focus-visible{outline:2px solid var(--cAccent);outline-offset:2px}
.fc-case a.body{display:grid;grid-template-columns:104px 1fr;column-gap:16px;align-items:stretch;border-radius:12px;color:inherit;text-decoration:none;outline-offset:4px}
.fc-case a.body:focus-visible{outline:2px solid var(--cAccent)}
.fc-case .thumb{display:block;width:104px;height:104px;border-radius:12px;overflow:hidden;background:var(--cLine);transition:transform .3s ease}
.fc-case a.body:hover .thumb{transform:scale(1.03)}
.fc-case .thumb img{display:block;width:100%;height:100%;object-fit:cover}
.fc-case .txt{display:flex;flex-direction:column;justify-content:space-between;height:104px;min-width:0}
.fc-case .mid{display:flex;flex-direction:column;gap:4px}
.fc-case .tag{font:500 10.5px/14px "JetBrains Mono",ui-monospace,monospace;letter-spacing:-.01em;text-transform:uppercase;color:var(--cTag)}
.fc-case .ttl{font:600 16px/20px "Inter Display","Inter",system-ui,sans-serif;letter-spacing:-.01em;color:var(--cInk)}
.fc-case .line{font:400 13px/17px "Inter",system-ui,sans-serif;min-height:34px;color:var(--cMuted);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.fc-case .go{font:500 12.5px/14px "Inter",system-ui,sans-serif;color:var(--cAccent);display:inline-flex;align-items:center;gap:4px}
.fc-case .go svg{width:13px;height:13px;transition:transform .2s}
.fc-case a.body:hover .go svg,.fc-case a.body:focus-visible .go svg{transform:translateX(3px)}
.fc-case .fade{animation:fcCaseIn .45s ease both}
@keyframes fcCaseIn{from{opacity:0;translate:6px 0}to{opacity:1;translate:0 0}}
.fc-root.fc-narrow .fc-case .card{padding:16px}
.fc-root.fc-narrow .fc-case a.body{grid-template-columns:88px 1fr;column-gap:16px}
.fc-root.fc-narrow .fc-case .thumb{width:88px;height:88px}
.fc-root.fc-narrow .fc-case .txt{height:88px}
.fc-root.fc-narrow .fc-case .ttl{font-size:15px;line-height:18px}
.fc-root.fc-narrow .fc-case .line{font-size:12px;line-height:15px;min-height:30px}
.fc-root.fc-narrow .fc-case .mid{gap:4px}
/* phones: same card above my head, adapted to the space: 64px image, title + one-line description + link (8px grid) */
.fc-root .fc-case.mobile .head{margin-bottom:16px}
/* very short phones: label dropped, arrows beside the title, same 16px padding */
.fc-root .fc-case.mini .head{position:absolute;top:16px;right:16px;margin:0;z-index:1}
.fc-root .fc-case.mini .eyebrow{display:none}
.fc-root .fc-case.mini .fc-arrows{margin:0}
.fc-root .fc-case.mini .ttl{padding-right:76px}


.fc-root .fc-case.mobile a.body{grid-template-columns:72px 1fr;column-gap:16px}
.fc-root .fc-case.mobile .thumb{width:72px;height:72px;border-radius:8px}
.fc-root .fc-case.mobile .txt{height:72px}
.fc-root .fc-case.mobile .tag{display:none}
.fc-root .fc-case.mobile .mid{gap:4px}
.fc-root .fc-case.nodots .card::after,.fc-root .fc-case.nodots .card::before{display:none}
.fc-root .fc-case.mobile .ttl{font-size:15px;line-height:20px}
.fc-root .fc-case.mobile .line{font-size:12px;line-height:16px;min-height:32px;-webkit-line-clamp:2}
@media (prefers-reduced-motion:reduce){.fc-case,.fc-case *{transition-duration:.01s!important;animation:none!important}}
/* ongoing thoughts: a pulsing "..." bubble above my head whenever I'm not talking; click it to see my work */
.fc-root .fc-think{position:absolute;left:0;top:0;z-index:4;display:flex;align-items:center;gap:0;height:32px;padding:0 12px;border:0;border-radius:16px;background:var(--ink);color:var(--bg);font:500 13px/1 "Inter Display","Inter",system-ui,sans-serif;white-space:nowrap;cursor:pointer;opacity:0;pointer-events:none;transform-origin:var(--tx,50%) 100%;transition:opacity .8s ease,scale .8s cubic-bezier(.25,1,.5,1),background-color .2s;scale:.94;-webkit-tap-highlight-color:transparent}
.fc-root .fc-think.on{opacity:1;scale:1;pointer-events:auto}
.fc-root .fc-think:hover,.fc-root .fc-think:focus-visible{background:color-mix(in srgb,var(--ink) 88%,var(--token-4ac05c9b-2da2-4a05-ad6b-7654de3036c2,#0095cc))}
.fc-root .fc-think:focus-visible{outline:2px solid var(--token-4ac05c9b-2da2-4a05-ad6b-7654de3036c2,#0095cc);outline-offset:2px}
.fc-root .fc-think::after{content:"";position:absolute;left:var(--tx,50%);bottom:-12px;width:8px;height:8px;border-radius:50%;background:inherit;transform:translateX(-50%)}
.fc-root .fc-think::before{content:"";position:absolute;left:var(--tx,50%);bottom:-19px;width:5px;height:5px;border-radius:50%;background:inherit;transform:translateX(-10%)}
.fc-root .fc-think .d{display:flex;gap:4px}
.fc-root .fc-think .hit{position:absolute;inset:-8px}
.fc-root .fc-think .d i{width:6px;height:6px;border-radius:50%;background:currentColor;animation:fcThink 2.2s ease-in-out infinite}
.fc-root .fc-think .d i:nth-child(2){animation-delay:.3s}.fc-root .fc-think .d i:nth-child(3){animation-delay:.6s}
@keyframes fcThink{0%,70%,100%{opacity:.35;transform:translateY(0)}35%{opacity:.95;transform:translateY(-2px)}}
.fc-root .fc-think .l{max-width:0;margin-left:0;overflow:hidden;opacity:0;transition:max-width .4s ease,margin-left .4s ease,opacity .3s ease}
.fc-root .fc-think.work:hover .l,.fc-root .fc-think.work:focus-visible .l,.fc-root .fc-think.work.peek .l{max-width:220px;margin-left:8px;opacity:1}
.fc-root .fc-think:not(.work){gap:0}
@media (prefers-reduced-motion:reduce){.fc-root .fc-think .d i{animation:none;opacity:.8}}
`;
const ICONS={designer:'<rect x="2.5" y="3.5" width="19" height="13" rx="2"/><path d="M8 20.5h8M12 16.5v4"/>',
  baker:'<path d="M17 21a1 1 0 0 0 1-1v-5.35c0-.46.32-.84.73-1.04a4 4 0 0 0-2.14-7.59 5 5 0 0 0-9.18 0 4 4 0 0 0-2.14 7.59c.41.2.73.58.73 1.04V20a1 1 0 0 0 1 1Z"/><path d="M6 17h12"/>',
  rider:'<circle cx="18.5" cy="17.5" r="3.5"/><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="15" cy="5" r="1"/><path d="M12 17.5V14l-3-3 4-3 2 3h2"/>',
  photo:'<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  relax:'<path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z"/><path d="M4 18v2M20 18v2"/>'};
const CTL_KEYS=['designer','baker','rider','photo','relax'];
/* where each pin floats in the room */
const PIN={designer:[-.08,1.62,-2.0],baker:[-2.5,1.5,-1.95],rider:[-3.0,1.38,.35],photo:[2.5,2.36,-2.3],relax:[2.8,1.2,.8]};
const LOADER='<svg viewBox="0 -14 132 92" aria-hidden="true"><path d="M66 74 L128 44 L66 14 L4 44 Z M4 44 V20 L66 -10 L128 20 V44 M66 14 V-10"/></svg><span></span>';

/* while the visitor is looking at something further down, the room is built in smaller steps with pauses in between */
const away=el=>el.getBoundingClientRect().bottom<innerHeight*.35,turnMs=el=>away(el)?5:8,gapMs=el=>away(el)?6:0;

/* ---------- the live scene ---------- */
function*start(stage,opts){
  const wrap=stage.querySelector('.scene'),canvas=wrap.querySelector('canvas'),bubble=wrap.querySelector('.bubble'),subEl=stage.querySelector('.sub'),copyEl=stage.querySelector('.copy'),loadEl=stage.querySelector('.fc-load');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'high-performance'});opts.drop=()=>{renderer.dispose();if(renderer.forceContextLoss)renderer.forceContextLoss()};yield;let pr=Math.min(devicePixelRatio||1,2);const prMin=Math.min(pr,1.25);renderer.setPixelRatio(pr);
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;renderer.outputEncoding=T.sRGBEncoding;
  const scene=new T.Scene(),root=new T.Group();scene.add(root);const cfg=yield*build(root,opts.rug,opts.pillows==='cool');yield;const nav=Nav(cfg.nav),BK=cfg.bake;
  const hemi=new T.HemisphereLight(0xffffff,0xd8cfc4,.7),sun=new T.DirectionalLight(0xfff2df,.5),fill=new T.DirectionalLight(0xe6ecff,.14);
  sun.position.set(-3.5,6,4.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-5.5,right:5.5,top:5.5,bottom:-5.5,near:.5,far:24});sun.shadow.bias=-.0003;sun.shadow.normalBias=.035;
  fill.position.set(5,3,-1);scene.add(hemi,sun,fill);

  /* ---------- night: warm lamps, cool moonlight, glowing screens ----------
     one dial (NIGHT.k) blends every light between day and night, so the room can switch live with the site theme */
  yield;
  const NIGHT={on:opts.night===true||(opts.night==='auto'&&stage.classList.contains('fc-dark')),time:0,k:-1,amb:0};NIGHT.amb=NIGHT.on?1:0;
  const LP=cfg.lamps;root.updateMatrixWorld(true);const wpos=o=>{const v=new T.Vector3();o.getWorldPosition(v);return v};
  const radTex=(stops)=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);stops.forEach(s=>q.addColorStop(s[0],s[1]));g.fillStyle=q;g.fillRect(0,0,256,256);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
  const haloT=radTex([[0,'rgba(255,236,200,1)'],[.12,'rgba(255,205,140,.85)'],[.35,'rgba(255,168,90,.32)'],[.7,'rgba(255,140,60,.07)'],[1,'rgba(255,130,50,0)']]);
  const poolT=radTex([[0,'rgba(255,196,128,.95)'],[.35,'rgba(255,170,95,.5)'],[.75,'rgba(255,140,70,.12)'],[1,'rgba(255,130,60,0)']]);
  const coolT=radTex([[0,'rgba(170,205,255,.9)'],[.45,'rgba(140,180,255,.35)'],[1,'rgba(120,160,255,0)']]);
  const fx=[];const addFx=(m,o,lamp)=>{m.material.opacity=0;m.userData.o=o;m.userData.lamp=lamp;m.visible=false;scene.add(m);fx.push(m);return m};
  const halo=(p,s,o,lamp,tex)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex||haloT,blending:T.AdditiveBlending,depthWrite:false,depthTest:true,transparent:true}));m.position.copy(p);m.scale.set(s,s,1);m.renderOrder=6;return addFx(m,o,lamp)};
  const pool=(x,y,z,w,d,o,lamp,tex,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:tex||poolT,blending:T.AdditiveBlending,depthWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));m.rotation.set(-PI/2,0,ry||0);m.position.set(x,y,z);m.renderOrder=3;return addFx(m,o,lamp)};
  const lamps=[];const lamp=(light,peak,color,dist,decay,delay,flick)=>{light.color.set(color);light.distance=dist;light.decay=decay;const L={light,peak,delay,flick,v:0};lamps.push(L);return L};
  /* floor lamp by the sofa */
  const flS=LP.fl.shade,flP=wpos(flS),Lfl=lamp(LP.fl.light,1,0xffb36e,6,1.3,.15,true);
  halo(flP,1.1,.55,Lfl);/* the pool stays on the floor: the room ends at x 3.7 */pool(2.78,.026,flP.z+.4,1.84,2.7,.42,Lfl);
  /* desk lamp */
  const dkB=LP.dk.bulb,dkP=wpos(dkB),Ldk=lamp(LP.dk.light,.95,0xffbf7a,3.2,1.5,.55,false);
  halo(dkP,.5,.55,Ldk);pool(dkP.x+.14,.763,dkP.z+.14,1.3,1.1,.36,Ldk);pool(dkP.x+.3,.026,dkP.z+.75,1.9,1.6,.1,Ldk);
  /* kitchen pendant */
  const ktB=LP.kt.bulb,ktP=wpos(ktB),Lkt=lamp(LP.kt.light,1,0xffb36e,4.8,1.4,.9,false);
  halo(new T.Vector3(ktP.x,ktP.y-.13,ktP.z+.04),.9,.5,Lkt);pool(ktP.x,.903,ktP.z-.05,1.5,.85,.4,Lkt);pool(ktP.x,.026,ktP.z+.8,2,1.5,.14,Lkt);
  const dome=LP.kt.light.parent.children.find(o=>o.isMesh&&o.geometry.type==='SphereGeometry'&&o.geometry.parameters.radius>.15),dome0=dome?dome.material.emissive.clone():null;
  /* warm LED strip under the kitchen shelf, washing the wall and the counter */
  const Lled={light:{intensity:0},peak:0,delay:1.15,flick:false,v:0};lamps.push(Lled);
  const led=new T.Mesh(new T.BoxGeometry(1.2,.008,.012),new T.MeshBasicMaterial({color:0xffd59a,transparent:true,opacity:0}));led.position.set(-2.4,1.481,-2.31);addFx(led,1,Lled);led.material.blending=T.NormalBlending;
  const washT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,128);q.addColorStop(0,'rgba(255,200,130,.95)');q.addColorStop(.35,'rgba(255,175,100,.4)');q.addColorStop(1,'rgba(255,150,80,0)');g.fillStyle=q;g.fillRect(0,0,256,128);const m=g.createLinearGradient(0,0,256,0);m.addColorStop(0,'rgba(0,0,0,1)');m.addColorStop(.12,'rgba(0,0,0,0)');m.addColorStop(.88,'rgba(0,0,0,0)');m.addColorStop(1,'rgba(0,0,0,1)');g.globalCompositeOperation='destination-out';g.fillStyle=m;g.fillRect(0,0,256,128);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
  const wash=new T.Mesh(new T.PlaneGeometry(1.35,.6),new T.MeshBasicMaterial({map:washT,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));wash.position.set(-2.4,1.18,-2.493);wash.renderOrder=3;addFx(wash,.6,Lled);pool(-2.4,.903,-2.33,1.4,.32,.25,Lled);
  /* monitor and laptop throw a cool glow onto the desk and me */
  const scr=LP.dk.screen,scP=wpos(scr),mon=new T.PointLight(0x9fc2ff,0,1.7,2);mon.position.set(scP.x,scP.y-.05,scP.z+.32);/* the screen glow is painted by its light pool; no real light needed */const Lmon=lamp(mon,.55,0x9fc2ff,1.7,2,.35,false);
  pool(scP.x,.763,scP.z+.3,.9,.55,.12,Lmon,coolT);halo(new T.Vector3(scP.x,scP.y,scP.z+.02),.95,.12,Lmon,coolT);
  yield;
  /* moonlight through the window: a night sky in the glass and a pale patch on the floor */
  function fcTree(g,night){g.save();g.translate(16,0);let s=5;const r=()=>(s=(s*16807)%2147483647)/2147483647;
    const bark=night?'#070c1f':'#5a4535';g.lineCap='round';g.strokeStyle=bark;g.fillStyle=bark;
    g.beginPath();g.moveTo(51,221);g.bezierCurveTo(54,196,55,176,56,150);g.lineTo(62,150);g.bezierCurveTo(62,176,63,196,67,221);g.fill();
    [[58,168,34,122,3.4],[59,160,86,116,3],[59,152,60,86,3],[46,140,38,98,1.8],[74,134,84,92,1.8]].forEach(b=>{g.lineWidth=b[4];g.beginPath();g.moveTo(b[0],b[1]);g.quadraticCurveTo((b[0]+b[2])/2+(r()-.5)*8,(b[1]+b[3])/2,b[2],b[3]);g.stroke()});
    if(!night){g.strokeStyle='rgba(150,120,95,.55)';g.lineWidth=1.4;g.beginPath();g.moveTo(63,219);g.bezierCurveTo(61,196,61,176,61,152);g.stroke()}
    const cl=[[60,98,32],[36,128,24],[86,124,26],[60,140,22],[40,96,20],[82,88,20],[61,68,20],[24,112,14],[98,104,14]];
    const sh=night?['#070c1f']:['#3c6234','#4c7a40','#5f8f4c','#6f9c55','#86b166','#9fc47c'];
    g.fillStyle=night?'#070c1f':'#3a5e33';cl.forEach(c=>{g.beginPath();g.arc(c[0],c[1],c[2]*.78,0,7);g.fill()});
    const leaves=[];cl.forEach(c=>{const n=Math.round(c[2]*c[2]*.55);for(let i=0;i<n;i++){const an=r()*6.283,rd=Math.sqrt(r())*c[2],x=c[0]+Math.cos(an)*rd,y=c[1]+Math.sin(an)*rd*.92;
      let l=(Math.cos(an)*.55-Math.sin(an)*.83)*(rd/c[2])*.5+.5;l+=((x-60)/90-(y-110)/110)*.35+(r()-.5)*.35;leaves.push([x,y,l,1.6+r()*1.9,1.1+r()*1.3,r()*3.14])}});
    leaves.sort((p,q)=>p[2]-q[2]).forEach(f=>{g.fillStyle=sh[Math.max(0,Math.min(sh.length-1,Math.floor(f[2]*sh.length)))];g.beginPath();g.ellipse(f[0],f[1],f[3],f[4],f[5],0,7);g.fill()});g.restore()}
  const skyT=(()=>{const c=document.createElement('canvas');c.width=256;c.height=220;const g=c.getContext('2d'),q=g.createLinearGradient(0,0,0,220);q.addColorStop(0,'#0a1230');q.addColorStop(.7,'#1a2b57');q.addColorStop(1,'#2c3d6b');g.fillStyle=q;g.fillRect(0,0,256,220);
    let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${.35+r()*.6})`;const z=r()<.12?2:1.2;g.fillRect(r()*256,r()*150,z,z)}
    const mg=g.createRadialGradient(188,52,0,188,52,46);mg.addColorStop(0,'rgba(240,244,255,.95)');mg.addColorStop(.32,'rgba(225,232,255,.9)');mg.addColorStop(.36,'rgba(170,190,240,.25)');mg.addColorStop(1,'rgba(120,150,230,0)');g.fillStyle=mg;g.fillRect(130,0,126,110);
    g.fillStyle='#0d1530';[[0,176,40],[38,160,30],[66,184,36],[100,150,24],[122,170,44],[164,158,30],[192,178,34],[224,164,32]].forEach(b=>g.fillRect(b[0],b[1],b[2],220-b[1]));
    [[0,176,40],[38,160,30],[66,184,36],[100,150,24],[122,170,44],[164,158,30],[192,178,34],[224,164,32]].forEach(b=>{const w=b[2],cols=Math.max(2,Math.floor((w-6)/7)),gx=(w-cols*7+3)/2;for(let y=b[1]+6;y<214;y+=10)for(let k=0;k<cols;k++){if(r()>.3)continue;g.fillStyle=r()<.75?'rgba(255,196,120,.85)':'rgba(255,230,180,.9)';g.fillRect(b[0]+gx+k*7,y,3.6,5.4)}});
    fcTree(g,true);
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
  /* daytime view through the same window: soft sky, the same rooftops as the night skyline in light haze, a leafy tree in front */
  const dayT=(()=>{const c=document.createElement('canvas');c.width=512;c.height=440;const g=c.getContext('2d');g.scale(2,2);const q=g.createLinearGradient(0,0,0,220);q.addColorStop(0,'#a6cbea');q.addColorStop(.6,'#d6e7f3');q.addColorStop(1,'#e9f0f4');g.fillStyle=q;g.fillRect(0,0,256,220);
    const sg=g.createRadialGradient(200,34,0,200,34,110);sg.addColorStop(0,'rgba(255,253,240,.9)');sg.addColorStop(.18,'rgba(255,250,232,.5)');sg.addColorStop(1,'rgba(255,250,232,0)');g.fillStyle=sg;g.fillRect(80,0,176,160);
    const cloud=(x,y,w)=>{g.filter='blur(4px)';g.fillStyle='rgba(255,255,255,.9)';[[0,0,1],[-.32,.12,.7],[.34,.14,.66],[.12,-.2,.62]].forEach(e=>{g.beginPath();g.ellipse(x+e[0]*w,y+e[1]*w*.5,w*.36*e[2],w*.2*e[2],0,0,7);g.fill()});g.filter='blur(3px)';g.fillStyle='rgba(176,196,214,.28)';g.beginPath();g.ellipse(x,y+w*.12,w*.42,w*.06,0,0,7);g.fill();g.filter='none'};
    cloud(112,54,62);cloud(214,104,40);cloud(30,40,30);
    const bl=[[0,176,40],[38,160,30],[66,184,36],[100,150,24],[122,170,44],[164,158,30],[192,178,34],[224,164,32]],fc=['#d8d1c6','#cdd4da','#e0d9cc','#c9d0d7','#dbd5cb','#d0d6dc','#e2dbcf','#cbd2d9'];
    bl.forEach((b,i)=>{const w=b[2],h=220-b[1];g.fillStyle=fc[i];g.fillRect(b[0],b[1],w,h);
      g.fillStyle='rgba(60,70,85,.10)';g.fillRect(b[0],b[1],2,h);g.fillStyle='rgba(255,255,255,.28)';g.fillRect(b[0]+w-2,b[1],2,h);
      g.fillStyle='#9aa4ae';g.fillRect(b[0]-.5,b[1]-1.5,w+1,2.5);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(b[0]-.5,b[1]-1.5,w+1,.7);
      const cols=Math.max(2,Math.floor((w-6)/7)),gx=(w-cols*7+3)/2;for(let y=b[1]+6;y<214;y+=10)for(let k=0;k<cols;k++){const x=b[0]+gx+k*7;g.fillStyle='#8fa2b4';g.fillRect(x,y,3.6,5.4);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x,y,3.6,1.2);g.fillStyle='rgba(70,80,95,.22)';g.fillRect(x-.4,y+5.4,4.4,.8)}});
    const hz=g.createLinearGradient(0,150,0,220);hz.addColorStop(0,'rgba(226,236,244,.0)');hz.addColorStop(1,'rgba(226,236,244,.32)');g.fillStyle=hz;g.fillRect(0,150,256,70);
    fcTree(g,false);
    const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
  {const gm=LP.win.userData.glass.material;gm.map=dayT;gm.color.set(0xffffff);gm.needsUpdate=true}
  const gl=LP.win.userData.glass,sky=new T.Mesh(gl.geometry,new T.MeshBasicMaterial({map:skyT,transparent:true,opacity:0,depthWrite:false}));sky.position.copy(gl.position);sky.position.z+=.001;sky.castShadow=false;sky.userData.skip=true;LP.win.add(sky);sky.updateMatrix();
  const moonT=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.filter='blur(14px)';g.fillStyle='rgba(175,200,255,.9)';g.fillRect(40,40,176,176);g.filter='none';g.fillStyle='rgba(20,30,60,.55)';g.fillRect(124,30,8,196);g.fillRect(30,118,196,8);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t})();
  const Lmoon={light:{intensity:0},peak:0,delay:0,v:0,moon:true};const mp=pool(-2.9,.025,.62,1.35,1.6,.13,Lmoon,moonT,.18);
  const DAY={h:new T.Color(0xffffff),hg:new T.Color(0xd8cfc4),s:new T.Color(0xfff2df),f:new T.Color(0xe6ecff)},NI={h:new T.Color(0x7586bd),hg:new T.Color(0x3a2f27),s:new T.Color(0x9cb0ff),f:new T.Color(0x5a6fb4)};
  const shade0=flS.material.emissive.clone(),shadeN=new T.Color(0xffbf78),bulbD={dk:dkB.material.color.clone(),kt:ktB.material.color.clone()},bulbN=new T.Color(0xffe2b0);
  /* the room's mood is right from the first frame (no day flash for dark-mode visitors); live changes fade; lamps switch on once the room is built */
  function nightTick(dt){const want=NIGHT.on&&intro.done;NIGHT.time=want?Math.min(NIGHT.time+dt,4):Math.max(NIGHT.time-dt*2.2,0);
    NIGHT.amb=!intro.done?(NIGHT.on?1:0):clamp(NIGHT.amb+(NIGHT.on?dt/1.4:-dt/.9),0,1);const k=ease(NIGHT.amb);
    if(k===NIGHT.k&&(NIGHT.time===0||NIGHT.time===4))return;NIGHT.k=k;
    hemi.color.copy(DAY.h).lerp(NI.h,k);hemi.groundColor.copy(DAY.hg).lerp(NI.hg,k);hemi.intensity=lerp(.7,.3,k);
    sun.color.copy(DAY.s).lerp(NI.s,k);sun.intensity=lerp(.5,.12,k);fill.color.copy(DAY.f).lerp(NI.f,k);fill.intensity=lerp(.14,.07,k);
    const lampsLive=NIGHT.on||NIGHT.time>0||k>0;for(const L of lamps)if(L.light.isLight&&L.light.visible!==lampsLive)L.light.visible=lampsLive;
    for(const L of lamps){let v=clamp((NIGHT.time-L.delay)/.3,0,1);if(L.flick&&v>0&&v<1)v*=Math.sin(v*38)>-.1?1:.25;L.v=want?v:Math.min(v,k);L.light.intensity=L.peak*L.v}
    /* the moonlight patch and sky glow wait for the room: they fade in with the lamps, never before the floor exists */Lmoon.v=k*clamp(NIGHT.time/.8,0,1);flS.material.emissive.copy(shade0).lerp(shadeN,Lfl.v);flS.material.emissiveIntensity=lerp(.12,1.15,Lfl.v);
    dkB.material.color.copy(bulbD.dk).lerp(bulbN,Ldk.v);if(dome){dome.material.emissive.copy(dome0).lerp(shadeN,Lkt.v);dome.material.emissiveIntensity=lerp(1,.55,Lkt.v)*(Lkt.v>0?1:1)}ktB.material.color.copy(bulbD.kt).lerp(bulbN,Lkt.v);
    for(const m of fx){const o=m.userData.o*m.userData.lamp.v;m.material.opacity=o;m.visible=o>.002}
    sky.material.opacity=k;sky.visible=k>.002&&LP.win.visible!==false}
  const roomItems=root.children.slice();
  /* I don't cast into the shadow map (a soft blob follows me), so the map only redraws when the oven door or tray move */
  yield;const av=yield*W.Avatar();yield;root.add(av.g);av.g.traverse(o=>{if(o.isMesh)o.castShadow=false});const shb=W.blob(root,.75,.75),pos=av.g.position;
  const dropT=[];root.traverse(o=>{if(o.isMesh&&!o.userData.skip&&(o===roomItems[0]||o.userData.block||o.userData.seat||o.userData.say!==undefined))dropT.push(o)});
  /* camera: frame the whole room inside the free part of the stage, at any size */
  const cam=new T.OrthographicCamera(-1,1,1,-1,.1,60),look=new T.Vector3(0,1,0),dir=new T.Vector3(5,4.2,5);cam.position.copy(look).add(dir);cam.lookAt(look);cam.updateMatrixWorld();
  const cr=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,0),cu=new T.Vector3().setFromMatrixColumn(cam.matrixWorld,1);let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;
  for(const x of BB[0])for(const y of BB[1])for(const z of BB[2]){const p=new T.Vector3(x,y,z).sub(look),u=p.dot(cr),v=p.dot(cu);u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
  let W_=1,H_=1;
  let lastW=0,lastH=0,resB=0,lastLift=-1;const vpS=document.createElement('div'),vpL=document.createElement('div');vpS.className=vpL.className='fc-vp';vpS.style.height='100svh';vpL.style.height='100lvh';stage.appendChild(vpS);stage.appendChild(vpL);
  function size(){const r=wrap.getBoundingClientRect();if(!r.width&&lastW>1)return; /* the page is hidden, not resized */
    const nw=Math.max(1,Math.round(r.width)),nh=Math.max(1,Math.round(r.height));if(nw!==lastW||nh!==lastH){if(nw!==lastW)resB=0;lastW=nw;lastH=nh;W_=nw;H_=nh;renderer.setSize(W_,H_,false)}
    {const sv=vpS.offsetHeight,lv=vpL.offsetHeight,top=r.top+(window.scrollY||0),over=sv&&lv>sv?Math.min(top+r.height,lv)-sv:-1,lift=over>-24?Math.round(over+24):0;if(lift!==lastLift){lastLift=lift;stage.style.setProperty('--fc-lift',lift+'px')}}
    const narrow=stage.classList.contains('fc-narrow'),c=copyEl.getBoundingClientRect(),hasCopy=c.height>0,L=narrow?10:24,R=L,Tp=(opts.bleedTop>0?opts.bleedTop|0:0)+(typeof opts.roomTop==='number'&&opts.roomTop>=0?opts.roomTop:((opts.topInset|0)||(narrow?84:100)));
    if(narrow&&hasCopy)resB=Math.max(resB,H_-(c.top-r.top)+14);const B=narrow&&hasCopy?resB:(typeof opts.roomBottom==='number'&&opts.roomBottom>=0?opts.roomBottom:28);
    /* on phones the room is framed tighter: only the empty far floor corners and wall ends fall outside */
    const a0=narrow?Math.max(u0,-3.95):u0,a1=narrow?Math.min(u1,3.9):u1;av.hit.scale.set(narrow?1.9:1,narrow?1.25:1,narrow?1.9:1);
    const fw=Math.max(40,W_-L-R),fh=Math.max(40,H_-Tp-B),ppm=Math.min(fw/(a1-a0),fh/(v1-v0)),fx=L+fw/2-W_/2,fy=Tp+fh/2-H_/2,uc=(a0+a1)/2,vc=(v0+v1)/2;
    cam.left=uc-fx/ppm-W_/2/ppm;cam.right=cam.left+W_/ppm;cam.top=vc+fy/ppm+H_/2/ppm;cam.bottom=cam.top-H_/ppm;cam.updateProjectionMatrix()}
  let ready=false,roW=0,roH=0,roC=0;const ro=new ResizeObserver(()=>{if(!ready)return size();const w=wrap.clientWidth,h=wrap.clientHeight,c=copyEl.offsetHeight;
    /* shown again at the same size: the picture is still there, no need to draw it again */
    if(w&&(w!==roW||h!==roH||c!==roC)){roW=w;roH=h;roC=c;size();render()}checkVis()});ro.observe(wrap);ro.observe(copyEl);size();

  const maxSp=1.35,st={held:false,vy:0,gy:0,sit:false,seat:null,typing:false,relax:false,act:null,dest:null,path:null,tr:null,walkT:0,budget:0,wvx:0,wvz:0,amp:0,sitK:0,jump:null,ph:0,sq:9,yaw:PI,yawT:PI,idle:0,next:7,tilt:0,
    dropY:0,dropUD:{},fit:'designer',look:'designer',swap:null,tray:'home',door:0,blink:2,blinkT:0,hold:0,up:0,L:1,pk:0,bend:0,bx:0,lg:[0,0],kn:[0,0],dq:0,bake:{ph:'knead',t:0,dur:4.5},chairZ:-1.5,chairGoal:-1.5,chairAttach:false};
  const tmp=new T.Vector3(),v3=new T.Vector3(),tgt=new T.Vector3(),lastP=new T.Vector3(),hA=new T.Vector3(),hB=new T.Vector3(),hH=new T.Vector3(),tS=new T.Vector3(),tA=new T.Vector3(),tB=new T.Vector3(),trayW=BK.home.clone(),ray=new T.Raycaster(),ndc=new T.Vector2();
  let grabDy=0,downAt=null,sayT=0,moved=false,bw=0,bh=0;
  const faceCam=()=>Math.atan2(cam.position.x-pos.x,cam.position.z-pos.z);
  function cast(e,dy){const r=canvas.getBoundingClientRect();ndc.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top+(dy||0))/r.height)*2+1);ray.setFromCamera(ndc,cam)}
  function screen(p){v3.copy(p).project(cam);return[(v3.x+1)/2*W_,(1-v3.y)/2*H_]}
  const ud=(o,k)=>{for(;o&&o!==root;o=o.parent)if(o.userData[k]!==undefined)return o.userData[k]};
  const queues={};let lastLine='';
  function next(list,key){const q=queues[key]||(queues[key]=[]);if(!q.length){const s=list.slice();for(let i=s.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[s[i],s[j]]=[s[j],s[i]]}if(s.length>1&&s[0]===lastLine)s.push(s.shift());q.push(...s)}return q.shift()}
  /* a line that doesn't fit on one row breaks between its two sentences, never leaving one word alone below */
  function splitLines(t){const m=/^(.+?[.?!])\s+(\S.*)$/.exec(t);if(!m)return;bubble.style.whiteSpace='nowrap';const one=bubble.offsetHeight;bubble.style.whiteSpace='';
    if(bubble.offsetHeight<=one)return;bubble.textContent='';bubble.append(m[1],document.createElement('br'),m[2])}
  function say(t,ms,think){if(t&&t[0]==='@')t=TX[t.slice(1)];if(!t)return;if(st.sit&&st.seat&&st.seat.kind==='desk')st.csSaid=(st.csSaid||0)+1;lastLine=t;bubble.textContent=t;bubble.classList.toggle('think',!!think);splitLines(t);bw=bubble.offsetWidth;bh=bubble.offsetHeight;bubble.classList.add('on');sayT=Math.max(ms||2400,1600+t.length*60,think?3600:0)/1000;placeBubble()}
  /* outfit changes as I turn once on the spot; the swap happens at the half turn */
  function setFit(f,quiet){if(f===st.fit)return;const now=f==='none'||f==='relax'?'designer':f;st.fit=f;if(st.swap&&!st.swap.done)st.swap.to=now;else if(st.look!==now)st.swap={t:0,to:now,done:false};if(!quiet)say(FITS[f].hello)}
  const onFloor=()=>Math.abs(pos.y)<.012&&!st.sit;
  function hopOut(){const p=nav.near(pos.x,pos.z);st.jump={a:pos.clone(),b:new T.Vector3(p[0],0,p[1]),t:0,h:Math.max(.22,pos.y*.4+.28)}}
  function seated(s){st.tr=null;st.sit=true;st.seat=s;st.gy=s.y;pos.set(s.x,s.y,s.z);if(s.kind==='desk'){st.chairAttach=false;st.chairGoal=st.chairZ=s.z;cfg.chair.position.z=s.z}st.yawT=s.yaw;st.idle=0;st.next=7+Math.random()*4;st.typing=s.kind==='desk';st.relax=s.kind==='sofa';setFit(s.kind==='desk'?'designer':'relax',true);say(FITS[st.fit].hello)}
  function sitAt(s){st.sit=false;
    if(s.kind==='desk'){st.tr={k:[{x:s.x,y:s.y,z:s.z,d:.62,yaw:s.yaw,hop:.3,into:1}],i:0,t:0,from:pos.clone(),done:()=>{st.sq=.04;seated(s)}};return}
    st.tr={k:[{x:s.fx,y:0,z:s.fz,d:Math.max(.35,Math.hypot(s.fx-pos.x,s.fz-pos.z)/1.1),walk:1},{x:s.x,y:s.y,z:s.z,d:.55,yaw:s.yaw,down:1}],i:0,t:0,from:pos.clone(),done:()=>seated(s)}}
  function goTo(d){if(d.seat&&st.sit&&st.seat===d.seat)return;if(bubble.classList.contains('think')&&sayT>.15)sayT=.15;if(d.seat&&d.seat.kind==='desk'){const cx=d.clickX!==undefined&&Math.abs(d.clickX-cfg.desk.x)>.35?d.clickX:pos.x,sd=deskSide(cx);d=Object.assign({},d,{x:sd.x,z:sd.z})}if(st.fit!=='none'&&st.fit!==d.fit)setFit('none',true);st.act=null;st.typing=false;st.relax=false;st.jump=null;
    if(st.sit&&st.seat&&st.seat.kind==='desk'){const side=deskSide(d.x!==undefined&&!d.seat?d.x:pos.x);st.sit=false;st.seat=null;st.tr={k:[{x:side.x,y:0,z:side.z,d:.55,hop:.26,outOf:1}],i:0,t:0,from:pos.clone(),done:()=>{st.sq=.05;st.dest=d;st.path=null}};return}
    if(st.sit&&st.seat){const s=st.seat;st.sit=false;st.seat=null;st.tr={k:[{x:s.fx,y:0,z:s.fz,d:.5,up:1},{x:s.ax,y:0,z:s.az,d:.45,walk:1}],i:0,t:0,from:pos.clone(),done:()=>{st.dest=d;st.path=null}};return}
    st.tr=null;st.sit=false;st.seat=null;st.dest=d;st.path=null}
  const deskSide=x=>cfg.desk.sides[x>=cfg.desk.x?0:1];
  const zoneAt=(x,z)=>{let best=null,bd=1e9;for(const q of cfg.zones){const d=Math.hypot(x-q.ax,z-q.az);if(d<q.r&&d<bd){bd=d;best=q}}return best};
  const nearestSofa=(x,z)=>cfg.sofa.reduce((a,b)=>Math.hypot(b.x-x,b.z-z)<Math.hypot(a.x-x,a.z-z)?b:a);
  function arrive(){const d=st.dest;st.path=null;st.dest=null;st.wvx=st.wvz=0;if(!d)return;
    if(d.seat){sitAt(d.seat);return}
    if(d.fit){st.yawT=d.yaw===null||d.yaw===undefined?faceCam():d.yaw;st.act=d.fit;st.bake={ph:'knead',t:0,dur:4.5};st.idle=0;if(d.fit!==st.fit)setFit(d.fit);else say(FITS[d.fit].hello);return}
    st.yawT=faceCam();setFit('none',true)}

  /* ---------- activity icons ---------- */
  const ctlEl=stage.querySelector('.fc-ctl'),pins=opts.controls==='pins',btns={};
  function goKey(k){if(!intro.done)return;st.idle=0;if(k==='relax')goTo({seat:nearestSofa(pos.x,pos.z),x:0,z:0});else goTo(cfg.zones.find(z=>z.fit===k))}
  if(ctlEl)CTL_KEYS.forEach(k=>{const b=document.createElement('button');b.type='button';b.className='fc-ic';b.setAttribute('aria-label',TX.labels[k]);
    b.innerHTML=(opts.controls==='hotbar'?'<span class="fc-num" aria-hidden="true">'+(CTL_KEYS.indexOf(k)+1)+'</span>':'')+'<svg viewBox="0 0 24 24" aria-hidden="true">'+ICONS[k]+'</svg><span class="fc-tip"></span>';b.lastChild.textContent=TX.labels[k];
    b.addEventListener('pointerdown',e=>e.stopPropagation());b.addEventListener('click',e=>{e.stopPropagation();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');goKey(k)});ctlEl.appendChild(b);btns[k]=b});
  let activeKey='',over=false;const PV=new T.Vector3();
  const onKey=e=>{if(!ctlEl||opts.controls!=='hotbar'||!over||e.metaKey||e.ctrlKey||e.altKey)return;const i=+e.key;if(i>=1&&i<=5){const k=CTL_KEYS[i-1];btns[k].click();e.preventDefault()}};
  stage.addEventListener('pointerenter',()=>over=true);stage.addEventListener('pointerleave',()=>over=false);addEventListener('keydown',onKey);
  function syncCtl(t){if(!ctlEl)return;const k=st.sit&&st.relax?'relax':st.sit&&st.typing?'designer':st.act||'';
    if(k!==activeKey){activeKey=k;for(const q in btns){btns[q].classList.toggle('on',q===k);btns[q].classList.toggle('here',q===k)}}
    if(pins&&intro.done)CTL_KEYS.forEach((q,i)=>{const p=PIN[q];PV.set(p[0],p[1]+Math.sin(t*2+i*1.3)*.04,p[2]);const s=screen(PV);btns[q].style.transform=`translate3d(${(s[0]-18).toFixed(1)}px,${(s[1]-41).toFixed(1)}px,0)`})}
  /* ---------- pointer ---------- */
  canvas.addEventListener('pointerdown',e=>{if(!intro.done)return;downAt=[e.clientX,e.clientY];moved=false;cast(e);
    if(ray.intersectObject(av.hit).length){st.held=true;st.sit=false;st.seat=null;st.typing=st.relax=false;st.act=null;st.jump=st.dest=st.path=st.tr=null;st.chairAttach=false;st.chairGoal=cfg.desk.z;if(st.tray!=='in')st.tray='home';canvas.classList.add('grabbing');canvas.setPointerCapture(e.pointerId);
      const r=canvas.getBoundingClientRect(),s=screen(pos);grabDy=s[1]-(e.clientY-r.top);tgt.copy(pos);st.dropY=st.gy;st.dropUD={};say(next(TX.grab,'grab'),1200)}});
  canvas.addEventListener('touchstart',e=>{if(st.held)e.preventDefault()},{passive:false});
  /* only the floor and real surfaces count as places to put me down; walls, sills, shelves and frames do not */
  /* open hand over me, pointing hand over the spots I can walk to, the normal arrow elsewhere */
  function hov(e){if(e.pointerType!=='mouse'||!intro.done)return;cast(e);const onAv=ray.intersectObject(av.hit).length>0;let spot=false;
    if(!onAv){const h=ray.intersectObject(root,true).find(h=>!h.object.userData.skip&&!ud(h.object,'av'));spot=!!h&&(ud(h.object,'sofa')||!!zoneAt(h.point.x,h.point.z))}
    canvas.classList.toggle('fc-av',onAv);canvas.classList.toggle('fc-spot',spot)}
  let hq=null;
  canvas.addEventListener('pointerleave',()=>{hq=null;canvas.classList.remove('fc-av','fc-spot')});
  canvas.addEventListener('pointermove',e=>{if(downAt&&Math.hypot(e.clientX-downAt[0],e.clientY-downAt[1])>7)moved=true;if(!st.held){if(!hq)requestAnimationFrame(()=>{const q=hq;hq=null;if(q&&!st.held)hov(q)});hq=e;return}
    cast(e,grabDy);for(const h of ray.intersectObjects(dropT,false)){const o=h.object,p=h.point;if(o.userData.block)break;if(!h.face)continue;if(v3.copy(h.face.normal).transformDirection(o.matrixWorld).y<.6)continue;
      if(p.x<-3.5||p.x>3.5||p.z<-2.32||p.z>2.3||p.y>1.05)continue;if(p.y>.03&&!(o.userData.seat||ud(o,'say')))continue;if(ud(o,'outfit')==='rider')continue;
      tgt.copy(p);st.dropY=p.y;st.dropUD={seat:o.userData.seat,sofa:ud(o,'sofa'),say:ud(o,'say')};break}});
  function release(e){canvas.classList.remove('grabbing');
    if(st.held){st.held=false;st.idle=0;st.gy=st.dropY;st.vy=0}
    else if(downAt&&!moved){cast(e);st.idle=0;const h=ray.intersectObject(root,true).find(h=>!h.object.userData.skip&&!ud(h.object,'av'));
      if(h){if(ud(h.object,'sofa'))goTo({seat:nearestSofa(h.point.x,h.point.z),x:0,z:0});else{const z=zoneAt(h.point.x,h.point.z);if(z)goTo(Object.assign({},z,{clickX:h.point.x}));else goTo({x:h.point.x,z:h.point.z})}}}
    downAt=null}
  canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release);
  function land(u){st.sq=0;u=u||{};
    if(u.seat){const s=u.sofa?nearestSofa(pos.x,pos.z):cfg.desk;if(Math.hypot(pos.x-s.x,pos.z-s.z)<.7){seated(s);return}}
    if(Math.abs(pos.y)<.012){const z=zoneAt(pos.x,pos.z);if(z)goTo(z);else{setFit('none',true);if(nav.blocked(pos.x,pos.z))hopOut();say(next(TX.drop,'drop'))}}
    else{setFit('none',true);say(u.say||next(TX.drop,'drop'))}}

  /* ---------- build-in intro ---------- */
  const intro={t:-.4,done:reduced,items:[],end:0};
  {const rest=[];roomItems.forEach((o,i)=>{const it={o,p:o.position.clone(),s:o.scale.clone(),kind:i===0?'floor':o.userData.block?'wall':'item'};intro.items.push(it);if(it.kind==='floor'){it.d=0;it.dur=.6}else if(it.kind==='wall'){it.d=.28;it.dur=.6}else rest.push(it)});
    rest.forEach(it=>{it.k=(it.p.x+3.8)*.55+(it.p.z+2.6)});rest.sort((a,b)=>a.k-b.k);rest.forEach((it,i)=>{it.d=.6+i*.06;it.dur=.55});intro.av=.6+rest.length*.06+.2;intro.end=intro.av+.6}
  function runIntro(dt){intro.t+=dt;const t=intro.t;
    for(const it of intro.items){const q=clamp((t-it.d)/it.dur,0,1),o=it.o;o.visible=q>0;if(!o.visible)continue;const e=back(q);
      const c3=1-Math.pow(1-q,3);
      if(it.kind==='floor'){const s=lerp(.35,1,c3);o.scale.set(it.s.x*s,it.s.y,it.s.z*s)}
      else if(it.kind==='wall'){const s=Math.max(.001,c3);o.scale.set(it.s.x,it.s.y*s,it.s.z);o.position.y=it.p.y*s}
      else{const s=Math.max(.001,soft(q));o.scale.set(it.s.x*s,it.s.y*s,it.s.z*s);o.position.y=it.p.y-(1-c3)*.12}}
    const qa=clamp((t-intro.av)/.5,0,1);av.g.visible=shb.visible=qa>0;av.g.scale.setScalar(Math.max(.001,soft(qa)));
    if(t>=intro.end)finishIntro()}
  function finishIntro(){intro.done=true;stage.classList.add('fc-built');for(const it of intro.items){it.o.visible=true;it.o.scale.copy(it.s);it.o.position.copy(it.p)}av.g.visible=shb.visible=true;av.g.scale.setScalar(1);freeze();renderer.shadowMap.needsUpdate=true;
    setTimeout(()=>{if(!dead)say(TX.greeting,3600)},250)}
  /* everything that never moves keeps its matrix, so each frame only updates me, the oven door and the tray */
  function freeze(){const live=new Set([av.g,shb,BK.door,BK.tray,BK.dough,cfg.chair]);const walk=o=>{if(live.has(o))return;o.updateMatrix();o.matrixAutoUpdate=false;o.children.forEach(walk)};root.children.forEach(walk);mergeStatic(live)}
  /* draw calls: the room is ~900 small meshes, and most never move. Each group of still, opaque meshes that share a
     material becomes one mesh (same material, same shadows), so a frame costs a few dozen draws instead of ~900.
     The originals stay where they are on layer 1: the camera and the shadow map skip them, the pointer ray still hits
     them, so hover, clicks and drops behave as before. */
  let merged=false;
  const mergeOk=o=>{const g=o.geometry,mt=o.material;if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!g||!g.isBufferGeometry||Array.isArray(mt)||!mt||mt.visible===false||mt.transparent||o.customDepthMaterial||o.customDistanceMaterial||o.children.length||(g.morphAttributes&&Object.keys(g.morphAttributes).length))return false;
    for(const n in g.attributes){const at=g.attributes[n];if(at.isInterleavedBufferAttribute||!(at.array instanceof Float32Array))return false}return !!g.attributes.position};
  const mergeKey=o=>{const g=o.geometry;return [o.material.uuid,Object.keys(g.attributes).sort().map(n=>n+g.attributes[n].itemSize).join(','),o.castShadow?1:0,o.receiveShadow?1:0,o.renderOrder,o.frustumCulled?1:0].join('|')};
  /* bakes each mesh's transform (relative to `host`) into one geometry per group and adds it to `host` */
  const mergeQ=[];let mergeRun=false;
  /* merging is spread over short slices of idle time, so it never blocks scrolling or taps */
  function mergeInto(host,groups,rel){for(const list of groups.values())if(list.length>1)mergeQ.push([host,list,rel]);if(!mergeRun){mergeRun=true;setTimeout(mergeSlice,0)}}
  function mergeSlice(){if(dead){mergeQ.length=0;mergeRun=false;return}const t0=performance.now();while(mergeQ.length&&performance.now()-t0<8){const [h,l,r]=mergeQ.shift();try{mergeOne(h,l,r)}catch(err){console.warn('scene merge skipped',err)}}
    renderer.shadowMap.needsUpdate=true;if(mergeQ.length)setTimeout(mergeSlice,0);else mergeRun=false}
  function mergeOne(host,list,rel){const m4=new T.Matrix4();{const o0=list[0],names=Object.keys(o0.geometry.attributes),parts=[];let total=0;
      for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();rel(m4,o);g.applyMatrix4(m4);
        if(m4.determinant()<0){/* a mirrored copy: swap two corners of every triangle so its faces still point out */
          for(const n of names){const at=g.attributes[n],a=at.array,sz=at.itemSize;for(let t=0;t+2<at.count;t+=3)for(let c=0;c<sz;c++){const i1=(t+1)*sz+c,i2=(t+2)*sz+c,v=a[i1];a[i1]=a[i2];a[i2]=v}}}
        parts.push(g);total+=g.attributes.position.count}
      const geo=new T.BufferGeometry();for(const n of names){const sz=o0.geometry.attributes[n].itemSize,arr=new Float32Array(total*sz);let off=0;for(const g of parts){arr.set(g.attributes[n].array,off);off+=g.attributes[n].array.length}geo.setAttribute(n,new T.BufferAttribute(arr,sz))}
      parts.forEach(g=>g.dispose());geo.computeBoundingSphere();geo.computeBoundingBox();
      const mm=new T.Mesh(geo,o0.material);mm.castShadow=o0.castShadow;mm.receiveShadow=o0.receiveShadow;mm.renderOrder=o0.renderOrder;mm.frustumCulled=o0.frustumCulled;mm.userData.skip=true;mm.userData.merged=true;mm.raycast=()=>{};
      host.add(mm);if(host===root){mm.matrixAutoUpdate=false;mm.updateMatrix()}for(const o of list)o.layers.set(1)}}
  function mergeStatic(live){if(merged)return;merged=true;try{
    ray.layers.enable(1);/* first, so nothing changes if the ray isn't ready */
    /* the room: still meshes, baked into the room group */
    root.updateMatrixWorld(true);const inv=new T.Matrix4().copy(root.matrixWorld).invert(),groups=new Map();
    const walk=o=>{if(live.has(o)||o.visible===false)return;if(o.matrixAutoUpdate===false&&mergeOk(o)){const k=mergeKey(o);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o)}o.children.forEach(walk)};
    root.children.forEach(walk);
    mergeInto(root,groups,(m,o)=>m.multiplyMatrices(inv,o.matrixWorld));
    
    /* me: the hair is hundreds of little curls that never move on their own; each curl group becomes a few meshes */
    av.g.traverse(gp=>{if(!gp.isGroup)return;const kids=gp.children.filter(c=>mergeOk(c));if(kids.length<20)return;const gs=new Map();
      for(const o of kids){o.updateMatrix();const k=mergeKey(o);if(!gs.has(k))gs.set(k,[]);gs.get(k).push(o)}
      mergeInto(gp,gs,(m,o)=>m.copy(o.matrix))});
    renderer.shadowMap.needsUpdate=true}catch(err){console.warn('scene merge skipped',err)}}

  /* start standing in the middle of the room, facing the visitor, in normal clothes */
  {pos.set(.55,0,.7);st.fit='none';st.yaw=st.yawT=faceCam();subEl.textContent=FITS.none.sub}
  nightTick(0);/* night mood applied before the very first frame */
  if(!intro.done){for(const it of intro.items)it.o.visible=false;av.g.visible=shb.visible=false}else{freeze();stage.classList.add('fc-built')}

  /* ---------- frame ---------- */
  function placeBubble(){av.head.getWorldPosition(hH);hH.y+=st.look==='baker'?.5:st.look==='rider'?.36:.31;const s=screen(hH);const x=clamp(s[0]-bw/2,8,Math.max(8,W_-bw-8)),y=Math.max(8,s[1]-bh-14);
    bubble.style.transform=`translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;bubble.style.setProperty('--tx',clamp(s[0]-x,14,Math.max(14,bw-14)).toFixed(1)+'px')}
  /* ---------- case studies: while I'm at the desk, a card above my head swipes through my work ----------
     opts.cases={items:[{title,tag,line,href,img}],label,cta,cardMs,restMs}; the card stays up for cardMs, then steps aside for restMs so a normal thought can show */
  const CS=opts.cases&&Array.isArray(opts.cases.items)?opts.cases.items.filter(c=>c&&c.title):[];
  const csEl=CS.length?document.createElement('div'):null,csHost=csEl?document.createElement('div'):null;if(csHost)csHost.className='fc-root fc-case-host';let csTouch=-1e9,csOn=false,csSince=0,csPhase='card',csT=0,csSlideT=0,csHold=false,csIdx=0,csLast=0,csBW=0,csBH=0;
  let csPos=null,csFullH=0,csRect=null,csVW=0;const csDirty=()=>{csRect=null};addEventListener('scroll',csDirty,{passive:true});addEventListener('resize',csDirty,{passive:true});const csCard=(opts.cases&&+opts.cases.cardMs)||35000,csRest=(opts.cases&&+opts.cases.restMs)||11000,csEach=csCard/Math.max(1,CS.length);
  if(csEl){csEl.className='fc-case'+((document.documentElement.clientWidth||innerWidth)<600?' mobile':'');csEl.setAttribute('role','region');csEl.setAttribute('aria-label',(opts.cases.label||'On my desk')+': case studies');
    const card=document.createElement('div');card.className='card';csHost.appendChild(csEl);document.body.appendChild(csHost);const head=document.createElement('div');head.className='head';
    const eb=document.createElement('span');eb.className='eyebrow';eb.innerHTML='<i></i>';eb.append(opts.cases.label||'On my desk');
    const nav=document.createElement('span');nav.className='fc-arrows';
    const chev=d=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="'+(d<0?'M15 18l-6-6 6-6':'M9 18l6-6-6-6')+'"/></svg>';
    [[-1,'Previous case study'],[1,'Next case study']].forEach(([d,l])=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',l);b.innerHTML=chev(d);b.addEventListener('click',()=>{csShow(csIdx+d);csSlideT=performance.now()});nav.appendChild(b)});
    if(CS.length<2)nav.style.display='none';
    csEl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();e.stopPropagation();csShow(csIdx+(e.key==='ArrowLeft'?-1:1));csSlideT=performance.now()}});
    const body=document.createElement('a');body.className='body';body.href=(CS[0]&&CS[0].href)||'/work';body.setAttribute('aria-label',CS[0]?CS[0].title+' case study':'Selected work');head.append(eb,nav);card.append(head,body);csEl.appendChild(card);
    ['pointerenter','focusin'].forEach(e=>csEl.addEventListener(e,()=>{csHold=true}));['pointerleave','focusout'].forEach(e=>csEl.addEventListener(e,()=>{csHold=false}));
    ['pointerdown','pointerup','click'].forEach(e=>csEl.addEventListener(e,ev=>ev.stopPropagation()));['pointerdown','click','keydown','wheel','touchstart'].forEach(e=>csEl.addEventListener(e,()=>{csTouch=performance.now()},{passive:true}))}
  const csArrow='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  function csShow(i){if(!csEl)return;csPos=null;csIdx=(i+CS.length)%CS.length;const c=CS[csIdx],a=csEl.querySelector('.body');a.href=c.href||'#';a.setAttribute('aria-label',c.title+' case study');a.textContent='';
    const th=document.createElement('span');th.className='thumb fade';if(c.img){const im=document.createElement('img');im.src=c.img;im.alt='';im.loading='lazy';th.appendChild(im)}
    const tx=document.createElement('span');tx.className='txt fade';const tg=document.createElement('span');tg.className='tag';tg.textContent=c.tag||'';
    const mid=document.createElement('span');mid.className='mid';const tt=document.createElement('span');tt.className='ttl';tt.textContent=c.title;const ln=document.createElement('span');ln.className='line';ln.textContent=c.line||'';mid.append(tt,ln);
    const go=document.createElement('span');go.className='go';go.textContent=(opts.cases.cta||'View case study')+' ';go.insertAdjacentHTML('beforeend',csArrow);tx.append(tg,mid,go);a.append(th,tx);
    csEl.setAttribute('aria-label',(opts.cases.label||'On my desk')+': '+c.title+', '+(csIdx+1)+' of '+CS.length);csBW=0}
  function csVis(v){csEl.classList.toggle('on',v);stage.classList.toggle('fc-cs-hide',v)}
  const csV=new T.Vector3();
  function csTick(){if(!csEl)return;const now=performance.now(),dt=csLast?Math.min(100,now-csLast):0;csLast=now;
    const at=intro.done&&st.sit&&st.seat&&st.seat.kind==='desk'&&!st.held;
    if(at&&!csOn){if(!csSince)csSince=now;if((st.csSaid||0)===1&&sayT<=0&&!st.csNudge){st.csNudge=true;st.idle=Math.max(st.idle,st.next-4)}if(((st.csSaid||0)>=2&&sayT<=0&&now-csSince>700)||(!st.csSeen&&(st.csSaid||0)>=1&&sayT<=0&&thinkShown>1.3)||(st.csForce&&now-csSince>300)){st.csForce=false;st.csSeen=true;csOn=true;csPhase='card';csT=csSlideT=now;csShow(csIdx);csVis(true)}}
    else if(!at){csSince=0;st.csSaid=0;st.csNudge=false;st.csSeen=false;if(csOn){csOn=false;csVis(false)}}
    if(!csOn)return;
    if(csHold||now-csTouch<12000){csT+=dt;csSlideT+=dt}
    else if(csPhase==='card'){if(CS.length>1&&now-csSlideT>csEach){csSlideT=now;csShow(csIdx+1)}if(now-csT>csCard){csPhase='rest';csT=now;csVis(false);thinkQuiet=99;st.idle=Math.max(st.idle,st.next)}}
    else if(now-csT>csRest||st.csForce){st.csForce=false;csPhase='card';csT=csSlideT=now;csShow(csIdx+1);csVis(true)}
    if(csPhase!=='card')return;
    if(!csBW){const m=csEl.classList.contains('mini');csEl.classList.remove('mini');csFullH=csEl.offsetHeight;csEl.classList.toggle('mini',m);csBW=csEl.offsetWidth;csBH=csEl.offsetHeight}
    av.head.getWorldPosition(csV);csV.y+=.5;const p=screen(csV),narrow=stage.classList.contains('fc-narrow');
    const hc='fc-root fc-case-host'+(stage.classList.contains('fc-dark')?' fc-dark':'')+(narrow?' fc-narrow':'');if(csHost.className!==hc){csHost.className=hc;csBW=0;return}
    /* stay clear of anything layered over the top of the scene (the site header): opts.cases.top px below the component's top */
    const minY=(opts.bleedTop>0?opts.bleedTop|0:0)+((opts.cases&&+opts.cases.top)||8);
    /* viewport position of the scene, so the card can sit centred over my head anywhere in the window */
    if(!csRect){csRect=wrap.getBoundingClientRect();csVW=document.documentElement.clientWidth||innerWidth}const r=csRect,vw=csVW;
    const phone=vw<600;if(phone!==csEl.classList.contains('mobile')){csEl.classList.toggle('mobile',phone);csBW=0;csPos=null;return}
    let vx=phone?(vw-csBW)/2:clamp(r.left+p[0]-csBW/2,16,Math.max(16,vw-csBW-16)),y=p[1]-csBH-24;
    /* always above my head: keep clear of the header when there's room, but never slide down onto my head */
    /* phones: if the full card would reach past my hair, use the shorter layout */
    const mini=phone&&minY+csFullH>p[1]+8;if(mini!==csEl.classList.contains('mini')){csEl.classList.toggle('mini',mini);csBW=0;csPos=null;return}
    if(y<minY&&(phone||minY+csBH<=p[1]-4))y=minY;
    csEl.classList.toggle('nodots',p[1]-(y+csBH)<20);
    const tx=Math.round(r.left+p[0]-vx);
    /* whole pixels in page coordinates, and ignore the small head bob while I type, so the card and its arrows stay perfectly still */
    const X=Math.round(vx+(scrollX||0)),Y=Math.round(r.top+y+(scrollY||0));
    if(csPos&&Math.abs(X-csPos[0])<4&&Math.abs(Y-csPos[1])<4)return;csPos=[X,Y];
    csEl.style.transform=`translate3d(${X}px,${Y}px,0)`;csEl.style.setProperty('--tx',clamp(tx,22,Math.max(22,csBW-22))+'px')}
  /* ---------- ongoing thoughts: tells visitors there is more going on; one click opens my case studies ---------- */
  const thinkEl=CS.length?document.createElement('button'):null;let thinkW=0,thinkPos=null,thinkPeekT=0;
  if(thinkEl){thinkEl.type='button';thinkEl.className='fc-think';const lbl=(opts.cases&&opts.cases.prompt)||'See what I’m working on';thinkEl.setAttribute('aria-label','What\u2019s on my mind?');thinkEl.innerHTML='<span class="hit" aria-hidden="true"></span><span class="d" aria-hidden="true"><i></i><i></i><i></i></span><span class="l"></span>';thinkEl.querySelector('.l').textContent=lbl;wrap.appendChild(thinkEl);
    ['pointerdown','pointerup'].forEach(e=>thinkEl.addEventListener(e,ev=>ev.stopPropagation()));
    thinkEl.addEventListener('click',ev=>{ev.stopPropagation();if(!intro.done)return;st.idle=0;
      /* at the desk the thought is my work; anywhere else it's simply what's on my mind */
      if(st.sit&&st.seat&&st.seat.kind==='desk')st.csForce=true;else say(next(FITS[st.fit].think,st.fit),2600,true)})}
  const thinkV=new T.Vector3();
  /* pacing: after I've said something, pause a little (like a person would) before the next "..." fades in */
  let thinkQuiet=0,thinkPause=3,thinkCW=0,thinkShown=0;
  const moving=()=>!!(st.held||st.jump||st.tr||(st.path&&st.path.length)||st.dest);
  function thinkTick(dt){if(!thinkEl)return;
    /* like a Sim: no thoughts while walking or being carried; once I've stopped, settle a few seconds first */
    if(moving()){thinkQuiet=0;thinkPause=3+Math.random()*2;thinkShown=0}else if(sayT>0){thinkQuiet=0;thinkPause=st.sit&&st.seat&&st.seat.kind==='desk'&&!csOn&&!st.csSeen?.5:4+Math.random()*2}else thinkQuiet+=dt;
    const show=intro.done&&sayT<=0&&thinkQuiet>thinkPause&&!(csOn&&csPhase==='card')&&!st.held&&!st.jump&&!st.csForce;
    thinkEl.classList.toggle('on',show);thinkShown=show?thinkShown+dt:0;if(!show)return;
    const work=st.sit&&st.seat&&st.seat.kind==='desk';if(work!==thinkEl.classList.contains('work')){thinkEl.classList.toggle('work',work);thinkEl.setAttribute('aria-label',work?thinkEl.querySelector('.l').textContent:'What’s on my mind?');thinkW=0;thinkPos=null}
    /* the label peeks out now and then (touch screens have no hover) */
    thinkPeekT+=dt;const peek=work&&thinkPeekT%12>9.5;if(peek!==thinkEl.classList.contains('peek'))thinkEl.classList.toggle('peek',peek);
    /* measure once: the dots-only width (cw) and the width with the label out (thinkW) */
    if(!thinkW){const l=thinkEl.querySelector('.l');thinkCW=thinkEl.offsetWidth-l.offsetWidth;thinkW=thinkCW+(work?l.scrollWidth+8:0)}
    /* same anchor and height as my speech bubbles: dots centred over my head, the label grows to the right so the dots never move */
    av.head.getWorldPosition(thinkV);thinkV.y+=st.look==='baker'?.5:st.look==='rider'?.36:.31;const s=screen(thinkV);
    const x=Math.round(clamp(s[0]-thinkCW/2,8,Math.max(8,W_-thinkW-8))),y=Math.round(Math.max(8,s[1]-32-14));
    if(thinkPos&&Math.abs(x-thinkPos[0])<3&&Math.abs(y-thinkPos[1])<3)return;thinkPos=[x,y];
    thinkEl.style.transform=`translate3d(${x}px,${y}px,0)`;thinkEl.style.setProperty('--tx',clamp(s[0]-x,10,Math.max(10,thinkW-10))+'px')}
  function update(dt,t){
    if(!intro.done)runIntro(dt);nightTick(dt);csTick();thinkTick(dt);
    let pose='idle',fake=-1;
    if(st.held){pose='held';const k=1-Math.exp(-dt*16);lastP.copy(pos);pos.x=lerp(pos.x,tgt.x,k);pos.y=lerp(pos.y,tgt.y+.4,k);pos.z=lerp(pos.z,tgt.z,k);
      const sx=((pos.x-lastP.x)-(pos.z-lastP.z))/dt*.7;st.tilt=lerp(st.tilt,clamp(-sx*.12,-.6,.6),.2);st.yawT=faceCam()}
    else if(st.tr){const R=st.tr,K=R.k[R.i];R.t+=dt;const q=Math.min(1,R.t/K.d),e=ease(q);pos.set(lerp(R.from.x,K.x,e),lerp(R.from.y,K.y,e),lerp(R.from.z,K.z,e));if(K.hop)pos.y+=Math.sin(q*PI)*K.hop;
      if(K.yaw!==undefined)st.yawT=K.yaw;else if(K.walk){const dx=K.x-R.from.x,dz=K.z-R.from.z;if(Math.hypot(dx,dz)>.02)st.yawT=Math.atan2(dx,dz)}
      if(R.t<=dt+1e-6&&K.chair!==undefined)st.chairGoal=K.chair;st.chairAttach=!!K.attach;
      if(K.walk){pose='walk';fake=.35+.65*Math.sin(q*PI)}else if(K.down)pose=q>.12?'sit':'idle';else if(K.up)pose=q<.55?'sit':'idle';else if(K.sat)pose='sit';else if(K.into)pose=q>.3?'sit':'hop';else if(K.outOf)pose=q<.35?'sit':'hop';
      if(q>=1){R.i++;R.t=0;R.from=pos.clone();if(R.i>=R.k.length){st.tr=null;st.chairAttach=false;if(R.done)R.done()}}}
    else if(st.jump){pose='air';const j=st.jump;j.t+=dt/(j.dur||.45);const q=Math.min(1,j.t);pos.lerpVectors(j.a,j.b,ease(q));pos.y+=Math.sin(q*PI)*j.h;if(q>=1){st.jump=null;st.sq=.05;st.gy=0}}
    else if(pos.y>st.gy+.001&&!st.sit){pose='air';st.vy-=9.8*dt;pos.y+=st.vy*dt;if(pos.y<=st.gy){pos.y=st.gy;st.vy=0;land(st.dropUD)}}
    else if(st.dest&&!st.path&&!st.sit&&!st.swap){if(!onFloor()||nav.blocked(pos.x,pos.z))hopOut();else{st.path=nav.path([pos.x,pos.z],[st.dest.x,st.dest.z]);let len=0,p=[pos.x,pos.z];for(const q of st.path){len+=Math.hypot(q[0]-p[0],q[1]-p[1]);p=q}st.walkT=0;st.budget=len/maxSp*1.7+2;pose='walk'}}
    else if(st.path){pose='walk';st.walkT+=dt;const w=st.path[0],dx=w[0]-pos.x,dz=w[1]-pos.z,d=Math.hypot(dx,dz)||1e-6,fin=st.path.length===1,want=fin?Math.min(maxSp,Math.max(.3,d*2.6)):maxSp,k=1-Math.exp(-dt*(fin?10:6.5));
      st.wvx=lerp(st.wvx,dx/d*want,k);st.wvz=lerp(st.wvz,dz/d*want,k);pos.x+=st.wvx*dt;pos.z+=st.wvz*dt;if(Math.hypot(st.wvx,st.wvz)>.04)st.yawT=Math.atan2(st.wvx,st.wvz);
      if(d<(fin?.05:.2)||st.walkT>st.budget){if(fin||st.walkT>st.budget){const l=st.path[st.path.length-1];pos.x=l[0];pos.z=l[1];arrive()}else st.path.shift()}}
    else if(intro.done){st.idle+=dt;if(st.act!=='baker'&&st.idle>st.next&&!st.swap&&sayT<=0&&!moving()&&(!thinkEl||thinkShown>2.5)){st.idle=0;st.next=12+Math.random()*8;say(next(FITS[st.fit].think,st.fit),2600,true)}}

    /* baking: knead, tray into the oven, check the watch; next round the tray comes back out */
    let bk=null,bkS=0,kneading=false;const kn=.5-.5*Math.cos(t*3.4);
    if(st.act==='baker'&&pose==='idle'&&!st.swap){const B=st.bake;B.t+=dt;
      if(B.ph==='knead'){if(Math.hypot(pos.x-BK.A[0],pos.z-BK.A[1])>.02){const k=1-Math.exp(-dt*5);pos.x=lerp(pos.x,BK.A[0],k);pos.z=lerp(pos.z,BK.A[1],k);bkS=Math.sin(t*11)*.3;B.t=0}else kneading=true;st.yawT=PI;
        if(B.t>B.dur)st.bake={ph:'seq',t:0,i:0,seq:st.tray==='in'?BK.TAKE:BK.PLACE,from:[pos.x,pos.z],trFrom:st.tray}}
      else{const S=B.seq[B.i];bk=S;const q=Math.min(1,B.t/S.d),e=ease(q);B.e=e;pos.x=lerp(B.from[0],S.to[0],e);pos.z=lerp(B.from[1],S.to[1],e);if(S.walk)bkS=Math.sin(q*PI*4)*.34*Math.sin(q*PI);
        if(S.say&&!B.said){B.said=true;say(S.say,S.d>2?2600:1600,!!S.think)}
        if(q>=1){if(S.tr){B.trFrom=S.tr;st.tray=S.tr==='home'||S.tr==='in'?S.tr:'hand'}B.i++;B.t=0;B.said=false;B.from=[pos.x,pos.z];if(B.i>=B.seq.length)st.bake={ph:'knead',t:0,dur:6}}}}
    else if(st.tray!=='in')st.tray='home';
    {const cz=st.chairAttach?pos.z:lerp(st.chairZ,st.chairGoal,1-Math.exp(-dt*7));if(Math.abs(cz-st.chairZ)>1e-5){st.chairZ=cz;cfg.chair.position.z=cz;renderer.shadowMap.needsUpdate=true}}
    st.door=lerp(st.door,bk&&bk.door?1:0,1-Math.exp(-dt*6));const dr=st.door*1.42;if(Math.abs(BK.door.rotation.x-dr)>.0005){BK.door.rotation.x=dr;renderer.shadowMap.needsUpdate=true}BK.glow.material.opacity=.35+.3*(st.tray==='in'?1:0);
    if(st.look==='baker')av.pin.visible=st.act!=='baker';
    if(pose!=='walk'){st.wvx*=Math.exp(-dt*12);st.wvz*=Math.exp(-dt*12)}
    if(st.sit&&!st.held)pose='sit';if(pose!=='held')st.tilt=lerp(st.tilt,0,.15);

    /* ---------- pose: decide targets, place the body, then aim the arms ---------- */
    const kp=1-Math.exp(-dt*14),sp=fake>=0?fake:clamp(Math.hypot(st.wvx,st.wvz)/maxSp,0,1);st.amp=lerp(st.amp,pose==='walk'?sp:0,1-Math.exp(-dt*9));
    st.ph+=dt*9.5*(.3+.7*st.amp)*(st.amp>.02?1:0);const sw=Math.sin(st.ph)*.74*st.amp,dn=Math.sin(t*7)*.3,airy=pose==='held'||(pose==='air'&&!st.jump);
    st.sitK=lerp(st.sitK,pose==='sit'?1:0,1-Math.exp(-dt*10));st.pk=lerp(st.pk,bk&&bk.c?1:0,1-Math.exp(-dt*6));
    st.bend=lerp(st.bend,bk?(bk.c?.55+(bk.lean||0):0):kneading?.05+.05*kn:0,1-Math.exp(-dt*(kneading?10:6)));
    const act=pose==='idle'&&!st.swap?st.act:null,typing=pose==='sit'&&st.typing,relax=pose==='sit'&&st.relax,mouse=typing&&(t%8)>5;let bodyX=st.amp*.09,bodyY=0,headX=0;const aim=[null,null];
    for(let i=0;i<2;i++){const s=i?1:-1;let ax=(i?sw:-sw)*.85,az=s*.09,hy=null;
      if(pose==='held'){ax=0;az=s*2.7}else if(airy){ax=0;az=s*1.9}
      else if(pose==='hop'){ax=-.25;az=s*.55}
      else if(st.swap&&pose==='idle'){ax=0;az=s*(.09+.5*Math.sin(Math.min(1,st.swap.t)*PI))}
      else if(typing){headX=.12;if(i===0&&mouse){ax=-1.24+Math.sin(t*1.9)*.035;az=-.03+Math.sin(t*1.3)*.07}else{ax=-1.25+Math.max(0,Math.sin(t*(i?13:15)+i*2))*.05;az=(i?-.16:.34)+Math.sin(t*.8+i*1.7)*.06}}
      else if(relax){ax=-.38;az=s*.34;bodyX=-.2;headX=-.14}
      else if(pose==='sit'){ax=-.55}
      else if(act==='baker'){if(kneading){hy=.99-.022*kn+(i?.006:-.006)*Math.sin(t*1.7);az=s*-.3+Math.sin(t*1.7)*.03;headX=.26}else if(bk){if(bk.watch){headX=.34;if(i){ax=-1.2;az=-.62}}else if(bk.hy!==undefined){hy=bk.hy;az=s*-.28}}}
      else if(act==='photo'){ax=lerp(-.92,-2.48,st.up);az=s*-.27;headX=-.04*st.up}
      else if(act==='rider'){ax=.12;az=s*.5;bodyY=Math.sin(t*1.1)*.14}
      aim[i]={ax,az,hy}}
    const lt=[(pose==='sit'?-1.2:airy?dn:sw)+bkS,(pose==='sit'?-1.2:airy?-dn:-sw)-bkS];av.legs.forEach((l,i)=>{st.lg[i]=lerp(st.lg[i],lt[i],kp);l.rotation.x=st.lg[i]-1.3*st.pk-st.bend});av.flap.rotation.x=Math.min(0,av.legs[0].rotation.x,av.legs[1].rotation.x)*.94;
    const deskSit=pose==='sit'&&st.seat&&st.seat.kind==='desk',kd=deskSit?DESK_KNEE:1.2;av.knees.forEach((k,i)=>{st.kn[i]=lerp(st.kn[i],pose==='sit'?kd:Math.max(0,Math.sin(st.ph+(i?PI:0)+1.9))*.8*st.amp,kp);k.rotation.x=st.kn[i]+1.3*st.pk});
    /* at the desk the shins angle forward so the feet land flat on the floor past the chair's five-star base */
    {const L0=1+(pos.y+.08-.2*Math.cos(1.2)-.255)/.2,th=1.2-kd,Ls=deskSit?((.025+.2*L0)/Math.cos(th)-.025)/.2+.19*th:L0;st.L=lerp(st.L,pose==='sit'?clamp(Ls,1,3.4):1,kp);st.ft=lerp(st.ft||0,deskSit?th:0,kp);av.setShin(st.L);av.setFoot(st.ft)}
    const holdT=act==='photo'?1:0,upT=holdT&&(t%6)<2.2?1:0,up0=st.up;st.hold=lerp(st.hold,holdT,1-Math.exp(-dt*9));st.up=lerp(st.up,upT,1-Math.exp(-dt*5));if(up0<.92&&st.up>=.92)say('@click',900);
    av.setCam(st.hold*(-.06+st.up*.55),st.hold*(.095-st.up*.03));
    st.sq+=dt;const q=Math.exp(-st.sq*7)*Math.cos(st.sq*20);av.body.scale.set(1+q*.12,1-q*.22,1+q*.12);
    /* crouch and hip bend keep both feet planted: hips drop and shift back as the knees fold, the torso hinges at the hips */
    av.body.position.set(0,-.38*st.sitK-.2*(1-Math.cos(1.3*st.pk))+.46*(1-Math.cos(st.bend))+Math.abs(Math.sin(st.ph))*.024*st.amp+(pose==='idle'?Math.sin(t*2.2)*.006:0),-.46*Math.sin(st.bend)-.2*Math.sin(1.3*st.pk));
    st.bx=lerp(st.bx,bodyX,kp);av.body.rotation.x=st.bx+st.bend;av.body.rotation.y=lerp(av.body.rotation.y,bodyY,kp);av.body.rotation.z=st.tilt;
    av.head.rotation.y=lerp(av.head.rotation.y,pose==='idle'&&!act?Math.sin(t*.55+1)*.3:mouse?-.12:0,1-Math.exp(-dt*4));av.head.rotation.x=lerp(av.head.rotation.x,headX,kp);
    st.blink-=dt;if(st.blink<0){st.blinkT=.13;st.blink=2+Math.random()*3.5}st.blinkT-=dt;av.eyes.forEach(e=>e.scale.y=st.blinkT>0?.12:1);
    let spin=0;if(st.swap){const w=st.swap;w.t+=dt/.95;const qq=Math.min(1,w.t);spin=PI*2*qq*qq*qq*(qq*(qq*6-15)+10);av.body.position.y+=Math.sin(qq*PI)*.045;if(!w.done&&qq>=.5){w.done=true;av.setOutfit(w.to);st.look=w.to;st.sq=.06}if(qq>=1)st.swap=null}
    let dy=st.yawT-st.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));st.yaw+=dy*(1-Math.exp(-dt*9));av.g.rotation.y=st.yaw+spin;
    av.g.updateMatrixWorld(true);
    /* arms that must reach a height (dough, tray, oven) are solved from the shoulder, so the hands land where they should */
    const ka=1-Math.exp(-dt*16);
    av.arms.forEach((a,i)=>{const m=aim[i];let ax=m.ax;if(m.hy!==null){a.getWorldPosition(tS);const c=clamp(-(m.hy-tS.y)/(.4*Math.max(.3,Math.cos(m.az))),-1,1);ax=-Math.acos(c)-av.body.rotation.x}
      a.rotation.x=lerp(a.rotation.x,ax,m.hy!==null?ka:kp);a.rotation.z=lerp(a.rotation.z,m.az,m.hy!==null?ka:kp)});
    /* tray: rests on the counter or in the oven, rides in my hands, and slides between the oven mouth and the rack */
    const anchor=n=>n==='home'?BK.home:n==='in'?BK.inP:n==='mouth'?BK.mouth:hands();
    if(bk&&bk.tr){const A=st.bake.trFrom||st.tray,Bn=bk.tr;tA.copy(anchor(A));tB.copy(anchor(Bn));trayW.lerpVectors(tA,tB,A===Bn?0:st.bake.e)}
    else if(bk&&st.tray==='hand')trayW.copy(hands());
    else trayW.lerp(anchor(st.tray),1-Math.exp(-dt*6));
    tmp.copy(trayW).sub(BK.kpos);if(tmp.distanceToSquared(BK.tray.position)>1e-8){BK.tray.position.copy(tmp);renderer.shadowMap.needsUpdate=true}
    st.dq=lerp(st.dq,kneading?kn:0,.3);BK.dough.scale.set(1.3+.1*st.dq,.42-.08*st.dq,1+.06*st.dq);
    const gy=st.held?st.dropY:st.gy;shb.position.set(pos.x,gy+.022,pos.z);shb.material.opacity=clamp(1-(pos.y-gy)/1.4,.15,1);
    if(sayT>0){sayT-=dt;if(sayT<=0)bubble.classList.remove('on')}
    if(sayT>-.3)placeBubble();syncCtl(t)}
  yield;
  function hands(){av.g.updateMatrixWorld(true);av.arms[0].localToWorld(hA.set(0,-.4,0));av.arms[1].localToWorld(hB.set(0,-.4,0));hA.add(hB).multiplyScalar(.5);hA.x+=Math.sin(st.yaw)*.13;hA.z+=Math.cos(st.yaw)*.13;hA.y-=.035;return hA}

  const render=()=>renderer.render(scene,cam);let raf=0,last=0,dead=false,vis=true,acc=0,nfr=0,slow=0;
  function frame(now){raf=requestAnimationFrame(frame);const raw=(now-last)/1000||.016,dt=Math.min(.05,raw);last=now;
    if(!intro.done)renderer.shadowMap.needsUpdate=true;update(dt,now/1000);render();
    /* keep the frame rate up: step the resolution down on slow devices */
    acc+=raw;if(++nfr===90){if(intro.done&&acc/nfr>.021){slow++;if(slow>=2&&pr>prMin){pr=Math.max(prMin,pr-.25);renderer.setPixelRatio(pr);lastW=0;size();render();slow=0}}else slow=0;acc=0;nfr=0}}
  const run=()=>{if(!raf&&!dead&&vis&&!document.hidden&&!document.documentElement.dataset.swipe){last=performance.now();raf=requestAnimationFrame(frame)}},stop=()=>{cancelAnimationFrame(raf);raf=0};
  const checkVis=()=>{const r=stage.getBoundingClientRect(),v=r.bottom>0&&r.top<innerHeight&&r.width>0;if(v!==vis){vis=v;v?run():stop()}};
  const onRes=()=>{size();if(ready)render();checkVis()},onVis=()=>{document.hidden?stop():run()};
  addEventListener('turned',run); /* the room stands still while a page turns (lib/pageNav) */
  addEventListener('resize',onRes);addEventListener('scroll',checkVis,{passive:true});document.addEventListener('visibilitychange',onVis);
  /* before the reveal, a little at a time: compile every material's shader, then send every texture and shape to
     the graphics chip by drawing the room in small groups off screen. So neither the page nor the reveal freezes
     on one long first frame (the picture is identical: three reuses all of it) */
  const reveal=()=>{if(dead)return;
  update(.016,0);render();ready=true;
  if(loadEl){loadEl.classList.add('out');setTimeout(()=>loadEl.remove(),500)}
  if(typeof opts.onReady==='function')setTimeout(()=>opts.onReady(),0);
  setTimeout(()=>stage.classList.add('fc-ready'),reduced?0:700);
  if(intro.done)setTimeout(()=>say(TX.greeting,3600),400);
  run();};
  (function prewarm(){const seen=new Set(),todo=[];
    /* match the state the room is drawn in: the lamps set by one update, every item shown */
    update(.016,0);const shown=intro.items.map(it=>it.o.visible);intro.items.forEach(it=>it.o.visible=true);
    const avShown=av.g.visible,shShown=shb.visible;av.g.visible=shb.visible=true;
    const things=[],maps=new Set();
    scene.traverse(o=>{if(o.isLight)o.layers.enable(30);const ms=o.material?[].concat(o.material):[];if(ms.length&&o.geometry)things.push(o);
      for(const m of ms)if(m&&!seen.has(m)){seen.add(m);todo.push(o);for(const k of['map','alphaMap','bumpMap'])if(m[k]&&m[k].image)maps.add(m[k])}});
    const rt=new T.WebGLRenderTarget(8,8);rt.texture.encoding=renderer.outputEncoding;const pics=[...maps];
    const draw=some=>()=>{some.forEach(o=>o.layers.enable(30));cam.layers.set(30);renderer.shadowMap.needsUpdate=true;renderer.setRenderTarget(rt);
      try{renderer.render(scene,cam)}finally{renderer.setRenderTarget(null);cam.layers.set(0);some.forEach(o=>o.layers.disable(30))}};
    /* pictures first, then one object per material (that compiles its shader), then everything else in groups */
    const jobs=pics.map(t=>()=>renderer.initTexture(t));for(const o of todo)jobs.push(draw([o]));
    const first=new Set(todo),rest=things.filter(o=>!first.has(o));for(let k=0;k<rest.length;k+=16)jobs.push(draw(rest.slice(k,k+16)));
    /* Let the graphics chip prepare the shaders in the background while the page carries on. three.js asks for each
       one's result right away, which stops the page until it is done: so hold that question back, and fill in the
       answers once they are ready. Without the extension this step is skipped and they are prepared one by one. */
    const gl=renderer.getContext(),par=gl.getExtension('KHR_parallel_shader_compile');
    const shaders=then=>{if(!par)return then();const ask=gl.getProgramParameter,check=renderer.debug.checkShaderErrors,late=[];let k=0;
      const wait=t0=>{if(dead)return;if(performance.now()-t0<6000&&renderer.info.programs.some(p=>!ask.call(gl,p.program,par.COMPLETION_STATUS_KHR)))return void setTimeout(wait,16,t0);
        for(const p of renderer.info.programs){const u=p.getUniforms();if(late.includes(u)){const full=new u.constructor(gl,p.program);u.seq=full.seq;u.map=full.map}}
        for(const o of todo)for(const m of[].concat(o.material)){const mp=renderer.properties.get(m);if(mp.currentProgram)mp.uniformsList=mp.currentProgram.getUniforms().constructor.seqWithValue(mp.currentProgram.getUniforms().seq,mp.uniforms)}
        then()};
      const some=()=>{if(dead)return;const t0=performance.now();gl.getProgramParameter=function(p,q){return q===gl.ACTIVE_UNIFORMS?0:ask.call(gl,p,q)};renderer.debug.checkShaderErrors=false;
        try{while(k<todo.length&&performance.now()-t0<8){const o=todo[k++];scene.traverse=function(cb){cb(o)};renderer.compile(scene,cam);delete scene.traverse}
          for(const p of renderer.info.programs){const u=p.getUniforms();if(!u.seq.length&&!late.includes(u))late.push(u)}}
        finally{delete scene.traverse;delete gl.getProgramParameter;renderer.debug.checkShaderErrors=check}
        k<todo.length?setTimeout(some,gapMs(stage)):wait(performance.now())};some()};
    let i=0;const step=()=>{if(dead)return;const t0=performance.now(),ms=turnMs(stage);
      try{while(i<jobs.length&&performance.now()-t0<ms)jobs[i++]()}
      catch(e){i=jobs.length}
      if(i<jobs.length)setTimeout(step,gapMs(stage));else{rt.dispose();scene.traverse(o=>{if(o.isLight)o.layers.disable(30)});intro.items.forEach((it,k)=>it.o.visible=shown[k]);av.g.visible=avShown;shb.visible=shShown;renderer.shadowMap.needsUpdate=true;setTimeout(reveal,0)}};
    shaders(step)})();
  window.__scene={st,pos,update,render,goTo,setFit,cam,cfg,nav,size,av,intro,hands,screen,renderer};
  return {setNight(v){NIGHT.on=!!v},
    /* the page is shown again: go straight to its day or night light, without the fade */
    settle(){if(!intro.done||Math.abs(NIGHT.k-(NIGHT.on?1:0))<.001&&NIGHT.time===(NIGHT.on?4:0))return;NIGHT.time=NIGHT.on?4:0;NIGHT.amb=NIGHT.on?1:0;NIGHT.k=-1;size();update(.001,performance.now()/1000);render();checkVis()},refresh(){subEl.textContent=FITS.none.sub;for(const q in btns){btns[q].setAttribute('aria-label',TX.labels[q]);btns[q].lastChild.textContent=TX.labels[q]}size();render()},
    destroy(){dead=true;if(csHost)csHost.remove();removeEventListener('scroll',csDirty);removeEventListener('resize',csDirty);stop();ro.disconnect();removeEventListener('keydown',onKey);removeEventListener('turned',run);removeEventListener('resize',onRes);removeEventListener('scroll',checkVis);document.removeEventListener('visibilitychange',onVis);renderer.dispose();if(renderer.forceContextLoss)renderer.forceContextLoss()}};
}

/* ---------- mount ---------- */
function mount(root,opts){opts=opts||{};if(root._fcMount){try{root._fcMount.destroy()}catch(e){}root._fcMount=null}window.CORNERS_ASSETS=opts.assets||window.CORNERS_ASSETS||{};applyTexts(opts.texts);
  if(!document.getElementById('fc-style')){const s=document.createElement('style');s.id='fc-style';s.textContent=CSS;document.head.appendChild(s)}
  root.classList.add('fc-root');root.classList.toggle('fc-nocopy',opts.showCopy===false);root.classList.toggle('fc-copy-now',!!opts.copyNow);if(opts.topInset)root.dataset.top=opts.topInset|0;
  if(opts.bleedTop>0){root.classList.add('fc-bleed');root.style.setProperty('--fc-bleed',(opts.bleedTop|0)+'px')}
  if(opts.gutter!=null){const g=(+opts.gutter||0)+'px';['--fc-g','--fc-gb','--fc-gn','--fc-gnb'].forEach(k=>root.style.setProperty(k,g))}
  /* follow the page it sits on: read the nearest solid background behind the scene, fall back to the system setting */
  const lum=el=>{for(;el&&el.nodeType===1;el=el.parentElement){const bg=getComputedStyle(el).backgroundColor,m=bg.match(/[\d.]+/g);if(m&&m.length>=3&&(m.length<4||+m[3]>.5)){const k=bg.indexOf('color(')===0?255:1;return(.2126*m[0]*k+.7152*m[1]*k+.0722*m[2]*k)/255}}return null};
  const mq=matchMedia('(prefers-color-scheme:dark)');
  const applyTheme=()=>{if(!root.isConnected)return;let d;if(opts.theme==='dark')d=true;else if(opts.theme==='light')d=false;else{const l=lum(root.parentElement);d=l===null?mq.matches:l<.5}root.classList.toggle('fc-dark',d);if(opts.night==='auto'&&root._fcApi)root._fcApi.setNight(d)};
  applyTheme();const later=()=>setTimeout(applyTheme,80);mq.addEventListener('change',later);const mo=new MutationObserver(later);mo.observe(document.documentElement,{attributes:true});mo.observe(document.body,{attributes:true});const themeTick=setInterval(applyTheme,1500);
  const themeOff=()=>{mq.removeEventListener('change',later);mo.disconnect();clearInterval(themeTick)};
  root.innerHTML='<div class="scene"><canvas tabindex="0" aria-label="A 3D model of Domenico’s flat. Drag Domenico to the desk, kitchen, bike, photo wall or sofa."></canvas><div class="bubble" aria-live="polite"></div></div><div class="copy"><p class="hi"></p><p class="sub"></p><p class="hint"></p>'+(opts.controls==='row'?'<div class="fc-ctl fc-ctl-row" role="group" aria-label="Activities"></div>':'')+'</div>'+(['pins','rail','hotbar','arc','tabs'].includes(opts.controls)?'<div class="fc-ctl fc-ctl-'+opts.controls+'" role="group" aria-label="Activities"></div>':'')+''+(opts.loader===false?'':'<div class="fc-load">'+LOADER+'</div>');
  const q=s=>root.querySelector(s);const fill=()=>{q('.hi').textContent=TX.title;q('.sub').textContent=FITS.none.sub;q('.hint').textContent=TX.hint;const l=q('.fc-load span');if(l)l.textContent=TX.loading};fill();
  const narrow=()=>{const w=root.getBoundingClientRect().width;if(w)root.classList.toggle('fc-narrow',w<900)};narrow();const nro=new ResizeObserver(narrow);nro.observe(root);
  let api=null,dead=false;
  /* let the loader paint, then build */
  /* the room is put together in short turns of a few milliseconds, so the page never stands still for it */
  let begun=false;const kick=()=>{if(dead||begun)return;begun=true;const job=start(root,opts);
    const turn=()=>{if(dead){if(opts.drop)opts.drop();return}
      try{const t0=performance.now(),ms=turnMs(root);let r;do r=job.next();while(!r.done&&performance.now()-t0<ms);
        if(!r.done)return void setTimeout(turn,gapMs(root));api=r.value;root._fcApi=api;applyTheme()}
      catch(err){console.error(err);const l=q('.fc-load span');if(l)l.textContent='This scene needs WebGL, which is not available here.'}};turn()};
  const sized=()=>{const r=root.getBoundingClientRect();return r.width>0&&r.height>0};const tryKick=()=>{if(sized())kick()};
  requestAnimationFrame(()=>requestAnimationFrame(tryKick));setTimeout(tryKick,150);const kro=new ResizeObserver(tryKick);kro.observe(root);
  const handle={show(){applyTheme();if(api)api.settle()},setNight(v){if(api&&api.setNight)api.setNight(v)},setTexts(t){applyTexts(t);q('.hi').textContent=TX.title;q('.hint').textContent=TX.hint;if(api)api.refresh()},destroy(){dead=true;root._fcMount=null;themeOff();nro.disconnect();kro.disconnect();if(api)api.destroy();root.innerHTML=''}};root._fcMount=handle;return handle;
}
window.FourCorners={mount};
})();
