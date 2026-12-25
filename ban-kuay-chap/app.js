// Scene, camera, controls and the page's buttons.
(async()=>{
const $=i=>document.getElementById(i),load=$('load');
const fonts=Promise.all(['700 40px Mali','600 40px Mali'].map(f=>document.fonts.load(f,'ก๋วยจั๊บ'))).catch(()=>{});
await Promise.race([fonts,new Promise(r=>setTimeout(r,4000))]);
let R;try{R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'})}catch(e){load.textContent='เบราว์เซอร์นี้เปิดภาพ 3 มิติไม่ได้ ลองเปิดการเร่งด้วยฮาร์ดแวร์ (WebGL)';return}
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;R.physicallyCorrectLights=false;
const S=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.08,220);S.fog=new T.Fog('#cfe3f0',45,150);
const skyM=new T.ShaderMaterial({side:1,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color()},b:{value:new T.Color()},n:{value:0},sd:{value:new T.Vector3(0,1,0)},sc:{value:new T.Color()}},vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`uniform vec3 a,b,sd,sc;uniform float n;varying vec3 p;float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}float N(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float F(vec2 q){float s=0.,k=.5;for(int i=0;i<5;i++){s+=N(q)*k;q=q*2.03+7.;k*=.5;}return s;}
void main(){vec3 d=normalize(p);float y=clamp(d.y*1.8,0.,1.);vec3 c=mix(b,a,pow(y,.55));float g0=max(0.,dot(d,normalize(sd)));c+=sc*(pow(g0,6.)*.22+pow(g0,60.)*.5+smoothstep(.9993,.9997,g0)*8.);if(d.y>.01){vec2 q=d.xz/(d.y+.16)*1.3+3.;float f=smoothstep(.5,.78,F(q)),s=smoothstep(.45,.95,F(q+vec2(-.12,.1)));c=mix(c,mix(vec3(1.25),vec3(.78,.83,.9),s)*mix(1.,.09,n),f*smoothstep(.01,.22,d.y)*.85);if(n>.5){vec2 g=floor(d.xz/(d.y+.3)*170.);c+=step(.9975,h(g))*(1.-f)*h(g+3.)*.8;}}gl_FragColor=vec4(c,1.);}`});
const sky=new T.Mesh(new T.SphereGeometry(180,24,16),skyM);S.add(sky);
const ground=new T.Mesh(new T.CircleGeometry(178,40).rotateX(-Math.PI/2),std('#7d8456',{roughness:1}));ground.position.y=-.3;S.add(ground);
const hemi=new T.HemisphereLight('#dcecff','#a3927e',.75),sun=new T.DirectionalLight('#fff0d6',3),fill=new T.DirectionalLight('#fff',.35);
sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;fill.position.set(2,3,20);S.add(hemi,sun,sun.target,fill);
const spot=(x,y,z,ang)=>{const l=new T.SpotLight('#fff4e2',1,17,ang,.7,1.2);l.position.set(x,y,z);l.target.position.set(x,0,z-.01);l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.bias=-.002;l.shadow.radius=6;S.add(l,l.target);return l};
const porch=spot(-.6,3.42,BACK/2,1.36),room=spot(-1.4,3.35,(BACK+ROOM)/2,1.38);
const kitL=new T.PointLight('#fff6e6',.5,9,1.4);kitL.position.set(4.3,3.1,-5);S.add(kitL);const yardL=new T.PointLight('#fff1d8',0,14,1.5);yardL.position.set(3,3.2,5);S.add(yardL);
// soft studio reflections for the steel pots
{const e=new T.Scene();e.background=new T.Color('#9a9ea2');const b=(c,w,h,d,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,d),new T.MeshBasicMaterial({color:c}));m.position.set(x,y,z);e.add(m)};b('#ffffff',5,.2,2,0,4,0);b('#e8f1f6',.2,3,7,-5,1.5,0);b('#cfd6d9',7,2.5,.2,0,1.5,6);b('#6a5e55',12,.2,12,0,-2.5,0);b('#8d7a63',.2,3,8,5,1,0);const g=new T.PMREMGenerator(R);M.inox.envMap=g.fromScene(e,.03).texture;g.dispose()}
// daylight from the sky for every other material
{const e=new T.Scene(),d=new T.Mesh(new T.SphereGeometry(10,24,16),skyM.clone());const u=d.material.uniforms;u.a.value=new T.Color('#5d9bd6');u.b.value=new T.Color('#e4eef2');e.add(d);const f=new T.Mesh(new T.CircleGeometry(9.5,24).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#7d746a'}));f.position.y=-.6;e.add(f);const g=new T.PMREMGenerator(R);S.environment=g.fromScene(e,.02).texture;g.dispose()}
prints();sellPrints();const post=makePost(R);
const shop=buildShop(),roof=buildRoof(),street=buildStreet();shop.position.y=roof.position.y=F;S.add(shop,roof,street);
let G=24.1,yard,canopy,yb=[],dims=new T.Group(),inner;S.add(dims);
let dirty=true,ready=false;const free=g=>g&&(S.remove(g),g.children.forEach(m=>m.geometry.dispose()));
const L=(id,text,p,cls='')=>{const e=document.createElement('div');e.className='lb '+cls;e.textContent=text;e.hidden=true;$('labels').append(e);return{e,in:/^d[pr]$/.test(id),p:new T.Vector3(...p),id}};
const labels=[L('dw','กว้าง 12 ม.',[2.7,.35,2.4],'r'),L('dd','',[-1,.4,12],'r'),L('dp',`โถงหน้าร้าน ${PORCH} ม.`,[-3.42,.45,FRONT-PORCH*.55],'r'),L('dr',`ในร้าน ${INSIDE} ม.`,[-.1,.5,BACK-INSIDE/2],'r'),
 ...[['โต๊ะหน้าร้าน 9 ตัว',[-2,1.5,-3.8]],['เคาน์เตอร์น้ำ',[3.2,1.75,-4.4]],['เคาน์เตอร์ลวก',[3.2,1.85,-2.6]],['เตาและหม้อต้ม',[4.4,1.75,-.7]],['โต๊ะเตรียมของ',[5.5,1.35,-3.4]],['ตู้แช่',[1.55,2.45,BACK+.5]],['ทางไปห้องน้ำ',[-5.1,2.1,-7.4]],['โต๊ะในร้าน 2 ตัว',[1.6,1.6,BACK-3.3]],['โต๊ะทำงาน',[-3.9,1.6,ROOM+1.4]],['ชั้นขนม',[2.4,1.95,-6.05]],['ที่นั่งรอ',[5.3,1.45,4.1]],['ป้ายไฟหน้าร้าน',[5,2.9,1]]].map(a=>L('n',...a))];
const signL=L('n','ป้ายสาขา',[2.35,2.1,0]);labels.push(signL);
function setDepth(D){G=D+FRONT;free(yard);free(canopy);yb=[];[yard,canopy]=buildYard(G,yb);canopy.visible=!st.roof;S.add(yard,canopy);if(ready)light();street.position.z=G;signL.p.z=G-.35;
 sun.target.position.set(0,0,G/2-5);const c=sun.shadow.camera,r=G/2+16;Object.assign(c,{left:-r,right:r,top:r,bottom:-r,near:1,far:85});c.updateProjectionMatrix();
 free(dims);const k=new Kit(),arrow=(a,b)=>line(k,a,b),line=(k,a,b)=>{k.rod(M.dimred,.035,a,b);const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A).normalize();for(const[p,s]of[[A,-1],[B,1]]){const g=new T.ConeGeometry(.14,.45,16).translate(0,-.225,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().multiplyScalar(s)));k.add(M.dimred,g.translate(p.x,p.y,p.z))}};
 arrow([-W,.12,2.4],[W,.12,2.4]);arrow([-1,.2,FRONT],[-1,.12,G]);dims=k.build();dims.children.forEach(m=>{m.renderOrder=9;m.castShadow=false});S.add(dims);const n=new Kit();free(inner);line(n,[-3.42,.3,FRONT],[-3.42,.3,BACK+.05]);line(n,[-.1,.3,BACK-.05],[-.1,.3,ROOM+.05]);inner=n.build();inner.children.forEach(m=>{m.renderOrder=9;m.castShadow=false});S.add(inner);
 labels[1].p.z=Math.min((G+FRONT)/2,9);labels[1].e.textContent=`ลานจอดรถ ${D} ม.`;$('vD').textContent=`${D} ม.`;R.shadowMap.needsUpdate=dirty=true}
