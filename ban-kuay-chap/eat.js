// Customer mode: order with F, carry the tray to a table, season the bowl, eat.
const SEASON=[{id:'chili',n:'พริกผัด',t:'เผ็ด',k:'1'},{id:'vinegar',n:'น้ำส้ม',t:'เปรี้ยว',k:'2'},{id:'sugar',n:'น้ำตาล',t:'หวาน',k:'3'},{id:'fish',n:'น้ำปลา',t:'เค็ม',k:'4'}];
const BITES=8;
function makeEat(api){
 const $=i=>document.getElementById(i),G=new T.Group();G.visible=false;api.scene.add(G);
 const EM={chili:std('#8f1a08',{roughness:.25}),vinegar:std('#d9cf8a',{roughness:.1,transparent:true,opacity:.75}),sugar:std('#fdfcf7',{roughness:.9}),fish:std('#7a3a0e',{roughness:.12}),slice:std('#4f9a2c',{roughness:.4}),seed:std('#c4240c',{roughness:.3}),water:std('#cfe8f2',{transparent:true,opacity:.55,roughness:.05}),tray:std('#9a5b2c',{roughness:.45})};
 const bowl=foodGroup(bowlShape),tray=foodGroup(k=>{k.box(EM.tray,.46,.012,.3,.03,-.008,0);for(const s of[-1,1]){k.box(EM.tray,.46,.026,.012,.03,.006,s*.15);k.box(EM.tray,.012,.026,.3,.03+s*.23,.006,0)}});
 const JAR=[[-.041,-.041],[.041,-.041],[-.041,.041],[.041,.041]];
 const caddy=foodGroup(k=>{k.model('condi');SEASON.forEach((s,i)=>{const[x,z]=JAR[i];k.cyl(EM[s.id],.0292,.0262,.037,x,.0375,z,20);k.model('cjar',x,0,z);if(s.id==='chili')for(let j=0;j<9;j++)k.ball(EM.seed,.004,.002,.004,x+rnd(-.02,.02),.057,z+rnd(-.02,.02));if(s.id==='vinegar')for(let j=0;j<7;j++)k.cyl(EM.slice,.006,.006,.003,x+rnd(-.018,.018),.057,z+rnd(-.018,.018),10);k.rod(M.inox,.0022,[x,.05,z],[x+.025,.11,z-.01])})});
 const glass=foodGroup(k=>k.model('tumbler',0,0,0,{s:[.8,.715,.8]})),water=new T.Mesh(new T.CylinderGeometry(.031,.027,1,20).translate(0,.5,0),EM.water);water.position.y=.005;water.visible=false;glass.add(water);
 const spoon=foodGroup(k=>{k.model('spoon')}),dose=new T.Mesh(new T.SphereGeometry(.014,12,8).scale(1,.5,1.3),EM.chili);dose.position.y=.006;spoon.add(dose);
 G.add(bowl,tray,caddy,glass,spoon);
 // the cook behind the counter, seen from the customers' side
 const cook=makePlayer({tee:'#f1ede2',short:'#3a3f4a',hair:'#1d1512',long:1,bag:false,smile:true,apron:'#1b8f47'});cook.position.set(4.14,F,-2.75);cook.rotation.y=Math.PI/2;cook.visible=false;api.scene.add(cook);
 let open=false,dish=0,drink=null,snack=null,wait=0,food=null,act=null,t=0,noteT=0,side=1;
 const note=s=>{$('note').textContent=s;$('note').hidden=false;noteT=3.2};
 const drinks=()=>[...MIX.map(d=>({...d,kind:'mix'})),...BOTTLE.map(d=>({...d,kind:'bot'}))];
 // --- ordering
 function panel(){const D=drinks(),d=DISH[dish],w=drink===null?null:D[drink],n=snack===null?null:SNACK[snack];
  $('mDish').innerHTML=DISH.map((d,i)=>`<button id="md${i}" data-d="${i}" aria-pressed="${i===dish}"><b>${d.n}</b><span>${d.p} บาท</span><small>${d.i.map(q=>q==='noodle'?'เส้น':q==='soup'?'น้ำซุป':FOOD.find(f=>f.id===q).n).join(' ')}</small></button>`).join('');
  $('mDrink').innerHTML=D.map((d,i)=>`<button id="mw${i}" data-w="${i}" aria-pressed="${i===drink}">${d.n} <span>${d.p}</span></button>`).join('');$('mSnack').innerHTML=SNACK.map((s,i)=>`<button id="mn${i}" data-n="${i}" aria-pressed="${i===snack}">${s.n} <span>${s.p}</span></button>`).join('');$('mOk').textContent=`สั่งเลย ${d.p+(w?w.p:0)+(n?n.p:0)} บาท`}
 function menu(on){open=on;$('menu').hidden=!on;if(on){panel();$('mOk').focus({preventScroll:true})}else api.focus()}
 function order(){menu(false);wait=4;note('แม่ค้ากำลังทำให้ รอสักครู่');api.dirty()}
 function ready(){const D=drinks(),d=DISH[dish],w=drink===null?null:D[drink],n=snack===null?null:SNACK[snack];clear();
  food={d,w,n,munch:4,sn:null,left:BITES,taste:{chili:0,vinegar:0,sugar:0,fish:0},water:0,sips:4,parts:[],extra:[],broth:IM.broth.clone(),g:null,liq:null};
  for(const id of['noodle',...d.i.filter(i=>i!=='noodle'&&i!=='soup'),'soup'])if(d.i.includes(id)){const g=foodPart(id);if(id==='soup'){g.material=food.broth;food.soup=g}else food.parts.push(g);bowl.add(g)}
  if(w){if(w.kind==='bot')food.g=foodGroup(k=>fridgeBottle(k,w,0,0,0));else{food.g=foodGroup(k=>{k.model('tumbler');k.rod(M.pinkp,.003,[0,.01,0],[.02,.19,0])});food.liq=new T.Mesh(new T.CylinderGeometry(.04,.031,1,22).translate(0,.5,0),std('#'+mixColor(w.i).getHexString(),{roughness:.12}));food.liq.position.y=.006;food.liq.scale.y=.115;food.g.add(food.liq)}G.add(food.g)}
  if(n){food.sn=foodGroup(k=>snackBag(k,n,0,0,0));G.add(food.sn)}
  G.visible=true;water.visible=false;spoon.visible=true;dose.visible=false;
  if(api.seat()!==null){note('ยกมาเสิร์ฟที่โต๊ะแล้ว ปรุงได้ตามชอบ');settle();api.look()}else{food.at='carry';note('ได้ก๋วยจั๊บแล้ว ยกไปนั่งที่โต๊ะได้เลย');carry()}hud()}
 function clear(){if(!food)return;for(const g of[...food.parts,...food.extra,food.soup,food.g,food.sn])if(g){g.parent&&g.parent.remove(g);g.traverse&&g.traverse(o=>o.geometry&&o.geometry.dispose())}food=null;act=null;G.visible=false;api.hold(false);hud()}
 // --- where the food is
 function carry(){tray.visible=true;caddy.visible=glass.visible=false;bowl.position.set(-.06,0,0);if(food.g)food.g.position.set(.19,0,-.08);if(food.sn){food.sn.position.set(.2,.02,.1);food.sn.rotation.set(-1.35,.15,0)}spoon.position.set(.05,.004,.06);spoon.rotation.set(0,0,0);api.hold(true)}
 function settle(){const s=seats[api.seat()],q=s.s<0?-1:1,z=s.lz<0?-1:1,bx=s.lx*q>0?0:-.22*q,p=new T.Vector3(bx,.772,z*.2).applyMatrix4(s.m);side=-z*q;food.at='table';G.position.set(p.x,p.y+F,p.z);G.rotation.y=Math.atan2(s.dx,s.dz);tray.visible=false;caddy.visible=glass.visible=true;bowl.position.set(0,0,0);caddy.position.set(side*.23,0,.02);glass.position.set(side*.25,0,-.14);if(food.g)food.g.position.set(side*.25,0,-.25);if(food.sn){food.sn.position.set(side*.07,0,-.21);food.sn.rotation.set(-.08,side*-.15,0)}rest();api.hold(false);hud()}
 const rest=()=>{spoon.position.set(side*-.03,.062,.05);spoon.rotation.set(.1,side*-.5,0)};
 const focus=()=>{G.updateMatrixWorld(true);const p=new T.Vector3(side*.09,.0,-.03);return G.localToWorld(p)};
 // --- at the table
 function season(id){if(!food||act)return;const s=SEASON.find(q=>q.id===id);if(food.taste[id]>=5)return note(`${s.n}เยอะพอแล้ว`);const[x,z]=JAR[SEASON.indexOf(s)];act={k:'season',id,t:0,from:new T.Vector3(caddy.position.x+x,.09,caddy.position.z+z)};dose.material=EM[id];api.dirty()}
 function bite(){if(!food||act||food.left<=0)return;act={k:'bite',t:0};dose.material=food.parts.length?IM.noodle:food.broth;api.dirty()}
 function sip(w){if(!food||act)return;if(w==='water'){if(food.water<=0){act={k:'pour',t:0};return api.dirty()}act={k:'sip',w,t:0,o:glass,p:glass.position.clone()}}else if(w==='snack'){if(!food.n||food.munch<=0)return;act={k:'sip',w,t:0,o:food.sn,p:food.sn.position.clone()}}else if(food.w&&food.sips>0)act={k:'sip',w,t:0,o:food.g,p:food.g.position.clone()};api.dirty()}
 function verdict(){const v=food.taste,L=SEASON.filter(s=>v[s.id]>=4).map(s=>s.t+'จัด'),M1=SEASON.filter(s=>v[s.id]>0);if(L.length)return L.join(' ')+' ถึงใจ';if(M1.length===4)return'กลมกล่อมครบรส';if(!M1.length)return'รสเดิมจากหม้อ ไม่ปรุงเลย';return'ออก'+M1.map(s=>s.t).join(' ')+' กำลังดี'}
 function done(){const p=food.d.p+(food.w?food.w.p:0)+(food.n?food.n.p:0);note(`อิ่มแล้ว ${verdict()} ค่าอาหาร ${p} บาท`);noteT=7}
 function hud(){const on=!!food&&food.at==='table'&&api.seat()!==null;document.body.classList.toggle('eat',on);$('eat').hidden=!on;if(!on)return;
  $('eName').textContent=food.d.n;$('eLeft').style.width=food.left/BITES*100+'%';$('eTaste').innerHTML=SEASON.map(s=>`<p>${s.t}<span>${[1,2,3,4,5].map(i=>`<i class="${food.taste[s.id]>=i?'on':''}"></i>`).join('')}</span></p>`).join('');
  $('eBtn').innerHTML=SEASON.map(s=>`<button data-s="${s.id}" id="e-${s.id}"><kbd>${s.k}</kbd>${s.n}</button>`).join('')+`<button data-w="water" id="e-water"><kbd>5</kbd>${food.water>0?'ดื่มน้ำเปล่า':'รินน้ำเปล่า'}</button>`+(food.w?`<button data-w="drink" id="e-drink" ${food.sips?'':'disabled'}><kbd>6</kbd>${food.sips?'ดื่ม'+food.w.n:food.w.n+'หมดแล้ว'}</button>`:'')+(food.n?`<button data-w="snack" id="e-snack" ${food.munch?'':'disabled'}><kbd>7</kbd>${food.munch?'กิน'+food.n.n:food.n.n+'หมดแล้ว'}</button>`:'');
  $('eBite').hidden=food.left<=0;$('eMore').hidden=food.left>0}
 const near=new T.Vector3(0,.36,.34);
 function tick(dt,c){t+=dt;if(noteT>0&&(noteT-=dt)<=0)$('note').hidden=true;
  const see=!c.sell&&c.mode==='walk'&&c.pos.x<2.75&&c.pos.z<9;if(cook.visible!==see){cook.visible=see;api.dirty()}
  if(wait>0){wait-=dt;cook.stir(t*7);api.dirty();if(wait<=0){cook.pose(0,0,0);ready()}}
  if(!food)return;G.visible=c.mode==='walk'&&!c.sell;
  if(food.at==='carry'){const y=c.tps?c.face:c.yaw,b=c.gait*Math.sin(t*9)*.008;if(c.tps)G.position.set(c.pos.x+Math.sin(y)*.36,c.pos.y-.6+b,c.pos.z-Math.cos(y)*.36);else{const p=Math.max(-.75,Math.min(.3,c.pitch)),n=Math.cos(p-.24);G.position.set(c.pos.x+Math.sin(y)*.62*n,c.pos.y+Math.sin(p-.24)*.62+b,c.pos.z-Math.cos(y)*.62*n)}G.rotation.y=-y;return}
  if(!act)return;act.t+=dt/(act.k==='sip'?1.3:act.k==='pour'?.9:1);const a=Math.min(1,act.t),e=x=>x<=0?0:x>=1?1:x*x*(3-2*x),B=new T.Vector3(0,.12,.01);
  if(act.k==='season'){dose.visible=a>.28&&a<.72;if(a<.3)spoon.position.lerpVectors(new T.Vector3(side*-.03,.1,.05),act.from,e(a/.3));else if(a<.65)spoon.position.lerpVectors(act.from,B,e((a-.3)/.35));spoon.position.y+=Math.sin(Math.min(1,a/.65)*Math.PI*2)**2*.03;spoon.rotation.x=a>.65&&a<.85?.7:0;
   if(a>=1){const id=act.id,n=++food.taste[id];if(id==='chili'||id==='vinegar'){const g=foodGroup(k=>{for(let i=0;i<6;i++){const q=rnd(.07),w=rnd(6.28),x=Math.cos(w)*q,z=Math.sin(w)*q;if(id==='chili')k.ball(EM.seed,rnd(.003,.006),.0018,rnd(.003,.006),x,.0585,z);else k.cyl(EM.slice,.005,.005,.002,x,.0585,z,9)}});food.extra.push(g);bowl.add(g)}
    const col=food.broth.color;if(id==='chili')col.lerp(new T.Color('#b0260a'),.22);if(id==='fish')col.lerp(new T.Color('#3a1c08'),.16);end()}}
  if(act&&act.k==='bite'){dose.visible=a>.25&&a<.72;dose.scale.setScalar(1.3);if(a<.25)spoon.position.lerpVectors(new T.Vector3(side*-.03,.09,.05),new T.Vector3(0,.055,.01),e(a/.25));else if(a<.7)spoon.position.lerpVectors(new T.Vector3(0,.055,.01),near,e((a-.25)/.45));else spoon.position.lerpVectors(near,new T.Vector3(side*-.03,.09,.05),e((a-.7)/.3));spoon.rotation.set(0,0,0);
   if(a>=1){food.left--;const f=food.left/BITES,P=food.parts;P.forEach((g,i)=>g.visible=i<Math.ceil(P.length*f));P.forEach(g=>g.position.y=-(1-f)*.018);food.extra.forEach(g=>{g.visible=f>.25;g.position.y=-(1-f)*.022});if(food.soup){food.soup.position.y=.056-(1-f)*.032;food.soup.scale.setScalar(1-(1-f)*.42);food.soup.visible=f>0}dose.scale.setScalar(1);end();if(!food.left)done()}}
  if(act&&act.k==='pour'){water.visible=true;water.scale.y=Math.max(.001,.082*a);if(a>=1){food.water=3;end()}}
  if(act&&act.k==='sip'){const s=Math.sin(a*Math.PI);act.o.position.lerpVectors(act.p,new T.Vector3(near.x,.3,.3),e(s));act.o.rotation.x=s*.55;if(a>=1){act.o.position.copy(act.p);act.o.rotation.x=0;if(act.w==='water'){food.water--;water.scale.y=Math.max(.001,.082*food.water/3);water.visible=food.water>0;if(food.taste.chili>=4)note('ค่อยหายเผ็ดหน่อย')}else if(act.w==='snack'){food.munch--;if(!food.munch)food.sn.visible=false}else{food.sips--;if(food.liq){food.liq.scale.y=Math.max(.001,.115*food.sips/4);food.liq.visible=food.sips>0}}end()}}
  api.dirty()}
 const end=()=>{act=null;dose.visible=false;rest();hud()};
 const spots=()=>[...SEASON.map((s,i)=>[new T.Vector3(caddy.position.x+JAR[i][0],.05,caddy.position.z+JAR[i][1]),.034,()=>season(s.id)]),[new T.Vector3(glass.position.x,.05,glass.position.z),.05,()=>sip('water')],...(food.w?[[new T.Vector3(food.g.position.x,.08,food.g.position.z),.05,()=>sip('drink')]]:[]),...(food.n&&food.munch?[[new T.Vector3(food.sn.position.x,.1,food.sn.position.z),.07,()=>sip('snack')]]:[]),[new T.Vector3(0,.05,0),.11,bite]];
 function tap(r){if(!food||food.at!=='table')return false;let b=null,m=1;for(const[p,q,f]of spots()){const w=G.localToWorld(p.clone()),s=w.clone().sub(r.origin).dot(r.direction),d=r.origin.clone().addScaledVector(r.direction,s).distanceTo(w)/q;if(s>0&&d<m){m=d;b=f}}if(b)b();return true}
 function key(e){if(open){if(e.code==='Escape'||e.code==='KeyF'){e.preventDefault();menu(false)}return true}
  if(!food||food.at!=='table'||api.seat()===null)return false;const s=SEASON.find(q=>q.k===e.key);if(s)season(s.id);else if(e.key==='5')sip('water');else if(e.key==='6')sip('drink');else if(e.key==='7')sip('snack');else if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();bite()}else return false;return true}
 $('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===$('menu'))menu(false);return}if(b.dataset.d){dish=+b.dataset.d;panel();$('md'+dish).focus({preventScroll:true})}else if(b.dataset.w){drink=drink===+b.dataset.w?null:+b.dataset.w;panel()}else if(b.dataset.n){snack=snack===+b.dataset.n?null:+b.dataset.n;panel()}else if(b.id==='mOk')order();else menu(false)});
 $('eat').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.s,w=b.dataset.w;if(s)season(s);else if(w)sip(w);else if(b.id==='eBite')bite();else if(b.id==='eMore')menu(true);else if(b.id==='eUp')api.stand();api.focus()});
 return{tick,tap,key,menu,get open(){return open},get busy(){return!!food||wait>0},get waiting(){return wait>0},get food(){return food},focus,
  canOrder:()=>!open&&wait<=0&&(!food||food.at==='table'&&food.left<=0),
  sat:()=>{if(food){settle();return focus()}return null},
  left:()=>{if(food){if(food.left<=0)clear();else{act=null;dose.visible=false;food.at='carry';carry()}}hud()}}}
