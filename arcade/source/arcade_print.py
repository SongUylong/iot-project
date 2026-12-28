"""Lumen Arcade, printable pieces. Sizes in mm. Assembled frame: X right, Y up, Z to the front."""
import math, sys, json, zipfile, numpy as np
from manifold3d import Manifold as M, CrossSection as C, JoinType
W, WALL, PLATE = 100.0, 2.0, 2.4        # walls = 5 lines of a 0.4 nozzle, flat plates = 12 layers of 0.2
# side outline (z, y). The back is open at z=-34; the door closes it.
PF = [(-34,0),(34,0),(34,44),(48,50),(48,63.4),(20,72),(4,126),(24,130),(24,152),(-34,152)]
PD = [(-34-PLATE,0)]+PF[1:-1]+[(-34-PLATE,152)]                      # outline including the 3 mm door
SA, DA = -math.degrees(math.atan2(16,54)), -(90-math.degrees(math.atan2(8.6,28)))
# --- screen, from the maker's drawing MSP2807_Size.pdf, turned to landscape with its pins on the left.
#     x is measured from the middle of the picture (active area).
PCB=(-47.9,38.1); LCD=(-37.5,31.7); AA=(57.6,43.2); HOLES=[(35.1,22),(35.1,-22),(-40.98,22),(-40.98,-22)]; LCD_T,PCB_T=4.0,1.6

def off(p,t):                                            # inset a polygon by t (negative = outset)
    n=len(p); A=sum(p[i][0]*p[(i+1)%n][1]-p[(i+1)%n][0]*p[i][1] for i in range(n)); s=1 if A>0 else -1; L=[]
    for i in range(n):
        a,b=p[i],p[(i+1)%n]; dx,dy=b[0]-a[0],b[1]-a[1]; l=math.hypot(dx,dy); L.append((a[0]-dy/l*s*t,a[1]+dx/l*s*t,dx,dy))
    o=[]
    for i in range(n):
        a,b=L[i-1],L[i]; k=a[2]*b[3]-a[3]*b[2]; u=((b[0]-a[0])*b[3]-(b[1]-a[1])*b[2])/k; o.append((a[0]+a[2]*u,a[1]+a[3]*u))
    return o
def cs(p): 
    A=sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p))); return C([np.array(p if A>0 else p[::-1],float)])
def side(c,x0,x1): return M.extrude(c,x1-x0).transform(np.array([[0,0,-1,x1],[0,1,0,0],[1,0,0,0]],float))   # (z,y) outline along X
def box(x0,x1,y0,y1,z0,z1): return M.cube([x1-x0,y1-y0,z1-z0]).translate([x0,y0,z0])
def cyl(r,h,r2=None,n=56): return M.cylinder(h,r,r if r2 is None else r2,n)
def rr(w,h,r): return C.square([w-2*r,h-2*r],True).offset(r,JoinType.Round,2.0,40)
def rbox(w,h,d,r): return M.extrude(rr(w,h,r),d)
def U(a): 
    r=M()
    for m in a: r=r+m
    return r
slope=lambda m:m.rotate([SA,0,0]).translate([0,99,12])   # local z = out of the screen
deck =lambda m:m.rotate([DA,0,0]).translate([0,67.7,34]) # local z = up out of the control deck
P={}
# ---------------- 1 cabinet ----------------
b=side(cs(PF),-50,50)-side(cs([(-60,WALL)]+[q for q in off(PF,WALL)[1:-1]]+[(-60,152-WALL)]),-60,60)
def block(sx,z0,z1,y0,y1,cz,cy):                         # corner block with a 45 degree start, so it prints without support
    a=box(40,50,y0,y1,z0,z1); c=box(29,29.2,min(cy,cy+.2) if cy<76 else cy-.2,cy+.2 if cy<76 else cy,cz-.1,cz+.1)
    h=M.batch_hull([a,c]); return h if sx>0 else h.mirror([1,0,0])
