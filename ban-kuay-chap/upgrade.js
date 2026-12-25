// Shop upgrades: money earned at the counter buys things that show up in the shop and make selling easier.
// c = price per level, d = what each level does. The numbers behind the effects are in FX.
const UPS=[
 {id:'ladle',n:'ทัพพีมือโปร',c:[120,350],d:['ตักเร็วขึ้น 1.4 เท่า','ตักเร็วขึ้น 2 เท่า']},
 {id:'stove',n:'เตาแก๊สแรงสูง',c:[150,400],d:['เส้นสุกใน 2 วินาที','เส้นสุกใน 1 วินาที']},
 {id:'light',n:'ไฟประดับหน้าร้าน',c:[180,450],d:['ลูกค้าเดินมาเร็วขึ้น','ลูกค้ามาถี่ขึ้นอีก']},
 {id:'fan',n:'พัดลมไอเย็น',c:[200,500],d:['ลูกค้ารอได้นานขึ้น 20%','ลูกค้ารอได้นานขึ้น 40%']},
 {id:'table',n:'แจกันและผ้าปูโต๊ะ',c:[220,550],d:['ทิปเพิ่ม 5 บาท','ทิปเพิ่ม 10 บาท']},
 {id:'broth',n:'สูตรน้ำซุปเด็ด',c:[300,700],d:['ขายได้เพิ่มชามละ 5 บาท','ขายได้เพิ่มชามละ 10 บาท']},
 {id:'helper',n:'ผู้ช่วยประจำเตา',c:[900],d:['ใส่เส้นกับน้ำซุปให้เอง']}];
const RANK=[[0,'ร้านเปิดใหม่'],[3,'ร้านประจำซอย'],[6,'ร้านดังในย่าน'],[9,'ร้านเด็ดต้องลอง'],[13,'ตำนานก๋วยจั๊บ']];
const KEEP='ban-kuay-chap-v1',U={cash:0,served:0,lv:{}};
try{const s=JSON.parse(localStorage.getItem(KEEP)||'null');if(s){U.cash=Math.max(0,+s.cash||0);U.served=Math.max(0,+s.served||0);for(const u of UPS)U.lv[u.id]=Math.max(0,Math.min(u.c.length,Math.floor(+(s.lv||{})[u.id]||0)))}}catch(e){}
const saveU=()=>{try{localStorage.setItem(KEEP,JSON.stringify(U))}catch(e){}},lv=id=>U.lv[id]||0;
const FX={cook:()=>[3,2,1][lv('stove')],scoop:()=>[.72,.52,.36][lv('ladle')],walk:()=>[1.9,2.6,3.3][lv('light')],gap:()=>[1.2,.7,.3][lv('light')],wait:()=>1+.2*lv('fan'),tip:()=>5*lv('table'),bowl:()=>5*lv('broth')};

