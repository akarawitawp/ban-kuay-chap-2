// The visitor seen in third person: a simple jointed figure. Origin at the feet, facing -z.
function makePlayer(o={}){
 const root=new T.Group(),m=(c,r=.7)=>{const q=std(c,{roughness:r,vertexColors:true});q.color.multiplyScalar(.7);return q},sk=m('#cf967a',.55);sk.color.multiplyScalar(1.25);
 const mat={skin:sk,tee:m(o.tee||'#1f8a80',.85),short:m(o.short||'#2c3550',.85),shoe:m('#f0eee8',.5),sole:m('#d9483b'),hair:m(o.hair||'#1d1512',.42),strap:m('#e0a63a'),bag:m('#b9812a'),ink:m('#17110f',.12),spark:std('#fff',{roughness:.3,vertexColors:true}),lip:m('#a5553f',.5),apron:m(o.apron||'#1b8f47',.85),redseat:m('#b3202a',.6)};mat.spark.emissive=new T.Color('#fff');mat.spark.emissiveIntensity=.12;
 const joint=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g},put=(p,name,flip)=>{for(const[k,g]of shapes(name)){const q=new T.Mesh(g,mat[k]);q.receiveShadow=true;p.add(q);if(flip)q.scale.x=-1}};
 const hip=joint(root,0,.86,0),chest=joint(hip,0,.08,0),head=joint(chest,0,.54,0);put(hip,'p_hip');put(chest,'p_chest');put(head,'p_head');put(head,o.apron?'p_hairbun':o.long?'p_hairlong':'p_hair');
 if(o.bag!==false)put(chest,'p_bag');if(o.apron){put(chest,'p_apron');put(hip,'p_skirt')}
 const legs=[],arms=[];for(const s of[-1,1]){const l=joint(hip,s*.082,-.02,0),k=joint(l,0,-.42,0);put(l,'p_thigh');put(k,'p_shin');legs.push([l,k]);
  const a=joint(chest,s*.188,.37,0),e=joint(a,0,-.27,0);a.rotation.z=s*.1;put(a,'p_arm');put(e,'p_fore',s<0);arms.push([a,e])}
 const c=canvas(128,128,g=>{const q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
 const sh=new T.Mesh(new T.PlaneGeometry(.95,.95).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:tex(c,false),transparent:true,depthWrite:false}));sh.position.y=.022;root.add(sh);
 // ph: step phase, w: how much of a walk (0 stands still)
 root.pose=(ph,w,run)=>{const A=.55+run*.25;legs.forEach(([l,k],i)=>{const s=Math.sin(ph+i*Math.PI);l.rotation.x=s*A*w;k.rotation.x=-Math.max(0,Math.cos(ph+i*Math.PI))*(.75+run*.5)*w});arms.forEach(([a,e],i)=>{a.rotation.x=-Math.sin(ph+i*Math.PI)*A*.8*w;e.rotation.x=(.18+(.3+run*.8)*w)});hip.position.y=.86-Math.abs(Math.sin(ph))*.03*w;chest.rotation.y=Math.sin(ph)*.09*w;chest.rotation.x=-(.03+.1*run)*w};
 root.sit=()=>{root.pose(0,0,0);hip.position.y=.585;chest.rotation.x=-.06;legs.forEach(([l,k])=>{l.rotation.x=1.5;k.rotation.x=-1.5});arms.forEach(([a,e])=>{a.rotation.x=.62;e.rotation.x=.95})};
 const pose0=root.pose;root.hold=false;root.pose=(...q)=>{pose0(...q);if(root.hold)arms.forEach(([a,e],i)=>{a.rotation.x=.62;e.rotation.x=.98;a.rotation.z=(i?-1:1)*-.06});else arms.forEach(([a],i)=>a.rotation.z=(i?1:-1)*.1)};
 root.stir=t=>{root.pose(0,0,0);arms.forEach(([a,e],i)=>{a.rotation.x=.75+Math.sin(t+i*2)*.22;e.rotation.x=.8+Math.cos(t+i)*.2})};
 root.pose(0,0,0);return root}
