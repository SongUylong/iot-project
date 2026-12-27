/* ================= data ================= */
const KH='https://khmeres.com/products/',LS='https://letstore.io/products/';
/* name, qty KHMERES, price, id, stock, code | qty LetStore, price, handle, option | 3D part, small? */
const BUY=[
['ESP32-S3 board, N16R8',1,5,98,21,'06.08.06',1,6.75,'esp32-s3-s3-type-c','N16R8','esp'],
['2.8" touch screen',1,5.5,3101,8,'06.04.24',1,8.7,'tft-lcd-display-module-color','2.8" Inch Pen ILI9341','screen28'],
['INMP441 microphone',1,4,2974,28,'04.07.22',1,2.75,'inmp441-i2s-esp32-mems','Circle Soldering','mic'],
['MAX98357 amplifier',1,2,2724,32,'04.08.35',1,2.25,'i2c-max98357-for-esp32','Soldering','amp'],
['Boxed speaker, 3W',1,.75,3392,9,'09.07.16',1,1,'2pin-ph2-0-horn-speaker-box-cavity','XHXDZ-3070','speaker'],
['Turning knob module',1,.5,1103,30,'04.10.23',1,.6,'360-degree-encoder-module-ky-040','one option','knob'],
['Red push button, 12 mm',1,.25,2561,20,'08.10.22',1,.37,'button-pbs-33b-12mm','Red Color','btn'],
['Blue push button, 12 mm',1,.25,2559,37,'08.10.24',1,.37,'button-pbs-33b-12mm','Blue Color','btn'],
['Light bar, 8 LEDs',1,.75,1818,76,'06.03.11',1,.75,'led-rgb-5v-ws2812-5050-line','8 Bit Black','led'],
['Solder board, 5 x 7 cm',1,.5,376,48,'07.09.21',1,.4,'black-zero-pcb-double-1-6mm','5*7CM','perf',1],
['USB-C socket with wires',1,.3,3393,76,'09.01.15',1,.3,'usb-c-type-c-wire-connector','2Pin Black 100mm','usb',1],
['Slide switch',1,.1,351,472,'XL013',1,.12,'slide-switch-ss12d00-dip-3pin','G4 4MM 2Pcs','sw',1],
['Socket strip, 40 pins',2,.1,184,339,'09.03.10',2,.18,'single-female-straight-2-54mm','1*40Pin','perf',1],
['Jumper wires, 40 pieces',1,.75,253,150,'es0253',1,.75,'wire-jumper-dupont-40pins','F-F FF 20CM',null,1],
['Red wire, 1 m',1,.2,1566,50,'01.01.00',1,.25,'awg-silicone-resistant-wire','22AWG Red/1M',null,1],
['Black wire, 1 m',1,.2,1567,62,'01.01.00',1,.25,'awg-silicone-resistant-wire','22AWG Black/1M',null,1],
['Capacitor, 1000uF 16V',2,.04,515,529,'ZA010',1,.38,'5pcs-electrolytic-capacitor','1000uF 16V, 5 pieces','perf',1],
['Resistor, 330 ohm',10,.01,686,12684,'',1,.12,'resistor-0-25w-metal-film','330R, 10 pieces',null,1],
['Heat shrink tube',1,.13,388,22,'es0388',1,.75,'heat-shrinkable-tube-pack','127 Black Set',null,1],
['Screws, M3 x 8, 10 pieces',1,.1,1544,206,'08.01.14',1,.12,'iso7380-socket-button','M3*8 (10P)','scr',1],
['Screws, M3 x 6, 10 pieces',1,.1,3196,63,'08.01.13',1,.12,'iso7380-socket-button','M3*6 (10P)','scr',1],
['Brass inserts, M3 x 4',8,.04,3336,455,'UJ020',0,0,'','','ins',1],
['USB to USB-C cable',1,1,2734,77,'06.05.10',1,1.5,'usb-2-0-to-usb-c-2-0-3a-5-core','1.0Meter, 3A',null,1]];
const cents=n=>Math.round(n*100),sumK=BUY.reduce((a,b)=>a+cents(b[1]*b[2]),0)/100,sumL=BUY.reduce((a,b)=>a+cents(b[6]*b[7]),0)/100,sumB=BUY.reduce((a,b)=>a+(b[6]?Math.min(cents(b[1]*b[2]),cents(b[6]*b[7])):cents(b[1]*b[2])),0)/100;
const $$=n=>'$'+n.toFixed(2);
/* wiring: device pin, board pin, colour */
const RED='#ff5d73',BLK='#8a7cc4';
const NET=[
{k:'mic',n:'Microphone',side:0,c:'#24304a',r:[['VDD','3V3',RED],['GND','GND',BLK],['L/R','GND',BLK],['WS','4','#ffc857'],['SCK','5','#7cf29a'],['SD','6','#5ee6ff']],t:'Use 3V3, never 5V.'},
{k:'amp',n:'Amplifier',side:0,c:'#4b2f86',r:[['VIN','5V',RED],['GND','GND',BLK],['DIN','7','#ff7ac6'],['BCLK','15','#ffb86b'],['LRC','16','#b9a6ff']],t:'Speaker wires go in the green screws. Leave GAIN and SD empty.'},
{k:'knob',n:'Turning knob',side:0,c:'#24304a',r:[['+','3V3',RED],['GND','GND',BLK],['CLK','1','#7cf29a'],['DT','2','#5ee6ff'],['SW','8','#ffc857']],t:'Our code: volume, and press to pause.'},
{k:'screen28',n:'Touch screen',side:1,c:'#7d2433',r:[['VCC','3V3',RED],['GND','GND',BLK],['CS','41','#ffb86b'],['RESET','45','#b9a6ff'],['DC','40','#ff7ac6'],['SDI','47','#7cf29a'],['SCK','21','#ffc857'],['LED','42','#5ee6ff'],['T_CLK','21','#ffc857'],['T_DIN','47','#7cf29a'],['T_CS','14','#ffb86b'],['T_DO','13','#5ee6ff'],['T_IRQ','12','#b9a6ff']],t:'Touch shares pins 21 and 47 with the screen. Leave SDO empty.'},
{k:'btn',n:'Buttons',side:1,c:'#24304a',r:[['Pink','0','#ff7ac6'],['Pink','GND',BLK],['Blue','9','#5ee6ff'],['Blue','GND',BLK]],t:'Pink works with the ready-made firmware: press to talk. Do not hold it while you switch the bot on.'},
{k:'led',n:'Light bar',side:1,c:'#24304a',r:[['5V','5V',RED],['GND','GND',BLK],['DIN','18','#ffc857']],t:'Put one 330 ohm resistor in the DIN wire.'},
{k:'usb',n:'Power',side:2,c:'#24304a',r:[['USB-C red','switch, then 5V',RED],['USB-C black','GND',BLK],['Capacitors, 2','between 5V and GND','#ffc857']],t:'The striped side of each capacitor goes to GND.'}];
/* build steps: [title, what to do, tip, view] */
const STEPS=[
['Press in the brass inserts','Heat the soldering iron and push 4 inserts into the posts of the cabinet. Push 4 more into the posts on the back door.','Go slowly. Stop when the insert is level with the plastic.',[.7,.4,-1]],
['Fit the screen','Screw the screen onto the black front panel with 4 M3 x 6 screws. Slide both in from the front.','Peel off the clear film from the screen last.',[-.5,.3,1]],
['Light up the sign','Put the light bar behind the LUMEN sign, lights to the front.','A layer of white paper behind the letters makes the light even.',[-.4,.3,1]],
['Add the knob and buttons','Push the knob module up from below and tighten its nut. Do the same with the pink and blue buttons. Press the gold knob on top.','Solder two short wires to each button first. It is hard to reach later.',[-.4,.6,1]],
['Add the sound','Screw the speaker behind the pixel grille. Fix the microphone under the small hole on top.','Keep the microphone away from the speaker, so it does not hear itself.',[-.6,.35,1]],
['Make the solder board','Solder two rows of sockets for the ESP32 and one row for the amplifier. Add the 2 capacitors. Screw the board to the back door.','Push the ESP32 into the sockets while you solder, so the rows stay straight.',[.95,.42,.62]],
['Plug in the two chips','Press the ESP32-S3 and the amplifier into their sockets. The ESP32 antenna end stays free of wires.','Check twice that they are the right way round.',[.95,.42,.62]],
['Add power','Push the USB-C socket and the switch into the back door. Solder red to the switch, then to 5V. Solder black to GND.','Slide heat shrink over every bare joint.',[.7,.3,-1]],
['Connect the wires','Follow the Wiring tab, one device at a time. Tick each wire when it is done.','Before the first power-on, test between 5V and GND with the multimeter. If it beeps, there is a short circuit: find it first.',[.95,.4,.3]],
['Load the firmware and test','Plug the USB cable straight into the ESP32. I make the firmware for this screen and these pins. Then test: face on the screen, sound, talk button, knob, lights.','Use only one USB cable at a time: the ESP32 or the back socket, never both.',[.95,.45,.3]],
['Close it','Fold the wires in, close the door with 4 M3 x 8 screws, and glue on the two sides and the gold feet.','Use only a little glue on the sides, so you can open them again.',[-.55,.3,1]]];
const ST={body:1,ins:1,glass:2,screen28:2,sign:3,led:3,knob:4,cap:4,btn:4,speaker:5,mic:5,back:6,perf:6,esp:7,amp:7,usb:8,sw:8,sideL:11,sideR:11,scr:11,feet:11},DOOR=new Set(['back','perf','esp','amp','usb','sw']);
const PR={body:['Violet, bed 1','Lies on its side, no supports.'],back:['Violet, bed 1','Flat, outside down.'],glass:['Black, bed 3','Face down.'],sideL:['Violet, then gold, bed 2','Flat, picture up.'],sideR:['Violet, then gold, bed 2','Flat, picture up.'],sign:['Black, bed 3','Face down. White paper goes behind the letters.'],cap:['Gold, bed 2','Standing up.'],feet:['Gold, bed 2','Flat.']};

