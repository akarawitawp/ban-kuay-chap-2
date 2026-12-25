// Selling mode: stand behind the counter, fill bowls from the pots, mix drinks, serve customers.
// Prices and recipes are plain data here, so they are easy to change.
// Stove on the seller's left, the pots in front, drinks on the right. y is the base when not on the counter top.
const STOVE=[{id:'soup',n:'หม้อน้ำซุป',x:4.02,z:-.6,y:.35,r:.29,h:.62,k:'1'},{id:'noodle',n:'หม้อลวกเส้น',x:4.68,z:-.6,y:.655,r:.18,h:.24,k:'2'}];
const POTS=[ // x,z on the counter; r,h of the vessel; k is the key
 {id:'rib',n:'ซี่โครงหมูตุ๋น',x:2.99,z:-2.3,r:.125,h:.12,k:'1'},{id:'drum',n:'น่องไก่ตุ๋น',x:2.99,z:-2.6,r:.125,h:.12,k:'2'},{id:'feet',n:'ตีนไก่ตุ๋น',x:2.99,z:-2.9,r:.125,h:.12,k:'3'},{id:'blood',n:'เลือดไก่',x:2.99,z:-3.2,r:.125,h:.12,k:'4'},
 {id:'yor',n:'หมูยอซอย',x:3.245,z:-2.3,r:.11,h:.085,k:'5'},{id:'mince',n:'หมูสับ',x:3.245,z:-2.6,r:.11,h:.085,k:'6'},{id:'egg',n:'ไข่นกกระทา',x:3.245,z:-2.9,r:.11,h:.085,k:'7'},{id:'weed',n:'สาหร่ายก้อน',x:3.245,z:-3.2,r:.11,h:.085,k:'8'},
 {id:'shallot',n:'หอมเจียว',x:3.46,z:-2.4,r:.07,h:.055,k:'9'},{id:'herb',n:'ผักยี่หร่า',x:3.46,z:-3.1,r:.07,h:.055,k:'0'}];
const FOOD=[...STOVE,...POTS],baseY=f=>f.y||.848;
const DRINK=[{id:'coffee',n:'โหลกาแฟ',x:3.2,z:-4.02,r:.06,h:.17,k:'1',c:'#24110a',w:5},{id:'tea',n:'โหลชา',x:3.2,z:-4.2,r:.06,h:.17,k:'2',c:'#c84300',w:11},{id:'soda',n:'โซดา',x:3.2,z:-4.38,r:.04,h:.26,k:'3',c:'#dff1f4',w:.7},{id:'cond',n:'นมข้น',x:3.2,z:-4.56,r:.045,h:.11,k:'4',c:'#f6e3b4',w:1.6},{id:'milk',n:'นมจืด',x:3.2,z:-4.74,r:.045,h:.2,k:'5',c:'#fbf8f0',w:1.5}];
// Bottles in the two-door fridge: one column each. c = drink, l = label and cap, t = label text
const BOTTLE=[{id:'coke',n:'โค้ก',p:20,c:'#1c0a06',l:'#c4161c',t:'#fff'},{id:'pepsi',n:'แป๊ปซี่',p:20,c:'#1c0a06',l:'#1746a2',t:'#fff'},{id:'est',n:'เอสโคล่า',p:20,c:'#1c0a06',l:'#e9e4da',t:'#8c1016'},{id:'green',n:'น้ำเขียว',p:15,c:'#1fa045',l:'#f4f6ee',t:'#14692c'},{id:'red',n:'น้ำแดง',p:15,c:'#d3122f',l:'#fff0ee',t:'#b30f26'},{id:'orange',n:'น้ำส้ม',p:15,c:'#f58a12',l:'#fff6e2',t:'#c45a00'},{id:'chrys',n:'เก็กฮวย',p:15,c:'#e2b43a',l:'#fffbe8',t:'#7c5a08'}]
 .map((b,i)=>({...b,k:String(i+1),lx:(i-3)*.158,x:1.55+(i-3)*.158,z:BACK+.42+.34,m:std(b.c,{roughness:.12}),cap:std(b.l,{roughness:.4})}));
function fridgeBottle(k,b,x,y,z){const L=(p,m)=>k.add(m,new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),18).translate(x,y,z));
 L([[0,0],[.03,0],[.034,.01],[.034,.13],[.03,.155],[.014,.2],[.0135,.222],[0,.222]],b.m);k.cyl(b.cap,.0155,.0155,.018,x,y+.229,z,14);k.add(P['bottle_'+b.id],new T.CylinderGeometry(.0352,.0352,.058,18,1,true,-1.25,2.5).translate(x,y+.08,z))}