PINS=[(-23,8),(-23,144),(27,7.4),(17,144.6)]; SCREW=[(43.4,8),(-43.4,8),(43.4,144),(-43.4,144)]
for s in(1,-1):
    b+=block(s,-34,-18,1,14,-26,1.5)+block(s,-34,-18,138,151,-26,150.5)+block(s,22,33,1,13,28,1.5)+block(s,12,23,139,151,18,150.5)
    for z,y in PINS: b-=cyl(1.65,6).rotate([0,90,0]).translate([44.2 if s>0 else -50.2,y,z])
for x,y in SCREW: b-=cyl(1.85,7).translate([x,y,-34.1])
b-=slope(box(LCD[0]-.4,LCD[1]+.4,-25.5,25.5,-8,4)); b-=U([slope(cyl(1.7,12).translate([x,y,-8])) for x,y in HOLES])
b-=box(-39,39,132.8,149.2,18,30)                         # sign
b+=(box(-37.2,37.2,8.6,43.4,28.4,32.6)-box(-35.4,35.4,10.4,41.6,20,31.99))-box(-34,34,12,40,20,31.99)  # speaker frame
g=[box(x*4.6-1.5,x*4.6+1.5,26+y*4.6-1.5,26+y*4.6+1.5,20,40) for x in range(-7,8) for y in range(-2,3) if (x+y)%2==0]; b-=U(g)      # sound holes, cut after the frame
b-=U([deck(cyl(r,14).translate([x,y,-10])) for x,y,r in((-28,0,3.65),(8,2,6.1),(30,2,6.1))])
b-=cyl(1.0,12).rotate([90,0,0]).translate([0,156,-12]); b+=(cyl(9,3.2)-cyl(7.25,8).translate([0,0,-1])).rotate([90,0,0]).translate([0,152-WALL+.3,-12])
P['Cabinet']=(b,'Violet',lambda m:m.rotate([0,-90,0]))
# ---------------- 2 back door ----------------
d=box(-49.8,49.8,.2,151.8,-34-PLATE,-34)
for x,y in SCREW: d-=cyl(1.7,9).translate([x,y,-40])+cyl(3.3,1.61,1.7).translate([x,y,-34.01-PLATE])
d-=rbox(13,7.8,10,2).translate([25,14,-40])+box(-23,-17,12.4,15.6,-40,-30); d-=box(-25.4,-14.6,11.6,16.4,-35.2,-30)
d-=U([box(i*6-1.5,i*6+1.5,y-1.5,y+1.5,-40,-30) for i in range(-5,6) for y in(108,114,120)])
bd=box(-35.3,35.3,38.7,89.3,-28,-20)                     # 70 x 50 solder board, sits 6 mm above the door
for sx in(1,-1):
    for y0,y1 in((36.5,46),(82,91.5)): d+=box(*sorted((sx*27.5,sx*37.5)),y0,y1,-34.2,-25)-bd
P['Back door']=(d,'Violet',lambda m:m)
# ---------------- 3, 4 sides ----------------
OWL=['g....g','gggggg','g.gg.g','gggggg','gggggg','gggggg','.g..g.']; STAR=['.g.','ggg','.g.']
def spr(rows,u,cx,cy,h): return U([M.cube([u,u,h]).translate([cx+(i-len(r)/2)*u,cy+(len(rows)/2-j-1)*u,0]) for j,r in enumerate(rows) for i,c in enumerate(r) if c=='g'])
O=off(PD,-3)
def plate(sg):                                           # flat, picture up; (u,v)=(z,y), mirrored for the other side
    f=lambda p:[(sg*z,y) for z,y in p]
    m=M.extrude(cs(f(O)),PLATE)+M.extrude(cs(f(O))-cs(f(off(PD,-.6))),PLATE+.8)+(spr(OWL,5,sg*-12,99,.9)+spr(STAR,3,sg*-26,134,.9)+spr(STAR,3,sg*8,62,.9)).translate([0,0,PLATE-.1])
    for z,y in PINS: m-=cyl(1.65,1.7).translate([sg*z,y,-.1])
    return m