const st={dim:false,name:false,roof:false,time:0},v3=new T.Vector3();
// three times of day: 0 low morning sun, 1 midday, 2 night
const DAY=[{n:'เช้า',a:'#4f93cf',b:'#ffdcb0',fog:'#f3dcc2',hemi:.5,hc:'#e9e6ea',sun:2.75,sc:'#ffc684',fill:.18,fc:'#ffe2bd',porch:.7,room:1.25,kit:.28,yard:0,tube:.7,ex:1.02,env:.42,glow:.2,dir:[9,12.5,27],halo:'#ffb765'},
 {n:'กลางวัน',a:'#3f8fd8',b:'#d6ecf8',fog:'#cfe3f0',hemi:.62,hc:'#dcecff',sun:1.85,sc:'#fff0d6',fill:.22,fc:'#ffffff',porch:.85,room:1.4,kit:.3,yard:0,tube:.7,ex:.97,env:.45,glow:.12,dir:[-13,24,18],halo:'#fff2d8'},
 {n:'กลางคืน',a:'#0a1330',b:'#33406a',fog:'#1a2540',hemi:.2,hc:'#8fa8e0',sun:.24,sc:'#9db6ff',fill:0,fc:'#ffffff',porch:2.15,room:1.9,kit:.85,yard:1.6,tube:2.3,ex:1.15,env:.1,glow:.6,dir:[-13,24,18],halo:'#6d86c8'}];
function light(){const d=DAY[st.time],n=st.time===2,u=skyM.uniforms;u.a.value.set(d.a);u.b.value.set(d.b);u.n.value=n?1:0;u.sc.value.set(d.halo).multiplyScalar(n?.15:1);u.sd.value.set(...d.dir);
 sun.position.copy(sun.target.position).add(v3.set(...d.dir).normalize().multiplyScalar(44));if(post)post.glow=d.glow;S.traverse(o=>{const m=o.material;if(m&&m.envMapIntensity!==undefined&&m!==M.inox)m.envMapIntensity=d.env*(m===M.win||m===M.carglass?(n?2:3):m===M.floor?1.3:m===M.glass||m===M.frost?.4:1)});
 S.fog.color.set(d.fog);hemi.intensity=d.hemi;hemi.color.set(d.hc);sun.intensity=d.sun;sun.color.set(d.sc);fill.intensity=d.fill;fill.color.set(d.fc);porch.intensity=d.porch;room.intensity=d.room;kitL.intensity=d.kit;M.inox.envMapIntensity=n?.45:1;yardL.intensity=d.yard;M.tube.emissiveIntensity=d.tube;signs.forEach(m=>m.emissiveIntensity=n?m.lit:0);R.toneMappingExposure=d.ex;R.shadowMap.needsUpdate=true;dirty=true}