// called inside the fridge's own frame
function sellFridge(k){for(let s=0;s<4;s++)for(const b of BOTTLE)for(const z of[.2,.06,-.08])for(const d of z>.1?[-.037,.037]:[0])fridgeBottle(k,b,b.lx+d,.41+s*.38,z)}
// Bagged snacks on the wooden shelf, one column each
const SNACK=[{id:'cracker',n:'ข้าวเกรียบปลา',p:20,l:'#2b7fb8',t:'#fff'},{id:'burst',n:'กล้วยเบรคแตก',p:25,l:'#c4261d',t:'#ffe9a8'},{id:'chips',n:'กล้วยฉาบ',p:20,l:'#f2c21c',t:'#5a3200'},{id:'fried',n:'กล้วยทอด',p:20,l:'#1b8f47',t:'#fff'}].map((s,i)=>({...s,k:String(i+1),lx:(i-1.5)*.3,x:2.24,z:-6.05+(i-1.5)*.3}));
const SM={cracker:std('#e9dcc2',{roughness:.7,side:2}),burst:std('#d9912c',{roughness:.3,side:2}),chips:std('#f0c94e',{roughness:.55}),fried:std('#d98a34',{roughness:.5,map:mottle}),seed:std('#f6ecd2'),bag:std('#f2f8fa',{transparent:true,opacity:.2,roughness:.08,side:2,depthWrite:false})};
const PIECE={
 cracker:k=>k.add(SM.cracker,new T.SphereGeometry(rnd(.024,.034),9,5,0,6.3,0,1).scale(1,.7,.72)),
 burst:k=>k.add(SM.burst,new T.TorusGeometry(rnd(.026,.044),.0036,4,8,rnd(.8,1.5)).scale(1,1,2.3)),
 chips:k=>k.add(SM.chips,new T.CylinderGeometry(rnd(.017,.022),.02,.0035,12)),
 fried:k=>{k.ball(SM.fried,.032,.014,.017);k.ball(SM.fried,.02,.015,.018,.012,.002,.003);for(let i=0;i<3;i++)k.ball(SM.seed,.002,.0015,.002,rnd(-.02,.02),.014,rnd(-.009,.009))}};
// a pillow bag, standing, with a printed paper top; the front faces +z
function snackBag(k,s,x,y,z,n=20){k.at(x,y,z,0,()=>{const W=.066,H=.17,D=.03,g=new T.BoxGeometry(W*2,H,1,8,9,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const u=p.getX(i)/W,v=p.getY(i)/(H/2);p.setZ(i,Math.sign(p.getZ(i))*D*Math.sqrt(Math.max(0,1-u**4)*Math.max(0,1-Math.abs(v)**3.5))+.0005*Math.sign(p.getZ(i)))}g.translate(0,H/2,0);g.computeVertexNormals();k.add(SM.bag,g);
 for(let i=0;i<n;i++){const v=(i+.5)/n;k.at(rnd(-W+.026,W-.026),.018+v*(H-.045),rnd(-.012,.012),rnd(6.28),()=>PIECE[s.id](k),rnd(1.57),rnd(-.6,.6))}
 k.box(P['snackBack_'+s.id],.136,.044,.005,0,H+.012,0);k.plane(P['snack_'+s.id],.134,.042,0,H+.012,.0032)})}
function snackShelf(k){k.at(2.42,0,-6.05,-Math.PI/2,()=>{for(const x of[-.62,.62]){k.box(M.table,.035,1.22,.035,x,.61,.15);k.box(M.table,.035,1.3,.035,x,.65,-.15);for(const y of[.26,.62,.98])k.box(M.table,.03,.05,.3,x,y-.03,0)}
 for(const y of[.26,.62,.98]){k.box(M.table,1.24,.02,.34,0,y,0);k.box(M.table,1.24,.045,.014,0,y+.012,.172);k.box(M.table,1.24,.03,.014,0,y+.12,-.16);for(const s of SNACK){k.plane(P['snackTag_'+s.id],.19,.04,s.lx,y+.012,.1805);for(const d of[-.07,.07]){k.at(s.lx+d,y+.012,.09,0,()=>snackBag(k,s,0,0,0,18),-.12);k.at(s.lx+d,y+.012,-.03,0,()=>snackBag(k,s,0,0,0,9),-.12)}}}
 k.box(M.table,1.28,.03,.05,0,1.3,-.15)})}
const DISH=[
 {n:'ก๋วยจั๊บซี่โครงหมูตุ๋น',p:50,i:['noodle','soup','rib','shallot']},{n:'ก๋วยจั๊บน่องไก่ตุ๋น',p:50,i:['noodle','soup','drum','herb']},{n:'ก๋วยจั๊บตีนไก่ตุ๋น',p:45,i:['noodle','soup','feet','blood']},
 {n:'ก๋วยจั๊บหมูยอไข่นกกระทา',p:45,i:['noodle','soup','yor','egg','shallot']},{n:'ก๋วยจั๊บหมูสับ',p:40,i:['noodle','soup','mince','herb']},{n:'เกาเหลาซี่โครงเลือดไก่',p:50,i:['soup','rib','blood','herb']},{n:'ต้มจืดสาหร่ายหมูสับ',p:45,i:['soup','weed','mince','shallot']},
 {n:'ก๋วยจั๊บรวมทุกอย่าง',p:80,i:['noodle','soup','rib','drum','feet','yor','mince','blood','egg','weed','shallot','herb'],lv:4}];