function makeUpgrades(api){
 const $=i=>document.getElementById(i),X={gold:std('#d9a62e',{metalness:.85,roughness:.25}),bulb:new T.MeshBasicMaterial({color:'#fff'}),wire:std('#23201d'),flame:new T.MeshBasicMaterial({color:'#4aa3ff',transparent:true,opacity:.8}),body:std('#eef3f5',{roughness:.35}),vent:std('#2d6f9e',{roughness:.4}),petal:std('#f28aa0',{side:2}),petalB:std('#fff6e8',{side:2})};
 X.bulb.color.setRGB(3,1.35,.35);X.gold.envMap=M.inox.envMap;
 X.cloth=std('#fff',{tile:.24,map:tex(canvas(128,128,g=>{g.fillStyle='#fbf6ea';g.fillRect(0,0,128,128);g.fillStyle='#c2342f88';g.fillRect(0,0,64,128);g.fillRect(0,0,128,64)}))});
 const board=(w,h,fn)=>print(w,h,fn,{lit:.7});
 X.b1=board(900,300,(g,w,h)=>{g.fillStyle='#b3202a';g.fillRect(0,0,w,h);g.strokeStyle='#f3cf6b';g.lineWidth=12;g.strokeRect(16,16,w-32,h-32);txt(g,'สูตรน้ำซุปเด็ด',w/2,h*.55,132,'#ffe9a8',{max:800})});
 X.b2=board(500,500,(g,w)=>{g.fillStyle='#fff';g.clearRect(0,0,w,w);g.fillStyle='#e0a92f';g.beginPath();for(let i=0;i<48;i++){const a=i*Math.PI/24,r=i%2?w*.44:w*.495;g.lineTo(w/2+Math.cos(a)*r,w/2+Math.sin(a)*r)}g.fill();g.fillStyle='#7c1620';g.beginPath();g.arc(w/2,w/2,w*.36,0,7);g.fill();txt(g,'เข้มข้น',w/2,w*.42,88,'#ffe9a8');txt(g,'ถึงเครื่อง',w/2,w*.62,78,'#ffe9a8',{max:320})});X.b2.transparent=true;X.b2.alphaTest=.4;
 const G=new T.Group();G.position.y=F;api.scene.add(G);const show=[];
 // soft halo around every bulb
 const halo=new T.PointsMaterial({size:.42,color:'#ff9a3c',map:tex(canvas(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.18,'rgba(255,255,255,.55)');q.addColorStop(.5,'rgba(255,255,255,.12)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}),false),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.2});let spots=[];
 // each entry appears at its level; walls = floor area it takes up
 const put=(id,l,fn,walls=[])=>{const g=foodGroup(fn);g.children.forEach(m=>m.castShadow=m.material!==X.bulb&&!m.material.transparent);if(spots.length){const p=new T.BufferGeometry();p.setAttribute('position',new T.Float32BufferAttribute(spots,3));g.add(new T.Points(p,halo));spots=[]}g.visible=false;G.add(g);show.push({id,l,g,walls,on:false});return g};
 // stove: a ring of blue flame, then a steel hood
 const flame=(k,n,r,h)=>{for(let i=0;i<n;i++){const a=i*6.283/n;k.add(X.flame,new T.ConeGeometry(.011,h,7).translate(4.68+Math.cos(a)*r,.612+h/2,-.6+Math.sin(a)*r))}};
 put('stove',1,k=>flame(k,14,.1,.05));put('stove',2,k=>{flame(k,20,.14,.045);const g=new T.CylinderGeometry(.42,1.02,.34,4,1,true).rotateY(Math.PI/4).scale(1.05,1,.5).translate(4.42,2.0,-.58);k.add(M.inox,g);k.box(M.inox,1.56,.07,.76,4.42,1.81,-.58);k.box(M.inox,.36,1.15,.24,4.42,2.7,-.58);k.box(M.tube,.7,.012,.1,4.42,1.772,-.58)});
 // evaporative coolers by the slatted wall
 const cooler=z=>k=>k.at(-4.88,0,z,Math.PI/2,()=>{k.box(X.body,.5,1.02,.36,0,.57,0);k.box(X.vent,.42,.42,.02,0,.82,.185);for(let i=0;i<9;i++)k.box(X.body,.4,.008,.03,0,.65+i*.042,.2);k.box(X.vent,.42,.26,.012,0,.24,.182);k.box(M.dark,.3,.05,.012,0,1.05,.184);for(const a of[-1,1])for(const b of[-1,1])k.cyl(M.dark,.03,.03,.05,a*.2,.03,b*.13,10)});
 put('fan',1,cooler(-2.75),[-5.15,-3.05,-4.65,-2.45]);put('fan',2,cooler(-8.7),[-5.15,-9,-4.65,-8.4]);
 // bulbs on a sagging wire
 const string=(k,a,b,n,sag)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),at=t=>A.clone().lerp(B,t).setY(A.y+(B.y-A.y)*t-sag*4*t*(1-t));let p=at(0);for(let i=1;i<=n;i++){const q=at(i/n);k.rod(X.wire,.004,p.toArray(),q.toArray());if(i<n){k.cyl(X.wire,.012,.012,.03,q.x,q.y-.015,q.z,8);k.ball(X.bulb,.026,.034,.026,q.x,q.y-.055,q.z);spots.push(q.x,q.y-.055,q.z)}p=q}};
 put('light',1,k=>{string(k,[-5.35,2.62,.42],[-1.9,2.62,.42],14,.16);string(k,[-1.9,2.62,.42],[1.6,2.62,.42],14,.16);string(k,[1.6,2.62,.42],[5.8,2.62,.42],16,.16)});
 put('light',2,k=>{for(const z of[2.2,4.4,6.6]){string(k,[-5.15,3.1,z],[.2,3.62,z-.9],18,.3)}string(k,[.2,3.62,1.3],[.2,3.62,6.8],18,.1);for(const z of[2.2,4.4,6.6])k.cyl(M.steel,.02,.025,3.3,-5.15,1.45,z,10)});
 // vases, then checked cloths
 const tables=seats.filter((s,i)=>i%4===0);
 put('table',1,k=>{for(const s of tables){const q=s.s<0?-1:1,p=new T.Vector3(.53*q,.772,.3).applyMatrix4(s.m);k.at(p.x,p.y,p.z,rnd(6),()=>{k.add(M.cream2,new T.LatheGeometry([[0,0],[.022,0],[.034,.03],[.028,.06],[.014,.085],[.02,.1]].map(v=>new T.Vector2(...v)),16));for(let i=0;i<5;i++){const a=i*1.257,x=Math.cos(a)*.035,z=Math.sin(a)*.035,y=.17+rnd(.05);k.rod(M.leafB,.0025,[0,.08,0],[x,y,z]);for(let j=0;j<6;j++)k.at(x,y,z,j*1.047,()=>k.add(i%2?X.petal:X.petalB,new T.SphereGeometry(.019,8,6).scale(1,.35,.6).translate(.019,0,0)),0,.35);k.ball(M.yellow,.009,.007,.009,x,y+.005,z)}})}});
 put('table',2,k=>{for(const s of tables){const e=new T.Euler().setFromRotationMatrix(s.m),p=new T.Vector3().applyMatrix4(s.m);k.at(p.x,0,p.z,e.y,()=>{k.add(X.cloth,new T.BoxGeometry(1.206,.0025,.786).translate(0,.7713,0));for(const a of[-1,1]){k.add(X.cloth,new T.BoxGeometry(1.206,.13,.003).translate(0,.706,a*.393));k.add(X.cloth,new T.BoxGeometry(.003,.13,.786).translate(a*.603,.706,0))}})}});
 // signs over the counter, facing the tables
 const hang=(k,z,y)=>k.rod(X.wire,.006,[2.78,y,z],[2.78,3.4,z]);
 put('broth',1,k=>{k.box(X.gold,.03,.5,1.42,2.78,2.3,-3.05);k.at(2.76,2.3,-3.05,-Math.PI/2,()=>k.plane(X.b1,1.36,.45));k.at(2.8,2.3,-3.05,Math.PI/2,()=>k.plane(X.b1,1.36,.45));hang(k,-2.5,2.5);hang(k,-3.6,2.5)});
 put('broth',2,k=>{k.at(2.75,2.3,-4.25,-Math.PI/2,()=>k.plane(X.b2,.72,.72));k.at(2.77,2.3,-4.25,Math.PI/2,()=>k.plane(X.b2,.72,.72));hang(k,-4.25,2.6)});
 const mate=makePlayer({tee:'#e8b93b',short:'#33415c',hair:'#17110f',bag:false,smile:true,apron:'#b3202a'});mate.position.set(4.86,F,-1.45);mate.rotation.y=Math.PI;mate.visible=false;api.scene.add(mate);
 const fire=new T.PointLight('#ffc873',0,11,1.6);fire.position.set(-2.4,3,3.2);api.scene.add(fire);

 let open=false,sure=0,t=0;const total=()=>UPS.reduce((s,u)=>s+lv(u.id),0),max=UPS.reduce((s,u)=>s+u.c.length,0),rank=()=>RANK.filter(r=>total()>=r[0]).at(-1)[1],price=u=>u.c[lv(u.id)];
 function apply(){for(const s of show){const v=lv(s.id)>=s.l;s.g.visible=v;if(s.walls.length&&v!==s.on){if(v)solid.push(s.walls);else solid.splice(solid.indexOf(s.walls),1)}s.on=v}
  if(lv('stove')>1)show.find(s=>s.id==='stove').g.visible=false;api.ladle(lv('ladle'),X.gold);api.shadows();badge()}
 function badge(){const can=UPS.some(u=>price(u)<=U.cash);for(const i of['bUp','sUp','bMenu'])$(i).classList.toggle('can',can)}
 function panel(){$('uCash').textContent=U.cash.toLocaleString('th-TH');$('uRank').textContent=rank();$('uBar').style.width=total()/max*100+'%';$('uCnt').textContent=`อัปเกรดแล้ว ${total()} จาก ${max} ขั้น`;
  $('uList').innerHTML=UPS.map(u=>{const l=lv(u.id),c=price(u);return`<article><div><h3>${u.n}</h3><span class="pip" aria-label="ขั้น ${l} จาก ${u.c.length}">${u.c.map((_,i)=>`<i class="${i<l?'on':''}"></i>`).join('')}</span></div><p>${l?`ตอนนี้ ${u.d[l-1]}`:'ยังไม่มี'}${c?`<br><b>ขั้นต่อไป ${u.d[l]}</b>`:''}</p>${c?`<button id="u-${u.id}" data-u="${u.id}" ${c>U.cash?'disabled':''}>${c>U.cash?`ขาดอีก ${(c-U.cash).toLocaleString('th-TH')} บาท`:`ซื้อ ${c.toLocaleString('th-TH')} บาท`}</button>`:'<em>ครบแล้ว</em>'}</article>`}).join('');$('uReset').textContent=sure?'แน่ใจนะ เงินและของที่ซื้อจะหายหมด':'เริ่มร้านใหม่'}
 function toggle(on){open=on;sure=0;$('upg').hidden=!on;$('uMsg').textContent='';if(on){panel();$('uNo').focus({preventScroll:true})}else api.focus();api.dirty()}
 function buy(id){const u=UPS.find(q=>q.id===id),c=price(u);if(!c||c>U.cash)return;const was=rank();U.cash-=c;U.lv[id]=lv(id)+1;saveU();apply();panel();api.changed();$('uMsg').textContent=`ซื้อ${u.n}แล้ว ${u.d[lv(id)-1]}`+(rank()!==was?` ร้านขึ้นเป็น "${rank()}"`:'');(($('u-'+id)&&!$('u-'+id).disabled)?$('u-'+id):$('uNo')).focus({preventScroll:true})}
 $('upg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===$('upg'))toggle(false);return}if(b.dataset.u){sure=0;buy(b.dataset.u)}else if(b.id==='uNo')toggle(false);else if(b.id==='uReset'){if(!sure){sure=1;panel()}else{U.cash=U.served=0;U.lv={};sure=0;saveU();apply();panel();api.changed();$('uMsg').textContent='เริ่มร้านใหม่แล้ว'}}});
 $('bUp').addEventListener('click',()=>toggle(true));$('sUp').addEventListener('click',()=>toggle(true));
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;if(open){if(e.code==='Escape'||e.code==='KeyU'){e.preventDefault();toggle(false);e.stopImmediatePropagation()}else if(!['Tab','Enter','Space'].includes(e.code))e.stopImmediatePropagation();else if(e.code!=='Tab')e.stopImmediatePropagation();return}
  if(e.code==='KeyU'&&!e.repeat&&!api.busy()&&e.target.tagName!=='INPUT'){e.preventDefault();toggle(true);e.stopImmediatePropagation()}},true);
 function tick(dt,c){t+=dt;const v=lv('helper')>0&&!(c.sell&&c.station==='stove')&&(c.mode==='walk'||c.sell)&&!(Math.hypot(c.pos.x-4.86,c.pos.z+1.45)<1.7&&!c.sell);if(mate.visible!==v){mate.visible=v;api.dirty()}if(v&&c.sell)mate.stir(t*6);
  const f=lv('light')*(c.night?.3:0);if(fire.intensity!==f){fire.intensity=f;halo.opacity=c.night?1:.22;api.dirty()}}
 return{get open(){return open},tick,apply,badge,toggle,buy}}
