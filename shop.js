// The shop. Metres. x: left to right seen from the road; z: 0 at the porch step, + towards the road.
// Measured by the owner: front table to glass 10, inside 7.7.
const FRONT=-.86, PORCH=10, INSIDE=7.7;
const W=6, F=.15, BACK=FRONT-PORCH, ROOM=BACK-INSIDE, HX=2.4, LX=-5.2;
const solid=[]; const block=(x0,z0,x1,z1)=>solid.push([x0,z0,x1,z1]);

function stool(k,x,z){k.at(x,0,z,rnd(-.08,.08),()=>{k.box(M.stooltop,.31,.035,.31,0,.46,0);for(const a of[-1,1])for(const b of[-1,1])k.rod(M.stoolleg,.018,[a*.11,.45,b*.11],[a*.15,0,b*.15]);for(const a of[-1,1]){k.box(M.stoolleg,.26,.03,.02,0,.16,a*.135);k.box(M.stoolleg,.02,.03,.26,a*.13,.2,0)}})}
function table(k,x,z,o={}){const ry=o.ry||0,L=1.2,D=.78;
 k.at(x,0,z,ry,()=>{k.box(M.table,L,.04,D,0,.75,0);for(const a of[-1,1])for(const b of[-1,1])k.box(M.table,.075,.73,.075,a*(L/2-.07),.365,b*(D/2-.07));
  for(const b of[-1,1])k.box(M.table,L-.2,.09,.025,0,.685,b*(D/2-.07));for(const a of[-1,1])k.box(M.table,.025,.09,D-.2,a*(L/2-.07),.685,0);
  for(const a of[-.27,.27])for(const b of[-1,1])stool(k,a,b*(o.tuck||.33));
  const s=o.s??.42,q=s<0?-1:1;k.box(M.brown,.2,.07,.14,s,.805,-.12);k.at(s,.93,-.2,0,()=>k.plane(P.menu,.17,.24),-.2);
  k.cyl(M.sauce,.028,.028,.17,s-.06,.87,-.1);k.cyl(M.clay,.026,.026,.13,s+.05,.85,-.1);k.cyl(M.cream2,.04,.036,.12,s,.83,.08);for(let i=0;i<6;i++)k.rod(M.table,.004,[s+rnd(-.02,.02),.85,.08],[s+rnd(-.05,.05),1.03,.08+rnd(-.05,.05)]);
  if(o.jug!==0){k.cyl(M.frost,.065,.055,.2,s-.3*q,.87,.02);k.cyl(M.blue,.068,.068,.03,s-.3*q,.985,.02)}
  for(let i=0;i<2;i++){k.cyl(M.bottle,.03,.03,.17,s-(.14+i*.07)*q,.855,-.2,10);k.cyl(M.blue,.014,.014,.025,s-(.14+i*.07)*q,.955,-.2,8)}
  if(o.bin){k.cyl(M.lblue,.14,.11,.28,-L/2-.2,.14,.1);k.cyl(M.black,.145,.142,.05,-L/2-.2,.27,.1)}})}
function fan(k,x,y,z,ry,type){k.at(x,y,z,ry,()=>{k.at(0,0,0,0,()=>{k.ring(M.steel,.27,.012);k.ring(M.steel,.27,.008,0,0,.09);k.ring(M.steel,.15,.004,0,0,.12);for(let i=0;i<20;i++){const a=i*.314;k.rod(M.grey,.003,[0,0,.13],[Math.cos(a)*.27,Math.sin(a)*.27,.05])}
  for(let i=0;i<3;i++)k.at(0,0,.04,0,()=>k.ball(M.grey,.1,.055,.008,.13,0,0),0,i*2.094);k.cyl(M.dark,.07,.07,.01);k.ball(M.dark,.08,.08,.13,0,0,-.08)},-.12);
  if(type==='tripod'){k.rod(M.steel,.025,[0,-.05,-.08],[0,-.75,-.08]);for(let i=0;i<3;i++){const a=i*2.094+.5;k.rod(M.steel,.018,[0,-.55,-.08],[Math.sin(a)*.42,-y,Math.cos(a)*.42-.08])}}
  else if(type==='stand'){k.rod(M.steel,.02,[0,0,-.08],[0,-y+.03,-.08]);k.box(M.grey,.5,.04,.35,0,-y+.03,-.05)}
  else k.rod(M.steel,.022,[0,0,-.12],[0,.05,-.34])})}
function pot(k,x,z,r=.18,h=.3,m=M.pot,y=0){k.cyl(m,r,r*.72,h,x,y+h/2,z,14);k.cyl(M.bark,r*.9,r*.9,.02,x,y+h-.01,z,14)}

