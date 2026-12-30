(()=>{
const Y='#FFB449', G='#5CE6CD', R='#FF7978', W='#FFF5DD', B='#A9BBDB', D='#203658', N='#111C35', C='#86CEFF', L='#405779';
const pi=Math.PI, {sin,cos}=Math, clamp=x=>Math.min(Math.max(x,0),1);
function diagram1(c,id,t,p){
c.save(); c.lineJoin='round';c.lineCap='round';
const ease=(a,b,v=p)=>{const n=clamp((v-a)/(b-a));return n*n*(3-2*n)};
function at(x,y,fn,a=0,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()}
function fade(v,fn){if(v<=0)return;c.save();c.globalAlpha*=v;fn();c.restore()}
function box(x,y,w,h,col,br,r=20,lw=3){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);if(col){c.fillStyle=col;c.fill()}if(br){c.lineWidth=lw;c.strokeStyle=br;c.stroke()}}
function dot(x,y,r,col,br,lw=3){c.beginPath();c.arc(x,y,r,0,pi*2);if(col){c.fillStyle=col;c.fill()}if(br){c.lineWidth=lw;c.strokeStyle=br;c.stroke()}}
function line(pts,col,lw=5,arr=false){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke();
if(arr){const [x0,y0,x1,y1]=pts.slice(-4);at(x1,y1,()=>line([-14,-11,0,0,-14,11],col,lw),Math.atan2(y1-y0,x1-x0))}}
function txt(s,x,y,z=32,col=W,w=700){c.font=w+' '+z+'px "Noto Sans CJK SC",sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y-1)}
function chip(s,x,y,w,col,fg=N,z=31,h=52){box(x,y,w,h,col,null,h/2);txt(s,x,y,z,fg)}
function cross(x,y,r=19,col=R){line([x-r,y-r,x+r,y+r],col,9);line([x+r,y-r,x-r,y+r],col,9)}
function ok(x,y,s=1){at(x,y,()=>line([-18,0,-5,13,19,-15],G,8),0,s)}
function snow(x,y){at(x,y,()=>{for(let i=0;i<6;i++)at(0,0,()=>{line([0,0,0,27],C,4);line([-8,14,0,21,8,14],C,4)},i*pi/3)},t*.22)}
function layer(x,name,kind,stage=0,w=222){let clr=kind?G:C;box(x,143,w,172,kind?'#193F4E':'#22456E',clr,23);txt(name,x,96,33,W);line([x-w*.37,133,x+w*.37,133],kind?'#346371':'#3f688d',2);
if(!kind){snow(x-53,180);txt('冻结',x+29,179,32,C);line([x+w/2-37,65,x+w/2-9,92],C,3)}
else{at(x-54,181,()=>{for(let i=0;i<2;i++)at(0,0,()=>{c.strokeStyle=G;c.lineWidth=5;c.beginPath();c.arc(0,0,19,0,2.3);c.stroke();line([-15,4,-13,14,-24,13],G,4)},i*pi)},t*1.8+stage);txt('更新',x+30,179,32,G)}}
function network(x,y,cols,rows,off=[],dx=75,dy=45,col=G){let nd=[];for(let i=0;i<cols;i++){nd[i]=[];let n=i==0||i==cols-1?Math.max(2,rows-2):rows;for(let j=0;j<n;j++)nd[i].push([x+dx*(i-(cols-1)/2),y+dy*(j-(n-1)/2),!off.includes(i*10+j)])}
nd.slice(1).forEach((ly,i)=>ly.forEach(([a,b,v])=>nd[i].forEach(([e,f,u])=>{if(v&&u){line([e,f,a,b],L,2.8);if((b<f||i%2==0)&&Math.abs(f-b)<dy*1.12){const k=(t*.56+i*.17)%1;dot(e+k*dx,f+(b-f)*k,4,col)}}})));nd.forEach(ly=>ly.forEach(([a,b,v])=>{if(v){dot(a,b,13,N,col,4);dot(a,b,5,col)}else{dot(a,b,16,N,L,3);cross(a,b,7)}}))}
switch(id){
case 1:{
let q=ease(.18,.38);if(p>.65)q=1-ease(.67,.84);
cat(c,110,157,187,t,'think');txt('最大池化',592,83,32,B);line([469,145,718,145],B,6,true);
box(338,145,226,226,D,L,24);
[0,1,2,3].forEach(i=>box(288+i%2*100,95+Math.floor(i/2)*100,91,91,'#142540',null,13));
txt('2',288,195,46,B);txt('4',388,195,46,B);
txt('1',388-100*q,95+28*sin(pi*q),46,B);
box(288+100*q,95-26*sin(pi*q),90,90,Y,null,14);txt('9',288+100*q,95-26*sin(pi*q),56,N);
let x= 476+223*((t*.65)%1);dot(x,145,8,Y);
txt('四格取一格',592,201,30,W);
fade(ease(.04,.16),()=>{box(826,145,146,146,'#193F4E',G,23,4);txt('9',826,143,90+3*sin(5*t),G)});
fade(ease(.30,.44),()=>{txt('没变！',1010,162,33,G);ok(1004,103,1.1)});
break}
case 17:{
const q=ease(.06,.42);let x=138+222*(p<.55?q:1-ease(.6,.9));
box(250,117,458,198,D,null,28);box(870,117,458,198,D,null,28);
line([124,117,381,117],L,6,true);for(let i=0;i<4;i++)paw(c,146+i*72,117+8*(i%2),33,L);
cat(c,x,116,148,t,'run');box(x,117,164,168,null,G,15,4);
let theta=pi/2*ease(.14,.44);at(824,116,()=>cat(c,0,0,155,t,'shock'),theta);box(824,116,164,168,null,theta>1?R:B,15,4);
fade(ease(.3,.45),()=>{at(1004,110,()=>{txt('?',0,0,82,R)},sin(t*3)*.15)});
txt('平移  响应跟着走',250,255,33,G);txt('旋转  结果未必一样',870,255,33,R);txt('vs',560,123,42,B);
break}
case 16:{
function stack(x,l,col){let unit=l==3?10:4.8;for(let i=l-1;i>=0;i--){let pos=(i-(l-1)/2)*unit;box(x+pos,121-pos*.55,151,151,i==0?D:N,col,9,2.6)}
cat(c,x-unit*(l-1)/2,121+unit*(l-1)/4,130,t,'happy')}
stack(139,3,Y);txt('32 × 32 × 3',139,251,35,Y);
line([260,120,320,120],B,5,true);
chip('步长 1',459,54,146,D,C,29);chip('两侧各补 1',646,54,199,D,C,29);
txt('32 + 2 − 3 + 1 = 32',560,123,42,W);txt('16 个卷积核',560,204,33,G);
line([798,120,855,120],B,5,true);
fade(ease(.19,.39),()=>{stack(979,Math.max(2,Math.floor(16*ease(.16,.46))),G);txt('32 × 32 × 16',979,251,35,G)});
break}
case 31:{
line([83,218,591,218],L,4,true);line([323,254,323,17],L,4,true);
line([114,218,323,218],R,8);line([323,218,502,39],G,8);
let k=ease(.09,.49);if(p>.53)k=ease(.54,.93);
let x=141+k*280,y=218-Math.max(0,x-323);dot(x,y,10,Y,N,3);txt('0',300,253,29,B);
cat(c,x-23,y-48,82,t,'run');
txt('负数归零',167,77,32,R);txt('正数直通',556,156,31,G);
box(874,144,374,210,D,null,25);txt('ReLU',874,76,44,Y);txt('max(0, x)',874,143,49,W);txt('正半轴斜率 = 1',874,210,31,G);
break}
case 2:case 32:{
const y=185;
dot(88,y,48,D,Y,4);txt('x',88,y-3,50,Y);
line([140,y,333,y],B,5,true);line([583,y,712,y],G,6,true);
box(457,y,218,95,'#193F4E',G,18);txt('F(x)',457,y-4,44,G);
line([209,y,209,91,775,91,775,123],Y,6,true);dot(209,y,9,Y);
dot(775,y,49,D,W,4);line([751,y,799,y],W,8);line([775,y-24,775,y+24],W,8);
txt(id==2?'抄近路，保留输入':'原样送到终点',490,30,30,Y);
let q=p<.58?ease(.05,.46):ease(.61,.99);let x=213+558*q;
if(q<1)cat(c,x,91-4*sin(10*t),76,t,'run');
else cat(c,769,91,76,t,'happy');
line([837,y,890,y],W,6,true);fade(ease(.26,.45),()=>{box(999,y,196,92,Y,null,22);txt(id==2?'相加':'F(x) + x',999,y,38,N)});
txt(id==2?'主路做变换':'学到的残差',457,263,30,G);if(id==32)txt('逐元素相加',948,263,29,B);
break}
case 13:{
bird(c,105,128,169,t);txt('CUB-200',106,241,31,W);
txt('从头学',326,76,31,B);txt('先预训练',326,210,31,G);
for(let i=0;i<2;i++){let y=91+i*136;line([436,y,887,y],L,9);let r=i?.39+.61*ease(.02,.43):.73*ease(.02,.87);
line([436,y,436+447*r,y],i?G:B,8);cat(c,436+403*r,y-19,101,t,r>=1?'happy':'run');
for(let j=0;j<4;j++)for(let k=0;k<2;k++)box(896+k*12,y+j*12-43,12,12,(k+j)%2?W:L,null,0);
line([889,y-49,889,y+13],B,3)}
fade(ease(.29,.46),()=>{txt('还在学',1016,78,30,B);txt('收敛更快',1016,192,32,G);txt('精度更高',1016,234,32,G)});
break}
case 3:{
const a=ease(.14,.37);
cat(c,126,141,210,t,a<.5?'shock':'happy');
box(475,104,423,159,D,null,24);
txt('浅层',352,74,32,C);txt('边缘、纹理',546,74,31,W);txt('深层',352,136,32,G);txt('任务特征',546,136,31,W);
box(893,103,337,140,'#272F4E',R,24);txt('必须全冻？',865,103,39,W);
fade(a,()=>{at(1008,101,()=>cross(0,0,20),-.08,.8+.22*a)});
line([275,234,1068,234],L,2);chip('只训头',378,234,184,G);chip('部分冻结',670,234,209,G);chip('全网微调',955,234,202,G);
break}
case 18:{
cat(c,122,147,199,t,'think');layer(367,'浅层',0);
line([489,144,550,144],B,5,true);line([795,144,850,144],B,5,true);
fade(ease(.06,.22),()=>layer(675,'深层',1,0,212));
fade(ease(.16,.32),()=>layer(976,'分类头',1,1,210));
break}
case 28:{
chip('ImageNet 权重',185,110,327,Y,N,33,74);
txt('只说明起点',185,198,32,B);line([372,110,454,110],B,5,true);
layer(615,'编码器',1,0,265);line([767,144,813,144],B,5,true);
fade(ease(.13,.34),()=>layer(962,'解码器',1,2,257));
txt('ResNet18',612,260,29,C);txt('U-Net',783,23,29,C);
break}
case 33:{
box(162,145,270,224,D,null,29);cat(c,159,111,153,t,'think');txt('样本少',162,222,35,Y);
line([297,146,362,146,362,77,429,77],G,5,true);line([362,146,362,216,429,216],B,5,true);
chip('差别大',531,77,167,Y,N,33,63);chip('很相似',531,216,167,D,B,33,63);
line([625,77,674,77],G,5,true);line([625,216,674,216],B,5,true);
fade(ease(.08,.24),()=>{txt('全网微调',837,51,38,G);txt('小学习率',837,102,32,W);for(let i=0;i<3;i++)fade(.27+.73*ease(i*.16,i*.16+.24,(t*.49)%1),()=>paw(c,974+44*i,78+14*(i%2),39,G))});
fade(ease(.26,.43),()=>{txt('先只训分类头',862,216,35,W)});
break}
case 29:{
cat(c,111,141,192,t,p<.28?'happy':'shock');txt('训练集',295,78,35,G);txt('验证集',295,212,35,R);
for(let i=0;i<2;i++){let y=79+134*i;box(648,y,525,74,D,null,16);let v=(i?.60:.95)*ease(i*.12,.28+i*.12);
if(v>.002)box(386+262.5*v,y,525*v,74,i?R:G,null,16);
txt(i?'0.60':'0.95',1003,y,52,i?R:G)}
fade(ease(.06,.12),()=>txt('熟题',440,79,32,N));fade(ease(.2,.27),()=>txt('新题',440,213,32,N));
break}
case 30:{
network(191,112,3,3,[],90,58,C);txt('原模型',191,250,33,C);
line([353,115,490,115],Y,6,true);txt('加深加宽',420,58,30,Y);
fade(ease(.07,.30),()=>{network(710,112,5,5,[],77,42,R);txt('更容易死记硬背',710,250,33,R)});
fade(ease(.24,.43),()=>{cat(c,1005,144,194,t,'shock')});break}
case 40:{
let k=Math.floor(t/1.42)%3;
network(232,115,4,5,[[11,14,22],[12,20,24],[10,13,21,23]][k],100,46,G);
txt('训练  随机轮休',232,256,33,Y);cat(c,557,136,180,t,'sleep');
fade(ease(.15,.35),()=>{network(883,115,4,5,[],100,46,G);txt('测试  全员上岗',883,256,33,G)});
break}
}
c.restore();
}
window.diagram1=diagram1;
})();
// Detection and datasets, original animated diagrams in a 1120 x 290 viewport
(()=>{
const ink='#111C35', iv='#FFF5DD', mid='#A9BBDB', pan='#203658', grid='#44648D', pe='#FFB449', cy='#5CE6CD', co='#FF7978', sky='#83BFFF';
const sat=n=>Math.min(1,Math.max(0,n));
window.diagram2=function(c,id,t,p) {
  c.save();
  c.lineJoin='round'; c.lineCap='round'; c.textAlign='center'; c.textBaseline='middle';
  const step=(a,b)=>{const k=sat((p-a)/(b-a));return k*k*(3-2*k)};
  function appear(k,x,y,fn){
    if(k<.001)return;
    c.save();c.globalAlpha*=k;c.translate(x,y);const s=.78+.22*k+.07*Math.sin(k*Math.PI);c.scale(s,s);c.translate(-x,-y+14*(1-k));fn();c.restore()
  }
  const stroke=(s,w)=>{if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke()}};
  const fill=(f)=>{if(f){c.fillStyle=f;c.fill()}};
  function box(x,y,w,h,r,f,s,l=3){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);fill(f);stroke(s,l)}
  function circ(x,y,r,f,s,l=3){c.beginPath();c.arc(x,y,r,0,Math.PI*2);fill(f);stroke(s,l)}
  function lines(a,s,l=4,f=null){c.beginPath();for(let i=0;i<a.length;i+=2){i?c.lineTo(a[i],a[i+1]):c.moveTo(a[i],a[i+1])}fill(f);stroke(s,l)}
  function txt(x,y,str,size=32,color=iv){c.font='700 '+size+'px "Noto Sans CJK SC",sans-serif';c.fillStyle=color;c.fillText(str,x,y)}
  function tag(x,y,str,w,color=cy,size=30){box(x,y,w,size+16,12,color);txt(x,y-1,str,size,ink)}
  function dot(x,y,r=9,s=cy){circ(x,y,r,ink,iv,3);circ(x,y,r-2,s,ink,2)}
  function arr(x1,y1,x2,y2,amount=1,color=cy,l=7) {
    if(amount<.02)return;
    c.save();c.translate(x1,y1);c.rotate(Math.atan2(y2-y1,x2-x1));
    const d=Math.hypot(x2-x1,y2-y1)*amount,r=Math.min(l*2.7,d*.7);
    lines([0,0,d-r*.22,0],color,l);lines([d-r,-r*.76,d,0,d-r,r*.76],color,l);c.restore()
  }
  function cross(x,y,r=15,color=co){lines([x-r,y-r,x+r,y+r],color,7);lines([x-r,y+r,x+r,y-r],color,7)}
  function tick(x,y,r=14,color=cy){lines([x-r,y,x-.25*r,y+r*.73,x+r,y-r*.76],color,6)}
  function frame(x,y,w,h,color=cy,dashed=false){
    c.save();if(dashed)c.setLineDash([11,10]);
    box(x,y,w,h,5,null,color,dashed?4:3);
    c.setLineDash([]);
    if(!dashed)for(const a of [-1,1])for(const b of [-1,1]){
      let X=x+a*w/2,Y=y+b*h/2;
      const r=Math.min(18,w*.18);
      lines([X-a*r,Y,X,Y,X,Y-b*r],color,6)
    }c.restore()
  }
  function scene(x,y,w,h){
    box(x,y,w,h,23,pan,grid,2);
    for(let i=-3;i<=3;i++)for(let j=-2;j<=2;j++)circ(x+i*w/8,y+j*h/6,2,'#38557C')
  }
  function pencil(x,y,size,angle=0){
    c.save();c.translate(x,y);c.rotate(angle);c.scale(size/200,size/200);
    box(-13,0,170,38,9,pe,ink,5);
    box(-81,0,33,38,9,co,ink,5);box(-60,0,15,38,2,mid,ink,4);
    lines([-49,-8,65,-8],'#FFE698',8);lines([-48,11,64,11],'#DE762D',8);
    lines([69,-19,99,0,69,19,69,-19],ink,4,iv);
    lines([86,-7,99,0,86,7,86,-7],ink,2,ink);
    c.restore()
  }
  function eye(x,y) {
    c.save();c.translate(x,y);c.scale(1,1-.9*Math.pow(Math.max(0,Math.cos(t*2.2+2)),40));
    c.beginPath();c.moveTo(-111,0);c.bezierCurveTo(-48,-85,48,-85,111,0);c.bezierCurveTo(48,85,-48,85,-111,0);fill(iv);
    circ(9,0,49,cy,ink,6);circ(16,0,31,ink);circ(25,-13,10,iv);c.restore();
    for(const i of [-1,0,1])lines([i*61,-81+i*i*18,i*76,-108+i*i*21],pe,7)
  }
  switch(+id) {
  case 4: {
    scene(178,137,274,238);cat(c,178,137,210,t,'guilty');
    const s=step(.025,.25);
    if(s<1)lines([59+s*239,35,59+s*239,239],cy,5);
    arr(351,127,421,127,step(.06,.17));
    eye(558,120);txt(558,237,'YOLO 看一眼',35,pe);
    arr(694,127,765,127,step(.18,.32));
    appear(step(.24,.41),932,138,()=>{
      scene(932,137,275,238);cat(c,932,142,186,t,'shock');frame(932,142,180,180);
      tag(883,48,'猫',82);dot(932,142,10,pe)
    });break;}
  case 19: {
    scene(278,113,366,203);scene(837,113,366,203);
    cat(c,278,118,166,t,'think');
    appear(step(.015,.15),278,110,()=>{
      frame(264,110,258,172,pe,true);frame(312,118,194,153,mid,true)
    });
    txt(278,251,'1   圈出候选区域',35,pe);
    arr(497,113,614,113,step(.18,.29));
    const k=step(.28,.48);
    appear(step(.2,.34),837,113,()=>{cat(c,837,118,166,t,'guilty');frame(837-14*(1-k),118,258-98*k,169-11*k,cy)});
    appear(k,746,50,()=>tag(746,50,'猫',76));
    appear(k,837,249,()=>txt(837,251,'2   分类、精修边框',35,cy));break;}
  case 34: {
    const k=step(.13,.28);
    txt(203,64,'Fast R-CNN',35,mid);
    box(203,148,302,94,19,pan,grid);
    txt(203,145,'选择性搜索',39,iv);
    if(k)lines([73,174,73+260*k,174-51*k],co,8);
    arr(390,145,453,145,step(.16,.28),pe);
    appear(step(.2,.34),614,140,()=>{
      txt(614,64,'Faster R-CNN',35,cy);box(614,148,242,94,18,cy);txt(614,143,'RPN',58,ink);
      txt(614,243,'区域提议网络',30,iv)
    });
    arr(772,146,831,146,step(.31,.4));
    appear(step(.35,.51),967,129,()=>{cat(c,967,119,155,t,'guilty');frame(961,118,197,164,pe,true);frame(968,111,149,177,cy,true);txt(966,243,'生成候选框',30,pe)});break;}
  case 21: {
    const x0=50,y0=9,u=150,X=173+184*step(.04,.48),Y=160,l=Math.floor((X-x0)/u);
    box(275,144,450,270,16,pan);
    box(x0+(l+.5)*u,211.5,u,135,2,'#127B78');
    for(let i=1;i<3;i++)lines([x0+i*u,y0,x0+i*u,279],grid,3);
    for(let j=1;j<2;j++)lines([50,y0+j*135,500,y0+j*135],grid,3);
    cat(c,X,Y,164,t,p<.47?'run':'guilty');
    frame(X,Y,170,170,pe,true);
    box(x0+(l+.5)*u,211.5,u,135,2,'#5CE6CD40',cy,6);
    circ(X,Y,15+4*Math.sin(t*5),null,iv,3);dot(X,Y,12,co);
    arr(523,143,593,143,1,cy);
    txt(833,68,'猫跨了好几格',36);
    dot(682,141,11,co);txt(858,139,'中心在第 '+(l+1)+' 列',39,pe);
    tag(834,225,'这一格负责预测',345,cy,34);break;}
  case 20:{
    const k=step(.23,.51);
    for(const [x,w,h,col] of [[114,119,171,sky],[314,199,106,pe],[536,160,160,cy]]) {
      frame(x,119,w,h,col,true);dot(x,119,7,col)
    }
    txt(311,251,'预设多种大小、长宽比',32,iv);
    arr(659,119,762,119,step(.13,.29),pe);
    appear(step(.13,.29),710,61,()=>txt(710,62,'回归',30,pe));
    appear(step(.19,.35),927,120,()=>{cat(c,927,119,183,t,'guilty');frame(955,108,160,160,cy,true);frame(955-28*k,108+11*k,160+20*k,160+18*k,pe);txt(927,251,'调位置和大小',33,pe)});break;}
  case 35:{
    txt(152,42,'YOLOv2',39,pe);cat(c,152,165,192,t,'think');
    ['Anchor Box','BatchNorm','多尺度训练'].forEach((s,i)=>{
      const y=58+85*i;
      appear(step(.01+.07*i,.15+.07*i),464,y,()=>{box(481,y,340,67,17,pan);tick(358,y);txt(508,y-2,s,33)})
    });
    appear(step(.25,.45),903,138,()=>{
      box(887,93,302,108,20,'#43283D',co);cross(801,93,19);txt(926,88,'RPN',49,co);
      txt(887,195,'它在隔壁',31,mid);txt(887,243,'Faster R-CNN',36,cy)
    });break;}
  case 36:{
    const sizes=[192,136,84];
    for(let i=0;i<3;i++){
      const w=107+i*99,y=58+i*85,col=[pe,cy,sky][i];
      const x=[488,741,951][i],s=sizes[i],Y=211-s/2;
      appear(step(.02+i*.1,.2+i*.1),207,y,()=>{
        lines([207-w/2,y+36,207-w/2+42,y-36,207+w/2-42,y-36,207+w/2,y+36],null,1,col)
      });
      appear(step(.05+i*.11,.21+i*.11),x,Y,()=>{
        cat(c,x,Y,s,t,i===0?'eat':i===1?'think':'guilty');frame(x,Y,s,s,col);
        txt(x,253,['大目标','中目标','小目标'][i],32,col)
      })
    }txt(207,138,'FPN',38,ink);break;}
  case 14:{
    const k=step(.12,.45);
    cat(c,272,112,172,t,'think');frame(272,112,255,121,pe,true);frame(272,112,144,199,sky,true);frame(272,112,180,180,cy,true);
    txt(272,249,'v5   Anchor-based',37,pe);
    arr(487,122,624,122,step(.06,.25));
    appear(step(.14,.29),848,112,()=>{
      cat(c,848,112,174,t,'happy');for(const a of [0,1,2,3])arr(848,112,848+Math.cos(a*Math.PI/2)*86,112+Math.sin(a*Math.PI/2)*86,k,cy,5);
      dot(848,112,9,pe);
      appear(step(.38,.5),848,112,()=>frame(848,112,179,179));
      txt(848,249,'v8   Anchor-free',37,cy)
    });break;}
  case 5:{
    cat(c,213,145,181,t,'shock');
    for(const [a,score,col] of [[-1,'0.7',co],[1,'0.8',pe],[0,'0.9',cy]]){
      frame(213+a*17,145+a*18,190,190,col);
      const y=145+a*78;
      lines([310+a*17,y,346,y],col,4);tag(397,y,score,94,col,32)
    }
    arr(511,145,641,145,step(.11,.33));txt(576,89,'NMS',38,cy);
    const k=step(.24,.51);
    appear(step(.12,.31),864,145,()=>{
      cat(c,864,145,181,t,k>.8?'happy':'shock');
      c.save();c.globalAlpha*=1-k;
      frame(847-36*k,127,190,190,co);frame(881+36*k,163,190,190,pe);c.restore();
      frame(864,145,190,190,cy);tag(957,50,'0.9',104,cy,34)
    });break;}
  case 27:{
    txt(126,91,'VOC',58,pe);tag(126,171,'20 类',145,pe,37);
    for(let i=0;i<3;i++){
      const x=381+278*i;
      appear(step(i*.11,i*.11+.18),x,111,()=>{
        scene(x,112,233,190);cat(c,x,115,157,t,'happy');
        if(i===0)tag(x+63,48,'猫',72,pe);
        if(i===1)frame(x,115,153,153,cy);
        if(i===2){
          c.save();c.beginPath();c.rect(x+76-152*step(.22,.48),29,165,165);c.clip();
          const solid=new Proxy(c,{get(o,k){const v=o[k];return typeof v==='function'?v.bind(o):v},set(o,k,v){o[k]=(k==='strokeStyle'||k==='fillStyle')?sky:v;return true}});cat(solid,x,115,157,t,'happy',sky);c.restore()
        }
        txt(x,249,['分类','检测','分割'][i],35,[pe,cy,sky][i])
      })
    }break;}
  case 12:{
    scene(292,113,412,201);cat(c,262,116,170,t,'think');bird(c,424,141,81,t);
    txt(292,250,'VOC   20 类',37,pe);
    scene(827,113,412,201);
    for(let j=0;j<2;j++)for(let i=0;i<4;i++){
      const x=679+99*i,y=66+j*92,k=i+4*j;
      appear(step(.01+.045*k,.16+.045*k),x,y,()=>{
        if([1,4,6].includes(k))bird(c,x,y,70,t+.5*k);
        else if([2,7].includes(k)){c.save();c.translate(x,y+2*Math.sin(t*3+k));c.rotate(-.35+k*.14);circ(0,0,28,iv,ink,3);for(let d of [-1,1]){c.beginPath();c.moveTo(d*16,-20);c.quadraticCurveTo(d*3,0,d*16,20);stroke(co,4)}c.restore()}
        else cat(c,x,y,89,t+k,k==0?'shock':'guilty',k===0?sky:pe)
      })
    }
    appear(step(.23,.4),827,248,()=>txt(827,250,'COCO   80 类',37,cy));break;}
  case 24:{
    scene(166,145,262,242);
    pencil(166,145,207,-.2);frame(166,145,212,86,cy);dot(166,145,9,pe);
    txt(166,56,'pen.jpg',30);txt(166,230,'一支笔',28,mid);
    arr(316,145,384,145,step(.02,.18));
    txt(744,41,'pen.txt',35,iv);box(745,129,655,91,18,pan,grid,2);
    for(let i=0;i<5;i++){
      const x=492+i*127, color=i===0?pe:i<3?cy:sky;
      appear(step(.05+i*.075,.18+i*.075),x,129,()=>{
        txt(x,126,['class','cx','cy','w','h'][i],39,color);
        txt(x,222,['类别','中心 x','中心 y','宽','高'][i],30,iv)
      })
    }break;}
  case 25:{
    const k=step(.045,.48);
    function tile(x,y,i,r=14){
      box(x,y,180,117,r,['#4B3F43','#1C4D53','#453762',pan][i],i===0?pe:i===1?cy:i===2?'#C6A5FF':sky,3);
      if(i===0)cat(c,x,y,110,t,'eat');
      if(i===1)drum(c,x,y,95,t,-.4);
      if(i===2)bird(c,x,y,95,t);
      if(i===3)pencil(x,y,146,-.39)
    }
    for(let i=0;i<4;i++){
      const x=143+215*(i%2),y=74+141*Math.floor(i/2),X=768+181*(i%2),Y=86+118*Math.floor(i/2);
      tile(x,y,i);if(k>0&&k<1)c.globalAlpha=.9;
      if(k>0)tile(x+k*(X-x),y+k*(Y-y),i,14*(1-k)+1);c.globalAlpha=1
    }
    appear(step(.34,.54),520,142,()=>{
      arr(476,146,648,146,1);txt(562,85,'4 张拼 1 张',33,pe);box(858,145,372,247,5,null,iv,5)
    });break;}
  case 15:{
    scene(223,111,293,200);pencil(223,111,182,0);txt(223,249,'原始朝向',32,iv);
    let k=step(.05,.47);
    arr(422,121,643,121,step(.025,.3),pe);
    txt(533,66,'转 '+Math.round(k*90)+'°',38,pe);
    scene(848,111,293,200);pencil(848,111,182,k*Math.PI/2);
    appear(step(.33,.5),848,245,()=>tag(848,247,'本题最不优先',298,co,32));break;}
  }
  c.restore()
}
})();
(()=>{
const Y='#FFB449', G='#5CE6CD', R='#FF7978', W='#FFF5DD', B='#A9BBDB', D='#203658', N='#111C35', C='#86CEFF', L='#405779';
const pi=Math.PI, {sin,cos}=Math, clamp=x=>Math.min(Math.max(x,0),1);
function diagram3(c,id,t,p){
c.save(); c.lineJoin='round';c.lineCap='round';
const ease=(a,b,v=p)=>{const n=clamp((v-a)/(b-a));return n*n*(3-2*n)};
function at(x,y,fn,a=0,s=1){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);fn();c.restore()}
function fade(v,fn){if(v<=0)return;c.save();c.globalAlpha*=v;fn();c.restore()}
function box(x,y,w,h,col,br,r=20,lw=3){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);if(col){c.fillStyle=col;c.fill()}if(br){c.lineWidth=lw;c.strokeStyle=br;c.stroke()}}
function dot(x,y,r,col,br,lw=3){c.beginPath();c.arc(x,y,r,0,pi*2);if(col){c.fillStyle=col;c.fill()}if(br){c.lineWidth=lw;c.strokeStyle=br;c.stroke()}}
function line(pts,col,lw=5,arr=false){c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1]);c.stroke();
if(arr){const [x0,y0,x1,y1]=pts.slice(-4);at(x1,y1,()=>line([-14,-11,0,0,-14,11],col,lw),Math.atan2(y1-y0,x1-x0))}}
function txt(s,x,y,z=32,col=W,w=700){c.font=w+' '+z+'px "Noto Sans CJK SC",sans-serif';c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y-1)}
function chip(s,x,y,w,col,fg=N,z=31,h=52){box(x,y,w,h,col,null,h/2);txt(s,x,y,z,fg)}
function cross(x,y,r=19,col=R){line([x-r,y-r,x+r,y+r],col,9);line([x+r,y-r,x-r,y+r],col,9)}
function ok(x,y,s=1){at(x,y,()=>line([-18,0,-5,13,19,-15],G,8),0,s)}
function square(cx,cy,size,mode,col,visible=1){
 const n=20, step=size/n;
 if(!diagram3.bitmap){
  const temp=typeof document==='undefined'?new c.canvas.constructor(200,200):document.createElement('canvas');temp.width=temp.height=200;
  const cc=temp.getContext('2d');cat(cc,100,100,200,.2,'happy');
  const data=cc.getImageData(0,0,200,200).data;
  diagram3.bitmap=Array.from({length:n*n},(_,i)=>data[((Math.floor(i/n)*10+5)*200+(i%n)*10+5)*4+3]>100);
 }
 box(cx,cy,size,size,D,L,9,2);
 if(mode===0)cat(c,cx,cy,size,.2,'happy');
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  let x=cx+(j+.5-n/2)*step, y=cy+(i+.5-n/2)*step;
  if(mode===0){box(x,y,step,step,null,'#07162438',0,.95)}
  else if(i+j<visible*2*n)box(x,y,step-.8,step-.8,diagram3.bitmap[i*n+j]?col:'#324967',null,1)}
}
function mask(x,y,size,col){
 at(x,y,()=>{
 const pth=new Path2D('M-71 -5 C-69 -64 68 -63 71 -5 C84 59 17 57 0 54 C-50 59 -79 36 -71 -5 Z');
 c.fillStyle=col;c.fill(pth);c.lineWidth=3;c.strokeStyle=N;c.stroke(pth);
 for(let i of [-1,1]){dot(27*i,-6,14,N);dot(22*i,-11,4,W)}
 line([-11,25,0,29,11,25],N,5)
 },0,size/180)}
