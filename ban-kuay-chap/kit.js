// Materials, canvas textures and a small builder that merges parts by material.
const T=THREE; T.ColorManagement.legacyMode=false;
let seed=7; const rnd=(a=1,b)=>{seed=(seed*16807)%2147483647;const r=seed/2147483647;return b===undefined?r*a:a+r*(b-a)};
const canvas=(w,h,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c};
const tex=(c,rep=true)=>{const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const speck=(g,w,h,n,cols,a,b)=>{for(let i=0;i<n;i++){const c=cols[i%cols.length],r=rnd(a,b),x=rnd(w),y=rnd(h);g.globalAlpha=rnd(.05,.2);if(b<5){g.fillStyle=c;g.fillRect(x,y,r,r);continue}
 for(const ox of[0,-w,w])for(const oy of[0,-h,h]){if(x+ox+r<0||x+ox-r>w||y+oy+r<0||y+oy-r>h)continue;const q=g.createRadialGradient(x+ox,y+oy,0,x+ox,y+oy,r);q.addColorStop(0,c);q.addColorStop(1,c+'0'.repeat(c.length===4?1:2));g.fillStyle=q;g.fillRect(x+ox-r,y+oy-r,r*2,r*2)}}g.globalAlpha=1};
const std=(color,o={})=>{const {tile,...p}=o;const m=new T.MeshStandardMaterial({color,roughness:.8,...p});m.tile=tile;return m};

const woodC=(base,dark)=>canvas(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<150;i++){g.strokeStyle=dark;g.globalAlpha=rnd(.05,.3);g.lineWidth=rnd(.6,3);const y=rnd(h),a=rnd(2,9),p=rnd(6);g.beginPath();for(let x=0;x<=w;x+=16)g.lineTo(x,y+Math.sin(x/w*6.283+p)*a);g.stroke()}g.globalAlpha=1});
const rib=(base,line,n,glow)=>canvas(256,256,(g,w)=>{g.fillStyle=base;g.fillRect(0,0,w,w);const s=w/n;for(let i=0;i<n;i++){const q=g.createLinearGradient(i*s,0,i*s+s,0);q.addColorStop(0,line);q.addColorStop(.3,'rgba(0,0,0,0)');q.addColorStop(.55,glow);q.addColorStop(.8,'rgba(0,0,0,0)');q.addColorStop(1,line);g.fillStyle=q;g.fillRect(i*s,0,s,w)}for(let i=0;i<70;i++){g.globalAlpha=rnd(.02,.07);g.fillStyle=i%2?'#000':'#fff';g.fillRect(rnd(w),0,rnd(1,5),w)}g.globalAlpha=1});
const leaf=c=>std(c,{side:2,vertexColors:true,roughness:.55,emissive:c,emissiveIntensity:.07});
// faint trowel marks and stains for painted walls; the material colour tints it
const plaster=tex(canvas(512,512,(g,w)=>{g.fillStyle='#f4f3f0';g.fillRect(0,0,w,w);speck(g,w,w,120,['#d5d0c6','#ffffff','#c9c4ba'],25,130);speck(g,w,w,5000,['#b9b4aa','#fff'],.8,2)}));
const mottle=tex(canvas(128,128,(g,w)=>{g.fillStyle='#d8cfc8';g.fillRect(0,0,w,w);speck(g,w,w,70,['#6e4a38','#ffffff','#94705a'],6,26);speck(g,w,w,500,['#3a2016','#fff'],1,3)}));
const M={
 concrete:std('#fff',{tile:7,roughness:.95,map:tex(canvas(1024,1024,(g,w)=>{g.fillStyle='#807d77';g.fillRect(0,0,w,w);speck(g,w,w,260,['#5f5d59','#a19d95','#6d6960'],30,170);speck(g,w,w,9000,['#333','#ddd'],.8,2.2);g.strokeStyle='#5b5853';g.lineWidth=1.4;for(let k=0;k<4;k++){let x=rnd(w),y=rnd(w);g.beginPath();g.moveTo(x,y);for(let i=0;i<22;i++)g.lineTo(x+=rnd(-9,14),y+=rnd(4,22));g.stroke()}}))}),
 road:std('#fff',{tile:6,roughness:1,map:tex(canvas(512,512,(g,w)=>{g.fillStyle='#8b8780';g.fillRect(0,0,w,w);speck(g,w,w,260,['#6d6963','#a19c92'],8,60);speck(g,w,w,7000,['#444','#eee'],.6,1.8)}))}),
 floor:std('#fff',{tile:2,roughness:.4,map:tex(canvas(1024,1024,(g,w)=>{const n=10,s=w/n;for(let r=0;r<n;r++)for(let c=0;c<2;c++){g.fillStyle=`hsl(20 ${rnd(13,18)}% ${rnd(43,48)}%)`;const o=(r%2)*w/4;for(const x of[c*w/2+o,c*w/2+o-w])g.fillRect(x,r*s,w/2-2,s-2)}g.globalCompositeOperation='multiply';g.globalAlpha=.35;g.drawImage(woodC('#fff','#7a5a48'),0,0,w,w)}))}),
 table:std('#fff',{tile:1.3,roughness:.42,map:tex(woodC('#c9803f','#7a3a10'))}),
 brown:std('#fff',{tile:1.5,map:tex(woodC('#7b3f27','#3c1809'))}),
 timber:std('#fff',{tile:2,map:tex(canvas(512,512,(g,w)=>{g.drawImage(woodC('#b9743c','#774014'),0,0);g.fillStyle='#6b3a16';for(let i=0;i<10;i++)g.fillRect(i*w/10,0,3,w)}))}),
 fence:std('#b4572f'),oldwood:std('#8d877f',{tile:1,map:tex(woodC('#d6cfc5','#5b544b'))}),
 stoolleg:std('#4c3a2e'),stooltop:std('#3d7f45',{roughness:.5}),
 cream:std('#fff',{tile:1.2,roughness:.5,side:2,map:tex(rib('#d9cf9f','rgba(110,95,50,.55)',9,'rgba(255,252,225,.6)'))}),
 maroon:std('#fff',{tile:1.2,roughness:.45,side:2,map:tex(rib('#4b2a24','rgba(20,6,4,.7)',9,'rgba(180,130,115,.35)'))}),
 sheet:std('#fff',{tile:1.4,side:2,map:tex(rib('#a9a59e','rgba(70,66,60,.6)',7,'rgba(240,238,230,.5)'))}),
 blueroof:std('#fff',{tile:1.4,map:tex(rib('#3f8fd4','rgba(15,60,120,.6)',7,'rgba(190,225,255,.5)'))}),
 shutter:std('#fff',{tile:1.4,map:tex((()=>{const c=rib('#8c7569','rgba(60,45,40,.5)',12,'rgba(210,190,180,.4)');return canvas(256,256,g=>{g.translate(256,0);g.rotate(Math.PI/2);g.drawImage(c,0,0)})})())}),
 plank:std('#fff',{tile:1.6,map:tex(canvas(256,256,(g,w)=>{g.fillStyle='#eeefe6';g.fillRect(0,0,w,w);g.fillStyle='#b9bcb0';for(let i=0;i<8;i++)g.fillRect(0,i*32,w,2)}))}),
 wall:std('#f1f0df',{tile:3,map:plaster}),white:std('#f8f8f5',{tile:3,map:plaster}),neigh:std('#eceef0',{tile:4,map:plaster}),pinkw:std('#e2bfac',{tile:4,map:plaster}),pink:std('#d9a99b',{tile:4,map:plaster}),win:std('#31465a',{roughness:.06,metalness:.75}),lime:std('#b9c93a'),
 steel:std('#6f757d',{metalness:.3,roughness:.5}),dark:std('#26262a'),alu:std('#dfe5ea',{roughness:.4}),grey:std('#8d9094'),
 glass:std('#9fc0b8',{transparent:true,opacity:.24,roughness:.05,metalness:.2,side:2,depthWrite:false}),frost:std('#e3e8e2',{transparent:true,opacity:.86}),
 trim:std('#cfe08f'),roof:std('#8b8078',{roughness:.95}),green:std('#1b8f47'),mat:std('#1f5a33',{roughness:1}),awn:std('#5fc299'),ngate:std('#79b98a'),
 red:std('#c01f2a',{roughness:.25,metalness:.15}),carglass:std('#15191f',{roughness:.12,metalness:.4}),cream2:std('#f3eee0',{roughness:.3}),black:std('#15140f',{roughness:.6}),
 clay:std('#a8593a'),pot:std('#55565a'),wpot:std('#dcdcd8'),desk:std('#5c2417',{roughness:.3}),blue:std('#2f7fc8'),lblue:std('#a9c3d6'),plastic:std('#4fae55'),
 yellow:std('#f2c21c'),pinkp:std('#e58fae'),card:std('#b98a5d'),bottle:std('#d5e6ee',{transparent:true,opacity:.7,roughness:.1}),sauce:std('#4a1d10',{roughness:.2}),basket:std('#b98146'),
 leafA:leaf('#6ca83c'),leafB:leaf('#3b7d34'),leafC:leaf('#b3cc45'),leafD:leaf('#4b7d58'),flower:std('#ffc80a',{side:2,vertexColors:true,emissive:'#7a4c00',emissiveIntensity:.35}),bark:std('#6b5744'),
 cloth:std('#fff',{tile:.5,map:tex(canvas(256,256,g=>{g.fillStyle='#e3c9a0';g.fillRect(0,0,256,256);for(const[x,y,r,c]of[[70,70,48,'#b3202a'],[190,60,30,'#5d3222'],[70,195,28,'#5d3222'],[190,185,44,'#b3202a']]){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}}))}),
 inox:std('#d5d7d9',{metalness:.92,roughness:.27,side:2}),iron:std('#2a2a2c',{metalness:.4,roughness:.6,side:2}),enamel:std('#eebf6a',{roughness:.22,side:2}),smoke:std('#4a3a36',{roughness:.08,metalness:.3,transparent:true,opacity:.8}),
 hard:std('#b99a78'),hose:std('#d98322'),broth:std('#8a5a2c',{roughness:.15}),gframe:std('#3fa564'),mint:std('#3dbb8a'),pinkbowl:std('#e3a79c',{side:2,roughness:.35}),walnut:std('#fff',{tile:1.2,roughness:.4,map:tex(woodC('#6f4a30','#3a2212'))}),cupb:std('#4d1c20'),
 syrupR:std('#a30f2c',{roughness:.1}),syrupG:std('#0f4f33',{roughness:.1}),tinR:std('#c5202b',{roughness:.35}),limep:std('#9fd05a'),limeC:std('#c4e58a',{transparent:true,opacity:.55}),teal:std('#2fa9a0'),orange:std('#ee9a2c'),clothB:std('#5a3324'),egg:std('#f3e3d0'),redseat:std('#9c2430',{roughness:.35}),
 sheetG:std('#fff',{tile:1.2,roughness:.45,side:2,map:tex(rib('#aeb4b8','rgba(80,88,95,.5)',8,'rgba(235,240,243,.5)'))}),
 clear:std('#dcefee',{transparent:true,opacity:.06,roughness:.1,depthWrite:false}),
 tube:std('#fff',{emissive:'#f4fbff',emissiveIntensity:1}),dimred:new T.MeshBasicMaterial({color:'#e0141e',depthTest:false,transparent:true,toneMapped:false}),
 mesh:std('#9aa0a5',{transparent:true,alphaTest:.4,side:2,tile:.5,map:tex(canvas(128,128,g=>{g.strokeStyle='#aab0b4';g.lineWidth=7;for(let i=-128;i<256;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+128,128);g.moveTo(i+128,0);g.lineTo(i,128);g.stroke()}}))}),
};
const signs=[];
// A printed panel. lit = glows at night.
const print=(w,h,draw,o={})=>{const m=std('#fff',{map:tex(canvas(w,h,draw),false),roughness:.6,...o.m});if(o.lit){m.emissive=new T.Color('#fff');m.emissiveMap=m.map;m.emissiveIntensity=0;m.lit=o.lit;signs.push(m)}return m};
const txt=(g,s,x,y,px,fill,o={})=>{g.font=`${o.w||700} ${px}px ${o.f||'Mali'}, sans-serif`;g.textAlign=o.a||'center';g.textBaseline='middle';g.lineJoin='round';if(o.max){const k=g.measureText(s).width;if(k>o.max)g.font=g.font.replace(/[\d.]+px/,px*o.max/k+'px')}if(o.s){g.strokeStyle=o.s;g.lineWidth=o.lw||px*.2;g.strokeText(s,x,y)}g.fillStyle=fill;g.fillText(s,x,y)};

