# Builds main.js: takes the 3D toolkit in base.js, keeps the arcade, adds ui.js and the real print pieces.
s=open('base.js').read(); u=open('print_data.js').read()+open('ui.js').read()
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
# keep only the arcade
i=s.index("DEF.shroom={"); j=s.index("DEF.arcade={"); s=s[:i]+s[j:]
i=s.index("DEF.owl={"); j=s.index("/* parts that every design needs */"); s=s[:i]+s[j:]
i=s.index("/* ================= modes ="); s=s[:i]+u
r("const V={},REPORT={};","const V={},REPORT={},shared0=new Set([mBody,mLine,mGold,mGlass,mSnow,mPink,mCyan,mDark,mRed,mWood]);")
r("if(!m.map)D.prints.push([geo,fill])}reg({k,n,s,d:t,g,f,ex,print:true,src:'3D-printed'})}","if(!m.map)D.prints.push([geo,fill])}const o=reg({k,n,s,d:t,g,f,ex,print:true,src:'3D-printed'});o.vol=list.reduce((a,[geo,m])=>a+(m.map?0:volume(geo)*fill),0);return o}")
# cabinet: posts with brass inserts, board posts, screws, separate gold knob
r("br(cyl(1.1,12),0,152,-12));\n  let bk=both(s,br(box(300,400,100),0,70,-34-50.1)),bd=both(s,br(box(300,400,100),0,70,-34+50.1));","br(cyl(1.1,12),0,152,-12));\n  let bk=both(s,br(box(300,400,100),0,70,-34-50.1)),bd=both(s,br(box(300,400,100),0,70,-34+50.1));const PO=[[43.4,8],[-43.4,8],[43.4,144],[-43.4,144]],PB=[[32,42],[-32,42],[32,86],[-32,86]];\n  for(const[x,y]of PO){bd=join(bd,br(cyl(4.2,13),x,y,-27.3,PI/2));bd=cut(bd,br(cyl(2,9,20),x,y,-31,PI/2));bk=cut(bk,br(cyl(1.7,14,20),x,y,-38,PI/2))}for(const[x,y]of PB){bk=join(bk,br(cyl(3.6,6.6),x,y,-34.6,PI/2));bk=cut(bk,br(cyl(2,5,20),x,y,-32,PI/2))}")
r("D.multi('feet','Gold feet'","""{const b=M(0xd9a441,{metalness:.9,roughness:.32}),mk=(x,y,z)=>at(ext((()=>{const q=new T.Shape();q.absarc(0,0,2,0,PI*2);q.holes.push(new T.Path().absarc(0,0,1.3,0,PI*2,true));return q})(),4,.3),x,y,z),g=new T.Group();F.add(g);for(const[x,y]of PO)add(g,mk(x,y,-32),b);for(const[x,y]of PB)add(g,mk(x,y,-33.4),b);D.reg({k:'ins',n:'Brass inserts, 8 pieces',s:'M3 x 4 mm',d:'Metal threads in the plastic, so the screws hold well and you can open it many times.',g,f:F,ex:[0,0,-46]});
   const q=new T.Group();F.add(q);for(const[x,y]of PO){add(q,cyl(2.8,1.8,20),metal(),x,y,-40.9,PI/2);add(q,cyl(1.45,8,16),metal(),x,y,-36,PI/2)}D.reg({k:'scr',n:'Door screws, 4 pieces',s:'M3 x 8 mm',d:'Hold the back door.',g:q,f:F,ex:[0,0,-128]})}
  D.multi('cap','Gold knob','22 mm wide','Pushes onto the metal shaft of the knob module.',K,[[at(cyl(9,11,12),0,0,8,PI/2),mGold],[at(box(1.6,7,1),0,4,13.8),mDark]],[0,0,70]);D.parts.at(-1).g.position.set(-28,0,0);D.parts.at(-1).home.set(-28,0,0);
  D.multi('feet','Gold feet'""")