let P={};
function prints(){
 const bowl=(g,x,y,r,soup)=>{g.fillStyle='#0003';g.beginPath();g.ellipse(x+r*.06,y+r*.16,r*1.02,r*.72,0,0,7);g.fill();g.fillStyle='#fbfaf5';g.beginPath();g.ellipse(x,y,r,r*.7,0,0,7);g.fill();g.fillStyle=soup;g.beginPath();g.ellipse(x,y,r*.82,r*.55,0,0,7);g.fill();
  g.lineCap='round';for(let i=0;i<16;i++){g.strokeStyle=i%2?'#fff8e6':'#eadfc0';g.lineWidth=r*.09;const a=rnd(6.28),q=rnd(.45)*r;g.beginPath();g.arc(x+Math.cos(a)*q,y+Math.sin(a)*q*.6,r*rnd(.08,.17),rnd(6),rnd(6)+3);g.stroke()}
  for(let i=0;i<9;i++){g.fillStyle=['#9b5a34','#c98f5b','#6b3a24'][i%3];const a=rnd(6.28),q=rnd(.5)*r;g.beginPath();g.ellipse(x+Math.cos(a)*q,y+Math.sin(a)*q*.6,r*.14,r*.07,rnd(3),0,7);g.fill()}
  for(let i=0;i<30;i++){g.fillStyle=i%3?'#4f9a2c':'#a7cf4e';const a=rnd(6.28),q=rnd(.55)*r;g.fillRect(x+Math.cos(a)*q,y+Math.sin(a)*q*.6,r*.07,r*.035)}};
 P.name=print(1400,300,(g,w,h)=>txt(g,'บ้านก๋วยจั๊บ',w/2,h*.6,205,'#fff',{max:1350}),{lit:.75,m:{transparent:true,alphaTest:.3}});
 P.nameB=std('#8d8a86',{map:P.name.map,transparent:true,alphaTest:.3});
 P.green=print(900,900,(g,w)=>{g.fillStyle='#12803d';g.fillRect(0,0,w,w);const o={s:'#fff',lw:26,max:760};txt(g,'บ้าน',w/2,235,210,'#b8558a',o);txt(g,'ก๋วยจั๊บ',w/2,500,225,'#b8558a',o);txt(g,'ชาตินี้ต้องลอง..',w/2,735,120,'#fff',{max:760})},{lit:.9});
 P.white=print(1000,900,(g,w,h)=>{g.fillStyle='#fbfbf8';g.fillRect(0,0,w,h);txt(g,'ก๋วยจั๊บพลสุวรรณ',w/2,185,150,'#0c7a49',{max:900});txt(g,'สาขาที่ 21',w/2,425,165,'#c9202b',{max:760});const q=g.createLinearGradient(0,570,0,h);q.addColorStop(0,'#17509c');q.addColorStop(1,'#0a1c48');g.fillStyle=q;g.fillRect(0,570,w,h);bowl(g,w/2,735,170,'#c98b4a')},{lit:.9});
 P.thanks=print(520,1240,(g,w,h)=>{g.fillStyle='#1fa07a';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){g.save();g.translate(rnd(w),rnd(h));g.rotate(rnd(6));g.fillStyle=i%2?'#0d7f5c88':'#6fd0a488';g.beginPath();g.ellipse(0,0,rnd(60,210),rnd(14,34),0,0,7);g.fill();g.restore()}bowl(g,300,190,195,'#d9b878');bowl(g,130,330,105,'#c6cf8a');const o={s:'#fff',lw:26,max:450};txt(g,'ขอบคุณ',w/2,480,140,'#cf4a56',o);txt(g,'ที่มา',w/2,630,140,'#cf4a56',o);txt(g,'อุดหนุนค่ะ',w/2,765,112,'#fff27a',{s:'#0b5a35',lw:18,max:450});g.fillStyle='#a5683a';g.fillRect(22,850,w-44,340);bowl(g,w/2,1000,125,'#d7a868');bowl(g,100,1090,68,'#5d3a26');bowl(g,425,1090,68,'#dfe2b4')},{m:{side:2}});
 P.open=print(500,900,(g,w,h)=>{g.fillStyle='#eef0f2';g.fillRect(0,0,w,h);txt(g,'เปิด',w/2,240,210,'#e58a4c',{max:430});txt(g,'ค่ะ',w/2,520,210,'#e58a4c');g.fillStyle='#d9672c';g.fillRect(0,750,w,150);txt(g,'เปิด 8:00–16:00 น.',w/2,825,60,'#fff',{max:450})});
 P.openY=print(420,1000,(g,w,h)=>{g.fillStyle='#1b1712';g.fillRect(0,0,w,h);g.fillStyle='#f0bd22';g.fillRect(16,16,w-32,h-32);txt(g,'ยินดีต้อนรับ',w/2,130,66,'#1b1712',{max:360});txt(g,'ร้าน',w/2,370,190,'#1b1712');txt(g,'เปิด',w/2,630,190,'#1b1712');txt(g,'เชิญด้านในค่ะ',w/2,875,60,'#1b1712',{max:360})});
 P.board=print(600,1100,(g,w,h)=>{g.fillStyle='#181a1b';g.fillRect(0,0,w,h);txt(g,'FOOD',w/2,130,100,'#f3f1e8');txt(g,'DRINK',w/2,230,100,'#f3f1e8');txt(g,'MENU',w/2,325,72,'#f3f1e8');txt(g,'เมนูแนะนำ',w/2,425,58,'#ffd23e');['ก๋วยจั๊บ','ก๋วยจั๊บ พิเศษ','เกาเหลา','ก๋วยจั๊บ 8 แถว','โอเลี้ยง'].forEach((s,i)=>txt(g,s,70,530+i*82,54,'#f3f1e8',{a:'left',w:600}));g.fillStyle='#c98b86';g.fillRect(0,970,w,130)});
 P.papaya=print(800,560,(g,w,h)=>{g.fillStyle='#fbfaf6';g.fillRect(0,0,w,h);txt(g,'มะละกอพร้อมทาน',w/2,220,110,'#26262a',{max:720,w:600});txt(g,'20 บาท',w/2,400,100,'#26262a',{w:600})});
 P.menu=print(170,240,(g,w,h)=>{g.fillStyle='#1b1712';g.fillRect(0,0,w,h);g.fillStyle='#d9b65a';g.fillRect(0,0,w,12);g.fillRect(0,h-12,w,12);txt(g,'เมนู',w/2,55,46,'#f5e6b8');g.fillStyle='#cfc8b4';for(let i=0;i<7;i++)g.fillRect(24,95+i*17,rnd(70,120),5)});
 P.eight=print(500,720,(g,w,h)=>{g.fillStyle='#fdfdfb';g.fillRect(0,0,w,h);txt(g,'เมนูแนะนำ',w/2,80,82,'#22201d',{max:420});g.fillStyle='#d2353c';g.fillRect(90,135,320,50);bowl(g,w/2,375,190,'#a5552a');txt(g,'ก๋วยจั๊บ 8 แถว',w/2,595,70,'#22201d',{max:420});g.fillStyle='#d2353c';g.fillRect(0,660,w,60)});
 P.drink=print(420,420,(g,w,h)=>{g.fillStyle='#fdfdfb';g.fillRect(0,0,w,h);txt(g,'โอเลี้ยง',w/2,65,64,'#22201d');for(const x of[125,295]){g.fillStyle='#24120c';g.beginPath();g.moveTo(x-58,140);g.lineTo(x+58,140);g.lineTo(x+42,370);g.lineTo(x-42,370);g.fill();g.fillStyle='#e9f3f6cc';for(let i=0;i<5;i++)g.fillRect(x-40+i*17,140+(i%2)*16,24,24)}});
 P.rice=print(300,640,(g,w,h)=>{g.fillStyle='#7c4326';g.fillRect(0,0,w,h);g.fillStyle='#5d2c17';g.fillRect(0,0,w,190);bowl(g,205,260,80,'#fff');bowl(g,140,440,125,'#8c3d1e')});
 P.art=[['#d9d6cb','#5e5a50'],['#8fb0b8','#2f5148'],['#c9b48e','#5d4026'],['#b9c4a0','#3e5a3a']].map(([a,b])=>print(400,260,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,a);q.addColorStop(1,'#f3efe2');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle=b;g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=20)g.lineTo(x,h*.62+Math.sin(x/47)*22+Math.sin(x/19)*8);g.lineTo(w,h);g.fill()}));
 P.wc=print(256,256,(g,w)=>{g.fillStyle='#4a2a1a';g.fillRect(0,0,w,w);txt(g,'ห้องน้ำ',w/2,w/2,62,'#fff',{max:220})});
}

// Kitchen strip along the right wall: stove by the road, counters between it and the tables.
function vessel(k,m,r,h,x,y,z,o={}){const V=(a,b)=>new T.Vector2(a,b),t=.008;
 const pts=o.lid?[V(0,0),V(r*.9,0),V(r,h*.12),V(r,h)]:[V(0,0),V(r*.9,0),V(r,h*.12),V(r,h),V(r+(o.rim||.006),h),V(r+(o.rim||.006),h+.008),V(r-t,h+.008),V(r-t,h*.12),V(0,.012)];
 k.add(m,new T.LatheGeometry(pts,28).translate(x,y,z));
 if(o.lid){const q=o.lid===1?m:o.lid;k.add(q,new T.LatheGeometry([V(r+.008,h-.004),V(r+.008,h+.008),V(r*.72,h+r*.16),V(r*.7,h+r*.15),V(r*.35,h+r*.24),V(0,h+r*.25)],28).translate(x,y,z));k.cyl(o.knob||M.black,.018,.012,.03,x,y+h+r*.25+.012,z,10)}
 if(o.soup)k.cyl(o.soup,r*.96,r*.96,.004,x,y+h*.7,z,24);
 if(o.ears)for(const s of[-1,1])k.add(o.earM||m,new T.TorusGeometry(.035,.007,6,14).rotateX(Math.PI/2).translate(x,y+h*.82,z+s*(r+.022)));
 if(o.handle!==undefined)k.rod(M.black,.012,[x+Math.cos(o.handle)*r,y+h*.85,z+Math.sin(o.handle)*r],[x+Math.cos(o.handle)*(r+.2),y+h*.95,z+Math.sin(o.handle)*(r+.2)])}