function frac(x,y,a,b,w,size=34,color=W){
 txt(a,x,y-36,size,color);line([x-w/2,y,x+w/2,y],B,3);txt(b,x,y+36,size,color)}

function arrow(x,y,x2,y2,col){line([x,y,x2,y2],col,5,true)}
function patch(xs,ys,ss,body=true){
 const q=ease(.025,.34);
 let a=xs-.5*ss-(1-q)*ss*1.2,b=xs+.5*ss+(1-q)*ss*1.2;
 for(const [x,col] of [[a,Y],[b,C]]){
 box(x,ys,3*ss,2*ss,col+'8B',col,8,4);
 }
 const begin=a-1.5*ss;
 for(let j=0;j<2;j++)for(let i=0;i<4;i++){
 const fx=i*ss+begin+ss*.5,fy=ys+(j-.5)*ss;
 if(i<3)box(fx,fy,ss-1,ss-1,null,N+'AA',1,2);
 if(i<3)box(fx+(b-a),fy,ss-1,ss-1,null,N+'AA',1,2);
 }
 if(body)fade(ease(.32,.42),()=>{
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){
  const x=xs+(i-1.5)*ss,y=ys+(j-.5)*ss,same=i===1||i===2;
  box(x,y,ss-4,ss-4,same?G:i===0?Y:C,null,3);
  if(same)at(x,y,()=>line([-9,0,-2,8,12,-9],N,5),0,ss/59)
 }
 });
}
switch(id){
case 6:{
 const q=ease(.04,.49);
 square(194,117,200,0,Y);
 txt('原图',194,254,33,W);
 arrow(323,119,471,119,G);txt('逐像素',395,74,31,G);txt('分类',395,164,31,G);
 square(605,117,200,1,Y,q);
 txt('同尺寸类别图',605,254,32,G);
 for(let i=0;i<2;i++){let y=85+i*97;
 box(917,y,277,77,D,null,22);
 box(842,y,37,37,i===0?Y:'#324967',i===0?null:B,6,2);
 txt(i===0?'猫':'背景',956,y,33,i===0?Y:B)}
 break}
case 37:{
 for(let j=0;j<2;j++){let off=566*j;
 txt(j?'实例分割':'语义分割',off+279,26,32,j?G:W);
 for(let i=0;i<2;i++){let x=off+162+230*i;
 const col=i&&j?G:Y;const k=ease(j?.22:.02,j?.43:.19);
 fade(1-k,()=>cat(c,x,143,167,t,'happy'));
 fade(k,()=>square(x,143,162,1,col));txt(j?i?'二橘':'大橘':'猫',x,258,31,col)}}
 line([561,48,561,251],L,3);break}
case 22:{
 for(let i=0;i<2;i++){
 let x=149+i*266,co=i?G:Y;
 box(x,118,235,210,D,co,21,3);
 cat(c,x,120,208,t,'happy');
 let k=ease(.03+i*.11,.32+i*.11);
 fade(k,()=>{mask(x+2,110-55*(1-k),159,i?G:'#FFF0B0');chip(i?'二橘  02':'大橘  01',x,254,172,co,N,29,48)});
 }
 arrow(571,140,681,140,G);
 txt('Mask R-CNN',888,69,48,W);chip('每只猫一张掩码',891,151,360,G,N,34,64);txt('像发专属面膜',888,228,31,B);
 break}
case 11:{
 const q=ease(.09,.40);
 cat(c,100,124,177,t,'think');arrow(208,124,282,124,B);
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)line([333,43+52*i,477,69+52*j],L,3);
 for(let i=0;i<4;i++)dot(333,43+52*i,13,N,B,4);
 for(let i=0;i<3;i++)dot(477,69+52*i,13,N,B,4);
 txt('全连接层',405,255,32,B);
 txt('换成',597,84,32,Y);arrow(530,124,666,124,Y);
 fade(q,()=>{
 for(let i=0;i<5;i++)for(let j=0;j<5;j++)box(714+36*i,49+36*j,33,33,D,L,4,2);
 const a=(Math.floor(t*2.2))%9,u=750+a%3*36,v=85+Math.floor(a/3)*36;
 box(u,v,106,106,G+'55',G,5,4);txt('卷积层',786,255,32,G);
 arrow(894,122,946,122,G);square(1032,122,138,1,Y);txt('保留位置',1030,255,32,Y)});
 break}