P['Left side']=(plate(1),'Violet, gold on top',lambda m:m); P['Right side']=(plate(-1),'Violet, gold on top',lambda m:m)
# ---------------- 5 front panel (local: x right, y up, z out of the screen; the cabinet wall is z=0) ----------------
T=4.0; pk=LCD_T-WALL+.2                                  # the glass stands 1.6 mm out of the wall
f=rbox(96,55,T,3)-box(LCD[0]-.5,LCD[1]+.5,-25.4,25.4,-1,pk)
w=rr(AA[0]+.8,AA[1]+.8,1); f-=M.extrude(w,20).translate([0,0,-1]); f-=M.extrude(w,1.3,0,0,(1.05,1.065)).translate([0,0,T-1.29])
for x,y in HOLES: f-=cyl(1.3,3.3).translate([x,y,-.1])
f-=(rbox(92.6,51.6,1,2.2)-rbox(90.8,49.8,3,1.6).translate([0,0,-1])).translate([0,0,T-.4])
P['Front panel']=(f,'Black',lambda m:m.rotate([180,0,0]))
# ---------------- 6 sign ----------------
L={'L':['#...','#...','#...','#...','####'],'U':['#...#','#...#','#...#','#...#','.###.'],'M':['#...#','##.##','#.#.#','#...#','#...#'],'E':['####','#...','###.','#...','####'],'N':['#...#','##..#','#.#.#','#..##','#...#'],'+':['.....','..#..','.###.','..#..','.....']}
u=2.0; cur=0; cut=[]; txt='+LUMEN+'; tot=sum(len(L[c][0])+1 for c in txt)-1
for c in txt:
    for j,row in enumerate(L[c]):
        for i,q in enumerate(row):
            if q=='#': cut.append(M.cube([u+.24,u+.24,20],True).translate([(cur+i-tot/2+.5)*u,(2-j)*u,0]))
    cur+=len(L[c][0])+1