function bottle(k,m,x,y,z,cap=M.white){k.add(m,new T.LatheGeometry([[0,0],[.036,0],[.038,.16],[.014,.23],[.014,.29],[0,.29]].map(p=>new T.Vector2(...p)),14).translate(x,y,z));k.cyl(cap,.017,.017,.018,x,y+.295,z,10)}
function crate(k,x,y,z,m){k.box(m,.42,.02,.56,x,y+.01,z);for(const s of[-1,1]){k.box(m,.42,.05,.02,x,y+.03,z+s*.27);k.box(m,.42,.06,.02,x,y+.2,z+s*.27);k.box(m,.02,.05,.56,x+s*.2,y+.03,z);k.box(m,.02,.06,.56,x+s*.2,y+.2,z);for(let i=0;i<7;i++)k.box(m,.018,.2,.03,x+s*.2,y+.11,z-.26+i*.087);for(let i=0;i<5;i++)k.box(m,.03,.2,.018,x-.19+i*.095,y+.11,z+s*.27)}}
function kitchen(k){
 // --- stove corner, seen facing the road
 k.box(M.sheetG,2.25,1.5,.03,4.85,.75,-.15);k.box(M.alu,2.25,.05,.06,4.85,.98,-.18);k.box(M.alu,2.25,.05,.06,4.85,1.5,-.15);
 for(const z of[-.24,-.98]){k.box(M.steel,2.3,.045,.045,4.73,.8,z);for(const x of[3.62,4.98,5.85])k.box(M.steel,.04,.8,.04,x,.4,z)}
 k.box(M.hard,.95,.025,.82,5.42,.835,-.61);
 k.at(4.5,1.2,-.19,0,()=>{for(const[r,z]of[[.3,0],[.24,-.012],[.18,-.02],[.12,-.03]])k.add(M.inox,new T.CylinderGeometry(r,r+.012,.014,36).rotateX(-Math.PI/2).translate(0,0,z));k.rod(M.inox,.01,[0,-.07,-.07],[0,.07,-.07]);for(const y of[-.07,.07])k.rod(M.inox,.008,[0,y,-.07],[0,y,-.02])});
 vessel(k,M.inox,.24,.13,5.55,.848,-.78,{lid:1,ears:1});vessel(k,M.inox,.13,.13,5.15,.848,-.7,{handle:-1.9});vessel(k,M.inox,.13,.15,5.2,.848,-.38,{lid:1,handle:2.6});vessel(k,M.inox,.12,.13,5.62,.848,-.36,{lid:1});k.box(M.inox,.34,.06,.24,4.99,.878,-.36);k.box(M.pinkp,.16,.03,.12,5.78,.86,-.94);
 // gas ring on its stand
 const ringB=(x,z,y)=>{k.add(M.iron,new T.TorusGeometry(.17,.03,8,26).rotateX(Math.PI/2).translate(x,y,z));k.cyl(M.iron,.08,.06,.06,x,y-.02,z);k.cyl(M.clay,.05,.05,.015,x,y+.015,z);for(let i=0;i<3;i++){const a=i*2.094+.4;k.box(M.iron,.03,.05,.03,x+Math.cos(a)*.15,y+.04,z+Math.sin(a)*.15);k.rod(M.iron,.014,[x+Math.cos(a)*.16,y,z+Math.sin(a)*.16],[x+Math.cos(a)*.21,0,z+Math.sin(a)*.21])}};
 ringB(4.68,-.6,.6);k.rod(M.steel,.014,[4.68,.57,-.68],[4.68,.52,-.92]);k.rod(M.hose,.013,[4.68,.52,-.92],[4.6,.2,-1.02]);k.rod(M.hose,.013,[4.6,.2,-1.02],[4.75,.02,-1.25]);k.rod(M.hose,.013,[4.75,.02,-1.25],[5.6,.02,-1.35]);
 // the big stock pot
 for(const a of[-.2,.2])for(const b of[-.2,.2])k.box(M.steel,.035,.32,.035,4.02+a,.16,-.6+b);k.box(M.steel,.46,.03,.46,4.02,.33,-.6);
 k.box(M.inox,.42,.02,.3,4.36,.84,-1.06);for(const s of[-1,1])k.rod(M.inox,.007,[4.02-.06,.93,-.6+s*.36],[4.02+.06,.93,-.6+s*.36]);
 k.rod(M.hose,.013,[4.02,.2,-.8],[4.1,.02,-1.05]);k.rod(M.hose,.013,[4.1,.02,-1.05],[4.75,.02,-1.25]);
 ringB(5.25,-1.35,.2);vessel(k,M.inox,.3,.4,5.25,.25,-1.35,{lid:1,ears:1,earM:M.black});block(3.55,-1.02,6,0);block(4.93,-1.7,5.6,-1);
 // --- steel serving counter
 k.box(M.inox,.74,.035,2.1,3.2,.83,-2.42);k.box(M.dark,.03,.8,2.1,2.86,.41,-2.42);k.box(M.dark,.7,.8,.03,3.2,.41,-1.39);k.box(M.sheetG,.02,.78,2.1,3.5,.4,-2.42);block(2.8,-6.7,3.6,-1.3);
 // glass cabinet with the bowls
 k.at(3.2,.85,-1.75,0,()=>{for(const a of[-.32,.32])for(const b of[-.32,.32])k.box(M.gframe,.025,.6,.025,a,.3,b);for(const y of[.012,.3,.6])for(const s of[-1,1]){k.box(M.gframe,.66,.025,.025,0,y,s*.32);k.box(M.gframe,.025,.025,.66,s*.32,y,0)}k.box(M.glass,.62,.58,.008,0,.3,.32);k.box(M.glass,.008,.58,.62,-.32,.3,0);k.box(M.glass,.64,.008,.64,0,.31,0);k.box(M.glass,.64,.008,.64,0,.605,0);
  for(const[x,z,y,n,m]of[[-.16,-.16,.02,7,M.cream2],[.14,-.16,.02,6,M.pinkbowl],[-.16,.15,.02,6,M.white],[.14,.15,.02,7,M.cream2],[-.14,0,.32,6,M.white],[.15,.02,.32,5,M.pinkbowl]])for(let i=0;i<n;i++)k.add(m,new T.LatheGeometry([[.04,0],[.075,.012],[.105,.05],[.1,.05],[.07,.018],[0,.01]].map(p=>new T.Vector2(...p)),20).translate(x,y+i*.024,z));k.box(M.mint,.5,.07,.36,0,.65,0)});
 k.box(M.glass,.008,.36,1.35,2.85,1.03,-2.78);k.box(M.gframe,.015,.015,1.35,2.85,1.215,-2.78);
 sellPots(k); // the working pots, in sell.js
 // --- drinks counter: wood top on dark red cupboards
 k.box(M.walnut,.78,.04,1.75,3.2,.82,-4.38);k.box(M.cupb,.68,.8,1.7,3.2,.4,-4.38);for(const z of[-3.96,-4.8]){k.box(M.desk,.012,.68,.8,3.545,.4,z);k.box(M.desk,.012,.68,.8,2.855,.4,z)}
 const Y=.84;
 for(let i=0;i<6;i++)bottle(k,i===2?M.syrupG:M.syrupR,2.94+(i%2)*.09,Y,-4.0-i*.095);
 const tin=(m,x,y,z,r=.06,h=.17)=>{k.cyl(m,r,r,h,x,y+h/2,z,22);k.cyl(M.cream2,r+.001,r+.001,h*.22,x,y+h*.85,z,22);k.cyl(M.alu,r*1.01,r*1.01,.012,x,y+h+.003,z,22)};
 tin(M.tinR,3.0,Y,-4.68);tin(M.tinR,3.0,Y+.18,-4.68);tin(M.green,2.97,Y,-4.83,.05,.2);k.box(M.green,.1,.14,.1,2.96,Y+.07,-4.95);
 for(const[x,z,n]of[[2.93,-3.62,9],[3.03,-3.72,6],[3.0,-3.86,5]])for(let i=0;i<n;i++)k.cyl(M.frost,.042,.03,.05,x,Y+.04+i*.022,z,12);
 k.box(M.limep,.13,.17,.2,3.2,Y+.085,-3.66);k.box(M.frost,.125,.12,.19,3.2,Y+.23,-3.66);
 k.box(M.cream2,.15,.09,.2,3.42,Y+.045,-3.68);for(let i=0;i<9;i++)k.rod([M.inox,M.green,M.table,M.blue][i%4],.006,[3.42+rnd(-.05,.05),Y+.05,-3.68+rnd(-.07,.07)],[3.42+rnd(-.07,.07),Y+.24,-3.68+rnd(-.1,.1)]);
 // two-tier wooden rack
 k.at(3.2,Y,-5.07,0,()=>{for(const y of[.04,.27]){k.box(M.table,.6,.018,.24,0,y,0);k.box(M.table,.6,.05,.015,0,y+.03,-.12)}for(const s of[-1,1])k.rod(M.table,.016,[s*.29,0,.12],[s*.29,.42,-.1]);for(const[x,m]of[[-.2,M.inox],[-.05,M.inox]])k.cyl(m,.065,.065,.18,x,.37,-.01,20);for(const x of[.1,.22]){k.cyl(M.cream2,.035,.03,.09,x,.325,.03,16);k.cyl(M.tinR,.036,.036,.015,x,.365,.03,16)}k.box(M.red,.13,.1,.1,.2,.335,-.07);for(let i=0;i<4;i++)k.cyl(M.bottle,.035,.03,.1,-.2+i*.12,.1,.02,12)});
 // --- dark table with crates of glasses and the papaya sign
 k.box(M.desk,.78,.04,1.35,3.2,.72,-5.98);for(const a of[-.33,.33])for(const b of[-.6,.6])k.box(M.desk,.07,.7,.07,3.2+a,.35,-5.98+b);for(let i=0;i<6;i++)k.box(M.stoolleg,.62,.02,.05,3.2,.25,-6.45+i*.18);
 for(let i=0;i<3;i++)crate(k,3.05,.74+i*.235,-5.75,M.orange);for(let i=0;i<12;i++)k.cyl(M.bottle,.04,.033,.1,2.92+(i%3)*.12,1.34,-5.93+(i>>2)*.0+((i/3)|0)*.12,10);
 k.box(M.frost,.4,.2,.3,3.2,.84,-6.3);k.box(M.limep,.43,.03,.33,3.2,.955,-6.3);vessel(k,M.inox,.045,.08,3.12,.97,-6.28);k.cyl(M.frost,.06,.05,.1,3.45,.8,-5.65,14);for(let i=0;i<14;i++)k.rod(i%2?M.pinkp:M.white,.004,[3.45+rnd(-.03,.03),.8,-5.65+rnd(-.03,.03)],[3.45+rnd(-.05,.05),.98,-5.65+rnd(-.05,.05)]);
 for(let i=0;i<2;i++)k.box(M.tinR,.2,.2,.24,3.3,.36+i*.2,-5.5);
 k.box(M.brown,.03,.55,.03,2.72,1.0,-5.75);k.box(M.brown,.03,.55,.03,2.72,1.0,-6.4);k.at(2.7,1.12,-6.08,-Math.PI/2,()=>k.plane(P.papaya,.62,.44));k.at(2.74,1.12,-6.08,Math.PI/2,()=>k.plane(P.papaya,.62,.44));
 // --- prep tables against the right wall
 for(const z of[-2.75,-4.2]){k.box(M.clothB,.68,.03,1.4,5.52,.74,z);k.box(M.clothB,.015,.32,1.4,5.18,.58,z);for(const a of[-.28,.28])for(const b of[-.6,.6])k.cyl(M.wpot,.025,.02,.72,5.52+a,.36,z+b,8)}block(5.1,-4.95,6,-2);
 for(const[z,m,egg]of[[-2.5,M.limep,1],[-3.15,M.limep,0],[-4.5,M.yellow,0]]){k.box(m,.4,.02,.5,5.5,.77,z);for(const s of[-1,1]){k.box(m,.42,.12,.015,5.5,.82,z+s*.25);k.box(m,.015,.12,.5,5.5+s*.21,.82,z)}for(let i=0;i<12;i++)egg?k.ball(M.egg,.03,.038,.03,5.36+(i%3)*.12,.81+rnd(.03),z-.17+((i/3)|0)*.11):k.ball(i%2?M.leafA:M.frost,.07,.05,.07,5.38+(i%3)*.12,.82,z-.17+((i/3)|0)*.11)}
 vessel(k,M.iron,.2,.11,5.45,.755,-3.85,{ears:1});for(let i=0;i<4;i++)bottle(k,[M.sauce,M.bottle,M.sauce,M.syrupG][i],5.7,.755,-3.7-i*.11,M.yellow);k.cyl(M.blue,.045,.045,.3,5.72,.9,-2.15,14);
 // bar stool
 k.at(4.5,0,-3.7,.5,()=>{k.cyl(M.redseat,.2,.19,.09,0,.72,0,24);k.cyl(M.black,.022,.022,.68,0,.36,0);k.ring(M.black,.001,.001);for(const[r,y]of[[.24,.04],[.15,.3]]){k.add(M.black,new T.TorusGeometry(r,.013,8,28).rotateX(Math.PI/2).translate(0,y,0));for(let i=0;i<4;i++)k.rod(M.black,.01,[0,y+.04,0],[Math.cos(i*1.57)*r,y,Math.sin(i*1.57)*r])}for(const y of[.88,1])k.add(M.redseat,new T.TorusGeometry(.2,.03,8,18,Math.PI).rotateX(Math.PI/2).translate(0,y,0));for(const s of[-1,1])k.rod(M.black,.012,[s*.2,.72,0],[s*.2,1.02,0])});block(4.32,-3.88,4.68,-3.52);
 // red drinks fridge
 k.at(5.5,0,-8.1,-Math.PI/2,()=>{k.box(M.red,.7,1.9,.62,0,.95,0);k.box(M.carglass,.58,1.35,.02,0,1.05,.32);k.box(M.white,.6,.2,.02,0,1.8,.315);k.box(M.alu,.03,.5,.03,.25,1.05,.345);k.box(M.dark,.6,.2,.02,0,.2,.315)});block(5.15,-8.5,6,-7.7);
 // snack baskets on the customers' side
 k.at(2.4,0,-4.75,-Math.PI/2,()=>{k.box(M.brown,1,.04,.5,0,.68,0);for(const a of[-1,1])for(const b of[-1,1])k.rod(M.brown,.025,[a*.42,.68,b*.2],[a*.46,0,b*.22]);for(const x of[-.25,.25]){k.cyl(M.basket,.22,.17,.17,x,.785,0,20);k.add(M.basket,new T.TorusGeometry(.22,.018,8,24).rotateX(Math.PI/2).translate(x,.87,0));for(let i=0;i<8;i++)k.at(x+Math.cos(i)*.11,.88,Math.sin(i)*.11,i,()=>k.box([M.sauce,M.yellow,M.card,M.frost][i%4],.11,.03,.09),.4)}});block(2.1,-5.3,2.7,-4.2);
}