case 7:{
 const q=ease(.09,.4);
 txt('编码器',127,69,35,Y);txt('下采样',127,125,31,B);txt('解码器',988,69,35,G);txt('上采样',988,125,31,B);
 const xx=[283,390,561,732,839],yy=[59,154,240,154,59];
 for(let i=0;i<4;i++){
 let x=xx[i],y=yy[i],dx=xx[i+1]-x,dy=yy[i+1]-y;
 arrow(x+dx*.3,y+dy*.3,x+dx*.65,y+dy*.65,i<2?Y:G)}
 for(let i=0;i<5;i++){
 const s=38+Math.abs(2-i)*15,col=i<2?Y:i>2?G:W;
 for(let j=2;j>=0;j--)box(xx[i]+4*j,yy[i]-j*4,s,s,j===0?col:N,col,6,2.6);
 }
 fade(q,()=>{for(let i=0;i<2;i++){let x=xx[i]+54,x2=xx[4-i]-52,y=yy[i];arrow(x,y,x2,y,C);let k=(t*.39+i*.37)%1;dot(x+(x2-x)*k,y,9,W,N,3)}
 chip('跳跃连接',561,108,204,D,C,31,54)});
 cat(c,137,223,117,t,'think');
 txt('U-Net',966,223,44,W);
 break}
