// Puts the models made in Blender (models.js) into the page. k.model(name,x,y,z,{s,ry,rx,rz,m}) adds one to a Kit.
// s: size, a number or [x,y,z]. m: swap materials, for example {var:M.clay}.
const PART={},SHADE=new Map();
const unpack=(s,A)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<u.length;i++)u[i]=b.charCodeAt(i);return new A(u.buffer)};
// parts of a model, one per material, each as separate triangles; made once and kept
function parts(name){if(PART[name])return PART[name];const[k,L]=MODEL[name];
 return PART[name]=L.map(([mat,a,b,c,d,run])=>{const p=unpack(a,Int16Array),n=unpack(b,Int8Array),o=unpack(c,Uint8Array),ix=unpack(d,o.length<65536?Uint16Array:Uint32Array),N=ix.length,P=new Float32Array(N*3),Q=new Float32Array(N*3),C=new Float32Array(N*3),U=new Float32Array(N*2);
  let r=0,left=run[0];for(let i=0;i<N;i++){const j=ix[i];for(let q=0;q<3;q++){P[i*3+q]=p[j*3+q]/32767*k;Q[i*3+q]=n[j*3+q]/127;C[i*3+q]=.3+.7*o[j]/255}}
  for(let i=0;i<N;i+=3){while(left<=0){r+=2;left=run[r]}left-=3;const s=[0,1,2].map(q=>Math.abs(Q[i*3+q]+Q[i*3+3+q]+Q[i*3+6+q])),t=s.indexOf(Math.max(...s)),ax=run[r+1],u=ax===t?(t+1)%3:ax,v=3-t-u;for(let q=0;q<3;q++){U[(i+q)*2]=P[(i+q)*3+u];U[(i+q)*2+1]=P[(i+q)*3+v]}}
  return{mat,P,Q,C,U,N}})}
// the same material, darkened where the model has a soft contact shadow
const shaded=m=>{if(m===M.inox||m===M.tube||m.transparent)return m;if(!SHADE.has(m)){const q=m.clone();q.tile=m.tile;q.vertexColors=true;SHADE.set(m,q)}return SHADE.get(m)};
Kit.prototype.model=function(name,x=0,y=0,z=0,o={}){const s=o.s||1,S=typeof s==='number'?[s,s,s]:s,mx=new T.Matrix4().makeRotationFromEuler(new T.Euler(o.rx||0,o.ry||0,o.rz||0,'YXZ')).setPosition(x,y,z).scale(new T.Vector3(...S)).premultiply(this.st.at(-1));
 for(const p of parts(name)){const m=(o.m&&o.m[p.mat])||IM[p.mat]||M[p.mat]||M.wpot,q=shaded(m),g=new T.BufferGeometry(),t=1/(m.tile||.06),u=new Float32Array(p.U.length);for(let i=0;i<u.length;i++)u[i]=p.U[i]*t;
  g.setAttribute('position',new T.BufferAttribute(p.P.slice(),3));g.setAttribute('normal',new T.BufferAttribute(p.Q.slice(),3));g.setAttribute('uv',new T.BufferAttribute(u,2));if(q.vertexColors)g.setAttribute('color',new T.BufferAttribute(p.C.slice(),3));
  g.applyMatrix4(mx);if(!this.bins.has(q))this.bins.set(q,[]);this.bins.get(q).push(g)}};
// for the jointed people: [material name, geometry] of each part, shared by everyone
const SHAPE={};const shapes=name=>SHAPE[name]||(SHAPE[name]=parts(name).map(p=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p.P,3));g.setAttribute('normal',new T.BufferAttribute(p.Q,3));g.setAttribute('color',new T.BufferAttribute(p.C,3));return[p.mat,g]}));