s=rbox(94,19.6,2,2)+rbox(77.4,15.8,1.6,1).translate([0,0,-1.6]); s-=U(cut); s-=rbox(74,13,2.4,1).translate([0,0,-1.61])   # pocket for white paper, 1.2 mm behind the front
P['Sign']=(s,'Black',lambda m:m.rotate([180,0,0]))
# ---------------- 7 knob, 8 feet ----------------
k=cyl(8.6,12,7.4)-(cyl(3.08,11)-box(-5,5,1.55,5,-1,20)).translate([0,0,-1])-cyl(6.6,2.6).translate([0,0,-.01])-box(-.7,.7,2,12,11.2,14)
P['Knob']=(k,'Gold',lambda m:m)
FT=[(x,z) for x in(-40,40) for z in(-26,24)]; P['Feet']=(U([rbox(14,14,5,1.5).translate([i*17,0,0]) for i in range(4)]),'Gold',lambda m:m)
peg=side(C([np.array([(1.45*math.cos(math.radians(60*i)),1.45*math.sin(math.radians(60*i))) for i in range(6)])]),0,7)
P['Pegs']=(U([peg.translate([0,0,0]).translate([(i%2)*10,0,0]).rotate([90,0,0]).translate([0,(i//2)*6,0]) for i in range(10)]),'Violet',lambda m:m)

# ================= checks =================
def lay(m,fn): m=fn(m); a=m.bounding_box(); return m.translate([-a[0],-a[1],-a[2]])
ASM={'Cabinet':P['Cabinet'][0],'Back door':P['Back door'][0],'Front panel':slope(P['Front panel'][0].translate([0,0,.02])),'Sign':P['Sign'][0].translate([0,141,24.02]),
 'Left side':P['Left side'][0].transform(np.array([[0,0,-1,-50.02],[0,1,0,0],[1,0,0,0]],float)),
 'Right side':P['Right side'][0].transform(np.array([[0,0,1,50.02],[0,1,0,0],[-1,0,0,0]],float)),'Knob':deck(P['Knob'][0].translate([-28,0,1.2]))}
at=-WALL
COMP={'screen':slope(box(PCB[0],PCB[1],-25,25,at-PCB_T,at-.01)+box(LCD[0],LCD[1],-25,25,at,at+LCD_T)-U([cyl(1.6,20).translate([x,y,-10]) for x,y in HOLES])),
 'screen plug':slope(box(-47.2,-44.6,-18.1,18.1,at-PCB_T-16.5,at-PCB_T-.1)),'speaker':box(-35,35,10.5,41.5,15,31.5),
 'solder board':box(-35,35,39,89,-28,-26.4),'ESP32':box(-31.8,31.8,60,88,-18,-13),'amplifier':box(-29,-11,40.5,58.5,-23,-13),'light bar':box(-27.3,27.3,136,146,8,11),
 'knob module':deck(box(-41,-15,-9.5,9.5,-10.6,-2.45)),'button 1':deck(cyl(5.9,17).translate([8,2,-19.4])),'button 2':deck(cyl(5.9,17).translate([30,2,-19.4])),'USB socket':rbox(12.6,7.4,15.8,1.6).translate([25,14,-37]),'mic':cyl(7,2.2).rotate([90,0,0]).translate([0,149.4,-12])}
bad=[]; A=list(ASM.items()); CC=list(COMP.items())
for i in range(len(A)):
    for j in range(i+1,len(A)):
        v=(A[i][1]^A[j][1]).volume()
        if v>.5: bad.append((A[i][0],A[j][0],round(v,1)))
    for n,c in CC:
        v=(A[i][1]^c).volume()
        if v>.5: bad.append((A[i][0],n,round(v,1)))
for i in range(len(CC)):
    for j in range(i+1,len(CC)):
        v=(CC[i][1]^CC[j][1]).volume()
        if v>.5: bad.append((CC[i][0],CC[j][0],round(v,1)))
OPEN={'sound hole':[(ASM['Cabinet'],box(x*4.6-1.2,x*4.6+1.2,26+y*4.6-1.2,26+y*4.6+1.2,22,40)) for x in range(-7,8) for y in range(-2,3) if (x+y)%2==0],
 'knob and button holes':[(ASM['Cabinet'],deck(cyl(r_,30).translate([x,y,-20]))) for x,y,r_ in((-28,0,3.5),(8,2,6),(30,2,6))],'microphone hole':[(ASM['Cabinet'],cyl(.8,20).rotate([90,0,0]).translate([0,160,-12]))],
 'screen opening':[(ASM['Cabinet'],slope(box(-28.8,28.8,-21.6,21.6,-30,20))),(ASM['Front panel'],slope(box(-28.8,28.8,-21.6,21.6,-30,20)))],'USB hole':[(ASM['Back door'],rbox(12.6,7.4,20,1.6).translate([25,14,-45]))],'switch hole':[(ASM['Back door'],box(-21.5,-18.5,13,15,-45,-30))],
 'door screw holes':[(ASM['Back door'],cyl(1.5,9).translate([x,y,-40])) for x,y in SCREW]+[(ASM['Cabinet'],cyl(1.8,6).translate([x,y,-34])) for x,y in SCREW],
 'peg holes':[(ASM[n],cyl(1.5,1.2).rotate([0,90,0]).translate([x,y,z])) for n,x in(('Left side',-51.4),('Right side',50.2)) for z,y in PINS]+[(ASM['Cabinet'],cyl(1.5,5).rotate([0,90,0]).translate([x,y,z])) for x in(-50,45) for z,y in PINS]}
for n,l in OPEN.items(): print(f'open? {n}: {sum((m^t).volume()<.01 for m,t in l)} of {len(l)}')
OUT={}; print('overlaps:',bad)
for n,(m,col,fn) in P.items():
    q=lay(m,fn); me=q.to_mesh(); V=np.array(me.vert_properties)[:,:3]; F=np.array(me.tri_verts); a=V[F]; nn=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); ar=np.linalg.norm(nn,axis=1)/2; nz=nn[:,2]/np.maximum(ar*2,1e-9); zc=a[:,:,2].mean(1)
    E={}
    for t in F:
        for e in((t[0],t[1]),(t[1],t[2]),(t[2],t[0])): E[e]=E.get(e,0)+1
    closed=all(c==1 and E.get((e[1],e[0]))==1 for e,c in E.items()); bb=q.bounding_box(); ov=ar[(nz<-.75)&(zc>.3)].sum(); bed=ar[(nz<-.99)&(zc<.05)].sum()
    parts=len(q.decompose()); g=q.volume()/1000*1.24
    print(f"{n:12} {bb[3]:6.1f} x {bb[4]:6.1f} x {bb[5]:5.1f}  {g:6.1f} g solid  closed={closed} status={q.status().name if hasattr(q.status(),'name') else q.status()} pieces={parts} bed={bed:.0f}mm2 overhang={ov:.0f}mm2 tris={len(F)}")
    OUT[n]=(q,V,F,col,g)

# ================= beds and files =================
print('total solid', round(sum(o[4] for o in OUT.values()),1),'g')
GAP=5; BEDS={'1 violet':[['Cabinet','Back door'],['Pegs']],'2 violet then gold':[['Left side','Right side'],['Knob','Feet']],'3 black':[['Front panel'],['Sign']]}
RGB={'V':'#6B4FD8FF','G':'#FFC857FF','B':'#0A0716FF'}
def cuts(n):                                             # sides: violet plate + gold picture on top of it
    if n not in('Left side','Right side'): return None
    q=OUT[n][0]; top=box(-500,500,-500,500,PLATE,50); o=[]
    for nm,m,c in(('plate',q-top,'V'),('gold picture',q^top,'G')):
        me=m.to_mesh(); o.append((f'{n}, {nm}',np.array(me.vert_properties)[:,:3],np.array(me.tri_verts),c)); print('  ',n,nm,m.status().name if hasattr(m.status(),'name') else m.status(),round(m.volume()/1000*1.24,1),'g, z',[round(m.bounding_box()[i],2) for i in(2,5)])
    return o
def write(path,title,items):
    parts={n:(cuts(n) or [(n,V,F,c)]) for n,V,F,x,y,c in items}; mats=sorted({p[3] for ps in parts.values() for p in ps},reverse=True)
    X=['<?xml version="1.0" encoding="UTF-8"?>\n<model unit="millimeter" xml:lang="en-US" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">',f'<metadata name="Title">{title}</metadata><metadata name="Description">Lumen Arcade, draft 2</metadata><resources><basematerials id="1">']
    X+=[f'<base name="{ {"V":"Violet","G":"Gold","B":"Black"}[c]}" displaycolor="{RGB[c]}"/>' for c in mats]; X.append('</basematerials>'); oid=1; top=[]
    for n,_,_,x,y,_ in items:
        ids=[]
        for pn,V,F,c in parts[n]:
            oid+=1; ids.append(oid); X.append(f'<object id="{oid}" name="{pn}" type="model" pid="1" pindex="{mats.index(c)}"><mesh><vertices>'+''.join(f'<vertex x="{a:.4f}" y="{b:.4f}" z="{d:.4f}"/>' for a,b,d in V)+'</vertices><triangles>'+''.join(f'<triangle v1="{a}" v2="{b}" v3="{d}"/>' for a,b,d in F)+'</triangles></mesh></object>')
        if len(ids)>1: oid+=1; X.append(f'<object id="{oid}" name="{n}" type="model"><components>'+''.join(f'<component objectid="{k}"/>' for k in ids)+'</components></object>'); ids=[oid]
        top.append(f'<item objectid="{ids[0]}" transform="1 0 0 0 1 0 0 0 1 {x:.3f} {y:.3f} 0"/>')
    X.append('</resources><build>'+''.join(top)+'</build></model>')
    with zipfile.ZipFile(path,'w',zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml','<?xml version="1.0" encoding="UTF-8"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/></Types>')
        z.writestr('_rels/.rels','<?xml version="1.0" encoding="UTF-8"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/></Relationships>')
        z.writestr('3D/3dmodel.model','\n'.join(X))
LAY={}
for bed,rows in BEDS.items():
    y=0; it=[]; wid=0
    for row in rows:
        x=0; hh=0
        for n in row:
            q,V,F,col,g=OUT[n]; b=q.bounding_box(); it.append([n,V,F,x,y,col[0],b[3],b[4]]); x+=b[3]+GAP; hh=max(hh,b[4])
        wid=max(wid,x-GAP); y+=hh+GAP
    hei=y-GAP; ox,oy=(220-wid)/2,(220-hei)/2; it=[[n,V,F,x+ox,y+oy,c] for n,V,F,x,y,c,_,_ in it]
    LAY[bed]=it; gs=sum(OUT[i[0]][4] for i in it); print(f'bed {bed}: {wid:.0f} x {hei:.0f} mm, {gs:.0f} g solid, fits 220 bed: {wid<=214 and hei<=214}')
    if len(sys.argv)>1: write(f'{sys.argv[1]}/Lumen Arcade - bed {bed}.3mf',f'Lumen Arcade, bed {bed}',it)

if len(sys.argv)>2:
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt; from mpl_toolkits.mplot3d.art3d import Poly3DCollection
    fig=plt.figure(figsize=(17,11),facecolor='white'); RG={'V':(.5,.4,.9),'G':(1,.78,.34),'B':(.28,.26,.36)}; Lt=np.array([-.4,-.55,.75]); Lt/=np.linalg.norm(Lt)
    def draw(ax,sets,el,az,t):
        lo,hi=np.full(3,1e9),np.full(3,-1e9)
        for V,F,c in sets:
            a=V[F]; n=np.cross(a[:,1]-a[:,0],a[:,2]-a[:,0]); n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9); sh=.45+.55*np.clip(n@Lt,0,1); ax.add_collection3d(Poly3DCollection(a,facecolors=np.clip(np.outer(sh,RG[c]),0,1),edgecolor='none')); lo=np.minimum(lo,V.min(0)); hi=np.maximum(hi,V.max(0))
        m,r_=(lo+hi)/2,(hi-lo).max()/2*.8
        ax.set_xlim(m[0]-r_,m[0]+r_);ax.set_ylim(m[1]-r_,m[1]+r_);ax.set_zlim(m[2]-r_,m[2]+r_);ax.set_box_aspect((1,1,1));ax.view_init(el,az);ax.axis('off');ax.set_title(t,fontsize=13)
    me=lambda m:(lambda q:(np.array(q.vert_properties)[:,:3],np.array(q.tri_verts)))(m.to_mesh())
    up=lambda m:m.rotate([90,0,0])
    asm=[(*me(up(m)),{'Cabinet':'V','Back door':'V','Left side':'V','Right side':'V','Front panel':'B','Sign':'B','Knob':'G'}[n]) for n,m in ASM.items()]
    draw(fig.add_subplot(2,4,1,projection='3d'),asm,18,-62,'assembled')
    draw(fig.add_subplot(2,4,2,projection='3d'),[(OUT['Cabinet'][1],OUT['Cabinet'][2],'V')],28,-50,'cabinet, as printed'); draw(fig.add_subplot(2,4,3,projection='3d'),[(*me(up(P['Cabinet'][0])),'V')],20,125,'cabinet, from the back')
    draw(fig.add_subplot(2,4,4,projection='3d'),[(OUT['Back door'][1],OUT['Back door'][2],'V')],55,-70,'door, inside up'); draw(fig.add_subplot(2,4,5,projection='3d'),[(OUT['Left side'][1],OUT['Left side'][2],'V')],62,-90,'left side')
    draw(fig.add_subplot(2,4,6,projection='3d'),[(OUT['Front panel'][1],OUT['Front panel'][2],'B')],50,-75,'panel, back'); draw(fig.add_subplot(2,4,7,projection='3d'),[(OUT['Sign'][1],OUT['Sign'][2],'B')],60,-90,'sign, back'); draw(fig.add_subplot(2,4,8,projection='3d'),[(OUT['Knob'][1],OUT['Knob'][2],'G')],35,-60,'knob')
    plt.tight_layout(); plt.savefig(sys.argv[2],dpi=62)