// Box with cut edges, so every edge catches a line of light.
function chamfer(w,h,d,c){const X=w/2,Y=h/2,Z=d/2,p=[],V=new T.Vector3(),A=new T.Vector3(),B=new T.Vector3();
 const face=(...q)=>{A.fromArray(q[1]).sub(V.fromArray(q[0]));B.fromArray(q[2]).sub(V);A.cross(B);const o=[0,1,2].map(i=>q.reduce((s,v)=>s+v[i],0));const f=A.x*o[0]+A.y*o[1]+A.z*o[2]>0?q:[...q].reverse();for(let i=1;i<f.length-1;i++)p.push(...f[0],...f[i],...f[i+1])};
 const x=X-c,y=Y-c,z=Z-c;for(const s of[-1,1]){face([s*X,-y,-z],[s*X,y,-z],[s*X,y,z],[s*X,-y,z]);face([-x,s*Y,-z],[x,s*Y,-z],[x,s*Y,z],[-x,s*Y,z]);face([-x,-y,s*Z],[x,-y,s*Z],[x,y,s*Z],[-x,y,s*Z]);
  for(const t of[-1,1]){face([s*X,t*y,-z],[s*X,t*y,z],[s*x,t*Y,z],[s*x,t*Y,-z]);face([s*X,-y,t*z],[s*X,y,t*z],[s*x,y,t*Z],[s*x,-y,t*Z]);face([-x,s*Y,t*z],[x,s*Y,t*z],[x,s*y,t*Z],[-x,s*y,t*Z]);for(const u of[-1,1])face([s*X,t*y,u*z],[s*x,t*Y,u*z],[s*x,t*y,u*Z])}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));return g}

