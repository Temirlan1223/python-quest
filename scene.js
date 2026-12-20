const cv=document.querySelector('#world'),c=cv.getContext('2d')
export const media={get matches(){return localStorage.getItem('questMotion')==='off'||(innerWidth<=680&&matchMedia('(prefers-reduced-motion: reduce)').matches)}}
window.addEventListener('questMotion',()=>{if(!media.matches&&!running){running=true;requestAnimationFrame(frame)}})
let running=!media.matches
let seed=42
const rnd=()=>((seed=seed*16807%2147483647)/2147483647)
function box(x,y,w,h,color){
 c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),w,h)
}
const sky=c.createLinearGradient(0,0,0,155)
;['#131537','#352f80','#8956c6','#ff98a5','#ffc68c'].forEach((v,i)=>sky.addColorStop(i/4,v))
box(0,0,560,166,sky)
function disk(x,y,r,col){
 for(let j=-r;j<=r;j++){
 const a=Math.round(Math.sqrt(r*r-j*j));box(x-a,y+j,2*a+1,1,col)}
}
for(let i=0;i<300;i++)box(rnd()*560,rnd()*99,1,1,'#ffeaff88')
for(let r=60;r>20;r-=6)disk(367,62,r,'#ffb0940b')
disk(367,62,23,'#ffdb99')
disk(367,61,22,'#fff0bc')
for(let y=64;y<84;y+=4)box(341,y,52,1,'#ffb571')
for(let i=0;i<20;i++){
 let x=rnd()*560,y=rnd()*46+42
 for(let j=0;j<6;j++)box(x+rnd()*41,y-j*2,Math.floor(42-j*6),2,'#f8abdc44')
 box(x-3,y+2,54,1,'#ffbcd777')
}
function mountain(points,color,rim){
 for(let j=1;j<points.length;j++){
 let [x,y]=points[j-1],[u,v]=points[j]
 for(let i=x;i<u;i++){
 let h=Math.floor(y+(v-y)*(i-x)/(u-x)+rnd()*2)
 box(i,h,1,166-h,color)
 if(v<y)box(i,h,1,Math.floor(1+rnd()*4+(i-x)*.16),rim)
 }}
}
mountain([[0,78],[251,83],[286,45],[318,77],[330,69],[355,91],[391,63],[417,79],[474,42],[515,74],[546,39],[560,50]],'#69499d','#ca80cb')
mountain([[0,95],[265,54],[308,88],[324,80],[361,103],[412,78],[455,104],[510,65],[524,76],[560,52]],'#493883','#9557aa')
box(0,103,560,63,'#7451a9')
for(let i=0;i<300;i++){
 let y=rnd()*63
 box(260+rnd()*300,103+y,Math.ceil(rnd()*19),1,'#b47adb')
 box(365+(rnd()-.5)*(28+y)-6,103+y,Math.ceil(rnd()*12),1,'#ffb9af')
}
function pine(x,y,h,col){
 box(x-1,y-h,2,h,col)
 for(let j=0;j<h*.86;j++){
 let w=Math.floor((j%Math.ceil(h/4))*.42+j*.13)
 box(x-w,y-h+j,1+w*2,1,col)
 }}
for(let i=0;i<2;i++){
 let col=['#373071','#211d50'][i]
 for(let x=0;x<560;x++){
 let h=Math.floor(115+20*i-Math.abs(x-365)*.26+Math.sin(x*.06)*4)
 if(h<107+i*17){
 box(x,h,1,166-h,col)
 if(rnd()<.23)pine(x,h,Math.round(rnd()*20+9+i*14),col)
 }}}