const MIX=[{n:'โอเลี้ยง',p:20,i:['coffee']},{n:'กาแฟเย็น',p:25,i:['coffee','cond','milk']},{n:'ชาเย็น',p:25,i:['tea','cond','milk']},{n:'ชาดำเย็น',p:20,i:['tea']},{n:'กาแฟโซดา',p:30,i:['coffee','soda']},{n:'ชาโซดา',p:30,i:['tea','soda']},{n:'นมข้นโซดา',p:25,i:['cond','soda']}];
const IM={fat:std('#dfae80',{roughness:.3}),meat:std('#93512f',{roughness:.32,map:mottle}),bone:std('#efe3cc'),skin:std('#c97a3a',{roughness:.26,map:mottle}),feet:std('#d99a55',{roughness:.3,map:mottle}),yor:std('#efe2cf',{roughness:.45}),yorE:std('#d9c3a6'),mince:std('#c79a86',{roughness:.55,map:mottle}),blood:std('#4a1215',{roughness:.22}),egg:std('#faf6ea',{roughness:.3}),weed:std('#1d3a22',{roughness:.3,side:2}),noodle:std('#f6f0e2',{roughness:.2}),shal:std('#b8691c',{roughness:.5}),herb:std('#2f7d2b',{side:2,roughness:.5}),broth:std('#fff',{roughness:.07,map:tex(canvas(512,512,(g,w)=>{const q=g.createRadialGradient(w/2,w/2,20,w/2,w/2,w/2);q.addColorStop(0,'#8d5a2b');q.addColorStop(.75,'#7a4a22');q.addColorStop(1,'#5b3416');g.fillStyle=q;g.fillRect(0,0,w,w);speck(g,w,w,50,['#a8703a','#4f2c12'],30,90);for(let i=0;i<150;i++){const x=rnd(w),y=rnd(w),r=rnd(3,15);g.globalAlpha=rnd(.35,.8);g.fillStyle='#c98a3c';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.strokeStyle='#f0c987';g.lineWidth=1.4;g.stroke();g.globalAlpha=.7;g.fillStyle='#ffedc4';g.beginPath();g.arc(x-r*.35,y-r*.35,r*.2,0,7);g.fill()}for(let i=0;i<70;i++){g.globalAlpha=.9;g.fillStyle=i%3?'#4f8f2a':'#2c1a0c';g.fillRect(rnd(w),rnd(w),rnd(3,8),rnd(2,5))}g.globalAlpha=1}),false)}),rim:std('#2c7a4b',{roughness:.25}),water:std('#d9dccf',{roughness:.06,transparent:true,opacity:.8}),bowl:std('#fbf8f0',{roughness:.22,side:2}),coffee:std('#2a140b',{roughness:.9}),tea:std('#a8420f',{roughness:.95}),jar:std('#e9f4f4',{transparent:true,opacity:.13,roughness:.12,depthWrite:false})};
// one piece of each ingredient, about 4-6 cm across
IM.skinc=IM.skin;
const BIT={
 rib:k=>k.model(rnd()<.5?'f_rib0':'f_rib1',0,0,0,{s:rnd(.9,1.12)}),drum:k=>k.model('f_drum'),feet:k=>k.model('f_feet',0,0,0,{s:rnd(.92,1.1)}),
 yor:k=>k.model('f_yor'),mince:k=>k.model('f_mince',0,0,0,{s:rnd(.8,1.15)}),blood:k=>k.model('f_blood'),egg:k=>k.model('f_egg',0,0,0,{s:rnd(.92,1.08)}),weed:k=>k.model('f_weed'),
 // thin flat rice noodles, loosely coiled
 noodle:k=>{for(let i=0;i<4;i++){const R=rnd(.014,.036),a0=rnd(6.28),L=rnd(2.6,5.4),ox=rnd(-.012,.012),oz=rnd(-.012,.012),w=rnd(6),pts=[];for(let j=0;j<=9;j++){const a=a0+L*j/9,r=R*(1+.28*Math.sin(a*2.3+w));pts.push(new T.Vector3(ox+Math.cos(a)*r,.004+i*.0018+Math.sin(a*1.7+w)*.0045,oz+Math.sin(a)*r))}k.add(IM.noodle,new T.TubeGeometry(new T.CatmullRomCurve3(pts),26,.0017,5))}},
 shallot:k=>k.model('f_shallot'),herb:k=>k.model('f_herb',0,0,0,{s:rnd(.85,1.1)})};
