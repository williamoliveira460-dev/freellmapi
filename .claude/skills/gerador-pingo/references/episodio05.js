import * as T from 'three'
import {GLTFExporter} from 'three/examples/jsm/exporters/GLTFExporter.js'
const $=id=>document.getElementById(id),stage=$('stage'),scene=new T.Scene,cam=new T.PerspectiveCamera(32,1,.01,100),r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
stage.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
function resize(){let w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
r.setSize(720,1280);cam.aspect=9/16;cam.updateProjectionMatrix()
scene.add(new T.HemisphereLight(0xfffaff,0xb7a7e8,1.7))
for(let [x,y,z,c,p] of [[-4,6,4,0xffe1c5,2.2],[4,3,-3,0x75eaff,4],[0,1,5,0xffffff,.5]]){let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
const dark=0x29164c,mint=0x00efb5,gold=0xffa500,ink=0x150e27,white=0xfff6ea,sphere=new T.SphereGeometry(1,24,16),box=new T.BoxGeometry,materials={},sin=Math.sin,pi=Math.PI
function node(p,n,x=0,y=0,z=0,g,c){let a=g?new T.Mesh(g,materials[c]??=new T.MeshStandardMaterial({color:c,roughness:.64,emissive:c===mint?0x006249:0})):new T.Group;a.name=n;a.position.set(x,y,z);p.add(a);return a}
function ball(p,n,c,x,y,z,w,h,d,g=sphere){let a=node(p,n,x,y,z,g,c);a.scale.set(w,h,d);return a}
let root=node(scene,'Pingo'),body=node(root,'Tronco',0,1.04),head=node(body,'Cabeca',0,1.78)
let profile=[[0,-.95],[.62,-.94],[1,-.79],[1.16,-.5],[1.16,-.15],[1,.25],[.65,.6],[.32,.94],[.2,1.12]]
let geo=new T.LatheGeometry(new T.SplineCurve(profile.map(v=>new T.Vector2(...v))).getPoints(60),64)
ball(head,'Rosto',dark,0,0,0,1,1,.79,geo)
let crest=node(head,'Topete',0,1.05)
for(let i=0;i<=24;i++){let u=i/24,w=.21-.128*u;ball(crest,'Curva'+i,i<7?dark:mint,.24*sin(u*4.5),.55*sin(u*2.7),0,w,w,w)}
let pixel=ball(head,'Pixel',mint,0,1.94,0,.18,.18,.18,box)
for(let i=0;i<4;i++)ball(body,'Colete'+i,gold,0,.12+i*.24,0,.62-i*.025,.245,.45)
ball(body,'Gola',gold,0,.91,0,.65,.23,.49)
ball(body,'Zip',ink,0,.45,.452,.05,.89,.039,box)
ball(body,'Puxador',ink,0,.65,.5,.15,.22,.08,box)
ball(body,'Cursor',mint,0,.65,.55,.04,.15,.02,box)
let sides=[-1,1].map(s=>{
let k=s<0?'D':'E',eye=node(head,'Olho'+k,s*.435,-.065,.81)
eye.rotation.y=s*.25
ball(eye,'Esclera'+k,white,0,0,0,.365,.427,.18)
let pupil=ball(eye,'Pupila'+k,ink,-s*.05,0,.156,.162,.222,.068)
ball(pupil,'Brilho'+k,white,-.32,.43,.89,.21,.19,.16)
let brow=node(head,'Sobrancelha'+k,s*.42,.46,.603)
brow.rotation.y=s*.38
for(let i=-6;i<=6;i++)ball(brow,'Arco'+k+(i+6),mint,i*.039,.083-i*i*.0025,0,.052,.056-.004*Math.abs(i),.055)
for(let j=0;j<3;j++)ball(head,'Sarda'+k+j,mint,s*(.74+.095*j),-.48+.12*(j%2),.712-.09*j,.068,.068,.059,box)
let arm=node(body,'Ombro'+k,s*.51,.67),el=node(arm,'Cotovelo'+k,0,-.46),hand=node(el,'Pulso'+k,0,-.39)
ball(arm,'Braco'+k,dark,0,-.21,0,.148,.35,.15)
ball(el,'Antebraco'+k,dark,0,-.2,0,.137,.32,.14)
ball(hand,'Palma'+k,dark,0,-.08,0,.175,.18,.125)
for(let j=-1;j<=1;j++)ball(hand,'Dedo'+k+(j+1),dark,j*.116,-.235,0,.068,.146-.026*Math.abs(j),.073).rotation.z=j*.19
ball(hand,'Polegar'+k,dark,-s*.155,-.06,.07,.085,.133,.081).rotation.z=-s*.55
let hip=node(body,'Quadril'+k,s*.26,0),knee=node(hip,'Joelho'+k,0,-.44),foot=node(knee,'Tornozelo'+k,0,-.43)
ball(hip,'Coxa'+k,dark,0,-.21,0,.17,.36,.17)
ball(knee,'Canela'+k,dark,0,-.2,0,.145,.32,.145)
ball(foot,'Tenis'+k,dark,0,0,.083,.215,.17,.33)
ball(foot,'Sola'+k,mint,0,-.105,.09,.22,.065,.333)
return {s,k,eye,pupil,brow,arm,el,hand,hip,knee,foot}})
let mouth=ball(head,'Boca',ink,0,-.58,.895,.15,.14,.054)
ball(mouth,'Lingua',0xff5480,0,-.52,.7,.62,.33,.32)
const v={},defaults={}
function control(id,title,items,p='controls',def=0){let l=document.createElement('label');l.textContent=title;let a=document.createElement(items?'select':'input');if(items)items.split('|').forEach(t=>a.add(new Option(t,t)));else Object.assign(a,{type:'range',min:-100,max:100,value:def});$(p).append(l,a);defaults[id]=v[id]=a;defaults[id]=a.value;return a}
let motion=control('move','Movimento','Respirar|Flutuar|Andar|Correr|Saltar|Acenar|Apontar|Digitar|Desviar'),face=control('face','Expressão','Curioso|Feliz|Surpreso|Bravo|Triste|Assustado|Piscando|Falando'),camera=control('cam','Câmera','Corpo inteiro|Plano médio|Rosto|Olhos|Perfil|Contra-plongée|Órbita 120°|Abertura 3 s')
for(let [id,t] of Object.entries({x:'Olhar horizontal',y:'Olhar vertical',neck:'Pescoço',tilt:'Inclinação do tronco',...Object.fromEntries(['D','E'].flatMap(k=>['Ombro','Cotovelo','Pulso','Quadril','Joelho','Tornozelo'].map(n=>[n+k,n+' · '+k])))}))control(id,t,null,'joints')
const val=id=>+v[id].value/100,durations=[3,3,1.2,.6,1.2,2,2,1,1.5]
function pose(t){
let m=motion.selectedIndex,f=face.selectedIndex,b=t*2*pi/durations[m],a=sin(b),run=m===3,walk=m===2||run,jump=m===4?(1-Math.cos(b))/2:0
body.position.y=1.04+(walk?(run?.14:.062)*a*a:m===1?.34+.12*a:.014*a)+jump*.84
body.rotation.set(val('tilt')+(run?.21:0),walk?.12*a:0,m===8?-.49*jump-.48*(1-Math.cos(b))/2:0)
head.rotation.set(-body.rotation.x*.6,val('neck'),f===0?-.085:0)
pixel.position.y=1.94+.064*a;pixel.rotation.y=b
crest.rotation.z=.09*a
mouth.scale.set(...[[.105,.104],[.26,.132],[.16,.208],[.205,.043],[.129,.05],[.19,.216],[.135,.06],[.17,.05+.14*Math.abs(sin(4*b))]][f],.054)
for(let {s,k,eye,pupil,brow,arm,el,hand,hip,knee,foot} of sides){
let q=s*a
eye.scale.y=f===6?1-.94*Math.pow(Math.max(0,Math.cos(b)),16):f===3?.76:1
pupil.position.x=-s*.045+.135*val('x');pupil.position.y=.137*val('y');pupil.scale.x=f===5?.092:.162
brow.rotation.z=s*[-.25,0,0,.52,-.46,-.39,0,0][f]
brow.position.y=.445+(f===2?.084:f===3?-.108:f===0?s*.052:0)
arm.rotation.z=s*(.19+val('Ombro'+k)*2.8+(m===5&&s===1?2.14+.23*a:m===6&&s===1?1.36:m===1?.84:jump*1.56))
arm.rotation.x=walk?-q*(run?.93:.51):m===7?-.86+.13*sin(4*b)*s:0
el.rotation.x=-(run?1.17:m===7?.68:.22)-val('Cotovelo'+k)*1.8
hand.rotation.z=val('Pulso'+k)*1.6+(m===5&&s===1?.48*sin(3*b):0)
hip.rotation.x=val('Quadril'+k)*1.6+(walk?q*(run?.96:.54)-.21:0)-jump*.82
knee.rotation.x=val('Joelho'+k)*1.6+(walk?Math.max(0,-s*Math.cos(b))*(run?1.53:.65):0)+jump*1.45
foot.rotation.x=val('Tornozelo'+k)-.48*knee.rotation.x
}}
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
const city=node(scene,'city'),car=node(scene,'GT'),bus=node(scene,'bus'),blue=0x15304f,red=0xe92b36
function block(p,c,x,y,z,w,h,d,b=0){return node(p,'',x,y,z,b?new RoundedBoxGeometry(w,h,d,2,b):new T.BoxGeometry(w,h,d),c)}
function glow(o,c){o.material=new T.MeshBasicMaterial({color:c});return o}
function tex(w,h,fn){let a=document.createElement('canvas');a.width=w;a.height=h;fn(a.getContext('2d'));let t=new T.CanvasTexture(a);t.colorSpace=T.SRGBColorSpace;return t}
let seed=342
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function ramp(g,h,colors){let a=g.createLinearGradient(0,0,0,h);colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
function facade(i,h){
return tex(256,768,g=>{
let n=5+Math.floor(rand()*5),m=Math.round(h*1.3),w=256/n,b=768/m
g.fillStyle=ramp(g,768,[['#314067','#5c6790','#e18a76','#513c67','#221f40'],['#26294c','#286087','#94b5c3','#51577e','#262344'],['#624877','#cd7569','#ffc183','#764460','#201d3f']][Math.abs(i)%3]);g.fillRect(0,0,256,768)
g.fillStyle='#fff6ca22';g.beginPath();g.moveTo(0,430);g.lineTo(256,80);g.lineTo(256,180);g.lineTo(0,530);g.fill()
for(let x=0;x<n;x++)for(let y=0;y<m;y++){
g.fillStyle=rand()<.22?(rand()<.6?'#ffd489':'#fff1ba'):(rand()<.55?'#14203960':'#00000009')
g.fillRect(x*w,y*b,w,b)
g.fillStyle='#24203f99';g.fillRect(x*w,y*b,w,b*.16);g.fillRect(x*w,y*b,3,b)
g.fillStyle='#ffedce66';g.fillRect(x*w,y*b,w,1.5)
}
})
}

let sky=tex(4,512,g=>{let a=g.createLinearGradient(0,0,0,512);['#645ab5','#ee87a1','#ffbf78','#fff0ad','#ef9a83'].forEach((c,i)=>a.addColorStop(i/4,c));g.fillStyle=a;g.fillRect(0,0,4,512)})
scene.fog=new T.FogExp2(0xffb58d,.028)
let road=block(city,0x433f5b,0,-.11,-40,70,.22,180)
let towers=[],wheels=[],jets=[]
for(let s of [-1,1]){
block(city,0xaaa2ab,6*s,0,-40,2,.3,180)
glow(block(city,gold,s*4.9,.01,-40,.09,.02,180),0xffbc65)
for(let i=-7;i<24;i++){
block(city,white,1.82*s,.01,-5*i,.1,.02,2.2)
for(let j=0;j<2;j++){
let h=5+Math.abs(sin(i*74+s*31+j))**2*17+j*8,z=-6*i+2*j,x=s*(9.4+j*5),p=node(city,'',x,0,z)
let map=facade(i+j,h)
let o=block(p,blue,0,h/2,0,4.7,h,5.6);o.material=new T.MeshLambertMaterial({map})
block(p,blue,0,h,0,3,.6,4);glow(block(p,white,-s*2.36,h/2,2.68,.06,h,.12),i%2?0xff9977:0x78dfff)
towers.push([p,Math.abs(sin(i*7+s))*19+j*7])
}
if(i%2===0&&s<0){let lamp=node(city,'Lamp');block(lamp,blue,s*5.4,2,-5*i,.09,4,.09);glow(block(lamp,white,s*5,4,-5*i,1,.1,.19),0xffeeaf)}
}
}
function tire(p,x,y,z,R){let a=node(p,'',x,y,z);for(let [rad,d,c] of [[R,.31,ink],[R*.68,.33,0x8996b8],[R*.43,.34,blue],[R*.19,.35,gold]])node(a,'',0,0,0,new T.CylinderGeometry(rad,rad,d,32),c).rotation.z=pi/2;return a}
block(bus,0xff9822,0,1.73,0,3,3.05,7,.29)
block(bus,blue,0,2.12,0,3.04,1.5,7.04,.18)
block(bus,white,0,3.25,0,2.95,.17,6.9,.08)
for(let i=-3;i<=3;i++)block(bus,ink,0,2.12,i*.93,3.07,1.52,.09)
block(bus,ink,0,3,-3.48,1.8,.33,.09)
for(let i=-4;i<=4;i++)glow(block(bus,white,i*.15,3,-3.54,.09,.15,.03),gold)
block(bus,ink,0,.54,-3.5,2.9,.24,.15,.06)
block(car,red,0,.6,0,2.65,.77,4.85,.31)
block(car,blue,0,1.01,.19,2.22,.89,2.86,.44)
block(car,red,0,1.435,.17,2,.128,2.1,.06)
block(car,ink,0,.32,0,2.68,.18,4.8,.08)
block(car,ink,0,.78,2.39,2.5,.26,.12,.05)
for(let s of [-1,1]){
for(let j of [-1,1]){tire(bus,s*1.43,.48,2.1*j,.48);wheels.push(tire(car,s*1.27,.445,1.5*j,.445));glow(block(car,white,s*.84,.795,j*2.45,.73,.1,.08,.04),j>0?0xff435e:0xfff8cc)}
glow(block(bus,white,s*1.04,.96,-3.51,.58,.3,.09,.04),0xfffac1)
block(car,red,s*1.06,1.2,.54,.09,.55,.18)
let jet=node(car,'',s*.76,.49,2.45);jets.push(jet)
node(jet,'',0,0,0,new T.CylinderGeometry(.32,.32,.5,28),blue).rotation.x=pi/2
glow(ball(jet,'',mint,0,0,.25,.267,.267,.085),0x12bcff)
glow(ball(jet,'',white,0,0,.54,.16,.16,.54),0xceffff)
}
let shadowMap=tex(128,128,g=>{let a=g.createRadialGradient(64,64,0,64,64,64);a.addColorStop(0,'#150930ca');a.addColorStop(1,'#15093000');g.fillStyle=a;g.fillRect(0,0,128,128)})
function shade(p,w,h,y){let a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}));a.rotation.x=-pi/2;a.position.y=y;p.add(a);return a}
let feet=shade(scene,2.3,1.6,.03),cs=shade(scene,4,7,.03);shade(bus,5,9,.04)
let sun=glow(ball(scene,'',white,0,0,0,1.87,1.87,1.87),0xfffbc3);sun.material.fog=false
let scenery=node(city,'Street'),leaves=new T.DodecahedronGeometry(1,0)
for(let i=-4;i<19;i++){
let z=-5*i
for(let s of [-1,1]){
if(s===1&&z>-12)continue
let x=s*6
block(scenery,0x453045,x,1,z,.16,2,.16)
block(scenery,0x333451,x,.32,z,1,.42,1)
for(let k=0;k<4;k++)ball(scenery,'', [0x15535b,0x167769,0x45ab79,0x99bf66][k],x+.35*sin(k*2),1.93+.26*k,z+.3*sin(i+k),.85,.84,.83,leaves)
if(i%2===0){
block(scenery,0x282746,x,4,z+.8,.095,8,.095)
glow(block(scenery,white,x,6,z+.8,.12,3,.17),0xffce8a)
}
}}
let asphalt=tex(512,512,g=>{g.fillStyle='#36304b';g.fillRect(0,0,512,512);for(let i=0;i<18000;i++){g.fillStyle=rand()<.5?'#b9a7b11a':'#110c2922';g.fillRect(rand()*512,rand()*512,rand()*7,2)}})
asphalt.wrapS=asphalt.wrapT=T.RepeatWrapping;asphalt.repeat.set(9,24)
road.material=new T.MeshStandardMaterial({map:asphalt,roughness:.47})
for(let i=-4;i<=4;i++)block(scenery,white,i,.013,-9,.58,.01,2)
let cabs=[]
for(let i=0;i<8;i++){
let a=node(city,'Cab')
block(a,[0x1994a2,0xffba33,0x9d95df,white][i%4],0,.46,0,1.43,.67,2.85,.18);block(a,blue,0,.85,0,1.22,.68,1.73,.23)
for(let s of [-1,1]){glow(block(a,white,s*.46,.5,1.42,.33,.12,.045),0xffedbe);for(let k of [-1,1])ball(a,'',ink,.68*s,.27,k*.94,.13,.27,.27)}
shade(a,2.8,4,.025);cabs.push(a)
}
let haze=tex(256,256,g=>{let a=g.createRadialGradient(128,128,0,128,128,128);a.addColorStop(0,'#fff6c7fc');a.addColorStop(.24,'#ffa05c77');a.addColorStop(1,'#fb734300');g.fillStyle=a;g.fillRect(0,0,256,256)})
function halo(p,x,y,z,w,c,map=haze){let a=new T.Sprite(new T.SpriteMaterial({map,color:c,transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false}));a.position.set(x,y,z);a.scale.setScalar(w);p.add(a);return a}
halo(sun,0,0,1.2,6,white);sun.material.color.set(0xffffff)
for(let s of [-1,1]){
halo(bus,s*1.04,.96,-3.58,1.5,white)
halo(car,s*.88,.79,2.5,.84,0xff3624)
block(bus,ink,s*1.57,1.93,-3.44,.2,.52,.18,.08)
block(bus,red,0,1.21,0,3.06,.09,6.99)
block(car,red,s*.98,1.08,2,.1,.45,.24)
block(car,ink,s*1.25,1.31,2,.08,.16,.48)
for(let k=0;k<4;k++)block(car,ink,s*(.08+k*.12),.33,2.47,.057,.23,.16)
}
block(car,red,0,1.29,2,2.57,.081,.36,.04)
block(car,ink,0,.61,2.44,.77,.31,.06)
for(let i=0;i<3;i++)block(bus,ink,0,.8+i*.11,-3.52,1.15,.056,.04)
function panel(p,z,y,w,h,txt,col){
let map=tex(512,128,g=>{g.fillStyle='#19152b';g.fillRect(0,0,512,128);g.font='bold 85px sans-serif';g.fillStyle=col;g.textAlign='center';g.fillText(txt,256,96,495)})
let a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));p.add(a);a.position.set(0,y,z);if(z<0)a.rotation.y=pi
}
panel(bus,-3.56,3,1.8,.36,'05 EXPRESS','#ffca49');panel(car,2.485,.62,.72,.24,'PINGO','#c1fefa')
materials[red].roughness=.23;materials[blue].roughness=.21
for(let jet of jets){
jet.children[2].visible=false
for(let k=0;k<3;k++){
let a=node(jet,'',0,0,.87,new T.ConeGeometry(.15+.07*k,1.28,24,1,true),white);a.rotation.x=pi/2
a.material=new T.MeshBasicMaterial({color:[0xeaffff,0x44ecff,0x008aff][k],transparent:true,opacity:[.96,.56,.28][k],blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide})
}
halo(jet,0,0,.39,1.5,0x00daff)
}
let bits=Array.from({length:54},(_,i)=>glow(block(scene,mint,0,0,0,.06,.06,.06),i%2?0xffca62:0x45ffda))