function buildShop(){const k=new Kit();
 // slab and step
 k.box(M.floor,W-LX,F,-BACK,(W+LX)/2,-F/2,BACK/2);k.box(M.wpot,HX+1.2-LX,.12,.02,(HX+1.2+LX)/2,-.075,.01);
 k.box(M.floor,HX-LX,F,BACK-ROOM,(HX+LX)/2,-F/2,(BACK+ROOM)/2);
 // left slat wall with the door to the side passage
 const DZ=[-7.8,-7];for(const[a,b]of[[BACK,DZ[0]],[DZ[1],0]]){const c=(a+b)/2,L=b-a;k.box(M.white,.12,.85,L,LX,.425,c);k.box(M.brown,.14,.12,L,LX,.91,c);k.box(M.brown,.14,.14,L,LX,2.1,c);k.box(M.cream,.03,1.3,L,LX,2.8,c);for(let z=a+.12;z<b-.04;z+=.235)k.box(M.brown,.05,1.12,.145,LX,1.5,z)}
 k.box(M.cream,.03,1.25,.8,LX,2.83,-7.4);for(const z of DZ)k.box(M.white,.1,2.2,.05,LX,1.1,z);k.box(M.white,.1,.05,.85,LX,2.2,-7.4);
 k.at(LX+.09,1.55,-6.7,Math.PI/2,()=>{k.cyl(M.brown,.15,.15,.001);k.plane(P.wc,.26,.26)});
 block(LX-.1,BACK,LX+.1,0);
 // side passage plants
 pot(k,-5.75,-7.55,.2,.32,M.clay,-F);k.leaves(M.leafB,16,.75,.3,1.15,-5.75,.2,-7.55);k.bush(M.leafA,120,.5,.13,-5.8,1.7,-7.35);k.rod(M.bark,.02,[-5.78,.2,-7.45],[-5.8,1.9,-7.35]);pot(k,-5.7,-6.95,.17,.28,M.clay,-F);k.leaves(M.leafB,12,.6,.24,1,-5.7,.15,-6.95);
 for(let z=-6;z<-.4;z+=.8){pot(k,-5.72,z,.17,.28,M.clay,-F);k.bush(M.leafB,90,.42,.12,-5.75,1.1,z,1.3)}
 // front post, gutter end
 k.box(M.brown,.26,2.6,.26,LX,2.1,-.13);k.box(M.wpot,.3,.95,.3,LX,.4,-.13);k.box(M.steel,.14,3.2,.14,HX+1.25,1.6,-.1);
 // glass front with an opening
 const gl=(x0,x1)=>{const n=Math.round((x1-x0)/1.2)||1,s=(x1-x0)/n;for(let i=0;i<n;i++){const c=x0+s*(i+.5);k.box(M.glass,s-.06,2.05,.012,c,1.08,BACK);k.box(M.glass,s-.06,.7,.012,c,2.55,BACK);for(const y of[.03,2.15,2.92])k.box(M.alu,s,.06,.07,c,y,BACK);k.box(M.alu,.055,2.95,.07,x0+s*i+.03,1.48,BACK);k.box(M.alu,.055,2.95,.07,x0+s*(i+1)-.03,1.48,BACK)}};
 gl(LX,-.42);gl(.8,HX);k.box(M.white,.24,3.3,.26,-.3,1.65,BACK);k.box(M.alu,1,.06,.07,.3,2.15,BACK);k.box(M.glass,1,.7,.012,.3,2.55,BACK);k.box(M.white,HX-LX+.2,.45,.2,(HX+LX)/2,3.17,BACK);
 block(LX,BACK-.08,-.2,BACK+.08);block(.75,BACK-.08,HX+.1,BACK+.08);
 k.plane(P.eight,.5,.72,-1.15,1.68,BACK+.03);k.plane(P.rice,.24,.52,-1.6,1.75,BACK+.03);k.plane(P.drink,.36,.36,-1.72,1.22,BACK+.03);
 // room
 k.box(M.wall,.12,3.4,BACK-ROOM,LX,1.7,(BACK+ROOM)/2);k.box(M.plank,HX-LX,3.4,.12,(HX+LX)/2,1.7,ROOM);
 const wz=[BACK-5.85,BACK-.15],pw=(wz[1]-wz[0])/4;k.box(M.wall,.12,1.05,BACK-ROOM,HX,.525,(BACK+ROOM)/2);k.box(M.wall,.12,.6,BACK-ROOM,HX,3.1,(BACK+ROOM)/2);k.box(M.wall,.12,1.8,wz[0]-ROOM,HX,1.9,(wz[0]+ROOM)/2);k.box(M.wall,.12,1.8,BACK-wz[1],HX,1.9,(BACK+wz[1])/2);
 for(let i=0;i<4;i++){const z=wz[0]+pw*(i+.5);k.box(M.glass,.012,1.7,pw-.03,HX,1.92,z);if(i!==1)k.box(M.frost,.016,.82,pw-.05,HX,1.5,z)}for(let i=0;i<=4;i++)k.box(M.alu,.09,1.78,.05,HX,1.92,wz[0]+i*pw);for(const y of[1.06,2.79])k.box(M.alu,.12,.06,pw*4+.05,HX,y,(wz[0]+wz[1])/2);
 k.box(M.brown,.14,3.4,.14,HX,1.7,ROOM);for(let i=0;i<11;i++)k.box(M.lime,.03,.17,6.2,HX+1.1,.4+i*.24,BACK-3);
 k.box(M.white,HX-LX,.06,BACK-ROOM,(HX+LX)/2,3.42,(BACK+ROOM)/2);
 block(LX-.2,ROOM-.2,LX+.1,BACK);block(HX-.1,ROOM,HX+.2,BACK);block(LX,ROOM-.3,HX,ROOM+.1);
 for(const z of[BACK-4.75,BACK-1.95]){table(k,1.7,z,{bin:1});block(1.05,z-.55,2.4,z+.55)}
 // desk corner
 k.at(-3.9,0,ROOM+1.4,0,()=>{k.box(M.desk,.8,.06,1.75,0,.75,0);k.box(M.desk,.04,.72,1.65,.32,.38,0);for(const z of[-.8,.8])k.box(M.desk,.72,.72,.05,0,.37,z);k.box(M.black,.04,.32,.5,.02,1.02,-.45);k.box(M.black,.16,.02,.24,.02,.79,-.45);k.box(M.black,.04,.12,.05,.02,.86,-.45);k.box(M.blue,.2,.16,.3,.15,.86,.3);k.box(M.table,.2,.14,.3,-.2,.85,.68);k.cyl(M.yellow,.03,.03,.16,.2,.86,.62)});block(-4.35,ROOM+.5,-3.45,ROOM+2.3);
 k.at(-4.72,0,ROOM+1.25,0,()=>{k.box(M.black,.5,.1,.5,0,.5,0);k.box(M.black,.09,.7,.48,-.22,.95,0);k.cyl(M.steel,.03,.03,.4,0,.28,0);for(let i=0;i<5;i++)k.rod(M.dark,.02,[0,.1,0],[Math.cos(i*1.257)*.28,.05,Math.sin(i*1.257)*.28])});
 k.box(M.plank,2.2,1.05,.4,-2.2,.525,ROOM+.28);k.box(M.white,2.3,.04,.45,-2.2,1.07,ROOM+.28);k.leaves(M.leafB,14,.35,.05,1.2,-1.5,1.25,ROOM+.3);k.cyl(M.clay,.09,.07,.18,-1.5,1.18,ROOM+.3);k.box(M.yellow,.16,.3,.12,-2.1,1.24,ROOM+.3);k.box(M.green,.5,.14,.2,-2.6,1.16,ROOM+.3);
 // shelves
 const items=[M.card,M.lblue,M.yellow,M.pinkp,M.blue,M.white,M.black,M.card,M.sauce];
 for(const[z,h,n]of[[ROOM+2.95,1.75,5],[ROOM+3.65,1.5,5]]){for(const a of[-.32,.32])for(const b of[-.16,.16])k.box(M.black,.03,h,.03,-4.9+b,h/2,z+a);for(let i=0;i<n;i++){const y=.12+i*(h-.14)/(n-1);k.box(M.black,.36,.025,.68,-4.9,y,z);for(let j=0;j<3;j++){const H=rnd(.12,.26);k.box(items[(i*3+j+n)%9],.2,H,rnd(.13,.19),-4.88,y+.012+H/2,z-.21+j*.21)}}}block(-5.2,ROOM+2.5,-4.65,ROOM+4.1);
 k.at(-4.6,0,ROOM+4.7,1.2,()=>{k.box(M.lblue,.52,.04,.5,0,.38,0);k.at(0,.72,-.27,0,()=>k.box(M.lblue,.5,.7,.035),-.2);for(const a of[-1,1]){k.box(M.lblue,.06,.03,.5,a*.28,.6,0);for(const b of[-1,1])k.rod(M.lblue,.022,[a*.24,.6*(b>0)||.38,b*.22],[a*.28,0,b*.27])}});
 fan(k,-4.6,1.15,ROOM+5.7,1.3,'stand');
 // frames
 [[ROOM+3.3,2.35,1.15,.62],[ROOM+1.9,2.55,.62,.62],[ROOM+1.9,1.75,.62,.62],[ROOM+.8,2.2,.5,.7]].forEach(([z,y,w,h],i)=>k.at(LX+.09,y,z,Math.PI/2,()=>{k.box(M.brown,w+.1,h+.1,.03);k.plane(P.art[i],w,h,0,0,.02)}));
 k.at(LX+.42,2.45,ROOM+2.55,Math.PI/2,()=>fan(k,0,0,0,0,'wall'));k.box(M.black,.9,.52,.05,-.1,2.1,ROOM+.12);
 // white post and the side table with the dotted cloth
 k.box(M.white,.28,3.4,.28,-.95,1.7,ROOM+.2);k.at(-.1,0,ROOM+.5,0,()=>{for(const a of[-.55,.55])for(const b of[-.25,.25])k.box(M.stoolleg,.06,.72,.06,a,.36,b);k.box(M.cloth,1.3,.025,.72,0,.745,0);k.box(M.cloth,1.3,.2,.012,0,.65,.36);for(const s of[-1,1])k.box(M.cloth,.012,.2,.72,s*.65,.65,0);k.box(M.dark,.35,.05,.25,-.2,.78,0)});block(-1.1,ROOM,.6,ROOM+.9);
 // porch tables as photographed
 const X=-1.75;// the pair by the glass runs front to back, parallel to the slat wall
 {const z=-9.3,ry=Math.PI/2;table(k,X,z+.6,{ry,s:.45,bin:1});table(k,X,z-.6,{ry,s:-.4,jug:0});block(X-.55,z-1.2,X+.55,z+1.2)}
 for(const z of[-1.25,-4.3]){table(k,X-.6,z,{s:.45,bin:1});table(k,X+.6,z,{s:-.4,jug:0});block(X-1.2,z-.55,X+1.2,z+.55)}
 for(const z of[-1.25,-4.4,-10.2]){table(k,-4.5,z,{s:-.42,jug:z<-9?0:1,tuck:z<-9?.26:.33});block(-5.15,z-.48,-3.9,z+.48)}
 // fridge
 k.at(1.55,0,BACK+.42,0,()=>{k.box(M.white,1.25,.35,.62,0,.18,0);k.box(M.white,1.25,1.65,.05,0,1.1,-.29);for(const x of[-.6,.6])k.box(M.white,.05,1.65,.62,x,1.1,0);k.box(M.green,1.25,.24,.62,0,2.03,0);k.box(M.white,1.27,.05,.64,0,1.9,0);k.box(M.tube,1.1,.02,.03,0,1.86,.24);sellFridge(k);for(let i=0;i<4;i++){const y=.4+i*.38;k.box(M.alu,1.14,.015,.5,0,y,0);}for(const x of[-.3,.3]){k.box(M.clear,.56,1.5,.01,x,1.12,.31);for(const s of[-1,1])k.box(M.alu,.022,1.52,.03,x+s*.28,1.12,.31)}});block(.9,BACK,2.2,BACK+.75);
 kitchen(k);
 // board, jar and fan in front of the counter
 k.at(3.2,.62,-1.2,0,()=>{k.box(M.dark,.64,1.2,.03);k.plane(P.board,.6,1.1,0,0,.02)},-.12);
 k.at(3.4,0,-.6,0,()=>{k.cyl(M.pot,.2,.24,.42,0,.21,0);k.ring(M.lime,.2,.035,0,.42,0);k.cyl(M.clay,.13,.2,.18,0,.53,0);k.cyl(M.clay,.22,.12,.2,0,.72,0);k.cyl(M.clay,.3,.25,.16,0,.9,0,20)});block(3.1,-.95,3.7,-.3);
 fan(k,2.2,1.25,-.85,-.75,'tripod');block(1.9,-1.2,2.5,-.6);
 k.box(M.red,.38,.34,.6,2.2,.2,-6.1);k.box(M.white,.4,.05,.62,2.2,.39,-6.1);k.box(M.red,.4,.05,.62,2.2,.43,-6.1);block(1.95,-6.45,2.45,-5.75);
 // right service strip
 for(let i=0;i<24;i++)k.box(M.dark,.06,3.1,.03,HX+.1+i*.15,1.5,BACK);for(let i=0;i<8;i++)k.box(M.dark,3.6,.04,.03,4.2,.3+i*.42,BACK);k.box(M.black,3.6,3.3,.05,4.2,1.6,BACK-1.2);
 k.box(M.maroon,2.25,1.55,.05,4.85,.68,-.1);block(3.6,-.3,6,0);
 fan(k,3.3,2.55,-.35,-.5,'wall');fan(k,-.3,2.55,BACK+.5,0,'wall');
 // wooden house upstairs
 const hx0=-5.5,hx1=2.7,hw=hx1-hx0,cx=(hx0+hx1)/2,HZ=BACK-.7;k.box(M.timber,hw,2.1,.1,cx,4.55,HZ);k.box(M.timber,.1,2.1,6,hx0,4.55,HZ-3);k.box(M.timber,.1,2.1,6,hx1,4.55,HZ-3);
 k.at(0,5.6,HZ+.05,0,()=>{const s=new T.Shape();s.moveTo(hx0,0);s.lineTo(hx1,0);s.lineTo(cx,1);k.add(M.timber,new T.ShapeGeometry(s))});
 for(const c of[-3.3,.9]){k.box(M.trim,2.9,.06,.12,c,5.22,HZ+.04);for(let i=0;i<4;i++){k.box(M.frost,.68,.5,.05,c-1.06+i*.71,4.94,HZ+.06);k.box(M.alu,.03,.52,.08,c-1.42+i*.71,4.94,HZ+.06)}k.box(M.white,2.9,.3,.06,c,4.5,HZ+.05)}
 return k.build()}

