# pip install bpy, then: python build.py   writes ../models.js (used by the page), ban-kuay-chap.blend and .glb
import sys,os,json,base64,array,time;HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import bpy;bpy.ops.wm.read_factory_settings(use_empty=True)
from lib import *;import lib,models,models2
COL.update(bowl='#fbfaf5',weed='#22402a')
t0=time.time()
for f in(models.furniture,models.kitchenware,models.basket,models.fan,models2.people,models2.scooter,models2.car,models2.food):f();print(f.__name__,round(time.time()-t0,1))
S=bpy.context.scene;S.render.engine='CYCLES';S.cycles.samples=24;S.cycles.device='CPU';S.world=bpy.data.worlds.new('w');S.world.light_settings.distance=.35
out={};tot=0;vl=bpy.context.view_layer
allo=[o for m in MODELS.values()for o in m]
for o in allo:o.hide_render=True;o.hide_set(True)
for name,obs in MODELS.items():
    # tidy, set shading, bake soft contact shadow (AO) into the vertices
    for o in obs:
        me=o.data;me.validate();me.shade_smooth();me.set_sharp_from_angle(angle=math.radians(o['s']));o.hide_render=o.name.split('.')[0]in GLASS or o.name.split('.')[0]=='jar';o.hide_set(False);me.color_attributes.new('ao','FLOAT_COLOR','POINT')
    big=max(max(o.dimensions)for o in obs);S.world.light_settings.distance=min(.4,big*.5)
    par=[]
    for o in obs:
        me=o.data
        if o.hide_render:
            me.color_attributes['ao'].data.foreach_set('color',[1.]*4*len(me.vertices))
        else:
            bpy.ops.object.select_all(action='DESELECT');o.select_set(True);vl.objects.active=o;me.color_attributes.active_color=me.color_attributes['ao'];bpy.ops.object.bake(type='AO',target='VERTEX_COLORS')
        ax=max(range(3),key=lambda i:o.dimensions[i]);ax=(0,2,1)[ax];me=o.data;me.calc_loop_triangles();ao=me.color_attributes['ao'].data;cn=me.corner_normals;V={};pos=[];nor=[];col=[];ix=[]
        for t in me.loop_triangles:
            for l in t.loops:
                vi=me.loops[l].vertex_index;n=cn[l].vector;k=(vi,round(n.x,2),round(n.y,2),round(n.z,2))
                if k not in V:
                    V[k]=len(col);c=me.vertices[vi].co;pos+=[c.x,c.z,-c.y];nor+=[n.x,n.z,-n.y];col.append(max(0,min(1,ao[vi].color[0])))
                ix.append(V[k])
        m=o.data.materials[0].name;q=next((p for p in par if p[0]==m),None)
        if not q:par.append([m,pos,nor,col,ix,[len(ix),ax]])
        else:b=len(q[3]);q[1]+=pos;q[2]+=nor;q[3]+=col;q[4]+=[i+b for i in ix];q[5]+=[len(ix),ax]
    for o in obs:o.hide_render=True;o.hide_set(True)
    s=max(abs(v)for p in par for v in p[1]);L=[];n=0
    for m,pos,nor,col,ix,run in par:
        n+=len(ix)//3;e=lambda a:base64.b64encode(a.tobytes()).decode()
        L.append([m,e(array.array('h',[round(v/s*32767)for v in pos])),e(array.array('b',[max(-127,min(127,round(v*127)))for v in nor])),e(array.array('B',[round(v*255)for v in col])),e(array.array('H'if len(col)<65536 else'I',ix)),run])
    tot+=n;out[name]=[round(s,6),L];print(name,n,'tris',len(par),'mats')
print('total',tot,round(time.time()-t0,1))
open(os.path.join(HERE,'..','models.js'),'w').write('// Built by Blender from blender/build.py. name: [scale, [material, positions, normals, contact shadow, triangles, runs of (count, long axis)]...]\nconst MODEL='+json.dumps(out,separators=(',',':'))+';\n')
# lay everything out on a floor so the .blend is easy to open and edit
x=0;row=0;z=0;rowd=0
for o in allo:o.name='part_'+o.name
for name,obs in MODELS.items():
    e=bpy.data.objects.new(name,None);S.collection.objects.link(e);bb=[v.co for o in obs for v in o.data.vertices];lo=Vec((min(v.x for v in bb),min(v.y for v in bb),min(v.z for v in bb)));hi=Vec((max(v.x for v in bb),max(v.y for v in bb),max(v.z for v in bb)))
    k=1 if max(hi-lo)>.45 else .35/max(hi-lo);k=k if name not in('pot','lid','plantpot')else .16
    w=(hi.x-lo.x)*k
    if x+w>7:x=0;z+=rowd+.25;rowd=0
    e.location=(x-lo.x*k,z-lo.y*k,-lo.z*k);e.scale=(k,k,k);x+=w+.2;rowd=max(rowd,(hi.y-lo.y)*k)
    for o in obs:o.parent=e;o.hide_render=False;o.hide_set(False);o.name=name+'_'+o.data.materials[0].name
S.world.light_settings.distance=1;bpy.ops.wm.save_as_mainfile(filepath=os.path.join(HERE,'ban-kuay-chap.blend'),compress=True)
bpy.ops.export_scene.gltf(filepath=os.path.join(HERE,'ban-kuay-chap.glb'),export_apply=True)