let output=document.createElement('canvas');output.width=720;output.height=1280;let g=output.getContext('2d')
const skyArt=tex(900,1600,c=>{
c.fillStyle=ramp(c,1600,['#393977','#9453a3','#ff8984','#ffd18b','#ffc078','#ee9096']);c.fillRect(0,0,900,1600)
for(let i=0;i<23;i++){
 let x=rand()*1100-100,y=rand()*670,w=60+rand()*160
 c.fillStyle=ramp(c,1600,['#ffb5b532','#ffdfae65','#ffffff26'])
 for(let k=0;k<12;k++){c.beginPath();c.ellipse(x+rand()*w,y+rand()*14,w*rand()*.52,4+rand()*12,-.07,0,2*pi);c.fill()}
}
})
let facades=['CAFÉ','LUME','PIXEL','05','NOVA','BYTE'],neons=[0xff9970,0x6dfff1,0xff6682,0xffdc8d]
for(let [idx,[p]] of towers.entries()){
 let i=idx>>1,s=Math.sign(p.position.x),h=p.children[0].position.y*2,k=(i+3)%4,c=neons[k]
 if(idx%2===0){
 let shop=block(p,0x142542,-s*2.34,1.45,0,.33,2.76,5.65)
 for(let j=-2;j<3;j++){
 let pane=block(p,blue,-s*2.53,1.23,j*1.08,.05,1.82,.95)
 pane.material=new T.MeshBasicMaterial({map:tex(32,64,g=>{g.fillStyle=ramp(g,64,['#ffedbd','#ffb867','#7d3c58','#222039']);g.fillRect(0,0,32,64);g.fillStyle='#452849';g.fillRect(0,40,32,3);g.fillRect(3,30,6,10);g.fillRect(16,37,16,4)})})
 }
 block(p,0x252442,-s*2.79,2.28,0,.78,.14,5.64)
 glow(block(p,white,-s*3.19,2.26,0,.04,.082,5.64),c)
 let sign=node(p,'',-s*2.53,2.59,0);sign.rotation.y=-s*pi/2
 panel(sign,.02,0,2.5,.55,facades[i%6],['#ffcf74','#7bfff4','#ffa4bc','#fff4ca'][k])
 if(i%3===0){block(p,ink,-s*2.9,4.9,1.4,1.04,3.3,.25);for(let d of [-1,1])glow(block(p,c,-s*2.9,4.9,1.4+d*.13,.87,3.1,.02),c)}
 if(k===1||k===3){for(let l=4;l<h;l+=k===1?2:3){block(p,0x262741,0,l,0,4.94,.17,5.8);glow(block(p,c,0,l+.084,0,4.96,.038,5.82),c)}}
 if(k===0){for(let l=-2;l<=2;l++)block(p,0x2b3657,-s*2.39,h*.5,l*1.17,.14,h,.115)}
 }
 if(k===2||k===1){
 for(let m=0;m<3;m++){block(p,blue,0,h+.6+m,0,3.5-m*.85,1.17,3.8-m*.9);glow(block(p,c,0,h+1+m,0,3.52-m*.85,.075,3.82-m*.9),c)}
 block(p,blue,0,h+4,0,.095,3,.095);glow(ball(p,'',red,0,h+5.5,0,.13,.13,.13),0xff4761)
 }else if(k===3){glow(block(p,c,0,h+.15,0,4.78,.16,5.65),c)}
}
let shine=tex(128,512,g=>{for(let i=0;i<480;i++){g.fillStyle='rgba(255,255,255,'+rand()*.46+')';let w=rand()*45;g.fillRect(64-w+rand()*22-11,rand()*512,w*2,rand()*6)}})
for(let i=0;i<21;i++){
 let a=new T.Mesh(new T.PlaneGeometry(1.7,5.75),new T.MeshBasicMaterial({map:shine,color:neons[i%4],transparent:true,opacity:.23,blending:T.AdditiveBlending,depthWrite:false}))
 a.rotation.x=-pi/2;a.position.set((i%2?1:-1)*4.04,.018,18-i*4.75);scenery.add(a)
}
let ribbon=[]
for(let s of [-1,1]){
let tube=block(car,white,s*.76,.5,3.8,.12,.11,2.7)
tube.material=new T.MeshBasicMaterial({color:0x80faff,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false})
ribbon.push(tube)
}
let roofShade=shade(car,1.57,.98,1.507)
let shock=node(scene,'impact')
for(let i=0;i<14;i++){
 let a=glow(block(shock,white,0,0,0,.028,.036,.32),i%2?0xffea99:0x88fffb)
 a.rotation.y=i*pi/7
}
let warp=new T.Group;body.add(warp);warp.position.y=.72
for(let o of [...body.children])if(o!==warp&&!o.name.startsWith('Quadril'))warp.attach(o)