function buildRoof(){const k=new Kit();
 k.at(.35,3.62,BACK/2+.15,0,()=>{k.box(M.sheet,11.8,.05,-BACK+.9)},.1);
 for(let i=0;i<7;i++)k.at(.35,3.5,BACK/2,0,()=>k.box(M.steel,11.6,.08,.05,0,0,(i/6-.5)*(-BACK-.4)),.1);
 // slatted fascia, sign, bunting
 for(let i=0;i<4;i++)k.box(M.brown,11.5,.15,.05,.3,2.66+i*.235,.28);for(const x of[-5.3,-2.3,.7,3.4,5.9])k.box(M.brown,.07,.9,.06,x,3.0,.23);
 k.at(.35,3.6,.42,0,()=>k.add(M.alu,new T.CylinderGeometry(.08,.08,11.8,10,1).rotateZ(Math.PI/2)));
 k.plane(P.nameB,3.1,.664,-3.62,2.97,.33);k.plane(P.name,3.1,.664,-3.64,2.985,.38);
 for(let i=0;i<6;i++){const t=i/5,x=-5+t*2.9,y=2.5-.32*4*t*(1-t)*.6;const s=new T.Shape();s.moveTo(-.19,0);s.lineTo(.19,0);s.lineTo(.19,-.48);s.lineTo(0,-.36);s.lineTo(-.19,-.48);k.at(x,y,.36,0,()=>{k.add(M.green,new T.ShapeGeometry(s));k.at(0,0,-.004,0,()=>k.add(M.green,new T.ShapeGeometry(s).rotateY(Math.PI)));k.ball(i%2?M.white:M.trim,.09,.09,.004,0,-.2,.004)},0,(.5-t)*-.35)}
 k.rod(M.white,.006,[-5.25,2.6,.35],[-3.6,2.32,.35]);k.rod(M.white,.006,[-3.6,2.32,.35],[-1.9,2.6,.35]);
 for(const z of[-2.8,-7.6])for(const x of[-2.6,1.6])k.box(M.tube,1.2,.05,.07,x,3.28,z);for(const d of[2,5.4])k.box(M.tube,1.2,.05,.07,-1.4,3.36,BACK-d);
 // gable roof upstairs
 const hw=8.2,cx=-1.4,a=Math.atan2(1,hw/2),L=5;for(const s of[-1,1])k.at(cx,6.72,BACK-3.2,0,()=>{k.box(M.roof,L,.1,6.6,s*L/2,0,0);k.box(M.trim,L,.2,.06,s*L/2,-.14,3.1);k.box(M.roof,L,.14,.05,s*L/2,.02,3.32)},0,-s*a);
 return k.build()}