// third person: the camera trails the visitor and stops at walls and roofs
const man=makePlayer();man.visible=false;S.add(man);
let tps=false,back=3.3,face=0,ph=0,gait=0,run=0;const cp=new T.Vector3();
const wallsAt=(x,z)=>{const m=.14;for(const b of[[LX-.1,BACK,LX+.1,0],[LX,BACK-.08,-.2,BACK+.08],[.75,BACK-.08,6,BACK+.08],[LX-.2,ROOM-.2,LX+.1,BACK],[HX-.1,ROOM,HX+.2,BACK],[LX,ROOM-.3,HX,ROOM+.12],[.9,BACK,2.2,BACK+.75],[5.15,-8.5,6,-7.7],[W,-30,40,G-.4],[-40,0,-6.3,G],[-40,-30,LX-.6,0],[-60,G+7.8,60,G+40]])if(x>b[0]-m&&x<b[2]+m&&z>b[1]-m&&z<b[3]+m)return true;return false};
function place(){if(mode!=='walk'||!tps){cam.position.copy(pos);man.visible=false;return}
 const d=dir(),rx=Math.cos(yaw),rz=Math.sin(yaw);let k=0;for(let t=.1;t<=back+.001;t+=.1){const s=Math.min(1,t/1.2);cp.set(pos.x-d.x*t+rx*.32*s,pos.y+.2*s-d.y*t,pos.z-d.z*t+rz*.32*s);const under=cp.z<.4||(cp.x>.2&&cp.z<G);if(wallsAt(cp.x,cp.z)||cp.y<.25||(under&&!st.roof&&cp.y>3.05))break;k=t;cam.position.copy(cp)}
 if(!k)cam.position.copy(pos);man.visible=k>.65;man.position.set(pos.x,seat!==null?F:pos.y-1.6,pos.z);man.rotation.y=-face}