case 26:{
 for(let i=0;i<2;i++){
 let y=82+(i*112);
 line([74,y,500,y],L,2);line([624,y,1054,y],L,2)}
 box(277,142,503,254,D,null,22);box(840,142,511,254,D,null,22);
 txt('SegNet',277,53,37,Y);txt('U-Net',839,53,37,G);
 for(let i=0;i<4;i++){
 let x=97+66*(i%2),y=113+65*Math.floor(i/2);
 box(x,y,58,58,i===1?Y:N,i===1?null:L,9,2);txt(i+1,x,y,29,i===1?N:B)}
 arrow(285,144,209,144,Y);const q=ease(.10,.38);cat(c,407-244*q,145-32*q-5*sin(pi*q),92-34*q,t,'happy');
 fade(ease(.30,.41),()=>txt('坐回 2 号位',393,142,30,Y));
 txt('用池化索引还原位置',277,234,31,W);
 box(661,145,45,45,C,null,5);arrow(706,145,755,145,G);
 const a=ease(.13,.38);box(818,145,45+48*a,45+48*a,C,null,6);
 const v=ease(.25,.51);fade(ease(.15,.29),()=>{box(1000-v*85,145,93,93,Y,null,6);txt('特征',1000-v*85,146,29,N)});fade(v,()=>box(866,145,199,104,null,W,11,2));
 txt('转置卷积上采样后拼接',839,234,31,W);break}