// Everything that depends on the depth of the yard; G = z of the fence line.
function buildYard(G,yb){const k=new Kit(),r=new Kit();const blk=(...a)=>yb.push(a);seed=11;
 k.box(M.concrete,12.6,.2,G+.3,0,-.1,G/2+.15);
 // right wall
 for(let z0=BACK;z0<G-.1;z0+=6){const L=Math.min(6,G-z0),c=z0+L/2;k.box(M.maroon,.05,1.9,L,W+.05,.95,c);k.box(M.cream,.05,1.75,L,W+.05,2.77,c)}blk(5.9,BACK-.5,6.6,G);
 // canopy
 r.at(3.25,3.85,G/2+.1,0,()=>{r.box(M.sheet,5.9,.05,G+.2);for(let z=-G/2+.1;z<G/2;z+=1.3)r.box(M.steel,5.8,.09,.05,0,-.08,z);for(const x of[-2.85,0,2.8])r.box(M.steel,.07,.13,G,x,-.18,0);r.box(M.green,.05,.12,G+.2,-2.97,0,0);
  for(let z=-G/2+2.5;z<G/2-1;z+=6){r.box(M.tube,.07,.05,1.2,-.9,-.28,z);r.box(M.tube,.07,.05,1.2,1.6,-.28,z+2)}r.cyl(M.tube,.1,.07,.26,1.9,-.42,Math.min(G/2-2,-G/2+5))},0,-.07);
 k.box(M.steel,.13,3.8,.13,3.3,1.9,G-.1);if(G>13)k.box(M.steel,.1,3.75,.1,5.85,1.9,G/2);
 // left wall, neighbour's house
 k.box(M.neigh,.15,1.5,G,-6.45,.75,G/2);blk(-7,0,-6.3,G);
 k.at(-10.4,0,0,0,()=>{const L=Math.min(12,G-2),c=L/2-5;k.box(M.neigh,7.4,3.4,L+3,0,4.9,c);k.box(M.neigh,7.4,.3,L+3.6,.15,3.3,c);k.box(M.neigh,6.2,3.2,L+2,-.5,1.6,c);for(let z=c-L/2-1;z<=c+L/2+1.2;z+=3.2)k.box(M.neigh,.35,3.2,.35,3.4,1.6,z);for(let i=0;i<3;i++){k.box(M.dark,.05,1.3,1.6,3.71,5.1,c-L/3+i*L/3);k.box(M.alu,.08,.07,1.7,3.72,4.42,c-L/3+i*L/3)}for(let i=0;i<8;i++)k.box(M.dark,.16,.42,.05,-1.8+i*.5,5.4,c+L/2+1.5);for(const s of[-1,1]){k.box(M.neigh,.18,.6,L+3,s*3.6,6.85,c);k.box(M.neigh,7.4,.6,.18,0,6.85,c+s*(L/2+1.42))}k.box(M.grey,7.1,.04,L+2.7,0,6.62,c);k.cyl(M.alu,.6,.6,1.5,-1.8,7.4,c-1,24);k.cyl(M.alu,.1,.62,.2,-1.8,8.25,c-1,24);k.box(M.neigh,2.4,2.1,2.6,1.6,7.6,c-L/3);k.box(M.brown,.05,1.7,.8,2.83,7.5,c-L/3);
  k.at(3.9,4.6,2.5,1.2,()=>{k.add(M.grey,new T.SphereGeometry(.95,20,8,0,6.3,0,.75).rotateX(2).translate(0,-.2,-.8))})});
 k.box(M.pinkw,.1,3.2,-BACK+.1,-6.5,1.5,BACK/2);
 // planting along the left edge
 const n=Math.max(6,Math.round(G/1.15));for(let i=0;i<n;i++){const z=.9+i*(G-2.1)/n,x=-5.75+rnd(-.1,.15),t=i%5;pot(k,x+.42,z+.35,.15,.26,[M.pot,M.wpot,M.clay][i%3]);
  if(t===0){pot(k,x,z,.25,.36,M.clay);k.leaves(M.leafC,46,1.05,.07,1.15,x,.35,z);k.leaves(M.leafA,30,.95,.06,1.3,x,.35,z)}
  else if(t===1){k.bush(M.leafB,380,.68,.15,x,1.25,z,1.35);k.bush(M.leafA,140,.7,.14,x,1.4,z,1.3);k.rod(M.bark,.03,[x,0,z],[x,1.2,z]);pot(k,x,z,.2,.34)}
  else if(t===2){k.leaves(M.leafA,40,.9,.09,1.05,x,.3,z);k.leaves(M.leafC,26,.8,.08,.9,x,.3,z);pot(k,x,z,.2,.3,M.wpot)}
  else if(t===3){k.bush(M.leafC,240,.5,.1,x,.75,z,1.2);k.bush(M.leafA,160,.55,.12,x,.7,z,1.1);pot(k,x,z,.2,.3,M.clay)}
  else{k.leaves(M.leafD,22,.6,.22,.8,x,.35,z);k.leaves(M.leafA,30,1,.06,1.3,x,.35,z);pot(k,x,z,.22,.35)}
  k.leaves(i%2?M.leafA:M.leafD,16,.42,.07,.9,x+.42,.25,z+.35);if(i%2)k.bush(M.leafC,60,.24,.08,x+.42,.45,z+.35)}
 blk(-6.4,0,-5.1,G-1);
 // yellow bells by the gate
 const fz=G-1.5;for(const[a,b]of[[-.35,.2],[.3,-.2],[.05,.35]])k.rod(M.bark,.035,[-5.6,0,fz],[-5.6+a,1.9,fz+b]);k.bush(M.leafA,620,1.05,.17,-6.95,2.3,fz,.85);k.bush(M.leafB,260,.95,.17,-6.95,2.15,fz,.85);for(let i=0;i<16;i++){const a=rnd(6.28),q=rnd(.5,1.05);k.bush(M.flower,16,.16,.12,-6.95+Math.cos(a)*q,rnd(2,3.15),fz+Math.sin(a)*q)}
 // banner, mat, scooter, sign, bench
 k.at(-4.55,0,.75,.12,()=>{for(const s of[-1,1]){k.box(M.alu,.02,1.72,.02,s*.36,1.03,0);k.box(M.alu,.72,.02,.02,0,1.03+s*.85,0)}k.plane(P.thanks,.7,1.68,0,1.04,.002);for(const s of[-1,1])k.rod(M.alu,.012,[s*.33,.2,0],[s*.33,0,.25]);k.box(M.clay,.24,.1,.12,.25,.05,.2);k.box(M.clay,.24,.1,.12,-.28,.05,.2)});blk(-4.95,.5,-4.15,1);
 k.box(M.mat,2.6,.025,.85,1,.013,.55);
 k.at(4.95,0,1.0,-.42,()=>{k.box(M.wpot,1.62,1.62,.28,0,1.78,-.15);k.plane(P.green,1.54,1.54,0,1.78,.002);for(const s of[-.6,.6])k.box(M.steel,.05,1,.05,s,.5,-.15)});blk(4.2,.4,6,1.5);
 for(let i=0;i<3;i++){pot(k,4.6+i*.48,1.75-i*.03,.17,.34,M.wpot);k.leaves(M.leafD,18,.62,.06,1.45,4.6+i*.48,.3,1.75-i*.03)}
 k.at(3.2,0,1.75,1.25,()=>scooter(k));blk(2.7,1,3.75,2.6);
 k.at(5.35,0,4.1,-Math.PI/2,()=>{k.box(M.table,1.7,.06,.48,0,.44,0);k.box(M.table,1.7,.09,.05,0,.72,-.27);k.box(M.table,1.7,.12,.05,0,.95,-.32);for(const s of[-.78,.78]){k.rod(M.table,.045,[s,1.12,-.36],[s,0,.32]);k.rod(M.table,.045,[s,.62,.2],[s,0,-.36]);k.box(M.table,.12,.05,.6,s,.66,0)}});blk(4.9,3.1,6,5.1);
 // gate leaves folded inwards
 k.at(-4.35,0,G-.75,1.15,()=>{for(const x of[-.85,0,.85])k.box(M.grey,.05,1.75,.05,x,.95,0);for(const y of[.1,1.82])k.box(M.grey,1.75,.05,.05,0,y,0);k.plane(M.mesh,1.7,1.7,0,.96,0);k.plane(P.openY,.44,1.05,.35,1.2,.035)});blk(-5.1,G-1.6,-3.8,G);
 k.box(M.neigh,.32,2,.32,-5.2,1,G-.05);k.at(-5.22,1.15,G+.13,.1,()=>k.plane(P.open,.85,1.5));
 k.at(4.6,0,G-1,0,()=>{for(const x of[-1.1,0,1.1])k.box(M.steel,.05,1.6,.05,x,.85,0);for(const y of[.1,1.62])k.box(M.steel,2.25,.05,.05,0,y,0);k.plane(M.mesh,2.2,1.5,0,.86,0)});
 k.at(3.75,0,G-1.45,Math.PI+.2,()=>{k.box(M.plastic,.42,.03,.42,0,.43,0);k.box(M.plastic,.42,.42,.03,0,.68,-.2);for(const a of[-1,1])for(const b of[-1,1])k.rod(M.plastic,.018,[a*.18,.43,b*.18],[a*.21,0,b*.22])});blk(3.2,G-1.8,6,G+.1);
 // fence with pencil bush behind
 k.box(M.oldwood,.17,1.75,.04,3.5,.9,G);k.box(M.oldwood,.17,1.8,.04,3.71,.92,G);for(let x=3.94;x<6;x+=.24)k.box(M.fence,.17,1.75,.035,x,.93,G);for(const y of[.35,1.3])k.box(M.white,2.5,.09,.04,4.75,y,G-.05);
 for(let i=0;i<130;i++){const x=rnd(4.4,5.9),z=G-.45,h=rnd(1.4,2.9),q=rnd(-.4,.4);k.rod(i%3?M.leafC:M.leafD,.012,[x,rnd(.3,1.2),z],[x+q,h,z+rnd(-.3,.3)])}
 // rolling light box
 k.at(2.35,0,G-.35,.12,()=>{k.box(M.wpot,1.25,1.15,.24,0,1.25,0);k.plane(P.white,1.2,1.08,0,1.25,.123);k.at(0,1.25,-.123,Math.PI,()=>k.plane(P.white,1.2,1.08));for(const s of[-.45,.45]){k.rod(M.blue,.02,[s,.7,0],[s,.12,0]);for(const b of[-1,1]){k.rod(M.blue,.018,[s,.4,0],[s,.08,b*.4]);k.cyl(M.dark,.05,.05,.03,s,.05,b*.4)}}});blk(1.65,G-.8,3.05,G+.1);
 return[k.build(),r.build()]}