const heap=(k,id,x,y,z,r,n,up=.012)=>{for(let i=0;i<n;i++){const q=r*Math.sqrt((i+.5)/n),a=i*2.4+rnd(.4);k.at(x+Math.cos(a)*q,y+(1-q/r)*up+rnd(.006),z+Math.sin(a)*q,rnd(6.28),()=>BIT[id](k),rnd(-.35,.35)*(id==='noodle'?.3:1),rnd(-.35,.35)*(id==='noodle'?.3:1))}};
// the pots and jars themselves, always on the counter (called while the kitchen is built)
function sellPots(k){
 for(const f of FOOD){const Y=baseY(f),small=f.r<.08,m=small?IM.bowl:'rib drum feet'.includes(f.id)?M.enamel:M.inox;
  if(small)k.model('dish',f.x,Y,f.z,{s:[f.r/.105,f.h/.053,f.r/.105],m:{var:m}});else vessel(k,m,f.r,f.h,f.x,Y,f.z,{ears:f.id!=='soup',rim:f.id==='soup'?.06:0});const top=Y+f.h*.78,R=f.r*.93,l=f.id;
  if(l==='soup'){k.cyl(IM.broth,R,R,.004,f.x,top,f.z,28);heap(k,'shallot',f.x,top+.002,f.z,R*.8,16,0);for(let i=0;i<5;i++)k.at(f.x+rnd(-.17,.17),top,f.z+rnd(-.17,.17),rnd(6),()=>BIT.rib(k));continue}
  if(l==='noodle'){k.cyl(IM.water,R,R,.004,f.x,top,f.z,28);k.add(M.mesh,new T.CylinderGeometry(R*.72,R*.5,.09,24,1,true).translate(f.x,top-.015,f.z));k.ring(M.inox,.001,.001,f.x,top,f.z);k.add(M.inox,new T.TorusGeometry(R*.73,.004,8,28).rotateX(Math.PI/2).translate(f.x,top+.03,f.z));k.rod(M.inox,.005,[f.x+R*.7,top+.03,f.z],[f.x+R*1.5,top+.075,f.z]);k.rod(M.table,.009,[f.x+R*1.45,top+.072,f.z],[f.x+R*2.1,top+.105,f.z]);heap(k,'noodle',f.x,top,f.z,R*.5,30);continue}
  k.cyl('rib drum feet'.includes(l)?IM.broth:m,R,R,.004,f.x,top-.012,f.z,28);heap(k,l,f.x,top,f.z,R*.82,{rib:14,drum:9,feet:10,yor:26,mince:20,blood:18,egg:24,weed:13,shallot:14,herb:12}[l],.022)}
 const Y=.84;for(const d of DRINK){const{x,z,r,h,id}=d;
  if(id==='coffee'||id==='tea'){k.cyl(IM[id],r*.94,r*.94,h*.8,x,Y+h*.41,z,22);k.cyl(IM.jar,r,r,h,x,Y+h/2,z,24);k.cyl(id==='tea'?M.fence:M.brown,r*1.04,r*1.04,.024,x,Y+h+.01,z,24);k.cyl(M.table,.014,.014,.02,x,Y+h+.03,z,12);k.at(x+r+.002,Y+h*.45,z,Math.PI/2,()=>k.plane(P[id],.085,.055))}
  if(id==='soda'){k.add(IM.jar,new T.LatheGeometry([[0,0],[.033,0],[.035,.13],[.013,.2],[.013,.245],[0,.245]].map(p=>new T.Vector2(...p)),18).translate(x,Y,z));k.cyl(IM.water,.03,.03,.12,x,Y+.065,z,18);k.cyl(M.blue,.015,.015,.014,x,Y+.25,z,12);k.at(x+.037,Y+.075,z,Math.PI/2,()=>k.plane(P.soda,.055,.045))}
  if(id==='cond'){k.cyl(M.alu,r,r,h,x,Y+h/2,z,24);k.cyl(M.cream2,r+.001,r+.001,h*.8,x,Y+h/2,z,24);k.cyl(IM.egg,r*.8,r*.8,.002,x,Y+h+.002,z,20);k.at(x+r+.003,Y+h*.5,z,Math.PI/2,()=>k.plane(P.cond,.062,.052))}
  if(id==='milk'){k.box(IM.egg,.075,.15,.075,x,Y+.075,z);for(const s of[-1,1])k.at(x+s*.019,Y+.168,z,0,()=>k.box(IM.egg,.05,.006,.075),0,-s*.8);k.box(IM.egg,.008,.022,.075,x,Y+.196,z);k.at(x+.039,Y+.075,z,Math.PI/2,()=>k.plane(P.milk,.066,.056))}}
}
const sellPrints=()=>{for(const[id,s,b,f]of[['coffee','กาแฟ','#f3e2c4','#4a2411'],['tea','ชา','#f3e2c4','#a63c10'],['soda','โซดา','#1f5fae','#fff'],['cond','นมข้น','#1f5fae','#fff'],['milk','นมจืด','#dff0fb','#1f5fae']])P[id]=print(256,180,(g,w,h)=>{g.fillStyle=b;g.fillRect(0,0,w,h);txt(g,s,w/2,h*.54,92,f,{max:225})});
 for(const s of SNACK){P['snack_'+s.id]=print(320,100,(g,w,h)=>{g.fillStyle=s.l;g.fillRect(0,0,w,h);txt(g,s.n,w/2,h*.56,62,s.t,{max:295})});P['snackBack_'+s.id]=std(s.l);P['snackTag_'+s.id]=print(420,88,(g,w,h)=>{g.fillStyle='#fffdf4';g.fillRect(0,0,w,h);txt(g,`${s.n} ${s.p}฿`,w/2,h*.55,52,'#4a2411',{max:395})})}
 for(const b of BOTTLE)P['bottle_'+b.id]=print(256,176,(g,w,h)=>{g.fillStyle=b.l;g.fillRect(0,0,w,h);txt(g,b.n,w/2,h*.54,84,b.t,{max:170})})};

const foodGroup=fn=>{const k=new Kit();fn(k);const g=k.build();g.children.forEach(m=>m.castShadow=false);return g};
const bowlShape=k=>{for(const[R,y]of[[.1078,.0806],[.1003,.0615]])k.add(IM.rim,new T.TorusGeometry(R,.0013,6,48).rotateX(Math.PI/2).translate(0,y,0));k.model('bowl')};
// one ingredient as it lies in the bowl
function foodPart(id){if(id==='soup'){const s=new T.Mesh(new T.CircleGeometry(.092,32).rotateX(-Math.PI/2),IM.broth);s.position.y=.056;return s}
 const topp=id==='shallot'||id==='herb',spots=['rib','drum','feet','yor','mince','blood','egg','weed'],a=spots.indexOf(id)*.785+.4,cnt={rib:3,drum:1,feet:2,yor:5,mince:3,blood:3,egg:3,weed:2,noodle:17,shallot:4,herb:2}[id];
 return foodGroup(k=>{if(id==='noodle')heap(k,id,0,.046,0,.04,cnt,.014);else if(topp)heap(k,id,id==='herb'?.012:-.01,.072,0,.024,cnt,.006);else heap(k,id,Math.cos(a)*.055,.058,Math.sin(a)*.055,id==='drum'?.001:.026,cnt,.008)})}
function mixColor(ids){const c=new T.Color(0,0,0);let w=0;for(const id of ids){const d=DRINK.find(q=>q.id===id),q=new T.Color(d.c);c.r+=q.r*d.w;c.g+=q.g*d.w;c.b+=q.b*d.w;w+=d.w}return c.multiplyScalar(1/w)}