for(let x of [288,305,322,541,556])pine(x,160,Math.floor(54+rnd()*52),'#111532')
for(let x=0;x<560;x++){
 let y=Math.floor(145+4*Math.sin(x*.036)+2*Math.cos(x*.08))
 box(x,y,1,166-y,'#11132d')
 box(x,y,1,Math.ceil(3+rnd()*5),'#232052')
 box(x,y-Math.floor(rnd()*5),1,5,'#39306e')
 if(rnd()<.3)box(x,y-2,2,1,'#ac78fb')
}
for(let i=0;i<46;i++){
 let x=rnd()*560,y=148+rnd()*17
 box(x,y,Math.ceil(rnd()*7),1,'#382464')
}
for(let i=0;i<31;i++){
 let x=310+rnd()*245
 if(x>390&&x<506)continue
 let y=135+rnd()*10
 box(x,y,1,9,'#256767');box(x-1,y,3,2,i%2?'#febc69':'#eb8dd7')
}
const shade=c.createLinearGradient(0,0,560,0)
shade.addColorStop(0,'#111537');shade.addColorStop(.34,'#191942fa');shade.addColorStop(.64,'#20164600')
box(0,0,560,166,shade)
const bg=c.getImageData(0,0,560,166)
const stars=Array.from({length:38},()=>[rnd()*560,rnd()*83,rnd()*10])
const colors={x:'#121333',d:'#147079',g:'#23bb93',m:'#55f3ad',l:'#c1ffbf',p:'#ff8197',y:'#ffb43e',w:'#ffe77d',s:'#fff'}
function sprite(x,y,rows,unit=2){
 rows.forEach((r,j)=>[...r].forEach((k,i)=>{if(colors[k])box(x+i*unit,y+j*unit,unit,unit,colors[k])}))
}
const head=[
'        xxxxxxxxxxxxx',
'      xxmmmmmmmmmmmmmxx',
'     xmlllllllllllllmmmx',
'    xmllmmmmmmmmmmmmmmmgx',
'   xmllmmmmmmmmmmmmmmmmmgx',
'   xmlmmmmmmmmmmmmmmmmmmgx',
'  xmlmmmmmmmmmmmmmmmmmmmgx',
'  xmlmmmmmmmmmmmmmmmmmmmgx',
'  xmlmmxxxmmmmmmmmmxxxmmgx',
'  xmmmmsxxmmmmmmmmmsxxmmgx',
'  xmmmsxxxmmmmmmmmsxxxmmgx',
'  xmmmmxxxmmmmmmmmmxxxmmgx',
'  xmgpppmmmmmmmmmmmmmpppgx',
'  xmgmmmmmmlxxlllxxlllmmgx',
'  xggmmmmlllllxxxllllllgdX',
'   xdggmlllllllllllllllgx',
'    xddggllllllllllllggx',
'     xxxggggggggggggxxx',
'       xxxxxxxxxxxxx'
].map(x=>x.replace('X','x'))
function draw(t){
 c.putImageData(bg,0,0)
 for(const [x,y,k] of stars){
 let f=Math.sin(t*2+k)
 box(x,y,1,1,'#fff')
 if(f>.4){c.globalAlpha=f;box(x-1,y,3,1,'#fff3d3');box(x,y-1,1,3,'#fff3d3');c.globalAlpha=1}
 }
 const bob=Math.round(Math.sin(t*2)*2)
 for(let layer=0;layer<3;layer++)for(let j=0;j<31;j++){
 let r=Math.min(13,3+j),x=522-j*2,y=112+Math.sin(t*2)*3+Math.min(21,j*2)
  if(layer===0)disk(x,y,r,"#121333");else if(layer===1)disk(x,y,r-2,"#1b9a83");else if(r>6)disk(x,y-3,r-6,"#54e9a6")
 }
 disk(459,126,21,'#10122f');disk(459,126,19,'#38c990');disk(453,126,15,'#ffe4a0')
 box(436,103+bob,42,9,'#121333');box(438,104+bob,38,6,'#ee782c');box(438,104+bob,36,3,'#ffca43')
 box(470,106+bob,9,17,'#ff9b28');box(470,115+bob,9,3,'#ffdc55')
 sprite(416,52+bob,head.map((row,j)=>t%4.3<.16&&j>=8&&j<12&&j!==10?row.replace(/[xs]/g,(k,i)=>i===2||i===25?k:'m'):row),3)
 for(let j=0;j<30;j++){
 let x=392+Math.floor(j*.24)
 box(x,113+j,44,1,'#121333')
 if(j>1&&j<28)box(x+2,113+j,40,1,j===2?'#c2c5ff':'#6760a5')
 }
 box(399,141,64,5,'#10132b');box(400,141,62,2,'#bcbafa')
 box(412,126,4,4,'#acfcea');box(420,126,4,4,'#acfcea')
 box(416,130,4,3,'#acfcea')
 for(let i=0;i<12;i++){
 let x=315+i*22+Math.sin(t+i)*5,y=130+Math.cos(i+t*.8)*9
 c.globalAlpha=.55+.44*Math.sin(t*2+i)
 box(x-2,y-2,5,5,'#ffcb5533');box(x,y,2,2,'#fff48e')
 }
 c.globalAlpha=1
}
let visible=true,last=-100
new IntersectionObserver(entries=>visible=entries[0].isIntersecting).observe(cv)
function frame(ms){if(media.matches){running=false;return}
 if(visible&&ms-last>62){draw(ms/1000);last=ms}
 requestAnimationFrame(frame)
}
draw(1)
if(!media.matches)requestAnimationFrame(frame)
