# Helpers. Everything is written in the web page's axes (x right, y up, z to the viewer); P() turns that into Blender's.
import bpy,bmesh,math,random
from mathutils import Vector as Vec, Matrix, noise
from math import sin,cos,pi,tau
P=lambda x,y,z:Vec((x,-z,y))
COL=dict(table='#b9702f',brown='#6e3823',stoolleg='#4c3a2e',stooltop='#2f7d3f',skin='#c98f68',tee='#1f8a80',short='#2c3550',shoe='#f0eee8',sole='#d9483b',hair='#1d1512',strap='#e0a63a',bag='#b9812a',ink='#17110f',spark='#ffffff',blush='#dd8a6c',apron='#1f7a4a',lip='#a5553f',
 cream2='#f3eee0',dark='#26262a',grey='#8d9094',steel='#6f757d',red='#c01f2a',tube='#ffffff',white='#f8f8f5',black='#15140f',inox='#d5d7d9',iron='#2a2a2c',enamel='#eebf6a',clay='#a8593a',sauce='#4a1d10',frost='#e3e8e2',blue='#2f7fc8',bottle='#d5e6ee',basket='#b98146',lblue='#a9c3d6',alu='#dfe5ea',carglass='#15191f',redseat='#9c2430',bark='#6b5744',lime='#b9c93a',green='#1b8f47',yellow='#f2c21c',
 meat='#8a4a2a',bone='#efe2c8',fat='#e2b48a',skinc='#c07a3c',feet='#d08c44',yor='#ecd2c0',yorE='#b98a6a',mince='#a9705a',blood='#4a1a16',egg='#f6efe2',shal='#b5651d',herb='#3f9a35',jar='#dff0f0',var='#cfd3d6',tray='#7b4526',tea='#8a3a18',cyan='#7fc4bb')
GLASS={'frost','bottle','jar','carglassx'}
MET={'inox':.95,'alu':.9,'steel':.6,'iron':.5,'var':.3}
ROU={'inox':.25,'red':.2,'cream2':.25,'carglass':.08,'ink':.1,'enamel':.2,'table':.4,'meat':.3,'var':.25,'blood':.25}
def lin(h):
    f=lambda c:c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
    return[f(int(h[i:i+2],16)/255)for i in(1,3,5)]+[1]
def mat(n):
    m=bpy.data.materials.get(n)
    if m:return m
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF'];c=lin(COL[n]);b.inputs['Base Color'].default_value=c;m.diffuse_color=c
    b.inputs['Metallic'].default_value=MET.get(n,0);b.inputs['Roughness'].default_value=ROU.get(n,.55)
    if n in GLASS:b.inputs['Alpha'].default_value=.45
    return m
cur=[];MODELS={}
def begin(name):
    global cur;cur=[];MODELS[name]=cur
def put(me,m,smooth=40,bm=None):
    if bm:bm.to_mesh(me);bm.free()
    o=bpy.data.objects.new(m,me);bpy.context.scene.collection.objects.link(o);me.materials.clear();me.materials.append(mat(m));o['s']=smooth;cur.append(o);return o
def mesh(vs,fs,m,smooth=40):
    me=bpy.data.meshes.new(m);me.from_pydata([P(*v)for v in vs],[],fs);bm=bmesh.new();bm.from_mesh(me);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-6);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);return put(me,m,smooth,bm)
def apply(o):
    dg=bpy.context.evaluated_depsgraph_get();dg.update();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me;return o
def mod(o,t,**k):
    q=o.modifiers.new(t,t)
    for a,b in k.items():setattr(q,a,b)
    return o
def moved(o,x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1):
    C=Matrix(((1,0,0,0),(0,0,-1,0),(0,1,0,0),(0,0,0,1)));M=Matrix.Translation((x,y,z))@Matrix.Rotation(ry,4,'Y')@Matrix.Rotation(rx,4,'X')@Matrix.Rotation(rz,4,'Z')@(Matrix.Diagonal((*(s if isinstance(s,tuple)else(s,s,s)),1)));o.data.transform(C@M@C.inverted());return o
def box(m,w,h,d,x=0,y=0,z=0,b=.006,seg=2,taper=1,**r):
    X,Y,Z=w/2,h/2,d/2;t=taper
    o=mesh([(-X*t,-Y,-Z*t),(X*t,-Y,-Z*t),(X*t,-Y,Z*t),(-X*t,-Y,Z*t),(-X,Y,-Z),(X,Y,-Z),(X,Y,Z),(-X,Y,Z)],[(0,1,2,3),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],m)
    if b:mod(o,'BEVEL',width=b,segments=seg,limit_method='NONE',harden_normals=True);apply(o)
    return moved(o,x,y,z,**r)
def lathe(m,pts,n=24,x=0,y=0,z=0,smooth=40,**r):
    vs=[];fs=[]
    for i in range(n):
        a=i*tau/n;vs+=[(max(p[0],0)*cos(a),p[1],max(p[0],0)*sin(a))for p in pts]
    k=len(pts)
    for i in range(n):
        for j in range(k-1):
            a,b=i*k+j,((i+1)%n)*k+j;f=[a,a+1,b+1,b]
            if pts[j][0]<=1e-6:f=[a,a+1,b+1]
            elif pts[j+1][0]<=1e-6:f=[a,a+1,b]
            fs.append(f)
    return moved(mesh(vs,fs,m,smooth),x,y,z,**r)