case 8:case 23:{
 const dice=id===23;
 txt('预测 6 格',165,36,31,Y);txt('真实 6 格',409,36,31,C);
 patch(287,145,74);
 fade(ease(.33,.44),()=>txt(dice?'重叠 4 格，分子翻倍':'交集 4 格，并集 8 格',288,254,31,G));
 line([568,46,568,248],L,3);
 txt(dice?'Dice':'IoU',834,38,43,W);
 fade(ease(.22,.43),()=>{
 frac(680,155,dice?'2 × 4':'4',dice?'6 + 6':'6 + 6 − 4',dice?130:179,32);
 txt('=',798,154,38,B);frac(874,155,dice?'8':'4',dice?'12':'8',69,37);
 txt('=',943,154,38,B);
 box(1028,155,109,159,'#183E4F',G,22);frac(1028,155,dice?'2':'1',dice?'3':'2',65,42,G);
 });break}
case 9:{
 const x=302,y=144;
 box(x,y,550,236,D,L,21,3);
 for(let i=0;i<23;i++)for(let j=0;j<9;j++)box(x+(i-11)*23,y+(j-4)*23,20,20,'#2A4467',null,3);
 function ear(x,y,k){at(x,y,()=>{
 line([-17,11,-14,-13,-9,-18,14,5],N,6);
 c.fillStyle=Y;c.fill();line([-7,4,-7,-6,-1,1],R,4)},0,k)}
 ear(278,206,.83);
 let a=ease(.06,.41);
 fade(a,()=>{
 line([312,191,395,153],W,3);
 at(276+182*a,205-84*a,()=>{
 line([39,42,79,79],Y,19);dot(0,0,66,'#345474',W,6);ear(0,0,2.57)},0,.3+.7*a)
 });
 txt('只有一小块猫耳朵',844,64,34,Y);
 chip('Dice Loss',845,144,306,G,N,44,71);txt('看前景重叠程度',845,231,32,W);break}