// selling mode owns the camera and the pointer while it is on
const aim=(a,b)=>{const d=new T.Vector3(...b).sub(a=new T.Vector3(...a)),y=Math.atan2(d.x,-d.z);goal=null;tween={t:calm?1:0,a:pos.clone(),b:a,y:yaw,dy:((y-yaw)%6.2832+9.4248)%6.2832-3.1416,p:pitch,q:Math.asin(d.y/d.length())};dirty=true};
let ups=null;
const sell=makeSell({scene:S,paused:()=>!!ups&&ups.open,earned:()=>ups.badge(),dirty:()=>dirty=true,view:aim,save:()=>{const s={tps,p:pos.clone(),yaw,pitch};tps=false;mode='walk';document.body.classList.remove('walk');unmark();size();return s},restore:s=>{document.body.classList.add('walk');size();tween=null;pos.copy(s.p);yaw=s.yaw;pitch=s.pitch;setCam(s.tps)}});
const rayAt=e=>{if(locked()){const o=cam.position.clone();return{origin:o,direction:cam.getWorldDirection(new T.Vector3())}}const r=c.getBoundingClientRect(),o=cam.position.clone();return{origin:o,direction:new T.Vector3((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2,.5).unproject(cam).sub(o).normalize()}};
// sitting down: the stool slides out, the eye drops, any step stands you up again
const stools=stoolShape(),dot=new T.Mesh(new T.TorusGeometry(.2,.012,8,36).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#ffd23e'}));dot.visible=false;S.add(dot,...stools);
let seat=null,rising=false;const sm=new T.Object3D(),setStool=(i,o)=>{const s=seats[i];sm.position.set(s.x+s.dx*o,0,s.z+s.dz*o);sm.rotation.set(0,s.ry,0);sm.updateMatrix();for(const m of stools){m.setMatrixAt(i,sm.matrix);m.instanceMatrix.needsUpdate=true}};
seats.forEach((s,i)=>{setStool(i,0);s.ok=!wallsAt(s.x+s.dx*s.out,s.z+s.dz*s.out)});
const release=()=>{if(seat===null)return;setStool(seat,0);seat=null;eat.left();man.pose(0,0,0);R.shadowMap.needsUpdate=true;dirty=true};
function sit(i){const s=seats[i];release();seat=i;setStool(i,s.out);R.shadowMap.needsUpdate=true;man.sit();gait=0;const x=s.x+s.dx*s.out,z=s.z+s.dz*s.out;eat.sat();faceTable();face=Math.atan2(-s.dx,s.dz);unmark()}
function stand(){const s=seats[seat],x=s.x+s.dx*s.out,z=s.z+s.dz*s.out;let to=null;for(const r of[.45,.7])for(const a of[0,.9,-.9,1.57,-1.57]){const X=x+(s.dx*Math.cos(a)-s.dz*Math.sin(a))*r,Z=z+(s.dz*Math.cos(a)+s.dx*Math.sin(a))*r;if(!to&&!hit(X,Z))to=[X,Z]}
 release();to=to||[x,z];const d=dir();aim([to[0],eye(to[1]),to[1]],[to[0]+d.x,eye(to[1])+d.y,to[1]+d.z]);tween.t=calm?1:.35;rising=true}
// the stool to offer: close by, and preferably in front
const seatNear=()=>{let b=null,m=1.6;seats.forEach((s,i)=>{if(!s.ok)return;const x=s.x-pos.x,z=s.z-pos.z,l=Math.hypot(x,z);if(l>1.35)return;const q=l+(1-(x*Math.sin(yaw)-z*Math.cos(yaw))/(l||1))*.25;if(q<m){m=q;b=i}});return b};
const seatAt=r=>{let b=null,m=99;const p=new T.Vector3(),q=new T.Vector3();seats.forEach((s,i)=>{if(!s.ok||Math.hypot(s.x-pos.x,s.z-pos.z)>3.5)return;p.set(s.x,F+.4,s.z);const t=q.copy(p).sub(r.origin).dot(r.direction);if(t>0&&t<m&&q.copy(r.origin).addScaledVector(r.direction,t).distanceTo(p)<.19){m=t;b=i}});return b};
const WORD={sell:'เริ่มขาย',sit:'นั่ง',stand:'ลุก',eatsit:'นั่งกิน'};let offer='',offerSeat=null,offerF=false;
function prompt(){let a='';dot.visible=false;const free=!sell.on&&!eat.open&&!ups.open&&mode==='walk'&&!tween,atTable=seat!==null&&eat.food;const o=free&&!atTable&&eat.canOrder()&&(seat!==null||sell.near(pos)&&pos.x<2.8);if(o!==offerF){offerF=o;$('popF').hidden=!o;dirty=true}
 if(free&&!atTable){if(seat!==null)a='stand';else if(sell.near(pos)){if(!eat.busy)a='sell'}else if((offerSeat=seatNear())!==null){a=eat.food?'eatsit':'sit';const s=seats[offerSeat];dot.visible=true;dot.position.set(s.x,F+.49,s.z)}}
 if(a===offer)return;offer=a;dirty=true;$('pop').hidden=!a;if(a){$('pop').className=a;$('popK').textContent='กด E เพื่อ'+WORD[a];$('popT').textContent='แตะเพื่อ'+WORD[a]}}
const act=()=>{if(offer==='sell')sell.enter();else if(offer==='sit'||offer==='eatsit')sit(offerSeat);else if(offer==='stand')stand()};
$('popF').addEventListener('click',()=>eat.menu(true));
$('pop').addEventListener('click',()=>{act();c.focus({preventScroll:true})});
const eat=makeEat({scene:S,dirty:()=>dirty=true,seat:()=>seat,stand:()=>stand(),focus:()=>c.focus({preventScroll:true}),hold:on=>{man.hold=on;if(seat===null)man.pose(ph,gait,run)},look:()=>faceTable()});
function faceTable(){const s=seats[seat],x=s.x+s.dx*s.out,z=s.z+s.dz*s.out;aim([x,F+1.22,z],eat.food&&!tps?eat.focus().toArray():[x-s.dx,F+(tps?1:.9),z-s.dz])}
ups=makeUpgrades({scene:S,dirty:()=>dirty=true,busy:()=>eat.open||!$('help').hidden,focus:()=>c.focus({preventScroll:true}),ladle:(l,g)=>sell.gild(l,g),changed:()=>sell.ui(),shadows:()=>{R.shadowMap.needsUpdate=true;dirty=true}});
function setCam(on){tps=on;$('bCam').textContent=on?'โหมด TPS':'โหมด FPS';$('bCam').setAttribute('aria-pressed',on);if(mode==='orbit')go(0);else if(seat!==null)faceTable();else if(on){face=yaw;if(!tween)pitch=Math.min(pitch,-.2)}hint();dirty=true}

// camera: walking or circling a point
let mode='walk',pos=new T.Vector3(),yaw=0,pitch=0,tgt=new T.Vector3(),dist=30,tween=null,goal=null;
const dir=(y=yaw,p=pitch)=>new T.Vector3(Math.sin(y)*Math.cos(p),Math.sin(p),-Math.cos(y)*Math.cos(p));
const eye=z=>z<0?1.6+F:1.6;
const V=[
 ['หน้าร้าน','walk',()=>[[-.9,1.6,8.8],[-.1,1.95,0]]],
 ['มุมสูง','orbit',()=>[[-6,G*.6+13,G*.95+10],[0,0,G*.45-3.4]]],
 ['ริมถนน','walk',()=>[[-2.6,1.6,G+5.6],[.6,1.9,G-8]]],
 ['ป้ายเปิดร้าน','walk',()=>[[-2.2,1.6,G+2.6],[-4.9,1.45,G-1.5]]],
 ['โต๊ะหน้าร้าน','walk',()=>[[1.5,2.0,-8.9],[-4.4,.35,-7.3]]],
 ['หน้าเคาน์เตอร์','walk',()=>[[1.45,1.8,-2],[3.1,.95,-3]]],
 ['ชั้นขนม','walk',()=>[[.95,1.7,-6.0],[2.5,.85,-6.05]]],
 ['ครัว','walk',()=>[[4.35,1.75,-7.6],[4.25,1.15,0]]],
 ['เตาต้ม','walk',()=>[[4.35,1.95,-2.35],[4.6,.7,-.6]]],
 ['เคาน์เตอร์ลวก','walk',()=>[[3.95,1.75,-3.25],[3.0,.95,-2.5]]],
 ['เคาน์เตอร์น้ำ','walk',()=>[[4.35,1.75,-4.4],[2.9,.95,-4.38]]],
 ['ในร้าน','walk',()=>[[-3.3,1.75,BACK-3.75],[2.4,1.0,BACK-3.65]]],
 ['โต๊ะทำงาน','walk',()=>[[-.2,1.75,ROOM+4.6],[-4.6,1.1,ROOM+2.3]]],
 ['มองออกถนน','walk',()=>[[.35,1.75,-3.3],[-.2,1.45,8]]]];
$('views').innerHTML=V.map((v,i)=>`<button id="v${i}">${v[0]}</button>`).join('');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(i,now){release();const[,m,f]=V[i],[a,b]=f().map(q=>new T.Vector3(...q)),d=b.clone().sub(a),to={y:Math.atan2(d.x,-d.z),p:Math.asin(d.y/d.length())};if(tps&&m==='walk')to.p=Math.min(to.p,-.2);mode=m;document.body.classList.toggle('walk',m==='walk');goal=null;tgt.copy(b);dist=d.length();
 let dy=((to.y-yaw)%6.2832+9.4248)%6.2832-3.1416;face=to.y;tween={t:now||calm?1:0,a:pos.clone(),b:a,y:yaw,dy,p:pitch,q:to.p};[...$('views').children].forEach((e,j)=>e.setAttribute('aria-current',j===i));$('v'+i).scrollIntoView({block:'nearest',inline:'nearest'});hint();dirty=true}
const touch=matchMedia('(pointer:coarse)').matches;
let hintT=0;const hint=()=>{clearTimeout(hintT);$('hint').classList.remove('off');hintT=setTimeout(()=>$('hint').classList.add('off'),9000);$('hint').textContent=mode==='orbit'?(touch?'ลากเพื่อหมุน บีบนิ้วเพื่อซูม':'ลากเพื่อหมุน เลื่อนล้อเมาส์เพื่อซูม'):(touch?'ลากเพื่อหันมอง แตะพื้นหรือใช้คันโยกเพื่อเดิน':(!look?'ลากเพื่อหันมอง คลิกพื้นหรือกด W A S D เพื่อเดิน':locked()?'ขยับเมาส์เพื่อหันมอง W A S D เพื่อเดิน Esc เพื่อปล่อยเมาส์':refused?'เลื่อนเคอร์เซอร์ไปทางที่อยากหันมอง W A S D เพื่อเดิน':'คลิกที่ภาพเพื่อหันมองด้วยเมาส์ W A S D เพื่อเดิน')+' Shift เพื่อวิ่ง V เพื่อสลับ FPS กับ TPS M เพื่อเปิดเมนู')};
const hit=(x,z)=>{if(x<-15||x>14||z<ROOM+.3||z>G+6.6)return true;if(Math.abs(x)>5.8&&z<G)return true;const r=.22;for(const b of solid)if(x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)return true;for(const b of yb)if(x>b[0]-r&&x<b[2]+r&&z>b[1]-r&&z<b[3]+r)return true;return false};
function step(dx,dz){const inside=hit(pos.x,pos.z);let ok=false;if(inside||!hit(pos.x+dx,pos.z)){pos.x+=dx;ok=!!dx}if(inside||!hit(pos.x,pos.z+dz)){pos.z+=dz;ok=ok||!!dz}
 pos.x=Math.max(-15,Math.min(14,pos.x));pos.z=Math.max(ROOM+.35,Math.min(G+6.6,pos.z));return ok}
const unmark=()=>[...$('views').children].forEach(e=>e.removeAttribute('aria-current'));

const c=$('c'),pt=new Map();let moved=0,pinch=0;
// Mouse look. A click hands the mouse to the page and moving it turns the view, until Esc or a menu needs the cursor.
// Where the browser refuses that, the view turns towards the cursor instead. At the counter and at a table
// the cursor stays free for clicking, and the view only leans with it.
const LOOK='ban-kuay-chap-look';let look=true,again=false,held=false,refused=false,curX=0,curY=0,over=false,leanX=0,leanY=0;try{look=localStorage.getItem(LOOK)!=='off'}catch(e){}
const locked=()=>document.pointerLockElement===c,busyHands=()=>sell.on||seat!==null&&!!eat.food&&!tps,
 canLook=()=>look&&!touch&&mode==='walk'&&!sell.on&&!eat.open&&!ups.open&&$('help').hidden&&$('langs').hidden&&!document.body.classList.contains('nav')&&!(seat!==null&&eat.food);
const grab=()=>{if(refused||locked()||!canLook())return;const no=e=>{if(!held&&(!e||e.name!=='InvalidStateError'))refused=true;hint()};try{const p=c.requestPointerLock();if(p&&p.catch)p.catch(no)}catch(e){no(e)}};
document.addEventListener('pointerlockchange',()=>{if(locked())held=true;document.body.classList.toggle('aim',locked());pt.clear();hint();dirty=true});
document.addEventListener('pointerlockerror',()=>{if(!held){refused=true;hint()}});
const turn=(x,y)=>{const k=.0023*cam.fov/50;yaw+=x*k;pitch=Math.max(-1.2,Math.min(1.2,pitch-y*k));dirty=true};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(locked()){if(!tween&&Math.abs(e.movementX)<300&&Math.abs(e.movementY)<300)turn(e.movementX,e.movementY);return}curX=e.clientX/innerWidth*2-1;curY=e.clientY/innerHeight*2-1;over=e.target===c});
document.addEventListener('mouseleave',()=>over=false);
function mouseLook(dt){if(locked()&&!canLook()){again=true;document.exitPointerLock()}else if(again&&!locked()&&canLook()){again=false;grab()}
 if(refused&&over&&!tween&&!pt.size&&canLook()){const w=Math.max(0,Math.abs(curX)-.16)/.84;if(w){yaw+=Math.sign(curX)*Math.pow(w,1.4)*2*dt;dirty=true}const q=-curY*.6-(tps?.2:0)-pitch;if(Math.abs(q)>.004){pitch+=q*Math.min(1,dt*2.4);dirty=true}}
 const on=look&&!touch&&busyHands(),x=on?curX*.2:0,y=on?-curY*.1:0,a=Math.min(1,dt*7);if(Math.abs(x-leanX)+Math.abs(y-leanY)>.0006){leanX+=(x-leanX)*a;leanY+=(y-leanY)*a;dirty=true}}