/* ================= state and camera ================= */
const D=V.arcade;D.root.position.set(0,0,0);D.root.rotation.y=0;
/* every printed piece gets its own copy of the colours, so each can fade alone */
const b64=(t,A)=>new A(Uint8Array.from(atob(t),c=>c.charCodeAt(0)).buffer);
const SIZE={body:'100 x 152 x 82 mm',back:'100 x 152 mm',sideL:'158 x 90 mm, 3.2 mm thick',sideR:'158 x 90 mm, 3.2 mm thick',glass:'96 x 55 x 4 mm',sign:'94 x 20 mm',cap:'17 mm wide, 12 mm high',feet:'5 mm high'};
for(const p of D.parts)if(PRINT[p.k]){const b=new T.Group();p.g.clear();p.s=SIZE[p.k];if(p.k=='glass')p.d='Hides the edges, so you see only the picture. You can paint the thin groove violet.';for(const[g,c]of PRINT[p.k]){let q=new T.BufferGeometry();q.setAttribute('position',new T.BufferAttribute(b64(g.v,Float32Array),3));q.setIndex(new T.BufferAttribute(b64(g.f,Uint32Array),1));q=toCreasedNormals(q.toNonIndexed(),.45);add(b,q,{V:mBody,G:mGold,B:mGlass}[c])}
 if(p.k=='sign'){const l=add(b,box(73.6,12.6,.2),new T.MeshBasicMaterial({color:0xffe2a0,toneMapped:false}),0,141,24.7);l.castShadow=false}p.g.add(b);p.vol=PVOL[p.k]}