function wheel(k,x,r,w,z=0){k.add(M.dark,new T.TorusGeometry(r-w/2,w/2,10,28).translate(x,r,z));k.add(M.grey,new T.CylinderGeometry(r*.55,r*.55,w*.7,20).rotateX(Math.PI/2).translate(x,r,z))}
function scooter(k){wheel(k,-.62,.25,.1);wheel(k,.62,.25,.1);
 k.extrude(M.cream2,[[-.95,.62],[-.9,.82,-.55,.8],[-.1,.74],[-.02,.36],[-.3,.3],[-.42,.52,-.62,.53],[-.82,.52,-.88,.46]],.24);
 k.extrude(M.cream2,[[-.1,.3],[.4,.3],[.4,.24],[-.1,.24]],.3);k.extrude(M.cream2,[[.36,.28],[.5,.95],[.6,.98],[.62,.6,.52,.28]],.3);
 k.ball(M.cream2,.24,.13,.1,.62,.46,0);k.ball(M.dark,.42,.07,.14,-.42,.82,0);k.rod(M.steel,.025,[.62,.25,0],[.5,.95,0]);k.ball(M.cream2,.12,.1,.13,.5,1.04,0);k.ball(M.tube,.03,.065,.065,.61,1.04,0);
 k.rod(M.dark,.018,[.45,1.08,-.34],[.45,1.08,.34]);for(const s of[-1,1]){k.rod(M.steel,.006,[.46,1.08,s*.2],[.44,1.27,s*.27]);k.ball(M.dark,.012,.045,.06,.44,1.29,s*.29)}k.ball(M.red,.03,.05,.09,-.94,.66,0);k.rod(M.steel,.05,[-.35,.25,-.17],[-.85,.33,-.17]);k.ball(M.dark,.15,.14,.13,.36,1.2,0);k.box(M.white,.01,.14,.2,-1,.46,0);k.rod(M.dark,.012,[-.1,.28,.12],[-.02,.02,.26])}

