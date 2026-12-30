/* 大橘 & friends. All drawing is local to the requested square. */
(()=>{
"use strict";
const ink='#241C2B',white='#FFF8E6',cream='#FFE7AD',coral='#FF7B72',nose='#712D31';
const sin=Math.sin,cos=Math.cos;
const memo=new Map();
function shape(s){if(!memo.has(s))memo.set(s,new Path2D(s));return memo.get(s)}
function tools(c){
 const path=(p,col,w=0,stroke=ink)=>{
   if(typeof p==='string')p=shape(p);
   if(col){c.fillStyle=col;c.fill(p)}
   if(w){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 };
 const line=(d,w=4,col=ink)=>path(d,null,w,col);
 const oval=(x,y,rx,ry,col,w=0,edge=ink,r=0)=>{
   c.beginPath();c.ellipse(x,y,rx,ry,r,0,Math.PI*2);c.fillStyle=col;c.fill();
   if(w){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}
 };
 const mask=(d,fn)=>{c.save();c.clip(shape(d));fn();c.restore()};
 const sticker=(d,col,w=4.6)=>{line(d,w+7,white);path(d,col,w)};
 const spark=(x,y,s,col)=>{c.save();c.translate(x,y);c.scale(s/10,s/10);path('M0 -12 Q1 -2 9 0 Q1 2 0 12 Q-1 2 -9 0 Q-1 -2 0 -12',col);c.restore()};
 return {path,line,oval,mask,sticker,spark}
}
function init(c,x,y,size,flip){
 c.save();c.translate(x,y);c.scale((flip?-1:1)*size/200,size/200);c.lineCap='round';c.lineJoin='round';
 return tools(c)
}
function drum(c,x,y,size,t=0,angle=0){
 const {path,line,oval,mask,sticker,spark}=init(c,x,y,size);
 c.rotate(angle+.028*sin(t*3));c.scale(.865,.865);
 const bone='M-17 36 L-48 67 C-40 80 -65 93 -73 73 C-97 68 -87 42 -71 49 L-39 15 Z';
 const meat='M-47 29 C-57 11 -33 -9 -30 -35 C-25 -68 2 -90 38 -78 C75 -66 89 -29 73 -1 C59 25 31 25 10 33 C-12 42 -31 53 -47 29 Z';
 sticker(bone,cream,5);
 mask(bone,()=>{path('M-94 53 L-39 5 L-28 29 L-64 66 Q-59 79 -73 80 Z',white)});
 line(bone,5);
 sticker(meat,'#EC6D2A',5.5);
 mask(meat,()=>{
   path('M-52 21 Q-40 23 -34 13 Q-20 -17 -8 -19 Q12 -24 34 -30 Q59 -40 48 -78 L-9 -95 L-58 -6 Z','#FFA333');
   path('M-49 29 C-20 56 2 11 30 12 C56 11 77 -19 76 -40 L98 25 L-43 65 Z','#B83A25');
   line('M-13 -38 Q-6 -58 12 -60',8,'#FFE695');
   oval(27,-61,4,4,'#FFE695');
   for(const [a,b,r] of [[21,-15,4],[39,-21,3],[30,-4,2.5],[-26,17,3],[-14,7,2.7],[48,-40,2]])oval(a,b,r,r,'#B53E20');
 });
 line(meat,5.5);
 const f=Math.pow(Math.max(0,sin(t*4)),2);
 spark(8,-51,8+6*f,white);
 c.restore()
}
function paw(c,x,y,size,color='#FFAB40'){
 const {path,oval,sticker}=init(c,x,y,size);
 const pad='M-51 29 C-39 17 -28 -16 -2 -15 C23 -17 39 18 51 30 C79 59 56 90 25 79 Q0 70 -26 79 C-57 90 -80 57 -51 29 Z';
 sticker(pad,color,5);
 for(let i=0;i<4;i++){
  const a=[-69,-25,25,69][i],b=Math.abs(a)>50?-14:-52,r=[-.44,-.11,.11,.44][i];
  oval(a,b,19,28,color,11,white,r);oval(a,b,19,28,color,5,ink,r);
  oval(a-3,b-12,5,7,white,0,ink,r);
 }
 path('M-43 39 Q-22 6 -11 7 Q-24 15 -35 45 Q-42 55 -43 39',white);
 c.restore()
}
function bird(c,x,y,size,t=0){
 const {path,oval,sticker,line,mask}=init(c,x,y,size);
 const b=3*sin(t*4);
 c.translate(0,b);
 const foot='M-19 52 L-24 79 L-39 80 M-24 79 L-15 83 M19 51 L23 77 L37 76 M23 77 L17 83';
 line(foot,17,white);line(foot,10,ink);line(foot,4,'#FFAD42');
 sticker('M-46 16 Q-92 -12 -91 10 Q-91 22 -77 27 Q-96 33 -79 44 Q-65 50 -43 43 Z','#358EBC');
 const body='M-62 19 C-56 -11 -56 -43 -24 -54 Q-51 -77 -35 -81 Q-23 -85 -10 -69 Q-6 -93 5 -83 Q13 -78 8 -60 C54 -60 70 -29 69 0 C75 41 50 69 -1 67 C-40 68 -71 50 -62 19 Z';
 sticker(body,'#69E2E1');
 mask(body,()=>{
   path('M-45 68 Q-41 12 14 5 Q46 -1 62 -13 L91 -11 L57 78 Z',white);
   path('M-68 4 Q-40 70 41 53 L27 85 L-78 66 Z','#16465133');
   line('M-31 -37 L-24 -40 M-28 -23 L-18 -30',5,'#239BBF')
 });
 line(body,4.5);
 c.save();c.translate(-10,12);c.rotate(.24+sin(7*t)*.3);
 path('M2 1 C-10 -17 -34 -22 -63 2 Q-76 12 -53 17 Q-54 28 -34 25 Q-14 36 0 15 Z','#399DE0',4.5);
 line('M-53 17 L-40 13 M-34 25 L-24 19',3.5);c.restore();
 const blink=sin(3*t)>.982;
 if(blink)line('M15 -21 Q26 -16 36 -21',5);
 else{oval(26,-20,13,15,ink);oval(30,-25,4.5,5,white)}
 oval(10,0,10,5,'#FF9D83');
 const beak='M57 -7 Q69 -17 89 -7 Q95 -1 79 6 Q68 17 57 10 Q50 2 57 -7 Z';
 sticker(beak,'#FFB832',4);line('M56 2 L81 2',3);
 c.restore()
}
function cat(c,x,y,size,t=0,mood='happy',color='#FFAB40',flip=false){
 const {path,oval,sticker,line,mask,spark}=init(c,x,y,size,flip);
 const yes=(s)=>mood===s;
 const sleep=yes('sleep'),run=yes('run'),eat=yes('eat'),think=yes('think'),shock=yes('shock'),guilty=yes('guilty');
 const speed=run?12:sleep?2:3.6,b=sin(t*speed),jump=run?Math.abs(b)*8:shock?Math.abs(b)*4:0;
 c.translate(2,2-jump);c.scale(run?.94:.97,run?.94:.98);
 if(run)c.rotate(.064*b);
 const stripe='#67282A65',shadow='#8F2F252F',shine='#FFF6DC99';
 // The tail swings independently of the chest.
 c.save();c.translate(-49,51);c.rotate(-.12+.15*sin(4*t));
 const tail='M-2 18 Q-47 14 -42 -26 C-42 -44 -22 -45 -20 -31 Q-21 -4 3 -5 Z';
 sticker(tail,color);
 mask(tail,()=>{path('M-52 -20 Q-33 -25 -15 -29 L-21 -54 L-55 -40 Z',cream);line('M-41 -7 L-19 -15 M-35 8 L-19 -4',6,stripe)});
 line(tail,4.5);c.restore();
 // Rear feet
 function foot(px,py,ang){
   c.save();c.translate(px,py);c.rotate(ang);
   sticker('M-17 -13 Q-9 -18 12 -8 Q28 4 15 14 Q0 19 -15 12 Q-25 8 -17 -13 Z',cream,4.3);
   line('M3 13 L3 8 M11 12 L10 8',2.5);c.restore()
 }
 if(run){foot(-38-14*b,71+8*b,.5-.5*b);foot(40+14*b,71-8*b,-.58-.5*b)}
 else{foot(-38,71,-.06);foot(38,71,.05)}
 // Torso
 const body='M-55 -4 C-77 42 -71 77 0 78 C69 80 80 42 56 -4 Z';
 sticker(body,color);
 mask(body,()=>{
   oval(5,68,45,40,cream);
   line('M-69 35 L-53 40 M-63 51 L-52 53 M68 36 L53 40 M66 52 L55 54',6,stripe);
   path('M-72 -9 L-73 30 Q0 72 74 28 L73 -10 Z',shadow)
 });
 line(body,4.3);
 // Teal collar, little bell
 path('M-54 11 Q0 28 55 11 L51 38 Q3 56 -51 36 Z','#1DBCB5',4);
 oval(3,50,10,10,'#FFCB38',3.4);oval(0,47,2.5,2.5,white);line('M4 56 L4 60',2.5);
 // Head, ears, and stripes
 c.save();c.translate(run?5:0, sleep?7+b*2:b*1.8);c.rotate(think?-.105+.03*b:guilty?.065+.015*b:run?.09:sin(2*t)*.02);
 if(sleep)c.scale(1,.91+b*.015);
 const head='M-74 -21 C-76 -37 -76 -76 -66 -83 Q-57 -90 -30 -64 Q-1 -72 31 -64 Q58 -89 66 -83 C77 -75 76 -40 74 -22 C92 20 58 41 0 41 C-58 41 -91 20 -74 -21 Z';
 sticker(head,color,5.2);
 mask(head,()=>{
  path('M-84 -8 Q-62 52 57 21 Q75 16 79 4 L77 44 L-74 49 Z',shadow);
  path('M-32 -72 Q-28 -39 -20 -48 Q-16 -51 -16 -71 M-9 -74 Q-6 -35 2 -43 Q8 -44 9 -72 M17 -70 Q21 -37 29 -49 Q34 -58 33 -71 Z',stripe);
  for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   path('M46 -57 Q57 -70 62 -69 Q66 -65 64 -42 Q55 -53 46 -57 Z',coral,3.4,'#9A4B37');
   path('M78 -19 Q43 -10 62 -6 L83 -8 M82 -1 Q52 2 62 9 L78 14 Z',stripe);
   c.restore()
  }
  line('M-64 -42 L-64 -51 M-58 -30 L-54 -36',4.5,shine);
  // Soft cheeks
  oval(-10,15,22,16,white);oval(10,15,22,16,white);
 });
 line(head,5.2);
 for(const sign of [-1,1]){
   c.save();c.scale(sign,1);
   oval(46,9,10,5,'#FF715E9C');
   line('M56 13 L82 9 M54 19 L76 25',3.5);
   c.restore()
 }
 // Eyes and brows
 const blink=sin(t*2.75+.32)>.986;
 for(const dir of [-1,1]){
    c.save();c.translate(dir*29,-11);
    if(sleep||blink)line('M-11 -1 Q0 8 11 -1',5.1);
    else if(eat)line('M-10 1 Q0 -12 10 1',5.8);
    else if(think&&dir===-1){line('M-10 0 L10 1',5);line('M-9 -11 L9 -8',3)}
    else if(shock||guilty||think){
      const r=shock?22:16;
      oval(0,0,r,r*(shock?1:1.08),white,4);
      const dx=shock?(-dir*3):guilty?7*Math.tanh(6*sin(3*t)):7;
      oval(dx,think?-6:guilty?1:0,shock?5.5:7.5,shock?7:9,ink);
      if(!shock)oval(dx-2,think?-9:-2,2.5,2.5,white);
      if(guilty)line(dir===1?'M-9 -24 L8 -19':'M-9 -18 L8 -24',3.8);
    }else{
      oval(0,0,9.5,13,ink);oval(2,-5,3.9,4,white);
      if(run)line(dir===1?'M-9 -15 L9 -21':'M-9 -21 L9 -15',4);
    }
    c.restore()
 }
 const chew=Math.max(0,sin(t*11));
 if(shock)oval(0,21,10,9+2*b,ink,2);
 else if(guilty)line('M-11 20 L-6 16 L-1 20 L4 16 L10 20',3.7);
 else if(think)line('M-5 18 Q0 13 10 17',3.9);
 else{
    if(eat||run||yes('happy')){
       oval(0,17,8,8+chew*(eat?4:0),ink,2.5);
       oval(0,21,5,3.6,coral)
    }
    line('M-14 11 Q-9 21 0 10 Q8 21 14 11',3.9)
 }
 path('M-6 4 Q-5 1 0 2 Q9 1 6 6 L1 10 Q-3 11 -6 4 Z',nose,2.3);
 c.restore();
 function hand(px,py,ang){
   c.save();c.translate(px,py);c.rotate(ang);
   path('M-12 -9 Q-12 -15 0 -16 Q13 -15 13 -4 L13 8 Q12 19 0 19 Q-13 19 -13 7 Z',color,4.3);
   path('M-11 4 Q0 -5 11 4 L11 9 Q8 18 0 17 Q-11 17 -11 6 Z',cream);
   line('M-4 15 L-4 11 M4 15 L4 11',2.5);c.restore()
 }
 if(eat){drum(c,10,39-chew*4,98,t,-1.9-.09*b);hand(-23,52,-.1);hand(33,46,.53)}
 else if(run){hand(-48+10*b,39,1.5+b*.28);hand(51-10*b,41,-1.5+b*.3)}
 else if(think){hand(-29,53,-.28);hand(15,35+2*b,3.63)}
 else if(shock){hand(-56,31+b,2.42);hand(56,31+b,-2.42)}
 else if(guilty){hand(-15,52,-.9);hand(15,52,.9)}
 else if(sleep){hand(-23,59,-.95);hand(23,59,.95)}
 else {hand(-33,51,-.28);hand(33,51,.28)}
 if(guilty){
   c.save();c.translate(-62,-41+4*sin(4*t));
   path('M0 -14 C-5 -5 -19 10 -2 13 Q13 13 6 -2 Z','#5ADAF7',3.3);oval(-4,5,2.5,4,white);c.restore()
 }
 if(shock){
   c.save();c.translate(1,-76+2*b);c.rotate(.16);
   line('M0 -10 L0 -1 M0 9 L0 9.5',12,ink);line('M0 -10 L0 -1 M0 9 L0 9.5',6,'#FFE236');c.restore()
 }
 if(sleep){
  for(let j=0;j<2;j++){
    const k=(t*.52+j*.5)%1;c.save();c.globalAlpha*=Math.min(1,5*k,5*(1-k));
    c.translate(18+13*k,-56-29*k);c.rotate(.18-.3*k);c.scale(.68+.5*k,.68+.5*k);
    line('M-7 -7 H7 L-7 7 H7',8,ink);line('M-7 -7 H7 L-7 7 H7',4.5,white);c.restore()
  }
 }
 if(yes('happy')){spark(84,-49,6+3*b,white);spark(-83,-57,6-3*b,white)}
 c.restore()
}
Object.assign(window,{cat,drum,paw,bird});
})();