const FIX={screen28:[0,0,4.3],perf:[0,0,2.4],esp:[0,0,2.4],amp:[0,0,2.4],usb:[0,0,2.9],sw:[0,0,2.4],scr:[0,0,3.6],ins:[0,0,.6]};
const COP=new Map();for(const p of D.parts){p.mats=new Set();p.g.traverse(o=>{if(!o.material)return;const f=m=>{let q=m;if(p.print||shared0.has(m)){q=m.clone();q.userData={base:m};if(!COP.has(m))COP.set(m,[]);COP.get(m).push(q)}p.mats.add(q);return q};o.material=Array.isArray(o.material)?o.material.map(f):f(o.material)});p.mats=[...p.mats];p.at=p.g.position.clone()}
D.parts.find(p=>p.k=='screen28');D.pic.material=[...D.parts.find(p=>p.k=='screen28').mats].find(m=>m.map==D.t)||D.pic.material;
const signP=D.parts.find(p=>p.k=='sign');
let tab='bot',mode='closed',view='home',step=1,sel=null,fin=0,busy=false,need=true,anim=0,vol=6,volT=0,playing=true,net=null;const S={ex:0,gh:0,door:0,inn:1};
const solid=p=>mode=='build'&&(ST[p.k]==step);
function look(){for(const p of D.parts){let k=S.ex,x=0,vis=true;const fx=FIX[p.k]||[0,0,0];if(mode=='build'){vis=ST[p.k]<=step;k=ST[p.k]==step?1-S.inn:0;if(DOOR.has(p.k))x=S.door}
  p.g.visible=vis;p.g.position.set(p.at.x+p.ex[0]*k,p.at.y+p.ex[1]*k+fx[1],p.at.z+p.ex[2]*k-x*80+fx[2]);
  for(const m of p.mats){const u=m.userData;if(u.o==null){u.o=m.opacity;u.t=m.transparent}let o=1;const b=u.base;if(p.print&&!solid(p)&&b!=mGold&&b!=mDark)o=1-S.gh*(mode=='build'?.82:p.k=='glass'?.7:.87);if(sel&&sel!=p)o*=.14;m.opacity=u.o*o;const t=u.t||o<.99;if(m.transparent!=t){m.transparent=t;m.needsUpdate=true}m.depthWrite=o>.6}
  p.g.traverse(o=>{if(o.isMesh)o.castShadow=!(p.print&&S.gh>.3&&!solid(p))&&o!==D.pic})}
 const ww=mode=='build'?step>=9:(S.ex<.2&&(S.gh>.02||!!sel));for(const w of D.wg){w.visible=ww;for(const m of w.children)m.material.opacity=(1-Math.min(1,S.ex*5))*(sel?.18:1)*(mode=='build'&&step==9?Math.max(.05,S.inn):1)}
 for(const f in D.frames){const g=D.frames[f],h=g.userData.home;g.position.set(h[0],h[1]+S.ex*34,h[2])}
 D.gl2.visible=S.ex<.02&&(mode!='build'||step>=11);sha.position.y=S.ex*-14;flo.position.y=sha.position.y-.4;draw()}