class Kit{
 constructor(){this.bins=new Map();this.st=[new T.Matrix4()]}
 at(x,y,z,ry,fn,rx=0,rz=0){const m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ')).setPosition(x,y,z);this.st.push(this.st.at(-1).clone().multiply(m));fn();this.st.pop()}
 add(mat,g){
  g=g.index?g.toNonIndexed():g;
  if(mat.tile){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);
   g.computeBoundingBox();const s=new T.Vector3();g.boundingBox.getSize(s);const swap=s.x<s.z&&s.y<s.z; // grain follows the long side
   for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));let a,b;
    if(ay>=ax&&ay>=az)[a,b]=swap&&grain.has(mat)?[p.getZ(i),p.getX(i)]:[p.getX(i),p.getZ(i)];else if(ax>az)[a,b]=[p.getZ(i),p.getY(i)];else[a,b]=[p.getX(i),p.getY(i)];
    if(grain.has(mat)&&s.y>s.x&&s.y>s.z&&ay<.5)[a,b]=[b,a];
    u[i*2]=a/mat.tile;u[i*2+1]=b/mat.tile}
   g.setAttribute('uv',new T.BufferAttribute(u,2))}
  if(mat.vertexColors&&!g.attributes.color)g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.8),3));
  g.applyMatrix4(this.st.at(-1));if(!this.bins.has(mat))this.bins.set(mat,[]);this.bins.get(mat).push(g)}
 box(m,w,h,d,x=0,y=0,z=0){const s=Math.min(w,h,d);this.add(m,(s>=.012&&Math.max(w,h,d)<2.6?chamfer(w,h,d,Math.min(.009,s*.22)):new T.BoxGeometry(w,h,d)).translate(x,y,z))}
 cyl(m,r1,r2,h,x=0,y=0,z=0,n=16){this.add(m,new T.CylinderGeometry(r1,r2,h,n).translate(x,y,z))}
 ball(m,rx,ry,rz,x=0,y=0,z=0){this.add(m,new T.SphereGeometry(1,18,12).scale(rx,ry,rz).translate(x,y,z))}
 ring(m,R,r,x=0,y=0,z=0,ry=0){this.add(m,new T.TorusGeometry(R,r,8,28).rotateY(ry).translate(x,y,z))}
 plane(m,w,h,x=0,y=0,z=0){this.add(m,new T.PlaneGeometry(w,h).translate(x,y,z))}
 rod(m,r,a,b){const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r,r,d.length(),8);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));A.add(B).multiplyScalar(.5);this.add(m,g.translate(A.x,A.y,A.z))}
 extrude(m,pts,d,z=0){const s=new T.Shape();s.moveTo(...pts[0]);s.splineThru?pts.slice(1).forEach(p=>p.length>2?s.quadraticCurveTo(...p):s.lineTo(...p)):0;this.add(m,new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:8}).translate(0,0,z-d/2))}
 // arching leaves from one point, dark at the base and light at the tip
 leaves(m,n,len,wid,up,x=0,y=0,z=0){const pos=[],col=[];for(let i=0;i<n;i++){const a=rnd(6.283),l=len*rnd(.6,1.1),w=wid*rnd(.7,1.2),e=rnd(up*.55,up*1.2),c=Math.cos(a),s=Math.sin(a),v=rnd(.75,1.15);const P=[],N=7;
   for(let k=0;k<=N;k++){const t=k/N,r=l*t*Math.cos(e*(1-t*.55)),h=l*(Math.sin(e)*t-.55*t*t*(1.3-e*.5)),q=w*Math.sin(Math.PI*Math.min(1,t*.85+.12))*.5,f=q*.35;P.push([[x+c*r-s*q,y+h+f,z+s*r+c*q],[x+c*r,y+h,z+s*r],[x+c*r+s*q,y+h+f,z+s*r-c*q],v*(.38+.72*t)])}
   for(let k=0;k<N;k++)for(const j of[0,1]){const A=P[k][j],B=P[k][j+1],C=P[k+1][j],D=P[k+1][j+1],p=P[k][3],q=P[k+1][3];pos.push(...A,...B,...C,...B,...D,...C);for(const g of[p,p,q,p,q,q])col.push(g,g,g*.92)}}this.raw(m,pos,col)}
 // cloud of leaves; normals lean outwards so the whole bush is shaded as a volume
 bush(m,n,R,s,x=0,y=0,z=0,sy=1){n=Math.round(n*1.7);s*=.82;const pos=[],col=[],nor=[],v=new T.Vector3(),e=new T.Euler(),o=new T.Vector3(),fn=new T.Vector3(),q=[[-.5,0,0],[-.05,-.2,.06],[.5,0,-.04],[-.5,0,0],[.5,0,-.04],[-.05,.2,.06]],lump=[];for(let i=0;i<7;i++){const a=rnd(6.283),u=rnd(-.8,.9),k=Math.sqrt(1-u*u);lump.push([Math.cos(a)*k*R*.5,u*R*.55*sy,Math.sin(a)*k*R*.5,R*rnd(.42,.62)])}
  for(let i=0;i<n;i++){const L=lump[i%7],a=rnd(6.283),u=rnd(-1,1),r=L[3]*Math.pow(rnd(.3,1),.4),k=Math.sqrt(1-u*u),c=[L[0]+r*k*Math.cos(a),L[1]+r*u,L[2]+r*k*Math.sin(a)];o.set(r*k*Math.cos(a)+c[0]*.6,r*u+c[1]*.6+R*.12,r*k*Math.sin(a)+c[2]*.6).normalize();e.set(rnd(3),rnd(6),rnd(3));const S=s*rnd(.7,1.35),P=q.map(p=>v.set(...p).multiplyScalar(S).applyEuler(e).toArray());
   fn.set(...P[1]).sub(v.set(...P[0])).cross(new T.Vector3(...P[2]).sub(v));const flip=fn.dot(o)<0,d=Math.min(1,Math.hypot(...c)/R),g=rnd(.8,1.15)*(.3+.75*d)*(.86+.22*(c[1]/R/sy));for(const j of flip?[0,2,1,3,5,4]:[0,1,2,3,4,5]){const p=P[j];pos.push(x+c[0]+p[0],y+c[1]+p[1],z+c[2]+p[2]);nor.push(o.x,o.y,o.z);col.push(g*rnd(.94,1.06),g,g*.9)}}this.raw(m,pos,col,nor)}
 raw(m,pos,col,nor){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(pos.length/3*2),2));if(nor)g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));else g.computeVertexNormals();if(col)g.setAttribute('color',new T.Float32BufferAttribute(col,3));this.add(m,g)}
 build(){const G=new T.Group();for(const[m,gs]of this.bins){const g=new T.BufferGeometry();for(const[k,n]of[['position',3],['normal',3],['uv',2],...(m.vertexColors?[['color',3]]:[])]){let N=0;gs.forEach(q=>N+=q.attributes[k].array.length);const a=new Float32Array(N);let o=0;gs.forEach(q=>{a.set(q.attributes[k].array,o);o+=q.attributes[k].array.length});g.setAttribute(k,new T.BufferAttribute(a,n))}
   const h=new T.Mesh(g,m);h.castShadow=!m.transparent||m===M.mesh;h.receiveShadow=true;G.add(h)}return G}
}
const grain=new Set([M.table,M.walnut,M.brown,M.oldwood]);
for(const[n,b]of Object.entries({concrete:.012,road:.01,floor:.006,table:.003,brown:.006,timber:.012,cream:.03,maroon:.03,sheet:.04,blueroof:.03,shutter:.03,plank:.01,sheetG:.02,wall:.004,white:.004,neigh:.008,pinkw:.008,pink:.008,walnut:.002,oldwood:.006})){M[n].bumpMap=M[n].map;M[n].bumpScale=b}
M.tile=std('#fff',{tile:1.6,roughness:.85,map:tex(canvas(256,256,(g,w)=>{g.fillStyle='#a5533a';g.fillRect(0,0,w,w);for(let r=0;r<8;r++)for(let c=0;c<8;c++){g.fillStyle=`hsl(${rnd(10,18)} ${rnd(42,52)}% ${rnd(36,46)}%)`;g.beginPath();g.ellipse(c*32+16+(r%2)*0,r*32+12,15,18,0,0,7);g.fill();g.fillStyle='#0003';g.fillRect(c*32,r*32+27,32,4)}}))});
M.grass=std('#fff',{tile:9,roughness:1,map:tex(canvas(512,512,(g,w)=>{g.fillStyle='#7f8a52';g.fillRect(0,0,w,w);speck(g,w,w,160,['#5e7139','#a39a6b','#6f7f42'],20,110);speck(g,w,w,9000,['#3f5426','#b3b377'],.8,2.4)}))});