case 10:{
 let q=ease(.03,.45);
 let a=170,b=a+165-93*q;
 cat(c,170,141,177,t,'think');
 box(a,141,216,186,null,Y,7,5);box(b,141,216,186,null,C,7,5);
 txt('真值框',120,22,29,Y);txt('预测框',b+45,268,29,C);
 const iou=(216-(b-a))/(216+(b-a));
 txt('IoU = '+iou.toFixed(2),535,144,35,q>=1?G:B);
 box(863,145,421,240,D,null,24);txt('mAP@0.5',862,72,46,W);
 txt('IoU 阈值',830,148,34,G);fade(q,()=>ok(967,147));
 txt('置信度阈值',831,216,31,R);fade(q,()=>cross(967,215,12));
 break}
case 38:{
 box(335,117,605,218,D,null,21);
 for(let i=0;i<10;i++){let x=94+120*(i%5),y=66+101*Math.floor(i/5);
 const k=i<7?ease(.04+i*.044,.15+i*.044):0;
 if(i<7){fade(k,()=>box(x,y,100,93,'#1E4F52',G,14,2));cat(c,x,y-7*sin(pi*k),90,t+i,k>.5?'happy':'sleep')}
 else{box(x,y,100,93,'#442E42',R,14,2);cat(c,x,y,86,t,'sleep','#A8B2C7')}}
 txt('TP  喊回 7 只',182,257,31,G);txt('FN  漏掉 3 只',495,257,31,R);
 txt('Recall',875,43,42,W);fade(ease(.25,.47),()=>{frac(788,152,'7','7 + 3',144,36);txt('=',911,152,41,B);frac(1001,152,'7','10',88,41,G);txt('这 10 只都算',897,258,30,W)});
 break}