const asp=()=>stage.clientWidth/stage.clientHeight;
function shot(){const ex=mode=='apart',k=Math.max(1,1.12/asp()),T0=new T.Vector3(0,ex?120:80,ex?6:0);let d={home:[-.55,.3,1],front:[0,.12,1],side:[-1,.16,.05],back:[.5,.32,-1]}[view],r=440;if(mode=='inside'&&view=='home'){d=[.95,.4,.3];r=430}if(ex){r=860;if(view=='home')d=[-1,.5,.62]}if(mode=='build'){d=STEPS[step-1][3];r=S.doorT?540:450;if(S.doorT)T0.z=-46}return[new T.Vector3(...d).normalize().multiplyScalar(r*k).add(T0),T0]}
function go(to,ms=800){cancelAnimationFrame(anim);const a={...S},[p,t]=shot(),p0=cam.position.clone(),q0=ctl.target.clone(),t0=performance.now(),dur=matchMedia('(prefers-reduced-motion:reduce)').matches?1:ms;busy=true;moved=false;ctl.enabled=false;ctl.enableDamping=false;ctl.update();const f=n=>{const u=Math.min(1,Math.max(0,(n-t0)/dur)),e=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;for(const k in to)S[k]=a[k]+(to[k]-a[k])*e;cam.position.lerpVectors(p0,p,e);ctl.target.lerpVectors(q0,t,e);ctl.update();look();if(u<1)anim=requestAnimationFrame(f);else{busy=false;ctl.enabled=ctl.enableDamping=true;draw()}};anim=requestAnimationFrame(f)}
function setMode(m){mode=m;view='home';sel=null;S.inn=1;S.doorT=0;go({ex:m=='apart'?1:0,gh:m=='inside'?1:0,door:0});ui()}
function setView(v){view=v;go({ex:mode=='apart'?1:0,gh:mode=='inside'?1:0});ui()}
function setStep(n){const first=mode!='build';step=Math.max(1,Math.min(STEPS.length,n));mode='build';sel=null;S.ex=0;S.inn=0;S.doorT=step>=6&&step<=8?1:0;if(first)S.door=S.doorT;go({inn:1,gh:step==1||step==11?0:1,door:S.doorT},1100);ui()}
function setTab(t){const was=tab;note(t=='bot'?HINT:'');tab=t;document.body.dataset.tab=t;if(t=='build')setStep(step);else if(was=='build'||t=='print'){setMode(t=='print'?'apart':'closed')}else if(was=='print')setMode('closed');ui();$('side').scrollTop=0;if(t!='wire')requestAnimationFrame(size)}
function pick(p){sel=sel==p||!p?null:p;if(sel&&!sel.print&&mode=='closed'){mode='inside';view='home';go({gh:1})}else look();ui()}