c.addEventListener('pointerdown',e=>{if(locked()){moved=0;pt.set(e.pointerId,[0,0]);return}c.setPointerCapture(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1)moved=0;pinch=0});
c.addEventListener('pointermove',e=>{if(locked())return;const p=pt.get(e.pointerId);if(!p){if(sell.on&&e.pointerType==='mouse')c.style.cursor=sell.hover(rayAt(e))?'pointer':'';return}const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);if(moved<5)return;tween=null;
 if(pt.size===2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoom(pinch/d);pinch=d;return}
 const s=mode==='orbit'?.005:-.0032*cam.fov/50;yaw+=dx*s*(mode==='orbit'?-1:1)*(mode==='orbit'?-1:1);pitch+=mode==='orbit'?-dy*.005:dy*.0032;pitch=mode==='orbit'?Math.max(-1.5,Math.min(-.12,pitch)):Math.max(-1.2,Math.min(1.2,pitch));if(mode==='orbit')pos.copy(tgt).addScaledVector(dir(),-dist);dirty=true});
const up=e=>{if(e.type==='pointerup'&&e.pointerType==='mouse'&&!locked()&&!refused&&moved<5&&pt.size===1&&canLook()){pt.clear();grab();return}if(seat!==null&&pt.size===1&&moved<5&&e.type==='pointerup'&&eat.tap(rayAt(e))){pt.delete(e.pointerId);pinch=0;return}if(!sell.on&&pt.size===1&&moved<5&&e.type==='pointerup'&&mode==='walk'&&seat===null&&!tween){const i=seatAt(rayAt(e));if(i!==null){pt.delete(e.pointerId);sit(i);return}}if(sell.on&&pt.size===1&&moved<5&&e.type==='pointerup'){sell.tap(rayAt(e));pt.delete(e.pointerId);return}if(!locked()&&pt.has(e.pointerId)&&pt.size===1&&moved<5&&e.type==='pointerup'&&mode==='walk'){const r=c.getBoundingClientRect(),v=new T.Vector3((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2,.5).unproject(cam).sub(cam.position).normalize();if(v.y<-.02){const t=-cam.position.y/v.y;if(t<30)goal=[cam.position.x+v.x*t,cam.position.z+v.z*t],tween=null,dirty=true}}pt.delete(e.pointerId);pinch=0};
c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
function zoom(f){if(sell.on)return;if(mode==='orbit'){dist=Math.max(6,Math.min(60,dist*f));pos.copy(tgt).addScaledVector(dir(),-dist)}else if(tps)back=Math.max(1.2,Math.min(5,back*f));else{const d=dir(yaw,0),k=(1-f)*3;step(d.x*k,d.z*k)}tween=null;dirty=true}
c.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(Math.max(-60,Math.min(60,e.deltaY))*.002))},{passive:false});
const keys={},map={KeyW:'f',ArrowUp:'f',KeyS:'b',ArrowDown:'b',KeyA:'l',KeyD:'r',ArrowLeft:'tl',ArrowRight:'tr'};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'||e.ctrlKey||e.metaKey)return;keys.run=e.shiftKey?1:0;if(e.code==='KeyL'&&!e.repeat&&!sell.on&&!eat.open){langs($('langs').hidden);return}if(e.code==='Escape'&&!$('langs').hidden){langs(false);return}if(e.code==='KeyM'&&!e.repeat&&!sell.on&&!eat.open){const o=document.body.classList.contains('nav');bare(false);nav(!o);return}if(e.code==='KeyH'&&!e.repeat){bare(!document.body.classList.contains('bare'));return}if(sell.on)return;if(!e.repeat&&eat.key(e)||eat.open)return;if(e.code==='KeyF'&&!e.repeat){if(offerF){e.preventDefault();eat.menu(true)}return}if(e.code==='KeyE'&&!e.repeat){if(seat!==null)stand();else act();return}if(e.code==='KeyV'&&!e.repeat){setCam(!tps);return}const k=map[e.code];if(!k)return;e.preventDefault();keys[k]=1;dirty=true});addEventListener('keyup',e=>{keys.run=e.shiftKey?1:0;delete keys[map[e.code]]});addEventListener('blur',()=>{for(const k in keys)delete keys[k]});
const joy=$('joy'),nub=joy.firstChild;let J=[0,0],sprint=false;const jm=e=>{const r=joy.getBoundingClientRect();let x=(e.clientX-r.left-56)/42,y=(e.clientY-r.top-56)/42;const l=Math.hypot(x,y);sprint=l>1.75;if(l>1){x/=l;y/=l}J=[x,y];nub.style.transform=`translate(${x*32}px,${y*32}px)`;tween=null;goal=null;dirty=true};
joy.addEventListener('pointerdown',e=>{joy.setPointerCapture(e.pointerId);jm(e)});joy.addEventListener('pointermove',e=>joy.hasPointerCapture(e.pointerId)&&jm(e));for(const n of['pointerup','pointercancel'])joy.addEventListener(n,()=>{J=[0,0];sprint=false;nub.style.transform=''});