case 39:{
 function puddle(x,mask){
 const col=mask?'#FFFFFF':'#60CFFF';
 box(x,120,338,201,mask?'#000000':D,L,17,3);
 at(x,120,()=>{const s=new Path2D('M-142 36 Q-137 17 -107 20 Q-75 18 -69 -13 Q-65 -32 -29 -27 Q-12 -21 35 -37 C87 -58 118 -41 109 -17 C89 16 178 19 134 50 C113 67 38 68 -19 53 C-67 40 -132 78 -142 36 Z');c.fillStyle=col;c.fill(s);
 if(!mask){line([-107,36,-80,34,-65,28],W,4);line([33,39,69,46,103,40],W,4);line([38,-19,65,-23,78,-20],W,4);cat(c,-98,-47,86,t,'shock');const k=(t*.63)%1;c.beginPath();c.ellipse(-3,16,51*k,24*k,0,0,2*pi);c.lineWidth=4;c.strokeStyle='rgba(255,255,255,'+(1-k)+')';c.stroke()}});
 }
 puddle(200,false);txt('原图',200,257,31,W);
 arrow(400,124,496,124,G);
 fade(ease(.08,.32),()=>{puddle(692,true);txt('二值灰度图',692,257,31,G)});
 for(let i=0;i<2;i++){let y=78+i*104;
 box(928,y,46,46,i?'#FFFFFF':'#000000',B,8,2);
 txt(i?'积水':'背景',1025,y-19,30,W);txt(i?'255':'0',1025,y+23,37,i?G:B)}
 break}
}
c.restore();
}
window.diagram3=diagram3;
})();