/* ================= play with it ================= */
const btns=D.parts.filter(p=>p.k=='btn'),capP=D.parts.find(p=>p.k=='cap');
function push(p){const z=p.at.z,t0=performance.now(),f=n=>{const u=Math.min(1,(n-t0)/220);for(const c of p.g.children)if(c.userData.cap)c.position.z=c.userData.z-1.8*Math.sin(u*PI);draw();if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
let talkT=0;
const ACT={
 left(){turn(-1)},right(){turn(1)},
 press(){push(btns[0]);page=='music'&&(playing=!playing);if(page!='music'&&page!='game')page='music';note(page=='music'?(playing?'Knob pressed: play.':'Knob pressed: pause.'):'Knob pressed.');show()},
 pink(){push(btns[0]);if(page=='game'){fire();return}clearTimeout(talkT);page='listen';note('Pink button: it listens to you.');show();talkT=setTimeout(()=>{page='answer';note('Then it answers in voice and text.');show()},1900)},
 blue(){push(btns[1]);clearTimeout(talkT);page='home';note('Blue button: stop, and back to the home screen.');show()}};
function turn(d){if(page=='game'){G.x=Math.max(60,Math.min(900,G.x+d*46));}else{vol=Math.max(0,Math.min(10,vol+d));volT=Date.now()+1300;setTimeout(()=>{if(Date.now()>=volT)show()},1350);note('Knob: volume '+vol+' of 10.')}capP.g.rotation.z-=d*.5;show()}
const HINT='Click the knob, the buttons or the screen to try them.',note=s=>$('note').textContent=s,show=()=>{drawScreens();ui(1)};
/* small sample game */
const G={x:480,b:[],e:[],d:1,s:0,t:0,on:0};function reset(){G.e=[];for(let r=0;r<3;r++)for(let c=0;c<6;c++)G.e.push([150+c*112,130+r*84]);G.b=[];G.d=1}
function fire(){if(G.b.length<3)G.b.push([G.x,600]);push(btns[0])}
function tickG(){if(page!='game'||document.hidden||tab=='wire')return;G.t++;let edge=false;const sp=2.2+G.s*.01;for(const e of G.e){e[0]+=G.d*sp;if(e[0]>890||e[0]<70)edge=true}if(edge){G.d*=-1;for(const e of G.e){e[0]+=G.d*sp*2;e[1]+=22}}for(const b of G.b)b[1]-=15;for(const b of G.b)for(const e of G.e)if(!e[2]&&Math.abs(b[0]-e[0])<44&&Math.abs(b[1]-e[1])<34){e[2]=b[2]=1;G.s+=10}G.e=G.e.filter(e=>!e[2]);G.b=G.b.filter(b=>!b[2]&&b[1]>20);if(!G.e.length||G.e.some(e=>e[1]>560)){if(G.e.length)G.s=0;reset()}drawScreens()}
reset();setInterval(tickG,40);
addEventListener('keydown',e=>{if(page!='game'||tab=='wire')return;const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){turn(k);e.preventDefault()}else if(e.key==' '&&document.activeElement.tagName!='BUTTON'){fire();e.preventDefault()}});

/* ================= callouts, loop, picking ================= */
const lay=$('lay');
function callouts(){const w=stage.clientWidth,h=stage.clientHeight;let show=[];if(busy)show=[];else if(sel)show=[sel];else if(mode=='apart'&&w>=640)show=D.parts;else if(mode=='build')show=D.parts.filter(p=>ST[p.k]==step);const seen={};const pts=show.filter(p=>sel||!seen[p.n]&&(seen[p.n]=1)).map(p=>{const b=new T.Box3().setFromObject(p.g),v=b.getCenter(new T.Vector3());if(['body','back'].includes(p.k))v.y=b.max.y-8;v.project(cam);return{p,x:(v.x+1)/2*w,y:(1-v.y)/2*h}});
 const L=[],R=[];pts.sort((a,b)=>a.x-b.x).forEach((q,i)=>(pts.length==1?(q.x<w/2?L:R):i<pts.length/2?L:R).push(q));let svg='',html='';for(const[a,left]of[[L,1],[R,0]]){a.sort((p,q)=>p.y-q.y);let y=0;const n=a.length;a.forEach(q=>{q.ly=Math.max(q.y,y+31,26);y=q.ly});for(let i=n-1;i>=0;i--)a[i].ly=Math.min(a[i].ly,h-26-(n-1-i)*31);for(const q of a){html+=`<button data-i="${D.parts.indexOf(q.p)}" class="${left?'l':'r'}" style="top:${q.ly.toFixed(1)}px">${q.p.n.replace(/,.*/,'')}</button>`;q.left=left}}
 lay.innerHTML='<svg width="100%" height="100%"></svg>'+html;const bs=lay.querySelectorAll('button');[...L,...R].forEach((q,i)=>{const b=bs[i],x=q.left?b.offsetLeft+b.offsetWidth+3:b.offsetLeft-3;svg+=`<path d="M${x} ${q.ly}L${q.x.toFixed(1)} ${q.y.toFixed(1)}"/><rect x="${(q.x-3).toFixed(1)}" y="${(q.y-3).toFixed(1)}" width="6" height="6"/>`});lay.firstChild.innerHTML=svg}
function draw(){if(!need){need=true;requestAnimationFrame(frame)}}
let lastC='';function frame(){need=false;const m=ctl.update();ren.render(scene,cam);const c=[cam.position.toArray().map(x=>x.toFixed(1)),mode,step,busy,sel&&sel.n,stage.clientWidth,S.ex].join();if(c!=lastC){lastC=c;callouts()}if(m)draw()}
function size(){const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;ren.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(!moved&&!busy){const[p,t]=shot();cam.position.copy(p);ctl.target.copy(t);ctl.update()}draw()}
ctl.addEventListener('change',draw);
(function bl(){setTimeout(()=>{if(!document.hidden&&page=='face'){blink=true;drawScreens();setTimeout(()=>{blink=false;drawScreens();bl()},140)}else bl()},4200)})();
const ray=new T.Raycaster(),mp=new T.Vector2();let dn;ren.domElement.addEventListener('pointerdown',e=>dn=[e.clientX,e.clientY]);
ren.domElement.addEventListener('pointerup',e=>{if(!dn||Math.hypot(e.clientX-dn[0],e.clientY-dn[1])>5)return;const r=ren.domElement.getBoundingClientRect();mp.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(mp,cam);
 for(const q of ray.intersectObjects(D.parts.filter(p=>p.g.visible).map(p=>p.g),true)){const m=[].concat(q.object.material)[0];if(m.opacity<.5)continue;{let o=q.object,h=false;while(o){if(!o.visible)h=true;o=o.parent}if(h)continue}let p=q.object;while(p&&!p.userData.part)p=p.parent;if(!p)continue;p=p.userData.part;if(mode=='closed'||mode=='build'&&step==11){if(p.k=='btn')return p==btns[0]?ACT.pink():ACT.blue();if(p.k=='cap'){const v=capP.g.getWorldPosition(new T.Vector3()).project(cam);return turn(mp.x<v.x?-1:1)}if(p.k=='screen28'||p.k=='glass'){page=PG[(PG.findIndex(x=>x[0]==page)+1)%PG.length][0];return show()}return sel?pick(null):0}return pick(p)}if(sel)pick(null)});

/* ================= wiring picture ================= */
function dia(){const H=26,W=900,BX=370,BW=160;let s='',by='';const row=(d,x0,x1,y,i,left)=>{const[a,b,c]=d.r[i],o=net&&net!=d.k?.12:1;s+=`<g opacity="${o}"><path d="M${x0} ${y}H${x1}" stroke="${c}" stroke-width="3.5"/><rect x="${x0-4}" y="${y-4}" width="8" height="8" fill="#ffc857"/><rect x="${x1-4}" y="${y-4}" width="8" height="8" fill="#ffc857"/><text x="${left?x0-12:x1+12}" y="${y+5}" text-anchor="${left?'end':'start'}">${a}</text></g>`;by+=`<text x="${left?BX+12:BX+BW-12}" y="${y+5}" text-anchor="${left?'start':'end'}" opacity="${o}" font-weight="700">${b}</text>`};
 let yl=62,yr=62;for(const d of NET){if(d.side==2)continue;const l=d.side==0,n=d.r.length,y0=l?yl:yr,x=l?96:686,o=net&&net!=d.k?.22:1;s+=`<g opacity="${o}" data-k="${d.k}"><rect x="${x}" y="${y0-19}" width="118" height="${n*H+12}" fill="${d.c}" stroke="${net==d.k?'#ffc857':'#6b4fd8'}" stroke-width="2"/><text x="${x}" y="${y0-28}" class="t">${d.n}</text></g>`;for(let i=0;i<n;i++)row(d,l?214:BX+BW,l?BX:686,y0+i*H,i,l);const e=y0+n*H+(l?62:44);l?yl=e:yr=e}
 const bot=Math.max(yl,yr)-18;const am=NET[1],o=net&&net!='amp'?.22:1,ay=62+6*H+62+34;s+=`<g opacity="${o}"><rect x="6" y="${ay-22}" width="64" height="52" fill="#1d1a2b" stroke="#6b4fd8" stroke-width="2"/><circle cx="38" cy="${ay+4}" r="15" fill="#4a4560"/><path d="M70 ${ay-6}H96" stroke="${RED}" stroke-width="3.5"/><path d="M70 ${ay+14}H96" stroke="${BLK}" stroke-width="3.5"/><text x="6" y="${ay-31}" class="t">Speaker</text></g>`;
 const pO=net&&net!='usb'?.22:1,py=bot+34,bx=(x,w,t,u)=>`<rect x="${x}" y="${py-24}" width="${w}" height="48" fill="#24304a" stroke="${net=='usb'?'#ffc857':'#6b4fd8'}" stroke-width="2"/><text x="${x+w/2}" y="${py+(u?-3:5)}" text-anchor="middle" font-weight="700">${t}</text>${u?`<text x="${x+w/2}" y="${py+15}" text-anchor="middle">${u}</text>`:''}`;
 s+=`<g opacity="${pO}"><path d="M136 ${py-8}H${BX+50}V${bot-14}" stroke="${RED}" stroke-width="3.5" fill="none"/><path d="M136 ${py+12}H${BX+110}V${bot-14}" stroke="${BLK}" stroke-width="3.5" fill="none"/>${bx(6,130,'USB-C socket','5V in')}${bx(190,96,'Switch','on red')}${bx(560,222,'2 capacitors, 1000uF','between 5V and GND')}<path d="M${BX+50} ${py-8}H560" stroke="${RED}" stroke-width="3.5"/><path d="M${BX+110} ${py+12}H560" stroke="${BLK}" stroke-width="3.5"/></g>`;
 by+=`<g opacity="${pO}" font-weight="700"><text x="${BX+50}" y="${bot-20}" text-anchor="middle">5V</text><text x="${BX+110}" y="${bot-20}" text-anchor="middle">GND</text></g>`;
 $('dia').innerHTML=`<svg viewBox="0 0 ${W} ${py+34}" role="img" aria-label="Wiring diagram. The same connections are listed in the Wiring tab."><rect x="${BX}" y="40" width="${BW}" height="${bot-54}" fill="#17141f" stroke="#b9a6ff" stroke-width="2"/><text x="${BX+BW/2}" y="28" text-anchor="middle" class="t">ESP32-S3 board</text>${s}${by}</svg>`}

/* ================= right side ================= */
const TB=[['bot','The bot'],['buy','Buy'],['wire','Wiring'],['print','Print'],['build','Build']],MD=[['closed','Finished'],['inside','See inside'],['apart','Take apart']],VW=[['home','Angle'],['front','Front'],['side','Side'],['back','Back']],PG=[['home','Home'],['face','Face'],['answer','Answer'],['email','Email'],['music','Music'],['tasks','Tasks'],['game','Game']],PL=[['left','Knob left'],['right','Knob right'],['press','Press knob'],['pink','Pink button'],['blue','Blue button']];
const segm=(id,a)=>$(id).innerHTML=a.map(x=>`<button data-v="${x[0]}">${x[1]}</button>`).join(''),hx=c=>'#'+c.toString(16).padStart(6,'0');
segm('tabs',TB);segm('modes',MD);segm('views',VW);segm('pages',PG);segm('play',PL);$('cols').innerHTML=FIN.map((c,i)=>`<button data-v="${i}"><i style="background:linear-gradient(135deg,${hx(c[1])} 60%,${hx(c[3])} 60%)"></i>${c[0]}</button>`).join('');
const on=(id,f)=>$(id).onclick=e=>{const b=e.target.closest('button');if(b)f(b.dataset.v)};on('tabs',setTab);on('modes',setMode);on('views',setView);on('play',k=>ACT[k]());on('pages',p=>{clearTimeout(talkT);page=p;note(p=='game'?'Turn the knob to move, press pink to shoot. Arrow keys and space work too.':'');show()});
on('cols',i=>{fin=+i;const c=FIN[fin];for(const[m,v]of[[mBody,c[1]],[mLine,c[2]],[mGold,c[3]]])for(const q of COP.get(m)||[])q.color.set(v);ui();draw()});
lay.onclick=e=>{const b=e.target.closest('button');if(b)pick(D.parts[+b.dataset.i])};$('dia').onclick=e=>{const g=e.target.closest('[data-k]');if(g){net=net==g.dataset.k?null:g.dataset.k;ui()}};
const done=new Set();
$('side').onclick=e=>{const b=e.target.closest('[data-a]');if(!b)return;const[a,v]=b.dataset.a.split(':');if(a=='part'){pick(D.parts.find(p=>p.k==v));}if(a=='net'){net=net==v?null:v;ui()}if(a=='step')setStep(+v);if(a=='tick'){done.has(v)?done.delete(v):done.add(v);ui()}if(a=='tab')setTab(v);if(a=='copy')copy(b)};
const order=()=>'Hello, I would like to order:\n'+BUY.map(b=>`${b[1]} x ${b[0]}${b[5]?` (code ${b[5]})`:''}: ${$$(b[1]*b[2])}`).join('\n')+`\nTotal: ${$$(sumK)}`;
async function copy(b){let ok=true;try{await navigator.clipboard.writeText(order())}catch{const t=document.createElement('textarea');t.value=order();document.body.append(t);t.select();ok=document.execCommand('copy');t.remove()}b.textContent=ok?'Copied':'Could not copy';setTimeout(()=>b.textContent='Copy the order list',1800)}
const pr=D.parts.filter(p=>p.print&&PR[p.k]).map(p=>({k:p.k,n:p.n,s:p.s,g:p.vol/1000*1.24})),gT=pr.reduce((a,p)=>a+p.g,0),hrs=g=>[g/25,g/19.1],hT=[Math.round(gT/25),Math.ceil(gT/19.1)],hm=Math.round((hT[0]+hT[1])/2),hf=h=>h<1?Math.max(10,Math.round(h*6)*10)+' min':h.toFixed(1)+' h';
const SIDE={
 bot:()=>`<div class="bx"><span class="lb">ready to build</span><b class="big">about $${Math.round(sumK+hm)}</b><dl><dt>All parts, at KHMERES</dt><dd>${$$(sumK)}</dd><dt>3D printing, estimate</dt><dd>+ $${hT[0]} to $${hT[1]}</dd><dt>Size</dt><dd>106 x 160 x 90 mm</dd><dt>Screen</dt><dd>2.8" touch</dd><dt>Charger</dt><dd>USB-C, 5V 2A</dd></dl></div>
 <div class="bx"><span class="lb">what the controls do</span><ul class="rows"><li><b>Pink button</b><span>Press to talk, press again to stop.</span><em class="ok">Ready-made firmware</em></li><li><b>Gold knob</b><span>Turn for volume. Press to pause music.</span><em>Our code</em></li><li><b>Blue button</b><span>Stop, and go to the home screen.</span><em>Our code</em></li><li><b>Touch screen</b><span>Tap an email or a task to open it.</span><em>Our code</em></li><li><b>LUMEN sign</b><span>Glows when it listens, talks or plays.</span><em>Our code</em></li></ul></div>
 <div class="bx"><span class="lb">find a part</span><ul class="fd">${partList()}</ul></div>`,
 buy:()=>`<div class="bx"><span class="lb">best shop for this bot</span><b class="big">KHMERES ${$$(sumK)}</b><p>LetStore costs ${$$(sumL)} and does not sell the brass inserts, so you save ${$$(sumL-sumK)}. KHMERES has every part in stock.</p><button class="go" data-a="copy">Copy the order list</button><p class="nt">Send it to KHMERES on Telegram, +855 85 988 788. Delivery in Phnom Penh starts from $1.</p></div>
 ${[['main parts',0],['small parts',1]].map(([t,s])=>`<div class="bx"><span class="lb">${t}</span><table><thead><tr><th>Part</th><th>KHMERES</th><th>LetStore</th></tr></thead><tbody>${BUY.filter(b=>!!b[11]==!!s).map(b=>{const k=cents(b[1]*b[2]),l=b[6]?cents(b[6]*b[7]):null;return`<tr><td>${b[1]>1?b[1]+' x ':''}${b[0]}<small>${b[4]>999?'many':b[4]} in stock</small></td><td class="${l==null||k<=l?'w':''}"><a href="${KH+b[3]}" target="_blank" rel="noopener">${$$(k/100)}</a></td><td class="${l!=null&&l<=k?'w':''}">${l==null?'none':`<a href="${LS+b[8]}" target="_blank" rel="noopener">${$$(l/100)}</a>`}</td></tr>`}).join('')}</tbody></table></div>`).join('')}
 <p class="nt">Gold is the lower price. Buying each part at its cheapest shop costs ${$$(sumB)}, only ${$$(sumK-sumB)} less, so a second delivery is not worth it. Prices and stock are from 27 December 2026. Tools, solder and delivery are not included.</p>`,
 wire:()=>`<p class="nt">Tap a device to see only its wires. Tick a wire when you have connected it.</p>${NET.map(d=>`<div class="bx ${net==d.k?'hot':''}"><button class="lb" data-a="net:${d.k}" aria-pressed="${net==d.k}">${d.n.toLowerCase()}</button><ul class="pins">${d.r.map((r,i)=>{const id=d.k+i;return`<li><button data-a="tick:${id}" role="checkbox" aria-checked="${done.has(id)}"><i style="--c:${r[2]}"></i><span>${r[0]}</span><b>${r[1]}</b></button></li>`}).join('')}</ul><p class="nt">${d.t}</p></div>`).join('')}<p class="nt">Do not use pins 33 to 37 on this board: the chip needs them for its memory.</p>`,
 print:()=>`<div class="bx"><span class="lb">3d printing, estimate</span><b class="big">$${hT[0]} to $${hT[1]}</b><p>${pr.length} pieces on 3 beds, about ${Math.round(gT)} g of plastic and ${hT[0]} to ${hT[1]} hours. No supports. Both shops charge $1 per hour.</p></div><div class="bx"><span class="lb">pieces</span><table><thead><tr><th>Piece</th><th>Weight</th><th>Time</th></tr></thead><tbody>${pr.map(p=>`<tr><td><button class="tx" data-a="part:${p.k}">${p.n}</button><small>${PR[p.k][0]}. ${PR[p.k][1]}</small></td><td>${p.g<1?'1':Math.round(p.g)} g</td><td>${hf((hrs(p.g)[0]+hrs(p.g)[1])/2)}</td></tr>`).join('')}</tbody></table></div><div class="bx"><span class="lb">settings</span><dl><dt>Plastic</dt><dd>PLA or PETG, matte</dd><dt>Layer</dt><dd>0.2 mm</dd><dt>Walls</dt><dd>5</dd><dt>Infill</dt><dd>15 %</dd><dt>Supports</dt><dd>off</dd><dt>Bed 1</dt><dd>3 mm brim on the cabinet</dd><dt>Bed 2</dt><dd>gold from 2.4 mm up</dd></dl></div><p class="nt">Print bed 3 first, to test that the real screen fits. The USB, switch and speaker holes are still estimates, so measure those parts before you print beds 1 and 2.</p>`,
 build:()=>`<div class="bx"><span class="lb">step ${step} of ${STEPS.length}</span><h2>${STEPS[step-1][0]}</h2><p>${STEPS[step-1][1]}</p><p class="tip"><b>Tip</b> ${STEPS[step-1][2]}</p><div class="nx"><button class="go alt" data-a="step:${step-1}" ${step==1?'disabled':''}>Back</button><button class="go" data-a="step:${step==STEPS.length?1:step+1}">${step==STEPS.length?'Start again':'Next step'}</button></div></div><div class="bx"><span class="lb">all steps</span><ol class="st">${STEPS.map((s,i)=>`<li><button data-a="step:${i+1}" aria-pressed="${i+1==step}"><i>${i+1}</i>${s[0]}</button></li>`).join('')}</ol></div><div class="bx"><span class="lb">tools you need</span><p>Soldering iron, solder, wire cutter, small screwdriver, and a multimeter to check the power.</p></div>`};
function partList(){const seen={};return D.parts.map(p=>seen[p.n]?'':(seen[p.n]=1,`<li><button data-a="part:${p.k}" aria-pressed="${sel==p}"><span>${p.n}<small>${p.s}</small></span></button>${sel==p?`<p class="nt">${p.d}</p>`:''}</li>`)).join('')}
function ui(lite){for(const[id,v]of[['tabs',tab],['modes',mode],['views',mode=='build'?'':view],['pages',page],['cols',String(fin)]])for(const b of $(id).children)b.setAttribute('aria-pressed',b.dataset.v==v);if(lite)return;const y=$('side').scrollTop;$('side').innerHTML=SIDE[tab]();$('side').scrollTop=y;if(tab=='wire')dia()}
new ResizeObserver(size).observe(stage);document.body.dataset.tab=tab;look();size();need=false;ui();
const ready=()=>{D.sign();drawScreens();draw()};world.onload=ready;world.src=document.getElementById('w').src;document.fonts.load('600 40px Pix').then(()=>Promise.all([document.fonts.load('400 40px Cove'),document.fonts.load('700 40px Cove')])).then(ready);ready();
window.BOT={REPORT,D,S,setTab,setMode,setView,setStep,ACT,G,tickG,page:p=>{page=p;show()},fin:i=>$('cols').children[i].click(),sums:{sumK,sumL,sumB,gT,hT,hm},order,pr};
