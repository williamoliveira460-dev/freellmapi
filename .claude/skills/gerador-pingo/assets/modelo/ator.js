const $=id=>document.getElementById(id),stage=$('stage'),scene=new T.Scene,cam=new T.PerspectiveCamera(32,1,.01,100),r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
stage.prepend(r.domElement);r.setPixelRatio(Math.min(devicePixelRatio,2))
function resize(){let w=stage.clientWidth,h=stage.clientHeight;r.setSize(w,h);cam.aspect=w/h;cam.updateProjectionMatrix()}
r.setPixelRatio(1);r.setSize(720,1280);cam.aspect=9/16;cam.updateProjectionMatrix()
scene.add(new T.HemisphereLight(0xfffaff,0xb7a7e8,1.7))
for(let [x,y,z,c,p] of [[-4,6,4,0xffe1c5,2.2],[4,3,-3,0x75eaff,4],[0,1,5,0xffffff,.5]]){let l=new T.DirectionalLight(c,p);l.position.set(x,y,z);scene.add(l)}
const dark=0x29164c,mint=0x00efb5,gold=0xffa500,ink=0x150e27,white=0xfff6ea,sphere=new T.SphereGeometry(1,32,24),box=new T.BoxGeometry,materials={},sin=Math.sin,pi=Math.PI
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
let t=0,last=0,paused=false,yaw=0,zoom=1,drag
function draw(){pose(t);let i=camera.selectedIndex,u=(t%3)/3,ang=yaw+(i===4?pi/2:i===6?(1-Math.cos(pi*u))*pi/3:0),d=[11.4,7.6,6.45,4.85,11.4,11.4,11.4,7.6][i],h=[2.55,3.15,3.05,3,2.55,2.2,2.55,3][i]
if(i===7){let k=u<.35?u/.35:(u-.35)/.65,e=.5-.5*Math.cos(pi*k);d=u<.35?7.6-2.75*e:4.85+6.55*e;h=u<.35?3.23-.12*e:3.11-.56*e}
d*=zoom*Math.max(1,.65/cam.aspect);cam.position.set(d*sin(ang),i===5?-.5:h,d*Math.cos(ang));cam.lookAt(0,h,0);r.render(scene,cam)}
window.quadro=({plano,local,fps})=>{
 for(let k in v)v[k].value=defaults[k]
 for(let [a,key] of [[motion,'movimento'],[face,'expressao'],[camera,'camera']]){
  a.value=plano[key]
  if(a.selectedIndex<0)throw new Error('Opção de '+key+' inválida: '+plano[key])
 }
 for(let [key,value] of Object.entries(plano.controles||{})){
  if(!Object.hasOwn(v,key)||v[key].type!=='range')throw new Error('Controle desconhecido: '+key)
  v[key].value=value
 }
 t=local/fps;zoom=plano.zoom??1;yaw=(plano.angulo??0)*Math.PI/180
 scene.background=new T.Color(plano.fundo||'#ffffff')
 draw()
 return r.domElement.toDataURL('image/jpeg',.96).split(',')[1]
}