$('views').addEventListener('click',e=>{const b=e.target.closest('button');if(b){go(+b.id.slice(1));nav(false)}});
const tog=(id,k,fn)=>$(id).addEventListener('click',()=>{st[k]=!st[k];$(id).setAttribute('aria-pressed',st[k]);fn();dirty=true});
$('bCam').addEventListener('click',()=>setCam(!tps));
const showLook=()=>$('bLook').setAttribute('aria-pressed',look);showLook();$('bLook').hidden=touch;$('bLook').addEventListener('click',()=>{look=!look;if(!look&&locked())document.exitPointerLock();try{localStorage.setItem(LOOK,look?'on':'off')}catch(e){}showLook();hint();dirty=true});
tog('bDim','dim',()=>{$('depth').hidden=!st.dim});tog('bName','name',()=>{});
tog('bRoof','roof',()=>{roof.visible=canopy.visible=!st.roof;R.shadowMap.needsUpdate=true;if(st.roof&&mode==='walk')go(1)});
$('bNight').addEventListener('click',()=>{st.time=(st.time+1)%3;$('bNight').textContent='แสง'+DAY[st.time].n;light()});
// language list
const langs=on=>{$('langs').hidden=!on;$('bLang').setAttribute('aria-expanded',on);if(on)nav(false);dirty=true};$('bLang').addEventListener('click',()=>langs($('langs').hidden));$('langs').addEventListener('click',()=>{langs(false);c.focus({preventScroll:true})});c.addEventListener('pointerdown',()=>$('langs').hidden||langs(false));addEventListener('langchange',()=>dirty=true);
// both button bars live behind one menu button
const nav=on=>{if(on)langs(false);document.body.classList.toggle('nav',on);$('bMenu').setAttribute('aria-expanded',on);$('bMenu').textContent=on?'ปิดเมนู':'เมนู';dirty=true};$('bMenu').addEventListener('click',()=>nav(!document.body.classList.contains('nav')));$('bUp').addEventListener('click',()=>nav(false));
// how to move: pops up on every visit until the box is ticked
const SEEN='ban-kuay-chap-help-off',help=on=>{$('help').hidden=!on;if(on){nav(false);for(const k in keys)delete keys[k];try{$('hNever').checked=!!localStorage.getItem(SEEN)}catch(e){}$('hOk').focus({preventScroll:true})}else{try{$('hNever').checked?localStorage.setItem(SEEN,'1'):localStorage.removeItem(SEEN)}catch(e){}again=true;hint();c.focus({preventScroll:true})}dirty=true};
$('hOk').addEventListener('click',()=>help(false));$('help').addEventListener('click',e=>{if(e.target===$('help'))help(false)});$('bHelp').addEventListener('click',()=>help(true));
addEventListener('keydown',e=>{if($('help').hidden||e.ctrlKey||e.metaKey||e.altKey)return;if(e.code==='Tab'||(e.target===$('hOk')||e.target===$('hNever'))&&(e.code==='Enter'||e.code==='Space'))return;if(e.code==='Escape'||map[e.code]){help(false);if(map[e.code])return}e.stopImmediatePropagation()},true);
const bare=on=>{nav(false);document.body.classList.toggle('bare',on);$('bShow').hidden=!on;dirty=true};$('bHide').addEventListener('click',()=>bare(true));$('bShow').addEventListener('click',()=>bare(false));
$('rD').addEventListener('input',()=>{const cur=[...$('views').children].findIndex(e=>e.getAttribute('aria-current')==='true');setDepth(+$('rD').value);if(cur>=0)go(cur,true);else if(pos.z>G+6)pos.z=G+6});
let maxPR=2;function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,maxPR));R.setSize(w,h,false);if(post){const p=R.getPixelRatio();post.size(Math.floor(w*p),Math.floor(h*p))}cam.aspect=w/h;const H=2*Math.atan(.58)*180/Math.PI;cam.fov=Math.max(sell.on?60:48,Math.min(78,2*Math.atan(Math.tan(H*Math.PI/360)/cam.aspect)*180/Math.PI));cam.updateProjectionMatrix();dirty=true}
addEventListener('resize',()=>{size();if(sell.on)sell.view()});
const v=new T.Vector3();
function draw(){const near=mode==='orbit'||pos.z<1.5;dims.visible=st.dim&&(mode==='orbit'||pos.z>BACK);inner.visible=st.dim&&near;place();cam.lookAt(v.copy(cam.position).add(dir(yaw+leanX,pitch+leanY)));sky.position.copy(cam.position);if(sell.on)dims.visible=inner.visible=false;if(post)post.focus=sell.on?[2.4,3.2]:seat!==null&&eat.food&&!tps?[.95,1.5]:eat.food&&!tps&&mode==='walk'?[4,16]:mode==='walk'?[12,45]:[0,0];if(post)post.render(S,cam);else R.render(S,cam);cam.updateMatrixWorld();
 sell.tags(cam);const w=innerWidth,h=innerHeight,put=[];for(const l of labels){v.copy(l.p).project(cam);const on=!sell.on&&(l.id==='n'?st.name:st.dim&&(l.in?near:dims.visible))&&v.z<1&&Math.abs(v.x)<.98&&Math.abs(v.y)<.96&&(l.id!=='n'||l.p.distanceTo(pos)<(mode==='orbit'?90:20));l.e.hidden=!on;if(on){let x=(v.x+1)/2*w,y=(1-v.y)/2*h;for(let n=0;n<6;n++)for(const q of put)if(Math.abs(q[0]-x)<110&&Math.abs(q[1]-y)<28)y=q[1]-29;put.push([x,y]);l.e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}}}