def spline(pts,n):
    p=[Vec(q)for q in pts];p=[p[0]*2-p[1]]+p+[p[-1]*2-p[-2]];o=[];S=len(p)-3
    for i in range(n+1):
        t=i/n*S;k=min(int(t),S-1);t-=k;a,b,c,d=p[k:k+4];o.append(.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return o
def tube(m,pts,r,n=8,seg=0,closed=False,smooth=60):
    q=spline(pts,seg)if seg else[Vec(v)for v in pts];R=r if callable(r)else(lambda t:r);vs=[];fs=[];N=len(q);up=None
    for i,p in enumerate(q):
        d=((q[(i+1)%N]-q[i-1])if closed else(q[min(i+1,N-1)]-q[max(i-1,0)])).normalized()
        if up is None:up=d.cross(Vec((0,1,0))if abs(d.y)<.9 else Vec((1,0,0))).normalized()
        up=(up-d*up.dot(d)).normalized();v=d.cross(up);k=R(i/max(1,N-1))
        for j in range(n):a=j*tau/n;vs.append(tuple(p+up*cos(a)*k+v*sin(a)*k))
    for i in range(N if closed else N-1):
        for j in range(n):a,b=i*n+j,i*n+(j+1)%n;c=(i+1)%N*n;fs.append((a,b,c+(j+1)%n,c+j))
    if not closed:fs+=[tuple(range(n)),tuple(range((N-1)*n,N*n))]
    return mesh(vs,fs,m,smooth)
def ring(m,R,r,x=0,y=0,z=0,n=28,k=8,**a):return moved(tube(m,[(R*cos(i*tau/n),0,R*sin(i*tau/n))for i in range(n)],r,k,closed=True),x,y,z,**a)
# loft: sections across an axis. Each is (pos, a0, b0, ra, rb[, power]); axis x: a=y b=z; axis y: a=x b=z; axis z: a=x b=y
def loft(m,ax,secs,n=20,seg=0,smooth=50,cap=True):
    S=[tuple(s)+((2.4,)if len(s)==5 else())for s in secs]
    if seg:
        A=spline([s[:3]for s in S],seg);B=spline([s[3:]for s in S],seg);S=[(*a,max(b[0],.0005),max(b[1],.0005),b[2])for a,b in zip(A,B)]
    vs=[];fs=[]
    for p,a0,b0,ra,rb,e in S:
        for j in range(n):
            t=j*tau/n;c,s=cos(t),sin(t);u=a0+ra*math.copysign(abs(c)**(2/e),c);v=b0+rb*math.copysign(abs(s)**(2/e),s);vs.append({'x':(p,u,v),'y':(u,p,v),'z':(u,v,p)}[ax])
    N=len(S)
    for i in range(N-1):
        for j in range(n):fs.append((i*n+j,i*n+(j+1)%n,(i+1)*n+(j+1)%n,(i+1)*n+j))
    if cap:fs+=[tuple(range(n)),tuple(range((N-1)*n,N*n))]
    return mesh(vs,fs,m,smooth)
def ball(m,ax,ay,az,x=0,y=0,z=0,n=16,**a):
    me=bpy.data.meshes.new(m);bm=bmesh.new();bmesh.ops.create_uvsphere(bm,u_segments=n,v_segments=max(6,n*2//3),radius=1);o=put(me,m,80,bm);return moved(o,x,y,z,s=(ax,ay,az),**a)
def take(fn):
    global cur;old=cur;cur=[];fn();r=cur;cur=old;return r
def join(obs,m):
    bm=bmesh.new()
    for o in obs:bm.from_mesh(o.data);bpy.data.objects.remove(o)
    return put(bpy.data.meshes.new(m),m,60,bm)
# clay: melt overlapping lumps into one skin, smooth it, then lighten to about `tris` triangles
def clay(m,fn,vox,smooth=6,tris=600,rough=0,f=60):
    o=join(take(fn),m);mod(o,'REMESH',mode='VOXEL',voxel_size=vox);mod(o,'SMOOTH',factor=.5,iterations=smooth);apply(o)
    if rough:
        for v in o.data.vertices:v.co+=v.normal*rough*noise.noise(v.co*f)
    o.data.calc_loop_triangles();c=len(o.data.loop_triangles)
    if c>tris:mod(o,'DECIMATE',ratio=tris/c);apply(o)
    o['s']=75;return o
def cut(o,cutter,op='DIFFERENCE'):
    mod(o,'BOOLEAN',object=cutter,operation=op,solver='EXACT');apply(o);cur.remove(cutter)if cutter in cur else 0;bpy.data.objects.remove(cutter);return o
def strip(m,pts,widths,fold=0,seg=8,thick=0,up=(0,1,0)):  # leaf or blade along a path
    q=spline(pts,seg);vs=[];fs=[];N=len(q);W=[widths[min(int(i/seg*(len(widths)-1)),len(widths)-2)]*(1-(i/seg*(len(widths)-1)-min(int(i/seg*(len(widths)-1)),len(widths)-2)))+widths[min(int(i/seg*(len(widths)-1)),len(widths)-2)+1]*(i/seg*(len(widths)-1)-min(int(i/seg*(len(widths)-1)),len(widths)-2))for i in range(N)]
    for i,p in enumerate(q):
        d=(q[min(i+1,N-1)]-q[max(i-1,0)]).normalized();s=d.cross(Vec(up)).normalized();u=s.cross(d);w=W[i]/2
        vs+=[tuple(p-s*w+u*fold*w),tuple(p),tuple(p+s*w+u*fold*w)]
    for i in range(N-1):
        for j in(0,1):a=i*3+j;fs.append((a,a+1,a+4,a+3))
    o=mesh(vs,fs,m,80)
    if thick:mod(o,'SOLIDIFY',thickness=thick,offset=0);apply(o)
    return o