function buildStreet(){const k=new Kit();seed=23; // z=0 at the fence line
 k.box(M.road,110,.1,6.5,0,-.09,3.5);k.box(M.concrete,110,.12,1.6,0,-.05,7.5);k.box(M.grass,110,.08,100,0,-.2,-20);
 for(let i=0;i<60;i++)k.leaves(M.leafA,6,.22,.02,1.2,rnd(-16,10),0,6.75+rnd(.2));
 // neighbour's green gate and orange house
 for(const x of[-6,-9.6])k.box(M.neigh,.4,2.1,.4,x,1.05,-.1);k.box(M.ngate,3.2,.08,.06,-7.8,1.85,-.1);k.box(M.ngate,3.2,1.6,.03,-7.8,.95,-.1);for(let i=0;i<20;i++){k.box(M.ngate,.05,1.85,.06,-9.3+i*.158,1,-.08)}
 k.box(M.fence,7,3,5,-14,1.5,-4);k.box(M.sheet,8,.08,3.4,-13.6,3.1,-1.2);k.box(M.white,.1,1.5,.1,-10.2,.7,.2);k.cyl(M.fence,.05,.17,.65,-9.9,.33,.5);
 // right neighbour
 k.box(M.neigh,10,3,12,12,1.5,-9);k.box(M.blueroof,10.4,.1,13,12,3.1,-9);
 // across the road: pink shophouses
 k.at(-6.2,0,8.3,Math.PI,()=>{k.box(M.pink,11,6.6,5,0,3.3,-2.6);for(let i=0;i<3;i++){const x=-3.6+i*3.6;k.box(M.shutter,2.9,2.5,.08,x,1.35,-.08);k.box(M.dark,2,1.3,.06,x,4.8,-.08);k.box(M.alu,2.1,.06,.08,x,4.12,-.06);k.box(M.wpot,.75,.55,.3,x+.9,3.75,.35);k.cyl(M.dark,.2,.2,.02,x+.85,3.75,.51)}for(let i=0;i<4;i++)k.box(M.pinkw,.35,6.6,.3,-5.4+i*3.6,3.3,.02);k.box(M.pinkw,11,.15,1.1,0,3.35,.5);for(let i=0;i<44;i++)k.box(M.white,.03,.75,.03,-5.4+i*.25,3.8,1);k.box(M.white,11,.05,.05,0,4.2,1);k.at(0,3.05,.75,0,()=>k.box(M.awn,11,.05,1.3),.4);k.box(M.fence,11,.16,1.4,0,.05,.6)});
 // blue-roofed house
 k.at(6.4,0,8.4,Math.PI,()=>{k.box(M.white,12,3,6,0,1.5,-3.1);k.at(0,3.1,-1.2,0,()=>k.box(M.blueroof,12.6,.08,4.4),.28);k.at(-1,2.6,.6,0,()=>k.box(M.blueroof,9,.05,1.3),.3);k.box(M.dark,1.7,1.4,.05,1.2,1.4,.01);k.box(M.alu,2.4,2.3,.05,-2.2,1.2,.01);for(let i=0;i<12;i++)k.box(M.grey,.12,.3,.05,-4.8+i*.35,2.3,.02)});
 for(const x of[-.4,-18,17]){k.cyl(M.wpot,.12,.16,8.5,x,4.2,7.1,10);k.box(M.wpot,1.6,.1,.1,x,7.8,7.1)}for(let i=0;i<4;i++)k.rod(M.dark,.012,[-30,7.4+i*.16,7.1],[30,7.4+i*.16,7.1]);
 // the neighbourhood: tiled roofs, trees, open ground
 const house=(x,z,w,d,h,m,ry=0)=>k.at(x,0,z,ry,()=>{k.box(m,w,h,d,0,h/2,0);for(const s of[-1,1])k.at(0,h+w*.17,0,0,()=>k.box(M.tile,w*.6,.12,d+1.2,s*w*.285,-w*.045,0),0,-s*.36);for(const e of[-1,1]){const g=new T.Shape();g.moveTo(-w/2,0);g.lineTo(w/2,0);g.lineTo(0,w*.18);k.at(0,h,e*d/2,e>0?0:Math.PI,()=>{k.add(m,new T.ShapeGeometry(g));for(let i=-1;i<2;i++){k.box(M.white,1.25,1.35,.06,i*w*.3,-h*.42,.01);k.box(M.carglass,1.1,1.2,.08,i*w*.3,-h*.42,.02)}})}});
 house(19,-3,9,10,3.4,M.cream2);house(-23,-8,9,12,3.2,M.white,.05);house(-22,-26,10,11,5.6,M.pinkw);house(14,-33,10,12,3.4,M.neigh);house(-4,-55,11,10,3.4,M.cream2);house(9,-57,9,10,5.4,M.white);house(-19,-46,10,12,3.4,M.neigh);house(26,-22,10,12,5.6,M.cream2);house(23,-46,10,12,3.3,M.pinkw);house(-20,14,11,9,3.4,M.cream2);house(22,15,10,9,5.6,M.pinkw);house(2,23,11,9,3.4,M.neigh);house(-13,25,10,9,3.3,M.white);
 const tree=(x,z,s)=>{k.cyl(M.bark,.1*s,.17*s,2.6*s,x,1.3*s,z,9);k.bush(M.leafB,420,1.7*s,.36*s,x,3.5*s,z,.8);k.bush(M.leafA,200,1.75*s,.34*s,x,3.8*s,z,.8)};
 for(const[x,z,s]of[[-15.5,-15,1.2],[-16,-34,1.4],[15.5,-23,1.1],[9,-45,1.4],[-9,-45,1.3],[3,-46,1],[17,-14,.9],[-28,-17,1.3],[30,-10,1.2],[-14,15.5,1.1],[13.5,17,1],[-5,17.5,.9],[29,4.5,1.1],[-29,4,1]])tree(x,z,s);
 // parked red car
 k.at(2.3,0,5.9,0,()=>{const w=1.62;k.extrude(M.red,[[-2.3,.35],[-2.32,.75,-2.2,.92],[-1.7,1,-1.2,1],[.9,.96],[1.9,.86,2.25,.66],[2.36,.5,2.3,.3],[1.9,.24],[-1.9,.24]],w);k.extrude(M.carglass,[[-1.55,.98],[-.7,1.42,.05,1.42],[.55,1.38,1.15,.97]],w-.22);k.extrude(M.red,[[-1.0,1.32],[-.4,1.47,.05,1.46],[.4,1.44,.62,1.3],[0,1.4,-1,1.32]],w-.3);
  for(const x of[-1.4,1.42])for(const s of[-1,1]){k.add(M.dark,new T.CylinderGeometry(.34,.34,.22,28).rotateX(Math.PI/2).translate(x,.34,s*.76));k.add(M.grey,new T.CylinderGeometry(.22,.22,.24,10).rotateX(Math.PI/2).translate(x,.34,s*.76))}for(const s of[-1,1]){k.ball(M.tube,.1,.05,.18,2.22,.66,s*.6);k.ball(M.black,.1,.07,.05,.75,1.02,s*.92)}});
 return k.build()}