r("add(g,cyl(9,11,12),mGold,0,0,8,PI/2);add(g,box(1.6,7,1),mDark,0,4,13.6);","add(g,cyl(2.9,9),metal(),0,0,5,PI/2);")
r("add(g,cyl(5.4,5),m,0,0,4,PI/2);","const cp=add(g,cyl(5.4,5),m,0,0,4,PI/2);cp.userData.cap=1;cp.userData.z=4;")
r(" D.multi=(k,n,s,t,f,list,ex,fill=1)"," D.reg=reg;\n D.multi=(k,n,s,t,f,list,ex,fill=1)")
r("...art],[q*74,0,0],.6)}","...art],[q*74,0,0],.6)}")
r("mic:['INMP441 microphone','14 mm round','Typical size'","mic:['INMP441 microphone','14 mm round','Typical size'")
# KHMERES amp is purple
r("add(g,box(18,18,1.6),M(0x3f3a94,{roughness:.4}));","add(g,box(18,18,1.6),M(0x6a2f8f,{roughness:.4}));")
# light: keep black board like shop, prices no longer from here
i=s.index(" // price\n"); j=s.index(" D.key0=key;") if " D.key0=key;" in s else None
import re
s=re.sub(r" // price\n.*?Object\.assign\(D,\{key,d,.*?\}\);.*?(?=D\.key0=key)"," D.key=key;D.d=d;",s,flags=re.S)
# extra screens
r(" D.t.needsUpdate=true}\nfunction drawScreens"," if(page=='listen'){sky(.75);tx('Listening',480,250,64,K.fg,'center','pix');for(let i=0;i<11;i++){const H=[60,110,170,90,210,260,190,120,220,140,70][i];g.fillStyle=i%2?K.pink:K.lav;g.fillRect(480-275+i*50,430-H/2,34,H)}tx('Say: what is on today?',480,630,38,K.gold,'center')}\n if(page=='game'){g.fillStyle='#0d0821';g.fillRect(0,0,w,h);for(let i=0;i<40;i++){g.fillStyle=i%3?'#6b4fd8':'#f4efff';g.fillRect((i*197)%960,(i*131+(G.t>>1)*(1+i%2))%720,4,4)}const IV=['..#.....#..','...#...#...','..#######..','.##.###.##.','###########','#.#######.#','#.#.....#.#'];for(const e of G.e)P(IV,e[0]-33,e[1]-21,6,{'#':e[1]%168>84?K.pink:K.lav});for(const b of G.b){g.fillStyle=K.cy;g.fillRect(b[0]-4,b[1],8,26)}P(['....#....','...###...','.#######.','#########','#########'],G.x-36,630,8,{'#':K.gold});tx('score '+G.s,30,56,38,K.gold)}\n if(Date.now()<volT){g.fillStyle='rgba(13,8,33,.92)';g.fillRect(180,280,600,150);g.strokeStyle=K.gold;g.lineWidth=4;g.strokeRect(180,280,600,150);tx('volume',210,340,38,K.gold);for(let i=0;i<10;i++){g.fillStyle=i<vol?K.gold:'#3a2f66';g.fillRect(212+i*54,366,42,36)}}\n D.t.needsUpdate=true}\nfunction drawScreens")
r("g.fillRect(658,422+dy,14,44);g.fillRect(684,422+dy,14,44);","if(playing){g.fillRect(658,422+dy,14,44);g.fillRect(684,422+dy,14,44)}else P(['#...','##..','###.','####','###.','##..','#...'],662,420+dy,7,{'#':'#1a1236'});")
r("for(const k in V)if(V[k].root.visible)paint(V[k]);draw()}","for(const k in V)paint(V[k]);draw()}")
# frame loop from before used halo; no longer present
r("add(g,box(69.4,50,3.4),M(0xd4d6d5,{roughness:.4,metalness:.3}),1.5,0,2.5);add(g,box(66,47,.5),M(0x15181a,{roughness:.2}),1.5,0,4.1);","add(g,box(69.2,50,3.8),M(0xd4d6d5,{roughness:.4,metalness:.3}),2,0,2.7);add(g,box(66,47,.4),M(0x15181a,{roughness:.2}),2,0,4.6);")
r("for(const x of[-40.2,40.2])for(const y of[-22,22])p=cut(p","for(const x of[-36.08,40])for(const y of[-22,22])p=cut(p")
r("g.userData.shot=[57.6,43.2,2.2,4.4];g.userData.b=[[1.5,0,2.6,69.4,50,3.6]","g.userData.shot=[57.6,43.2,4.9,4.82];g.userData.b=[[2,0,2.8,69.2,50,4]")
r("D.part('screen28',S,[-2.2,0,-7.1]","D.part('screen28',S,[-4.9,0,-7.1]")
r("const port=['usb','sw','ups','ring'","const port=['screen28','usb','sw','ups','ring'")
open('main.js','w').write(s)