// drop quality step by step if a device cannot keep up while moving
let last=0,slow=0,busy=0;function frame(t){requestAnimationFrame(frame);const raw=t-last,dt=Math.min(.05,raw/1000);last=t;
 if(busy>2&&raw<500){slow=slow*.9+raw*.1;if(slow>42&&busy>20){busy=0;slow=0;if(maxPR>1.3&&(devicePixelRatio||1)>1.3){maxPR=1.25;size()}else if(post&&post.quality){post.quality=0}else if(maxPR>.8){maxPR=.8;size()}}}busy=dirty?busy+1:0;
 mouseLook(dt);const ox=pos.x,oz=pos.z,sliding=!!tween;
 if(tween){tween.t=Math.min(1,tween.t+dt/1.3);const s=tween.t*tween.t*(3-2*tween.t);pos.lerpVectors(tween.a,tween.b,s);yaw=tween.y+tween.dy*s;pitch=tween.p+(tween.q-tween.p)*s;if(tween.t>=1)tween=null;dirty=true}
 ups.tick(dt,{pos,mode,sell:sell.on,station:sell.station,night:st.time===2});eat.tick(dt,{pos,yaw,pitch,tps,face,gait,mode,sell:sell.on});prompt();
 sell.tick(dt);
 let f=(keys.f?1:0)-(keys.b?1:0)-J[1],r=(keys.r?1:0)-(keys.l?1:0)+J[0],a=(keys.tr?1:0)-(keys.tl?1:0);
 if(!tween)rising=false;if(seat!==null&&(f||r||goal)){if(!tween)stand();goal=null}if(rising||seat!==null)f=r=0;
 if(a){tween=null;yaw+=a*dt*1.6*(mode==='orbit'?-1:1);if(mode==='orbit')pos.copy(tgt).addScaledVector(dir(),-dist);dirty=true}
 if(f||r){goal=null;tween=null;if(mode==='orbit')zoom(1-f*dt);else{const s=dt*2.6*(keys.run||sprint?1.9:1);step((Math.sin(yaw)*f+Math.cos(yaw)*r)*s,(-Math.cos(yaw)*f+Math.sin(yaw)*r)*s);unmark();dirty=true}}
 if(goal){const x=goal[0]-pos.x,z=goal[1]-pos.z,l=Math.hypot(x,z),s=Math.min(l,dt*3.4);if(l<.05||!step(x/l*s,z/l*s))goal=null;unmark();dirty=true}
 if(tps&&mode==='walk'&&seat===null){const mx=pos.x-ox,mz=pos.z-oz,sp=sliding||!dt?0:Math.hypot(mx,mz)/dt,to=sp>.15?1:0;if(to){let q=(Math.atan2(mx,-mz)-face)%6.2832;q=q>3.1416?q-6.2832:q<-3.1416?q+6.2832:q;face+=q*Math.min(1,dt*11);ph+=sp*dt*3.9/(1+run*.35)}
  const g=gait,a=Math.min(1,dt*9);gait+=(to-gait)*a;run+=((sp>3.8?1:0)-run)*a;if(gait<.004)gait=0;if(gait||g){man.pose(ph,gait,run);dirty=true}}
 if(mode==='walk'&&!tween){const e=seat!==null?F+1.22:eye(pos.z);if(Math.abs(pos.y-e)>.002){pos.y+=(e-pos.y)*Math.min(1,dt*9);dirty=true}}
 if(dirty&&!window.HOLD){dirty=false;draw()}}