const smile=node(head,'Smile',0,-.526,.914,new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(-.21,.038,-.031),new T.Vector3(0,-.075,.006),new T.Vector3(.21,.038,-.031)]),24,.026,8,false),ink)
import {FontLoader} from 'three/examples/jsm/loaders/FontLoader.js'
import {TextGeometry} from 'three/examples/jsm/geometries/TextGeometry.js'
import typeface from 'three/examples/fonts/helvetiker_bold.typeface.json'
const font=new FontLoader().parse(typeface)
let forest=node(scene,'Mata'),wire=node(scene,'Azul'),growth=[],falls=[],birds=[],letters=[],dust=[]
for(let [p] of towers){
 let b=p.children[0];if(p.position.z> -55)continue
 let e=new T.LineSegments(new T.EdgesGeometry(b.geometry),new T.LineBasicMaterial({color:0x53edff}))
 e.position.copy(p.position);e.position.y=b.position.y;wire.add(e)
 for(let k=1;k<6;k++)glow(block(wire,white,p.position.x,b.position.y*k/3,p.position.z,4.76,.022,5.66),0x2695fa)
}
const horizon=tex(8,512,c=>{c.fillStyle=ramp(c,512,['#31c2ec','#adf3eb','#fff2b7','#70ccb1']);c.fillRect(0,0,8,512)})
function rock(p,c,x,y,z,w,h,d){return ball(p,'',c,x,y,z,w,h,d,leaves)}
block(forest,0x27b7c2,0,-.4,-7,55,.42,45)
rock(forest,0x408955,0,-.64,0,4.8,.72,3.5)
block(forest,0x71be4f,0,-.21,0,5,.42,3.2,.21)
for(let i=0;i<56;i++){
 let x=rand()*22-11,z=-5-rand()*9,h=2+rand()*6
 rock(forest,[0x357569,0x326463,0x234f56][i%3],x,0,z-6,2,h,2)
 rock(forest,0x70b541,x,h*.8,z-6,1.74,.61,1.54)
}
for(let i=0;i<44;i++){
 let s=i%2?1:-1,x=s*(2.7+rand()*7),z=1-rand()*15,h=3.7+rand()*6,p=node(forest,'Tronco',x,-.8,z)
 let b=block(p,0x784631,0,h/2,0,.52,h,.53)
 b.rotation.z=.08*sin(i)
 for(let k=0;k<6;k++)rock(p,[0x0c7059,0x2ba654,0x77c742,0xaed94a][k%4],.94*sin(k*8+i),h+k*.27,.78*sin(k*2),1.64,1.14,1.42)
 growth.push(p)
}
for(let i=0;i<84;i++){
 let x=(i%2?1:-1)*(1.65+rand()*3),z=rand()*4-2
 rock(forest,[0x20995e,0x77c846,0x467d48][i%3],x,.06,z,.37,.48*rand(),.42)
 if(i%3===0)rock(forest,i%2?0xff6065:gold,x,.43,z,.094,.085,.072)
}
for(let i=0;i<34;i++){
 let x=1.35+(i-17)*.126,h=6.9-.52*Math.abs(sin(i*.09))
 let a=block(forest,[0x70ddf2,0xa9fafa,0x43bce8,0xe6ffff][i%4],x,h/2-.2,-8.5+rand()*.24,.175,h,.19)
 let b=rock(forest,0xd7ffff,x,-.12,-8.19,.42,.51,.58)
 let drop=glow(block(forest,white,x,2,-8.08,.042,.19+rand()*.73,.048),0xeeffff)
 falls.push([b,drop]);rock(forest,0x3b7871,x,h-.74,-9.36,.86,.82,.96)
}
for(let i=0;i<5;i++){
 let a=node(forest,'Ave');for(let s of [-1,1])ball(a,'',0x124957,s*.16,0,0,.19,.041,.08)
 birds.push(a)
}
let goldFace=new T.MeshStandardMaterial({color:0xffcc32,roughness:.27}),orange=new T.MeshStandardMaterial({color:0xf3661f})
for(let i=0;i<4;i++){
 let geo=new TextGeometry('AULA'[i],{font,size:.69,height:.22,bevelThickness:.034,bevelSize:.029,bevelSegments:3});geo.center()
 let a=new T.Mesh(geo,[goldFace,orange]);forest.add(a);letters.push(a)
}
for(let i=0;i<285;i++){let a=block(scene,[dark,mint,gold,0x523479][i%4],0,0,0,.08,.08,.08);dust.push([a,rand()-.5,rand(),rand()-.5])}
let black=new T.Color(0x06112d),clean=new T.Color(0xffffff)
let ground=shade(forest,1.82,.7,.09)
let digital=tex(720,1280,c=>{c.fillStyle=ramp(c,1280,['#020923','#08194b','#125ca3']);c.fillRect(0,0,720,1280)})
function rect(x,y,w,h,rad,color){g.fillStyle=color;g.beginPath();g.roundRect(x,y,w,h,rad);g.fill()}
function txt(s,x,y,size,c='#ffffff',align='left'){g.fillStyle=c;g.textAlign=align;g.font='bold '+size+'px sans-serif';g.fillText(s,x,y)}
function cursor(x,y){g.save();g.translate(x,y);g.lineWidth=5;g.strokeStyle='white';g.fillStyle='#ff294e';g.beginPath();for(let [x1,y1] of [[0,0],[9,96],[31,75],[53,112],[72,101],[50,66],[83,61]])g.lineTo(x1,y1);g.closePath();g.fill();g.stroke();g.restore()}

