// The visitor seen in third person: a simple jointed figure. Origin at the feet, facing -z.
function makePlayer(o={}){
 const root=new T.Group(),m=(c,r=.7)=>std(c,{roughness:r}),skin=m('#c98f68',.6),tee=m(o.tee||'#1f8a80'),short=m(o.short||'#2c3550'),shoe=m('#f0eee8',.5),sole=m('#d9483b'),hair=m(o.hair||'#1d1512',.5),strap=m('#e0a63a'),ink=m('#17110f',.3);
 const add=(p,mat,g,x=0,y=0,z=0,s)=>{const o=new T.Mesh(g,mat);o.position.set(x,y,z);if(s)o.scale.set(...s);o.receiveShadow=true;p.add(o);return o},cap=(r,l)=>new T.CapsuleGeometry(r,l,6,16),ball=r=>new T.SphereGeometry(r,24,16),joint=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
 const hip=joint(root,0,.86,0);add(hip,short,cap(.135,.06),0,.02,0,[1.12,1,.85]);
 const chest=joint(hip,0,.08,0);add(chest,tee,cap(.155,.27),0,.24,0,[1.12,1,.78]);add(chest,skin,cap(.05,.06),0,.54,0);
 const head=joint(chest,0,.6,0);add(head,skin,ball(.115),0,.1,0,[.93,1.12,1]);add(head,hair,ball(.125),0,.13,.018,[.97,1.02,1]);add(head,hair,ball(.06),0,.2,-.075,[1.5,.6,.8]);add(head,skin,ball(.02),0,.085,-.115);
 for(const s of[-1,1]){add(head,skin,ball(.026),s*.11,.09,0,[.6,1.2,1]);add(head,ink,ball(.012),s*.04,.105,-.108)}
 if(o.long){add(head,hair,cap(.1,.13),0,.02,.05,[1.12,1,.55])}
 if(o.smile)add(head,ink,new T.TorusGeometry(.026,.004,6,14,2.2).rotateZ(-2.67),0,.062,-.111);
 // small backpack
 if(o.bag!==false){
 add(chest,strap,cap(.1,.14),0,.27,.17,[1.15,1,.62]);add(chest,m('#b9812a'),cap(.06,.04),0,.2,.235,[1.3,1,.4]);for(const s of[-1,1])add(chest,strap,new T.TorusGeometry(.14,.014,8,20,Math.PI).rotateY(Math.PI/2),s*.105,.3,-.0)}
 const legs=[],arms=[];for(const s of[-1,1]){
  const l=joint(hip,s*.085,-.02,0);add(l,short,cap(.08,.2),0,-.15,0);add(l,skin,cap(.056,.14),0,-.33,0);const k=joint(l,0,-.42,0);add(k,skin,cap(.05,.24),0,-.17,0);add(k,shoe,cap(.05,.12).rotateX(Math.PI/2),0,-.365,-.04,[1,.95,1]);add(k,sole,new T.BoxGeometry(.095,.025,.22),0,-.407,-.04);legs.push([l,k]);
  const a=joint(chest,s*.195,.42,0);a.rotation.z=s*.1;add(a,tee,cap(.056,.1),0,-.05,0);add(a,skin,cap(.041,.16),0,-.18,0);const e=joint(a,0,-.27,0);add(e,skin,cap(.036,.17),0,-.11,0);add(e,skin,ball(.043),0,-.24,0,[.8,1.2,.9]);arms.push([a,e])}
 const c=canvas(128,128,g=>{const q=g.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,128,128)});
 const sh=add(root,new T.MeshBasicMaterial({map:tex(c,false),transparent:true,depthWrite:false}),new T.PlaneGeometry(.95,.95).rotateX(-Math.PI/2),0,.022,0);sh.receiveShadow=false;
 // ph: step phase, w: how much of a walk (0 stands still)
 root.pose=(ph,w,run)=>{const A=.55+run*.25;legs.forEach(([l,k],i)=>{const s=Math.sin(ph+i*Math.PI);l.rotation.x=s*A*w;k.rotation.x=-Math.max(0,Math.cos(ph+i*Math.PI))*(.75+run*.5)*w});arms.forEach(([a,e],i)=>{a.rotation.x=-Math.sin(ph+i*Math.PI)*A*.8*w;e.rotation.x=(.18+(.3+run*.8)*w)});hip.position.y=.86-Math.abs(Math.sin(ph))*.03*w;chest.rotation.y=Math.sin(ph)*.09*w;chest.rotation.x=-(.03+.1*run)*w};
 root.pose(0,0,0);return root}