setDepth(8.4);ready=true;light();ups.apply();size();go(0,true);tween.t=1;pos.copy(tween.b);yaw=tween.y+tween.dy;pitch=tween.q;tween=null;draw();load.remove();hint();{let seen=null;try{seen=localStorage.getItem(SEEN)}catch(e){}if(!seen)help(true)}requestAnimationFrame(frame);
window.shopView={look:()=>({locked:locked(),refused,look,yaw,pitch,leanX,leanY}),sell,ups,U,eat,sit,stand,spot:i=>{const p=new T.Vector3(seats[i].x,F+.45,seats[i].z).project(cam);return[(p.x+1)/2*innerWidth,(1-p.y)/2*innerHeight]},put:(x,z,y)=>{tween=null;pos.set(x,eye(z),z);yaw=y;pitch=-.2;dirty=true},seat:()=>seat,offer:()=>offer,go:i=>{go(i,true);pos.copy(tween.b);yaw=tween.y+tween.dy;pitch=tween.q;tween=null;draw()},hit,at:()=>[pos.x,pos.z,yaw,gait],info:()=>R.info.render};
})().catch(e=>{const l=document.getElementById('load');if(l)l.textContent='เปิดแบบจำลองไม่สำเร็จ ลองโหลดหน้าใหม่อีกครั้ง';console.error(e)});