function makeSell(api){
 const $=i=>document.getElementById(i),G0=new T.Group();G0.position.y=F;G0.visible=false;api.scene.add(G0);
 const mk=foodGroup;
 const BP=new T.Vector3(3.45,.85,-2.75),BS=new T.Vector3(4.36,.862,-1.06),GP=new T.Vector3(3.45,.842,-4.47);
 const bowl=mk(bowlShape);bowl.position.copy(BP);G0.add(bowl);
 const glass=mk(k=>{k.model('tumbler');for(let i=0;i<5;i++)k.at(rnd(-.013,.013),.03+i*.022,rnd(-.013,.013),rnd(3),()=>k.box(IM.jar,.022,.022,.022),rnd(1))});glass.position.copy(GP);G0.add(glass);
 const liqM=std('#fff',{roughness:.12}),liq=new T.Mesh(new T.CylinderGeometry(.041,.031,1,24).translate(0,.5,0),liqM);liq.position.y=.008;liq.visible=false;glass.add(liq);
 const ring=new T.Mesh(new T.TorusGeometry(1,.035,8,40).rotateX(Math.PI/2),new T.MeshBasicMaterial({color:'#ffd23e'}));ring.visible=false;G0.add(ring);
 const ladle=mk(k=>{k.model('ladle')});G0.add(ladle);
 const steam=[],sm=new T.SpriteMaterial({map:tex(canvas(64,64,g=>{const q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),false),transparent:true,depthWrite:false});
 for(let i=0;i<9;i++){const s=new T.Sprite(sm.clone()),f=FOOD[i%2];s.userData={f,t:i/9};G0.add(s);steam.push(s)}
 // customers
 const looks=[['#d9693f','#33415c','#17110f',0],['#f0c44c','#5a3a2c','#2a1a12',1],['#5b7fc4','#2b2b30','#17110f',0],['#e58fa5','#3d4a6b','#1d1512',1],['#f2f0ea','#44604b','#6a6460',0]].map(([tee,short,hair,long])=>{const p=makePlayer({tee,short,hair,long,bag:false,smile:true});p.visible=false;api.scene.add(p);return p});
 const PATH=[[.7,5],[.95,.4],[1.35,-2.1],[2.2,-3.05]].map(p=>new T.Vector3(p[0],0,p[1]));
 let on=false,st='food',hinted=false,saved=null,lost=0,help=0,who=null,order=null,left=0,full=1,wait=0,t=0,look=-1,cook=0,jobs=[],job=null,have=[],mix=[],bag=[],fly=null,serve=null,hot=null,msgT=0;
 const eats=()=>st==='stove'||st==='food',held=()=>eats()?have:st==='drink'?mix:bag,isF=f=>FOOD.includes(f),list=()=>st==='stove'?STOVE:st==='food'?POTS:st==='drink'?DRINK:st==='fridge'?BOTTLE:SNACK,short=id=>id==='noodle'?'เส้น':id==='soup'?'น้ำซุป':name(id),name=id=>[...FOOD,...DRINK,...BOTTLE,...SNACK].find(f=>f.id===id).n;
 const say=(s,bad)=>{const e=$('say');e.textContent=s;e.className=bad?'bad':'';e.hidden=false;msgT=3};
 const parts=new Map();
 function put(id){const g=foodPart(id);parts.set(id,g);bowl.add(g)}
 function pour(){const h=[0,.05,.085,.11,.125,.13][mix.length];liq.visible=!!mix.length;liq.scale.set(.75+h*1.7,h||.001,.75+h*1.7);if(!mix.length)return;liqM.color.copy(mixColor(mix))}
 const shelf=()=>st==='fridge'||st==='snack';
 function drop(L){const out=b=>!L||L.some(q=>q.id===b.id);for(const b of bag)if(out(b))G0.remove(b.g);if(fly){G0.remove(fly.g);fly=null}bag=bag.filter(b=>!out(b))}
 function clear(which){if(!which)drop();if(which==='fridge'||which==='snack'){drop(which==='fridge'?BOTTLE:SNACK);ui();return}if(which!=='drink'){for(const g of parts.values()){bowl.remove(g);g.traverse(o=>o.geometry&&o.geometry.dispose())}parts.clear();have=[];if(cook>=0&&cook)cook=0}if(!which||which==='drink'){mix=[];pour()}jobs=jobs.filter(()=>false);job=null;ui()}
 function use(id){if(!on||serve)return;const f=list().find(q=>q.id===id);if(!f)return;const got=eats()?have:mix;
  if(shelf()){const sn=st==='snack';if(fly||bag.some(b=>b.id===id))return;if(bag.filter(b=>list().some(q=>q.id===b.id)).length>2)return say('หยิบได้ครั้งละ 3 ชิ้น');const g=mk(k=>sn?snackBag(k,f,0,0,0):fridgeBottle(k,f,0,0,0));g.position.set(f.x,sn?.7:1.1,f.z);g.rotation.y=sn?-Math.PI/2:0;G0.add(g);fly={g,id,sn,t:0,a:g.position.clone(),b:sn?new T.Vector3(1.5,1,f.z*.6-2.3):new T.Vector3(1.95,.9,f.z+.75)};return}
  if(got.includes(id)||jobs.includes(id)||job&&job.f.id===id)return say(`ใส่${short(f.id)}แล้ว`);
  if(id==='noodle'){if(!cook){cook=.001;say('กำลังลวกเส้น รอสักครู่');ui();return}if(cook<1)return say('เส้นยังไม่สุก')}
  if(jobs.length<4){jobs.push(id);ui()}}
 function give(){if(!on||serve||job||jobs.length||fly||!order)return;const chk=(want,got)=>[want.filter(i=>!got.includes(i)),got.filter(i=>!want.includes(i))],[a,b]=chk(order.dish.i,have),[c,d]=chk(order.mix?order.mix.i:[],mix),[u,w]=chk([order.bot,order.snk].filter(Boolean).map(q=>q.id),bag.map(q=>q.id)),miss=[...a,...c,...u],extra=[...b,...d,...w],nm=short;
  if(miss.length)return say('ยังขาด '+miss.map(nm).join(' '),1);if(extra.length)return say('มีเกินมา '+extra.map(nm).join(' ')+' กดเททิ้งแล้วทำใหม่',1);
  serve={t:0,from:bowl.position.clone(),b:bag.map(q=>q.g.position.clone())};const tip0=left/full>.6?10:left/full>.3?5:0,tip=tip0&&tip0+FX.tip(),p=order.dish.p+FX.bowl()+(order.mix?order.mix.p:0)+(order.bot?order.bot.p:0)+(order.snk?order.snk.p:0);U.cash+=p+tip;U.served++;saveU();api.earned();say(`ได้เงิน ${p} บาท`+(tip?` ทิป ${tip} บาท`:''));ui()}
 function next(){look=(look+1)%looks.length;const p=looks[look];who={p,s:0,dir:1,ph:0,w:0,mood:0};p.visible=true;p.position.copy(PATH[0]);order=null}
 function newOrder(){const pool=DISH.filter(d=>!d.lv||U.served>=d.lv);const any=a=>a[Math.floor(Math.random()*a.length)],q=U.served?Math.random():1;order={dish:any(pool),mix:q<.4?any(MIX):null,bot:q>=.32&&q<.85?any(BOTTLE):null,snk:U.served&&Math.random()<.35?any(SNACK):null};full=left=Math.max(50,95-U.served*3)+(order.dish.i.length>8?40:0)+(order.mix?15:0)+(order.bot?14:0)+(order.snk?14:0);full=left=full*FX.wait();ui()}
 function leave(){if(who){who.dir=-1;order=null;ui()}}
 function ui(){if(!on)return;$('cash').textContent=U.cash.toLocaleString('th-TH');$('cnt').textContent=U.served;
  $('ticket').hidden=!order;if(order){const row=(i,got)=>`<li class="${got.includes(i)?'ok':''}">${short(i)}</li>`,sec=(d,g)=>`<h2>${d.n} <span>${d.p+(d===(order&&order.dish)?FX.bowl():0)} บาท</span></h2><ul>${d.i.map(i=>row(i,g)).join('')}</ul>`;$('ord').innerHTML=sec(order.dish,have)+(order.mix?sec(order.mix,mix):'')+[order.bot,order.snk].filter(Boolean).map(b=>sec({...b,i:[b.id]},bag.map(q=>q.id))).join('')}
  const got=shelf()?bag.map(q=>q.id):held();$('tray').innerHTML=list().map(f=>`<button data-i="${f.id}" id="s-${f.id}" class="${got.includes(f.id)?'ok':''}"><kbd>${f.k}</kbd>${f.id==='noodle'&&cook>=1&&!got.includes('noodle')?'ตักเส้นใส่ชาม':f.id==='noodle'?'ลวกเส้น':f.id==='soup'?'ตักน้ำซุป':f.n}</button>`).join('');
  for(const[b,q]of[['stS','stove'],['stF','food'],['stD','drink'],['stC','fridge'],['stN','snack']])$(b).setAttribute('aria-pressed',st===q);$('stS').classList.toggle('ready',cook>=1&&st!=='stove')}
 const portrait=()=>innerWidth<innerHeight;
 function view(){const p=portrait()?.38:0;st==='stove'?api.view([4.36,1.75,-1.95-p],[4.36,1.02,-.5]):st==='food'?api.view([4.27+p,1.75,-2.75],[3.0,1.14,-2.75]):st==='snack'?api.view([1.12-p,1.75,-6.05],[2.4,.83,-6.05]):st==='fridge'?api.view([1.55,1.75,BACK+1.9+p],[1.55,1.05,BACK+.7]):api.view([4.2+p,1.75,-4.3],[3.0,1.04,-4.3])}
 function station(s){if(!on||st===s)return;st=s;jobs=[];hot=null;ui();view()}
 const side=d=>{const o=['stove','food','drink','fridge','snack'];station(o[Math.max(0,Math.min(4,o.indexOf(st)+d))])};
 function enter(){if(on)return;on=true;saved=api.save();document.body.classList.add('sell');$('sell').hidden=false;G0.visible=true;st='food';bowl.position.copy(BP);if(!who)wait=.6;view();ui();$('c').focus({preventScroll:true})}
 function exit(){if(!on)return;on=false;document.body.classList.remove('sell');$('sell').hidden=true;G0.visible=false;ring.visible=false;$('tags').replaceChildren();if(who){who.p.visible=false;who=null}order=null;serve=null;clear();api.restore(saved)}
 // pointer: nearest pot to the ray
 const pick=r=>{if(st==='snack'){const t=(2.24-r.origin.x)/r.direction.x,z=r.origin.z+r.direction.z*t,y=r.origin.y+r.direction.y*t-F;return t>0&&y>.2&&y<1.3?SNACK.find(s=>Math.abs(s.z-z)<.15)||null:null}if(st==='fridge'){const t=(BOTTLE[0].z-r.origin.z)/r.direction.z,x=r.origin.x+r.direction.x*t,y=r.origin.y+r.direction.y*t-F;return t>0&&y>.3&&y<1.95?BOTTLE.find(b=>Math.abs(b.x-x)<.079)||null:null}let best=null,bd=9;const c=new T.Vector3(),q=new T.Vector3();for(const f of list()){c.set(f.x,F+baseY(f)+f.h*(f.y?.85:.6),f.z);const s=q.copy(c).sub(r.origin).dot(r.direction),d=q.copy(r.origin).addScaledVector(r.direction,s).distanceTo(c),n=d/(f.r+.015);if(n<1.1&&n<bd){bd=n;best=f}}return best};
 const tap=r=>{const f=pick(r);if(f)return use(f.id);if(who&&order){const c=new T.Vector3(who.p.position.x,1.35,who.p.position.z),s=c.clone().sub(r.origin).dot(r.direction);if(r.origin.clone().addScaledVector(r.direction,s).distanceTo(c)<.35)give()}};
 const hover=r=>{const f=r&&pick(r);if(f!==hot){hot=f;api.dirty()}return!!f};
 function tags(cam){const T0=$('tags');if(!on)return;const L=list();if(T0.children.length!==L.length||T0.dataset.s!==st){T0.dataset.s=st;T0.replaceChildren(...L.map(f=>{const e=document.createElement('i');e.textContent=f.n;return e}))}
  const v=new T.Vector3();L.forEach((f,i)=>{const e=T0.children[i];const rear=f.x<3.1;if(st==='snack')v.set(f.x,F+1.29,f.z);else if(st==='fridge')v.set(f.x,F+(i%2?1.19:1.125),f.z);else if(f.y)v.set(f.x,F+f.y+f.h*.72,f.z-f.r);else v.set(rear?f.x-f.r:f.x+f.r,F+.85+(rear?f.h+.035:f.r<.08?-.005:f.h*(st==='food'?.42:.02)),f.z);v.project(cam);e.style.transform=`translate(${(v.x+1)/2*innerWidth}px,${(1-v.y)/2*innerHeight}px) translate(-50%,-50%)`;e.className=hot===f?'hot':'';if(f.id==='noodle')e.textContent=cook>=1?'เส้นสุกแล้ว':cook?'กำลังลวก':f.n})}
 function tick(dt){if(!on||api.paused())return;t+=dt;let mv=false;
  if(msgT>0&&(msgT-=dt)<=0)$('say').hidden=true;
  if(cook&&cook<1){cook=Math.min(1,cook+dt/FX.cook());if(cook>=1){say(st==='stove'?'เส้นสุกแล้ว กดอีกครั้งเพื่อตักใส่ชาม':'เส้นสุกแล้ว กลับไปตักที่เตาซ้ายมือ');ui()}}
  // ladle: rest, dip, carry, drop
  const rest=st==='stove'?[4.72,1.04,-1.12]:st==='food'?[3.6,1.0,-3.35]:[3.6,1.0,-4.75];
  if(!serve)bowl.position.lerp(st==='stove'?BS:BP,Math.min(1,dt*5));
  if(!job&&jobs.length){const id=jobs.shift();job={f:list().find(f=>f.id===id),t:0,g:eats()&&id!=='soup'?mk(k=>heap(k,id,0,0,0,.018,id==='drum'?1:3,.004)):null};if(job.g)ladle.add(job.g);job.from=ladle.position.clone()}
  if(job){job.t+=dt/FX.scoop();const f=job.f,isf=isF(f),dst=isf?bowl.position:GP,top=new T.Vector3(f.x,baseY(f)+f.h*(f.y?.95:1),f.z),e=x=>x*x*(3-2*x),a=job.t;if(job.g)job.g.visible=a>.45;
   if(a<.42)ladle.position.lerpVectors(job.from,top,e(a/.42));else ladle.position.lerpVectors(top,new T.Vector3(dst.x,dst.y+(isf?.12:.19),dst.z),e(Math.min(1,(a-.42)/.5)));ladle.position.y+=Math.sin(Math.min(1,a)*Math.PI*2)**2*.05;ladle.rotation.z=a>.85?(a-.85)*4:0;
   if(a>=1){if(job.g){ladle.remove(job.g);job.g.traverse(o=>o.geometry&&o.geometry.dispose())}if(isf){have.push(f.id);put(f.id);if(f.id==='noodle')cook=0}else{mix.push(f.id);pour()}job=null;ui()}}
  else{ladle.position.lerp(new T.Vector3(...rest),Math.min(1,dt*7));ladle.rotation.z*=.8}
  ladle.visible=eats()||!!job;
  // a bottle comes out of the fridge, then waits on the counter
  if(fly){fly.t+=dt/.6;const s=Math.min(1,fly.t),q=s*s*(3-2*s);fly.g.position.lerpVectors(fly.a,fly.b,q);fly.g.position.y+=.05*Math.sin(s*3.14);if(s>=1){const g=fly.g;const n=bag.filter(b=>SNACK.some(q=>q.id===b.id)).length;if(fly.sn)g.position.set(3.04-n*.05,.85,-3.42);else g.position.set(3.4-(bag.length-n)*.09,.85,-3.4);g.rotation.y=Math.PI/2;bag.push({id:fly.id,g});fly=null;say(`หยิบ${name(bag.at(-1).id)}แล้ว`);ui()}}
  // the hired helper looks after noodles and broth
  if(lv('helper')&&order&&!serve){const n=order.dish.i.find(i=>(i==='noodle'||i==='soup')&&!have.includes(i)&&!jobs.includes(i)&&!(job&&job.f.id===i));if(n){help+=dt;if(help>1.4){help=0;have.push(n);put(n);if(n==='noodle')cook=0;say('ผู้ช่วยใส่'+short(n)+'ให้แล้ว');ui()}}else help=0}
  // served food slides across to the customer
  if(serve){serve.t+=dt/.8;const s=Math.min(1,serve.t),q=s*s*(3-2*s);const b=serve.from;bowl.position.set(b.x+(2.75-b.x)*q,b.y+Math.sin(s*Math.PI)*.42,b.z+(-3.05-b.z)*q);serve.b.forEach((c,i)=>bag[i]&&bag[i].g.position.set(c.x+(2.75-c.x)*q,c.y+Math.sin(s*Math.PI)*.42,c.z+(-3.2-c.z)*q));if(order&&order.mix)glass.position.set(GP.x+(2.75-GP.x)*q,GP.y+Math.sin(s*Math.PI)*.42,GP.z+(-2.9-GP.z)*q);if(s>=1){serve=null;bowl.position.copy(BP);glass.position.copy(GP);clear();if(who)who.mood=1;leave()}}
  // customer
  if(!who){wait-=dt;if(wait<=0)next()}
  else{const p=who.p,seg=PATH.length-1;let go=false;if(who.dir>0&&who.s<seg||who.dir<0){const i=Math.max(0,Math.min(seg-1,Math.floor(who.dir>0?who.s:who.s-1e-6))),A=PATH[i],B=PATH[i+1],len=A.distanceTo(B);who.s=Math.max(0,Math.min(seg,who.s+who.dir*dt*FX.walk()/len));p.position.lerpVectors(A,B,Math.max(0,Math.min(1,who.s-i)));const dx=(B.x-A.x)*who.dir,dz=(B.z-A.z)*who.dir;turn(p,Math.atan2(dx,-dz),dt);who.ph+=dt*7;go=true;if(who.dir<0&&who.s<=0){p.visible=false;who=null;wait=FX.gap();return}}
   else{turn(p,Math.PI/2,dt);if(!order&&!serve){newOrder();if(!hinted){hinted=true;if(!lv('helper'))say('น้ำซุปกับลวกเส้นอยู่ที่เตา ซ้ายมือ')}}}
   p.position.y=p.position.z<0?F:0;who.w+=((go?1:0)-who.w)*Math.min(1,dt*8);p.pose(who.ph,who.w,0);
   if(order&&!serve){left-=dt;$('pat').style.width=Math.max(0,left/full*100)+'%';$('pat').className=left/full<.3?'low':'';if(left<=0){lost++;say('ลูกค้ารอไม่ไหว กลับไปก่อน',1);leave()}}}
  const f=shelf()?null:hot;ring.visible=!!f;if(f){ring.position.set(f.x,baseY(f)+f.h+.012,f.z);ring.scale.setScalar(f.r+.012)}
  steam.forEach((s,i)=>{const u=s.userData;u.t=(u.t+dt*.32)%1;const q=u.f;s.position.set(q.x+Math.sin(i*2+t)*q.r*.5,baseY(q)+q.h+u.t*.4,q.z+Math.cos(i*3+t*.8)*q.r*.4);s.scale.setScalar(.1+u.t*.26);s.material.opacity=Math.sin(u.t*Math.PI)*.42});
  api.dirty()}
 const turn=(p,a,dt)=>{let q=(-a-p.rotation.y)%6.2832;q=q>3.1416?q-6.2832:q<-3.1416?q+6.2832:q;p.rotation.y+=q*Math.min(1,dt*8)};
 $('sell').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.i)use(b.dataset.i);else({stS:()=>station('stove'),stF:()=>station('food'),stD:()=>station('drink'),stC:()=>station('fridge'),stN:()=>station('snack'),sDump:()=>{clear(st);say('เททิ้งแล้ว เริ่มใหม่ได้')},sServe:give,sExit:exit})[b.id]?.()});
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.repeat)return;if(!on||api.paused())return;
  const f=list().find(f=>f.k===e.key);if(f){e.preventDefault();use(f.id)}else if(e.code==='Escape'||e.code==='KeyE')exit();else if(e.code==='KeyA'||e.code==='ArrowLeft')side(-1);else if(e.code==='KeyD'||e.code==='ArrowRight')side(1);else if(e.code==='KeyR'){clear(st)}else if((e.code==='Space'||e.code==='Enter')&&e.target.tagName!=='BUTTON'){e.preventDefault();give()}});
 // close enough to the counter to start selling
 const near=p=>Math.hypot(Math.max(2.8-p.x,0,p.x-3.6),Math.max(-5.3-p.z,0,p.z+1.3))<1.5&&p.z>-6.6&&p.z<-.2;
 const base=ladle.children.map(m=>m.material);
 return{get on(){return on},get station(){return st},near,tick,ui,gild:(l,gold)=>ladle.children.forEach((m,i)=>m.material=l>1||l&&base[i]===M.table?gold:base[i]),setOrder:o=>{order=o;full=left=99;ui()},tap,hover,tags,view,enter,exit,use,give,station,state:()=>({order,have,mix,cash:U.cash,served:U.served,cook,busy:!!job||jobs.length||!!serve||!!fly,left})}}