;(()=>{
  const ink='#111C35', panel='#203658', paper='#FFF5DD', mint='#5CE6CD', apricot='#FFB449', rose='#FF7978', blue='#86CEFF';
  window.diagram4=function(c,id,t=6,p=1){
    c.save();
    c.lineCap='round';c.lineJoin='round';c.textAlign='center';c.textBaseline='middle';
    function ease(a,b){let u=Math.max(0,Math.min(1,(p-a)/(b-a)));return u*u*(3-2*u)}
    function txt(s,x,y,n,color=paper){c.font='700 '+n+'px "Noto Sans CJK SC",sans-serif';c.fillStyle=color;c.fillText(s,x,y-1)}
    function box(x,y,w,h,col,r=15){c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,r);c.fillStyle=col;c.fill()}
    function line(x,y,u,v,col,w=4){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=w;c.stroke()}
    if(id===41){
      txt('10 个 IoU 阈值',190,39,42,mint);
      txt('每次加 0.05',562,39,40);
      txt('越高越严格',942,39,41,apricot);
      for(let i=0;i<10;i++){
        const x=80+i*107,q=ease(i*.041,i*.041+.20),h=20+(12+12*i)*q;
        box(x,208-h/2,82,h,panel,10);
        box(x,208-h/2,82,h,i<5?mint:apricot,10);
        txt(((50+5*i)/100).toFixed(2),x,252,37);
      }
      const u=ease(.03,.58),x=80+963*u;
      paw(c,x,194-45*u-Math.abs(Math.sin(Math.PI*9*u))*12,31+22*u,ink);
    }else if(id===42){
      cat(c,122,148,202,t,'think');
      txt('Dice Loss = 1 − Dice',667,39,47);
      for(let i=0;i<10;i++){
        const col=i<8?mint:apricot,k=ease(i*.035,i*.035+.15);
        box(298+i*82,116,73,62,panel,10);
        box(298+i*82,116+30*(1-k),73,2+60*k,col,10)
      }
      txt('Dice = 0.8',544,186,41,mint);
      txt('损失 = 0.2',976,186,40,apricot);
      txt('Dice Loss 不一定比 BCE 更好',670,252,39);
    }else if(id===43){
      const groups=[[170,'找对 7 只','TP',mint],[535,'漏掉 3 只','FN',apricot],[904,'误报 1 只','FP',rose]];
      groups.forEach(([x,label,tag,col],i)=>{
        const dy=(1-ease(i*.10,.29+i*.10))*13;
        if(i<2)cat(c,x-96,49+dy,84,t,i?'sleep':'happy',i?'#A9BBDB':'#FFAB40');
        else bird(c,x-96,49+dy,84,t);
        txt(tag+'  '+label,x+52,51+dy,35,col);
      });
      box(281,191,531,169,panel,25);box(839,191,531,169,panel,25);
      txt('召回率看实际有几只',281,147,39,apricot);
      txt('精确率看预测有几只',839,147,39,rose);
      for(let i=0;i<2;i++){
        const x=i?839:281;
        txt('7 ÷ (7 +',x-132,226,42);
        txt(i?'1':'3',x-30,226,43,i?rose:apricot);
        txt(') =',x+28,226,41);
        txt(i?'7 / 8':'7 / 10',x+135,226,45,mint);
      }
    }
    c.restore()
  };
})();