forest.visible=wire.visible=false
for(let [a] of dust)a.visible=false
window.frame=actual=>{
let F=Math.min(actual,359)

let E=(a,b)=>T.MathUtils.smoothstep(F,a,b),t=F/24,u=E(96,156),j=E(202,241),fly=Math.pow(Math.max(0,(F-300)/59),1.6),y=12*fly,z=F<204?0:-(F-204)*.17-51*fly
let angle=2*pi/3*(E(75,166)-1),hop=4.85*4*Math.min(1,Math.max(0,(F-202)/39))*Math.min(1,Math.max(0,(241-F)/39)),height=(.55+.1*sin(4*t))*(1-E(91,108))+hop+1.51*j+y
city.visible=F>=94;city.scale.set(1,1,1);road.scale.x=.001+E(94,108)
for(let [p,d] of towers){p.scale.y=.001+E(104+d,135+d);p.visible=!(F>=168&&F<241&&p.position.x>0)}
scene.background=F<95?new T.Color(0xffffff):skyArt
sun.visible=F>=95;sun.position.set(4.4,6+y*.76,z-38)
scene.children[1].color.set(0xffe1c5).lerp(new T.Color(0xffa45e),u)
scene.children[2].intensity=4+3*u
bus.visible=F>=142;bus.position.set(-1.35,0,6.6+(200-F)*.29)
car.visible=F>=153;car.position.set(1.35,y,z+Math.max(0,241-F)*.16*(1-j))
cs.position.set(car.position.x,.025,car.position.z);cs.visible=car.visible&&F<309
for(let a of wheels){a.position.y=.445+.24*E(268,288);a.scale.setScalar(1-.999*E(268,290))}
for(let a of jets){a.scale.setScalar(.001+E(278,299));a.scale.z*=1+(2+.2*sin(F*2))*E(299,321)}
root.position.set(-1.35+2.7*j,height,z)
root.rotation.y=(F<72?0:angle)+.064*sin(3*t)+2*pi*j+(F>=168&&F<241?1.47*(1-j):0)
root.scale.setScalar(.72)
feet.visible=F>=102;feet.position.set(root.position.x,F<241?.026:y+1.505,z);feet.material.opacity=1-Math.min(1,hop)
motion.selectedIndex=0;face.selectedIndex=F<33?0:F<110?2:F<183?1:F<241?5:F<255?3:F<306?0:1
pose(t)
let gaze=E(4,12)-2*E(17,26)+E(31,37),down=E(32,44)-E(65,77)+E(255,271)-E(292,307)
head.rotation.x=.43*down-.17*E(301,334);head.rotation.y=.16*gaze-.36*(E(168,189)-E(202,220))
body.position.y-=.28*(E(196,203)-E(203,210)+E(236,242)-E(242,252))
mouth.scale.y*=1+.32*sin(t*27)
for(let {s,arm,hip,knee,pupil,eye} of sides){
pupil.position.x+=.11*gaze;pupil.position.y-=.125*down
eye.scale.y*=1-.95*Math.exp(-((F%79-60)**2)/3)
arm.rotation.z=s*(.35+.15*sin(t*4)+.51*(1-E(70,106))+1.74*(E(185,204)-E(241,255))+1.63*E(299,330))
hip.rotation.x=s*(.27*sin(t*5)*(1-E(82,108))+hop*.16);knee.rotation.x=hop*.17
}
let X=root.position.x
function view(x,h,d,tx,ty,tz=0){cam.position.set(x,h,d+z);cam.lookAt(tx,ty,tz+z)}
if(F<72){let k=E(2,23),l=E(34,69);let D=7.22-2.62*k+3.58*l;view(X+D*sin(angle),2.67-.79*l,D*Math.cos(angle),X,2.67-.81*l)}
else if(F<168){let D=8.18+1.65*sin(pi*E(72,168));view(X+D*sin(angle),1.88+1.7*sin(pi*E(72,168)),D*Math.cos(angle),X,1.86)}
else if(F<196){view(X+3.2,1.55,-8.9+.85*E(168,194),X,1.96,1.8);root.rotation.y=2.9-1.43*E(181,196);head.rotation.y=-.82*E(176,194)}
else if(F<241){let D=11.6-1.45*E(204,218)+.9*sin(pi*j);view(X+D,2.2+hop*.66,4.3,X,1.78+height*.87,.71*(1-E(202,217)))}
else if(F<264)view(X+3-1.6*E(241,264),1.12+.15*sin((F-241)*.65)*(1-E(242,252)),9.8-E(241,264),X,2.59)
else if(F<298)view(X+3.65*(1-E(264,298)),.87,6.6+1.95*E(264,298),X,.77,1.7)
else view(X+.8*sin(fly*4),y+2.55-1.12*sin(fly*pi),12.3+1.3*fly,X,y+2.52)
scenery.scale.y=.001+E(113,142);for(let a of city.children)if(a.name==='Lamp')a.scale.y=.001+.999*E(116,140)
for(let [i,a] of cabs.entries()){
a.position.set(i%2?3.52:-3.52,0,i%2?-14-i*10+(F-144)*.09:15-i*12-(F-144)*.16)
a.visible=F>132&&!(F>=168&&F<241&&i%2)&&Math.abs(a.position.z-z)>4
}
for(let [i,a] of bits.entries()){
let q=((F+i*17)%38)/38,rad=1.5+q*2.5
a.visible=F>=92&&F<151||F>=304
if(F<151){a.position.set(X+rad*sin(i*3),q*4,rad*Math.cos(i*3));a.scale.setScalar(sin(pi*q)*(1-E(130,151)))}
else{a.position.set(X+(i%2?1:-1)*(.74+q*sin(i)*.37),y+.5+.19*sin(i*3),z+2.9+q*5);a.scale.set(.45,.45,4+q*5)}
a.rotation.y=F<151?i+q*3:0
}
const pulse=(a,b,c)=>E(a,b)-E(b,c),peak=(f,w)=>Math.exp(-(((F-f)/w)**2)),air=E(201,211)-E(232,241),floating=1-E(92,108)
let load=pulse(191,199,203),land=pulse(240,245,255),boost=pulse(292,300,314)
let brace=.34*load+.31*land+.15*boost+.158*pulse(106,111,119)+.045*E(300,350)
let stretch=.058*peak(204,3)+.043*peak(239,3)-.11*land-.088*load-.044*boost
let worry=E(173,183)-E(198,203),joy=E(311,329),wind=E(299,328)
let glance=E(3,7)-2*E(16,20)+E(30,34)+.83*pulse(118,131,150)-.95*pulse(171,178,189)+.71*pulse(251,256,262)
let nod=E(29,40)-E(62,75)+.68*pulse(87,99,118)-.48*pulse(123,145,162)+pulse(249,262,291)-.41*joy
let yaw=angle+.24*pulse(123,137,160)
if(F>=168)yaw=2.83-1.48*E(182,197)-.39*load+(2*pi-1.35)*E(203,237)
root.rotation.y=yaw
root.scale.setScalar(.72)
let sink=F>=241?-.134*pulse(241,245,251)+.039*pulse(247,252,258):0
car.position.y+=sink
root.position.y+=sink
let bounce=pulse(105,111,120)
body.rotation.set(0,0,0)
body.position.set(0,1.018-brace+.017*sin(t*4)*(1-air),0)
warp.scale.set(1-stretch*.46,1+stretch,1-stretch*.46)
warp.rotation.set(.34*load+.31*land+.17*boost-.13*air-.07*wind,.26*sin(pi*j*2),.101*sin(3*t)*floating+.19*sin(pi*j*2)+.17*worry-.18*sin(fly*6))
head.rotation.set(.32*nod-.2*load-.16*land+.043*sin(t*4.8),.12*glance-.59*(E(178,193)-E(195,207))+.31*pulse(224,230,240),-.085*glance-.14*bounce+.09*sin(4*t)*wind)
crest.rotation.z=.13*sin(t*5)+.44*land-.32*peak(251,4)+.19*wind*sin(F*.66)
pixel.position.y=1.96+.075*sin(5*t)-.22*peak(247,3)+.16*peak(253,3)+.14*peak(185,5)
pixel.rotation.set(.18*sin(t*4),t*3,.18*glance+.65*air)
let grin=pulse(125,139,169)+E(312,328);smile.visible=grin>.05;smile.scale.set(grin,grin,1);mouth.position.y=-.58-.017*grin;let blink=Math.max(...[15,33,71,111,158,199,244,302,344].map(f=>peak(f,1.32)))
let surprise=pulse(34,47,80)+worry+.72*air+.62*pulse(298,309,317)
let speak=(.52+.48*sin(t*25+sin(15*t)))*(.4+.6*Math.abs(sin(t*8)))
mouth.scale.set(.115+.092*joy+.054*air+.044*glance**2,.05+.10*speak+.101*surprise+.065*joy,.059)
mouth.scale.multiplyScalar(1-.45*grin);for(let {s,arm,el,hand,knee,hip,foot,brow,eye,pupil} of sides){
 pupil.position.set(-.042*s+.103*glance,-.112*nod,.161)
 pupil.scale.set(.163-.053*surprise,.214-.033*surprise,.07)
 eye.scale.y=(1-.94*blink)*(1-.16*load-.18*joy+.045*surprise)
 brow.position.y=.46+.066*surprise+.06*s*glance-.098*land-.07*load+.026*sin(9*t+s)
 brow.rotation.z=s*(-.12-.29*worry+.49*load+.34*land+.19*joy)+glance*.28
 let lift=E(304+(s+1)*3,329+(s+1)*3),reach=s===1?pulse(116,133,160):.18*pulse(114,141,160)
 arm.rotation.set(-.23-.4*floating+.97*load-.72*land-.58*air-.45*reach,0,s*(.24+.62*floating+.44*peak(53+s*4,8)+1.27*reach+1.08*worry+1.47*air+.88*s*air+.98*land+1.84*lift+.13*sin(7*t+s)))
 el.rotation.x=-.28-.71*floating-.61*worry-.28*reach+.17*sin(t*6+s)-.45*air
 hand.rotation.set(.3*sin(t*6+s),s*(.28+.57*floating),s*(.25*sin(t*8)+.46*land+.22*wind))
 let bend=Math.acos(T.MathUtils.clamp((body.position.y-.17)/.87,0,1))
 let kick=air*(.84+.5*s)+floating*(.27+.21*sin(5*t+s))
 hip.rotation.set(-bend-kick,0,s*(.12*air+.065*floating))
 knee.rotation.x=2*bend+kick*.91
 foot.rotation.x=-bend+.34*air*s
}
feet.visible=F>=99&&F<241
feet.material.opacity=Math.max(0,1-hop*.64)*E(99,108)
roofShade.material.opacity=E(232,241)
let impact=F<160?F-108:F-241
shock.visible=impact>=0&&impact<11
shock.position.copy(root.position);shock.position.y+=.048
shock.children.forEach((a,i)=>{let k=impact/11,d=.29+k*.89;a.position.set(d*sin(i*pi/7),.14*sin(pi*k),d*Math.cos(i*pi/7));a.scale.setScalar(Math.max(0,1-k))})
let bank=.124*sin(fly*6),drift=.82*sin(fly*6)
car.rotation.z=bank;car.position.x+=drift;root.position.x+=drift-1.51*sin(bank);root.rotation.z=bank;root.position.y-=1.51*(1-Math.cos(bank))
cam.rotateZ(-bank*.33)
for(let a of ribbon){a.visible=F>301;a.scale.z=.01+wind*(1.47+.15*sin(F));a.position.z=2.64+1.35*a.scale.z}
scene.children[1].position.set(-4*Math.cos(angle)+4*sin(angle),6,4*Math.cos(angle)+4*sin(angle))
scene.children[2].position.set(4*Math.cos(angle)-3*sin(angle),3,-3*Math.cos(angle)-4*sin(angle))
let f=actual
if(f>=360){
let ease=(a,b)=>T.MathUtils.smoothstep(f,a,b),burst=(a,b,c)=>ease(a,b)-ease(b,c),q=f/24
let grid=ease(368,390),spin=ease(375,458),typing=ease(477,486)-ease(521,533),zoom=ease(515,542)
city.visible=f<379;wire.visible=f>=379&&f<538;sun.visible=f<379;forest.visible=f>=538;car.visible=f<538
for(let a of bits)a.visible=false
let fall=ease(550,593),duck=burst(607,619,633)+burst(635,646,656),scare=ease(729,752),run=ease(761,789),vanish=ease(793,819)
let stroke=ease(654,669)-ease(711,723)
if(f<538){
 if(f>=379){scene.background=digital;scene.fog=new T.FogExp2(0x041635,.016)}
 let cx=root.position.x,cy=root.position.y
 let a=.48*spin,d=12.65-3.12*spin
 let target=cx+.88*spin
 cam.position.set(target+d*sin(a),cy+1.08+.38*spin,z+d*Math.cos(a))
 cam.lookAt(target,cy+1.13+.71*spin,z)
 root.rotation.y=.85*spin;root.rotation.z=0
 for(let a of jets)a.scale.z=1.6
}else{
 scene.fog=new T.FogExp2(0x9debd6,.032)
 scene.background=horizon
 scene.children[1].color.set(0xffe5bc);scene.children[2].intensity=3.8
 let close=ease(766,795),turn=ease(540,597),push=ease(599,714)
 let rx=-.45*(1-turn)-.42*duck-.68*stroke+.54*burst(749,771,788)+.18*sin(run*pi*4)
 root.position.set(rx,.07+.035*Math.abs(sin(f*.6))*scare,0)
 root.rotation.set(0,.32*stroke-.46*burst(751,764,781),0)
 let dist=5+6.4*turn-.9*push-5.46*close
 cam.position.set(2.15*(1-turn)+rx*close,3.15-1.18*turn+.19*push,dist)
 cam.lookAt(rx*close,3.65-1.66*turn+.14*close,-4.2*(1-turn))
 ground.position.x=rx;ground.visible=f<805
 forest.visible=f<827
 for(let [i,a] of growth.entries()){a.scale.y=.001+ease(534+i%12,568+i%13);a.rotation.z=.024*sin(2*q+i)}
 for(let [i,[b,d]] of falls.entries()){b.position.y=-.11+.11*sin(12*q+i);d.position.y=6.4-((f*.19+i*3.4)%6.7)}
 for(let [i,a] of birds.entries()){a.position.set(-7+(f-549-i*4)*.207,4.14+sin(i*6.8+q)*.7,-2-i*.56);a.children.forEach((b,k)=>b.rotation.z=(k?1:-1)*sin(f*.72+i)*.81)}
 for(let [i,a] of letters.entries()){
 let n=f-614-i*14,land=Math.max(0,n),drop=Math.min(1,Math.max(0,1+n/15))
 a.position.set((i-1.5)*.729,3.96+4*(1-drop*drop)+.31*Math.abs(sin(.45*land))*Math.exp(-land*.133)+.045*sin(q*3+i),0)
 a.rotation.set(.04,1.35*(1-drop),sin(i*3+q)*.065+.42*(1-drop))
 a.visible=f>=599&&f<725;a.scale.setScalar(1-ease(713,725))
 }
}
let fright=burst(421,443,459)+scare
root.visible=f<807;root.scale.setScalar(.72*(1-.47*vanish))
body.position.y=1.02-.27*duck;warp.rotation.set(.22*duck+.13*typing,0,.11*sin(q*5)*scare+.12*duck);warp.scale.setScalar(1)
head.rotation.set(-.22*duck-.15*scare+.18*typing,.22*sin(q*2.6)+.33*scare-.3*stroke,.09*sin(q*3))
pixel.position.y=1.93+.09*sin(q*6);pixel.rotation.y=q*3;crest.rotation.z=.19*sin(q*5)
smile.visible=f>562&&f<726;smile.scale.set(1,1,1)
mouth.scale.set(.12+.05*scare,.048+.095*Math.abs(sin(f*.57))+.087*scare,.06)
for(let {s,arm,el,hand,hip,knee,foot,eye,pupil,brow} of sides){
 let gest=s===1?burst(386,414,465):burst(418,456,480)
 arm.rotation.set(-.48-.75*typing+.28*typing*sin(f*.79+s)-.6*stroke+scare*s*sin(f*.54),0,s*(.28+.18*sin(q*5+s)+1.33*gest+.96*duck+1.6*scare+(s===1?1.87:.24)*stroke+1.72*(1-ease(360,380))))
 el.rotation.x=-.36-.42*gest-.45*typing+.2*sin(q*7+s);hand.rotation.z=.27*sin(q*6+s)
 hip.rotation.x=-.72*duck+scare*s*sin(f*.54);knee.rotation.x=1.44*duck+.86*scare*Math.max(0,s*sin(f*.54));foot.rotation.x=-.72*duck
 eye.scale.y=1-.94*Math.exp(-(((f%67-6)/1.48)**2))
 pupil.position.x=-s*.04+.083*(typing+stroke+scare)+.034*sin(q*4);pupil.position.y=.1*(duck+scare)-.08*typing
 brow.position.y=.455+.063*fright+.043*sin(5*q+s)
}
for(let [i,[a,x1,y1,z1]] of dust.entries()){
 let b=ease(790+i%14,817+i%15)
 a.visible=f>=790+i%14&&b<1
 a.position.set(x1*(1.42+6*b),.32+2.6*y1+b*(y1*4-1),z1*(1+4*b))
 a.rotation.set(i,b*8,i+b*4);a.scale.setScalar(1.64*(1-b))
}
}

r.render(scene,cam);g.drawImage(r.domElement,0,0)
if(F>=95&&F<129){g.fillStyle='rgba(255,255,255,'+(1-E(95,119))+')';g.fillRect(0,0,720,1280)}
if(F>=95){let a=g.createRadialGradient(360,570,190,360,600,810);a.addColorStop(0,'#210e3800');a.addColorStop(1,'#210e3840');g.fillStyle=a;g.fillRect(0,0,720,1280)}
if(F>=72&&F<124){g.fillStyle='#18132f';g.beginPath();g.roundRect(92,1092,536,96,23);g.fill();g.font='bold 49px monospace';g.fillStyle='#53ffce';g.fillText('> '+'CRIAR CIDADE'.slice(0,Math.floor((F-72)/2))+'▏',132,1156)}
if(actual>=360){
let f=actual,E=(a,b)=>T.MathUtils.smoothstep(f,a,b)
function flash(op){g.fillStyle='rgba(255,255,255,'+op+')';g.fillRect(0,0,720,1280)}
flash(.8*(E(370,379)-E(379,390)))
if(f>=390&&f<539){
 let u=E(390,410),v=E(466,482),zoom=E(516,539)
 g.save();g.globalAlpha=u;g.translate(480-120*v,228+12*v+360*zoom);g.scale((.76+.24*v)*(1+zoom*6),(.73+.27*v)*(1+zoom*6))
 rect(-289,-141,578,282,28,'#1fffd7');rect(-285,-137,570,274,24,'#111333')
 for(let i=0;i<3;i++)rect(-246+i*26,-110,14,14,7,['#ff5a70','#ffcc43','#44efb0'][i])
 txt('PINGO.JS',243,-94,20,'#ace4ff','right')
 if(f<477){
 txt('const cena = criarCidade()',-245,-21,32,'#8cfff1')
 if(f>417)txt('carro.voar()',-245,32,36,'#ffe08e')
 if(f>442)txt('renderizar(cena)',-245,87,36,'#fb98ed')
 }else{
 let cmd='Transforme a cidade em uma floresta'.slice(0,Math.max(0,f-479))
 txt('> '+cmd.slice(0,19),-245,-10,37,'#6fffd4');txt(cmd.slice(19)+'▏',-245,48,37,'#6fffd4')
 }
 g.restore()
}
flash(E(524,538)-E(538,553))
if(f>=655&&f<720){
 g.save();g.globalAlpha=E(655,667)-E(710,720);let click=E(689,693)-E(693,697)
 g.translate(556,743);g.scale(1-.12*click,1-.12*click);rect(-127,-47,254,94,47,f<693?'#191645':'#4dffe3')
 txt(f<693?'+ SEGUIR':'SEGUINDO',0,13,37,f<693?'#ffffff':'#111633','center');g.restore()
}
if(f>=720&&f<797){
 g.save();g.globalAlpha=1-E(782,797)
 rect(62,135,596,88,19,'#39162b');txt('APAGAR PERSONAGEM'.slice(0,Math.max(0,f-726)),360,193,42,'#ff7773','center')
 let u=E(720,756)
 if(f>=752&&f<779){g.lineWidth=5;g.strokeStyle='#ff355d';g.strokeRect(132,268,456,825);for(let x of [132,588])for(let y of [268,1093])rect(x-10,y-10,20,20,1,'#ff315a')}
 cursor(768-201*u-95*E(762,788),235+220*u+260*E(756,789));g.restore()
}
flash(E(805,827))
}

return output.toDataURL('image/jpeg',.96).split(',')[1]
}
