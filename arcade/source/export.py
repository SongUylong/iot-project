import sys; sys.argv=['x']; src=open('arcade_print.py').read().split("# ================= beds and files")[0]; exec(src)
import base64
def enc(m):
    q=m.to_mesh(); V=np.array(q.vert_properties)[:,:3].astype('<f4'); F=np.array(q.tri_verts).astype('<u4'); return {'v':base64.b64encode(V.tobytes()).decode(),'f':base64.b64encode(F.tobytes()).decode()}
big=lambda *b:box(*b)
D={}
D['body']=[[enc(ASM['Cabinet']),'V']]; D['back']=[[enc(ASM['Back door']),'V']]
for k,n,s in(('sideL','Left side',-1),('sideR','Right side',1)):
    m=ASM[n]; x=50.02+PLATE; g=m^(big(-90,-x,-50,250,-90,90) if s<0 else big(x,90,-50,250,-90,90)); D[k]=[[enc(m-(big(-90,-x,-50,250,-90,90) if s<0 else big(x,90,-50,250,-90,90))),'V'],[enc(g),'G']]
D['glass']=[[enc(P['Front panel'][0].translate([0,0,.02])),'B']]; D['sign']=[[enc(ASM['Sign']),'B']]; D['cap']=[[enc(P['Knob'][0].translate([0,0,1.2])),'G']]
D['feet']=[[enc(U([rbox(14,14,5,1.5).rotate([90,0,0]).translate([x,0,z]) for x,z in FT])),'G']]
VOL={k:round(P[n][0].volume(),1) for k,n in{'body':'Cabinet','back':'Back door','sideL':'Left side','sideR':'Right side','glass':'Front panel','sign':'Sign','cap':'Knob','feet':'Feet'}.items()}
open('print_data.js','w').write('const PRINT='+json.dumps(D)+',PVOL='+json.dumps(VOL)+';\n'); print(VOL, round(sum(VOL.values())/1000*1.24,1),'g')
print({k:[round(v,1) for v in U([ASM[n] for n in ASM]).bounding_box()] for k in['all']})
