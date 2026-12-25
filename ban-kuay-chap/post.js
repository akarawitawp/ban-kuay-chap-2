// Finishing passes: contact shadows (screen-space occlusion), a soft glow and the final grade.
function makePost(R){
 if(!R.capabilities.isWebGL2)return null;
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),qs=new T.Scene(),qc=new T.Camera();quad.frustumCulled=false;qs.add(quad);
 const vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
 const mat=(fs,un)=>new T.ShaderMaterial({vertexShader:vs,fragmentShader:fs,uniforms:un,depthTest:false,depthWrite:false});
 const U=v=>({value:v}),rt=(o={})=>new T.WebGLRenderTarget(4,4,{depthBuffer:false,...o});
 const main=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});main.depthTexture=new T.DepthTexture(4,4,T.UnsignedIntType);
 const ao=rt(),b1=rt({type:T.HalfFloatType}),b2=rt({type:T.HalfFloatType}),d1=rt({type:T.HalfFloatType}),d2=rt({type:T.HalfFloatType});
 const Z='uniform sampler2D d;uniform vec2 tn;uniform vec2 nf;float Z(vec2 q){float s=texture2D(d,q).r;return nf.x*nf.y/(nf.y-s*(nf.y-nf.x));}vec3 P(vec2 q){float z=Z(q);return vec3((q*2.-1.)*tn*z,-z);}';
 const cu={d:U(main.depthTexture),tn:U(new T.Vector2()),nf:U(new T.Vector2())};
 const aoM=mat('varying vec2 u;uniform vec2 px;'+Z+`
 void main(){vec3 p=P(u);if(-p.z>120.){gl_FragColor=vec4(1.);return;}
  vec3 r=P(u+vec2(px.x,0.))-p,l=p-P(u-vec2(px.x,0.)),t=P(u+vec2(0.,px.y))-p,b=p-P(u-vec2(0.,px.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(t.z)<abs(b.z)?t:b));
  float R=.75,s=0.,a=6.2832*fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));float k=min(R/(-p.z*2.*tn.y),.22);
  for(int i=0;i<18;i++){float f=(float(i)+.5)/18.;a+=2.39996;vec2 q=u+vec2(cos(a)*tn.y/tn.x,sin(a))*k*f*f+0.;vec3 v=P(q)-p;float vv=dot(v,v),w=max(0.,1.-vv/(R*R));s+=max(0.,dot(v,n)-.006+p.z*.0022)/(sqrt(vv)+.012)*w;}
  gl_FragColor=vec4(vec3(clamp(1.-s/18.*2.3,0.,1.)),1.);}`,{...cu,px:U(new T.Vector2())});
 const brM=mat('varying vec2 u;uniform sampler2D c;void main(){vec3 v=min(texture2D(c,u).rgb,vec3(6.));float l=max(v.r,max(v.g,v.b));gl_FragColor=vec4(v*smoothstep(.95,2.2,l),1.);}',{c:U(main.texture)});
 const blM=mat('varying vec2 u;uniform sampler2D c;uniform vec2 s;void main(){vec3 v=vec3(0.);float w=0.;for(int i=-7;i<=7;i++){float g=exp(-float(i*i)/18.);v+=texture2D(c,u+s*float(i)).rgb*g;w+=g;}gl_FragColor=vec4(v/w,1.);}',{c:U(null),s:U(new T.Vector2())});
 const out=mat('varying vec2 u;uniform sampler2D c,o,g;uniform vec2 px;uniform sampler2D f;uniform vec2 fo;uniform float on,gl;'+Z+`
 void main(){float z=Z(u),s=0.,w=0.;
  if(on>.5){for(int x=-2;x<=2;x++)for(int y=-2;y<=2;y++){vec2 q=u+vec2(float(x),float(y))*px;float k=exp(-abs(Z(q)-z)*30./(1.+z*.4));s+=texture2D(o,q).r*k;w+=k;}s/=max(w,.001);}else s=1.;
  vec3 v=texture2D(c,u).rgb;float cz=fo.y>0.?smoothstep(0.,1.,(z-fo.x)/fo.y):0.;v=mix(v,texture2D(f,u).rgb,cz*.92);v*=mix(vec3(s*s*.35+s*.65),vec3(1.),smoothstep(35.,90.,z))*vec3(1.);v+=texture2D(g,u).rgb*gl;
  gl_FragColor=vec4(v,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
  vec3 e=gl_FragColor.rgb;float l=dot(e,vec3(.3,.59,.11));e=mix(vec3(l),e,1.1);e=mix(e,e*e*(3.-2.*e),.1);e*=mix(vec3(.985,.995,1.03),vec3(1.02,1.005,.97),l);
  vec2 k=u-.5;e*=1.-dot(k,k)*.22;gl_FragColor.rgb=e;}`,{...cu,c:U(main.texture),o:U(ao.texture),g:U(b1.texture),px:U(new T.Vector2()),on:U(1),gl:U(.12),f:U(d1.texture),fo:U(new T.Vector2())});
 const pass=(m,t)=>{quad.material=m;R.setRenderTarget(t);R.render(qs,qc)};
 return{quality:2,glow:.12,focus:[0,0],
  size(w,h){main.setSize(w,h);const a=Math.ceil(w/2),b=Math.ceil(h/2);ao.setSize(a,b);b1.setSize(a>>1,b>>1);b2.setSize(a>>1,b>>1);d1.setSize(a>>1,b>>1);d2.setSize(a>>1,b>>1);aoM.uniforms.px.value.set(1/w,1/h);out.uniforms.px.value.set(1/a,1/b);this.s=[1/(a>>1),1/(b>>1)]},
  render(S,cam){const t=Math.tan(cam.fov*Math.PI/360);cu.tn.value.set(t*cam.aspect,t);cu.nf.value.set(cam.near,cam.far);out.uniforms.on.value=this.quality>0?1:0;out.uniforms.gl.value=this.glow;
   R.setRenderTarget(main);R.render(S,cam);const sm=R.shadowMap.needsUpdate;if(this.quality>0)pass(aoM,ao);pass(brM,b1);blM.uniforms.c.value=b1.texture;blM.uniforms.s.value.set(this.s[0]*1.4,0);pass(blM,b2);blM.uniforms.c.value=b2.texture;blM.uniforms.s.value.set(0,this.s[1]*1.4);pass(blM,b1);const F0=this.quality>0?this.focus:[0,0];out.uniforms.fo.value.set(...F0);if(F0[1]){blM.uniforms.c.value=main.texture;blM.uniforms.s.value.set(this.s[0]*.62,0);pass(blM,d2);blM.uniforms.c.value=d2.texture;blM.uniforms.s.value.set(0,this.s[1]*.62);pass(blM,d1)}pass(out,null)}}}
