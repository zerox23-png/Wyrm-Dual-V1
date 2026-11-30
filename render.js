/* Shared character drawing: loaded by i.html (the game) and s.html (item previews).
   Needs globals T (time) and HS (stance heights) from the page. */
/* ===== fencer figure: articulated limbs, two-bone IK for arms and legs, walk/jump/crouch/lunge poses ===== */
const LIMB=(g,x1,y1,x2,y2,t,c)=>{g.fillStyle=c;const n=Math.max(1,Math.ceil(Math.max(Math.abs(x2-x1),Math.abs(y2-y1)))),h=t>>1;
 for(let i=0;i<=n;i++)g.fillRect(Math.round(x1+(x2-x1)*i/n)-h,Math.round(y1+(y2-y1)*i/n)-h,t,t)};
/* two-bone IK: returns [jointX, jointY, endX, endY]; s picks which side the joint bends to */
function IK(sx,sy,tx,ty,l1,l2,s){let dx=tx-sx,dy=ty-sy,d=Math.hypot(dx,dy)||.001;const m=l1+l2-.6;
 if(d>m){tx=sx+dx/d*m;ty=sy+dy/d*m;dx=tx-sx;dy=ty-sy;d=m}
 const a=(l1*l1-l2*l2+d*d)/(2*d),k=Math.sqrt(Math.max(0,l1*l1-a*a));
 return [sx+dx*a/d-dy/d*k*s,sy+dy*a/d+dx/d*k*s,tx,ty]}
function arm(g,sx,sy,hx,hy,f,L){const e=IK(sx,sy,hx,hy,7.5,7.5,f);
 LIMB(g,sx,sy,e[0],e[1],3,L.shirt);LIMB(g,e[0],e[1],e[2],e[3],3,L.skin);
 g.fillStyle=L.skin;g.fillRect(Math.round(e[2])-1,Math.round(e[3])-1,3,3)}
function leg(g,hx,hy,fx,fy,f,L){const k=IK(hx,hy,fx,fy,5.5,5.5,-f);const s=L.ps||0,pf=s%10,ac=ACC[(s/10|0)];
 const t=pf==1?4:pf==2?2:3;
 LIMB(g,hx,hy,k[0],k[1],t,L.pants);LIMB(g,k[0],k[1],k[2],k[3],t,L.pants);
 if(pf==3){g.fillStyle=ac;g.fillRect(Math.round(k[2])-2,Math.round(k[3])-3,4,2)}
 if(pf==4){g.fillStyle=ac;g.fillRect(Math.round(k[0])-1,Math.round(k[1])-1,2,2)}
 if(pf==5){g.fillStyle=ac;g.fillRect(Math.round(k[0])-2,Math.round(k[1])-1,4,2)}
 if(pf==9){g.fillStyle=ac;g.fillRect(Math.round(k[2])-2,Math.round(k[3])-4,4,2)}
 g.fillStyle='#1c1410';g.fillRect(f>0?Math.round(k[2])-1:Math.round(k[2])-2,Math.round(k[3])-2,4,2)}
/* ===== fencer figure: rotated skeleton (lean, fall), two-bone IK for arms and legs, walk/run/jump/land/crouch/lunge/stun/death ===== */
const RR=(px,py,a)=>{const c=Math.cos(a),s=Math.sin(a);return [px*c-py*s,px*s+py*c]};
const dk=c=>{const n=parseInt(String(c).slice(1,7),16)||0;return 'rgb('+((n>>16)*.68|0)+','+(((n>>8)&255)*.68|0)+','+((n&255)*.68|0)+')'};
/* ===== 400 styles: hair, shirt, pants, sword. Each category = 10 shape families x 10 variants (variant = color accent / length / finish) ===== */
let TIP=null;
const ACC=['#ffd24a','#ff4a4a','#4fc3ff','#7dff7a','#ffffff','#b56cff','#ff8a2a','#111111','#ff69b4','#2ad4c4'];
const SP=[['#e8eef5','#ffffff','#c9a24a','#ffffff'],['#bff3ff','#ffffff','#3aa0c9','#bff3ff'],['#ffb07a','#fff3b0','#c1121f','#ff7a2a'],['#c8ff7a','#eaffc0','#3e6b1a','#8dff3a'],['#5a5a6a','#9aa0b0','#111111','#8a8fb0'],['#fff1b0','#ffffff','#b8860b','#ffd24a'],['#8a8fb0','#c8ccef','#2a2540','#7a6bd0'],['#f3a1a1','#ffffff','#6b0010','#ff3a4a'],['#d8c6ff','#ffffff','#5b2aa8','#b56cff'],['#a8ffd6','#e8fff4','#0f7a52','#2ad4c4']];
function hairStyle(g,hx,hy,f,s,L){
 const fam=s%10,v=(s/10|0),tl=v%5,bx=f>0?hx-3:hx+2,fx=f>0?hx-3:hx+1;
 g.fillStyle=L.hair;
 switch(fam){
  case 0:g.fillRect(hx-3,hy-4,6,2);g.fillRect(fx,hy-3,2,4);break;
  case 1:for(let i=0;i<4;i++)g.fillRect(hx-3+i*2,hy-5-(i&1),2,2);g.fillRect(hx-3,hy-3,6,1);break;
  case 2:g.fillRect(hx-3,hy-4,6,2);g.fillRect(bx,hy-3,2,5+tl*2);g.fillRect(bx,hy+2,2,3+tl);break;
  case 3:g.fillRect(hx-3,hy-4,6,2);g.fillRect(bx,hy-3,2,3);g.fillRect(f>0?hx-5:hx+4,hy-2,2,6+tl);break;
  case 4:g.fillRect(hx-3,hy-4,6,1);g.fillRect(hx-1,hy-7-(tl>2?1:0),2,4);break;
  case 5:g.fillRect(hx-3,hy-4,6,2);g.fillRect(hx-1,hy-7,3,3);break;
  case 6:g.fillRect(hx-4,hy-5,8,3);g.fillRect(bx,hy-2,2,4+tl);break;
  case 7:g.fillRect(hx-3,hy-4,6,2);g.fillRect(f>0?hx-4:hx+2,hy-2,2,3+tl%3);break;
  case 8:g.fillRect(hx-4,hy-5,8,4);g.fillRect(bx-1,hy-2,3,7+tl);break;
  case 9:g.fillRect(hx-3,hy-4,6,2);g.fillRect(hx-1,hy-8,3,4);break;
 }
 if(v>=5){g.fillStyle='rgba(255,255,255,.4)';g.fillRect(hx-2,hy-5,3,1)}
}
function shirtOver(g,neck,hip,L,f){
 const s=L.ss||0,fam=s%10,v=(s/10|0),ac=ACC[v],sh=L.shirt,dc=dk(sh);
 const nx=Math.round(neck[0]),ny=Math.round(neck[1]),hx=Math.round(hip[0]),hy=Math.round(hip[1]),cx=Math.round((nx+hx)/2),cy=Math.round((ny+hy)/2);
 switch(fam){
  case 1:g.fillStyle='#e8b88a';g.fillRect(nx-2,ny,4,3);break;
  case 2:g.fillStyle=dc;g.fillRect(nx-4,ny-3,8,3);g.fillStyle=ac;g.fillRect(nx,ny+1,1,3);break;
  case 3:g.fillStyle=ac;g.fillRect(cx-1,ny+2,3,hy-ny-2);break;
  case 4:g.fillStyle=dc;g.fillRect(cx-4,ny+2,2,hy-ny-3);g.fillRect(cx+2,ny+2,2,hy-ny-3);break;
  case 5:g.fillStyle=ac;for(let k=0;k<8;k++)g.fillRect(cx+f*(k-3),ny+Math.round(k*(hy-ny)/8),2,2);break;
  case 6:g.fillStyle='#c9ced6';g.fillRect(cx-4,ny+2,8,hy-ny-4);g.fillStyle='#fff';g.fillRect(cx-3,ny+3,2,2);break;
  case 7:g.fillStyle=sh;g.fillRect(cx-5,hy-1,10,4+v%3);break;
  case 8:g.fillStyle=ac;g.fillRect(nx-6,ny-1,12,2);g.fillStyle=dc;g.fillRect(nx-6,ny+1,2,hy-ny-2);break;
  case 9:g.fillStyle=dc;for(let k=0;k<8;k++)g.fillRect(cx-f*(k-3),ny+Math.round(k*(hy-ny)/8),2,2);g.fillStyle=ac;g.fillRect(cx,ny+Math.round(3*(hy-ny)/8),2,2);break;
 }
 g.fillStyle=ac;
 switch(v){
  case 1:for(let y=ny+3;y<hy-2;y+=4)g.fillRect(cx-4,y,8,1);break;
  case 2:for(let x=cx-4;x<=cx+4;x+=3)g.fillRect(x,ny+2,1,hy-ny-4);break;
  case 3:g.fillRect(nx-4,ny,8,1);break;
  case 4:g.fillRect(cx-4,hy-4,8,1);break;
  case 5:for(let y=ny+2,r=0;y<hy-2;y+=2,r++)for(let x=cx-4+(r&1)*2;x<cx+4;x+=4)g.fillRect(x,y,2,2);break;
  case 6:g.fillRect(cx-3,cy-2,1,1);g.fillRect(cx+2,cy,1,1);g.fillRect(cx-1,cy+3,1,1);break;
  case 7:g.fillStyle=dc;g.fillRect(nx-4,ny,8,2);break;
  case 8:g.fillRect(cx-1,cy-1,3,3);break;
  case 9:g.fillRect(cx-5,cy+1,10,hy-cy-1);break;
 }
}
function pantsHip(g,hip,L,f){
 const s=L.ps||0,fam=s%10,ac=ACC[(s/10|0)],hx=Math.round(hip[0]),hy=Math.round(hip[1]);
 g.fillStyle=L.pants;g.fillRect(hx-3,hy-2,6,3);
 if(fam==6){g.fillRect(hx-5,hy-1,10,4);g.fillStyle=ac;g.fillRect(hx-5,hy+2,10,1)}
 if(fam==7){g.fillStyle=ac;g.fillRect(hx-3,hy-2,1,3)}
 if(fam==8){g.fillStyle=ac;for(let k=0;k<4;k++)g.fillRect(hx+f*(k-2),hy-3+k,2,1)}
 if(fam==9){g.fillStyle=ac;g.fillRect(hx-3,hy+1,6,2)}
}
function swordStyle(g,hx,hy,f,len,s){
 const fam=s%10,P=SP[(s/10|0)],bl=P[0],ed=P[1],gd=P[2],tr=P[3],L2=Math.abs(len),x0=Math.min(hx,hx+f*len);
 g.fillStyle=bl;
 switch(fam){
  case 0:g.fillRect(x0,hy-1,L2,2);break;
  case 1:for(let i=0;i<L2;i++)g.fillRect(hx+f*i,hy-1-Math.round((i/L2)*2),1,2);break;
  case 2:g.fillRect(x0,hy-2,L2,4);g.fillStyle=ed;g.fillRect(x0,hy-2,L2,1);break;
  case 3:g.fillRect(x0,hy-1,Math.min(L2,9),2);break;
  case 4:g.fillRect(x0,hy-1,L2,2);g.fillStyle=ed;for(let i=2;i<L2;i+=3)g.fillRect(hx+f*i,hy-3,1,2);break;
  case 5:g.fillRect(x0,hy-1,L2,2);for(let i=0;i<L2;i+=2){g.fillStyle=((i/2+(T*20|0))&1)?'#ff7a2a':'#ffd24a';g.fillRect(hx+f*i,hy-2-((i+(T*30|0))%3),1,2)}break;
  case 6:g.fillRect(x0,hy-1,L2,2);g.fillStyle=ed;for(let i=3;i<L2;i+=5){g.fillRect(hx+f*i,hy-3,1,1);g.fillRect(hx+f*i,hy+2,1,1)}break;
  case 7:g.fillRect(x0,hy-2,L2,4);g.fillStyle=ed;g.fillRect(x0,hy-2,L2,1);g.fillRect(x0,hy+1,L2,1);break;
  case 8:g.fillRect(x0,hy-1,L2,2);g.fillStyle=tr;for(let i=2;i<L2;i+=4)g.fillRect(hx+f*i,hy-1,1,1);break;
  case 9:g.fillRect(x0,hy-1,L2,2);g.fillRect(f>0?x0+L2-2:x0,hy-4,2,4);break;
 }
 g.fillStyle=gd;g.fillRect(hx-1,hy-3,2,6);
 g.fillStyle='#5a2a1a';g.fillRect(f>0?hx-4:hx,hy-1,4,2);
 g.fillStyle=gd;g.fillRect(f>0?hx-5:hx+4,hy-1,1,2);
 const c=fam==5?(((T*10|0)&1)?'#ff7a2a':'#ffd24a'):fam==6?'#bff3ff':tr;
 TIP={x:hx+f*len,y:hy,fam,c};
}
function swordHasTrail(s){return [5,6,8].includes((s||0)%10)}
function swordTrailColor(s){return SP[((s||0)/10|0)%10][3]}
function premiumMotion(L){
 if(!L||!L.premiumAnim)return null;
 const id=String(L.premiumAnim);let seed=2166136261;
 for(let i=0;i<id.length;i++)seed=Math.imul(seed^id.charCodeAt(i),16777619);
 seed>>>=0;
 let theme=L.form||({demon:'demon',ember:'demon',angel:'angel',frost:'angel',gold:'muscle',ghost:'vampire',void:'vampire'})[L.fx]||'hero';
 if(!['demon','angel','vampire','muscle'].includes(theme))theme='hero';
 return {theme,phase:(seed%6283)/1000,stride:.9+(seed%5)*.07,variant:seed%3,accent:ACC[seed%ACC.length]};
}
function fig(g,x,y,f,L,o){
 const wk=o.walk||0,ph=o.ph||0,fall=o.fall||0,land=o.land||0,stun=o.stun?1:0,motion=premiumMotion(L);
 const phase=ph*2+(motion?motion.phase:0),throwT=Math.max(0,Math.min(1,(o.throwing||0)/.42));
 const cr=!!o.cr,air=!!o.air,lunge=!!o.lunge,armed=!!o.armed,vh=o.vh??HS[o.st||0];
 const cs=Math.cos(phase),sn=Math.sin(phase);
 const stride=motion?motion.stride:1;
 const sw=sn*5*wk*stride,lf=Math.max(0,cs)*2.5*wk*stride,lb=Math.max(0,-cs)*2.5*wk*stride;
 const bob=motion&&motion.theme==='vampire'?Math.sin(T*5+phase)*1.3*wk:-Math.abs(sn)*(motion?1.35+motion.variant*.2:1.1)*wk;
 const breath=(!air&&!wk&&!fall)?Math.sin(T*3+x*.1)*.5:0;
 const torso=cr?7:motion&&motion.theme==='muscle'?13:12;
 const hipH=(cr?5:9)*(1-fall)+3*fall+land*1.5;
 const walkTilt=motion&&wk?Math.sin(phase)*.08*wk:0;
 const a=(o.lean||0)*(1-fall)-fall*Math.PI/2+walkTilt;
 const hipY=y-hipH+bob*(1-fall);
 const P=(lx,ly)=>{const r=RR(lx,ly,a);return [x+f*r[0],hipY+r[1]]};
 const hipM=P(0,0),hipF=P(.6,0),hipB=P(-.6,0);
 const neck=P(0,-torso-breath*.6);
 const shF=P(.8,-torso+1.5),shB=P(-.8,-torso+1.5);
 const headC=P(0,-torso-5);
 const hsh=stun?Math.round(Math.sin(T*40)):0;
 let ff,bf;
 if(fall>0){const fl=Math.sin(T*9)*1.4;ff=P(1+fl,9);bf=P(-1-fl*.5,9.5);ff[1]=Math.min(y,ff[1]);bf[1]=Math.min(y,bf[1])}
 else if(air){
  if(motion){
   const rising=(o.vy||0)<0;
   if(motion.theme==='angel'){ff=[x+f*3,y+(rising?-6:-2)];bf=[x-f*2,y+(rising?-4:1)]}
   else if(motion.theme==='demon'){ff=[x+f*7,y+(rising?1:4)];bf=[x-f*5,y-7]}
   else if(motion.theme==='muscle'){ff=[x+f*8,y-1];bf=[x-f*5,y+2]}
   else{ff=[x+f*4,y+(rising?4:7)];bf=[x-f*4,y-7]}
  }else{ff=[x+f*5,y-2];bf=[x-f*3,y+1]}
 }
 else if(lunge){ff=[x+f*9,y];bf=[x-f*5,y]}
 else if(cr){ff=[x+f*5,y];bf=[x-f*4,y]}
 else{ff=[x+f*(2+sw),y-lf];bf=[x-f*(2+sw),y-lb]}
 const bobS=(armed&&!air&&!lunge&&!wk&&!fall)?Math.sin(T*4+x*.2)*.5:0;
 let fh,bh;
 if(fall>0){fh=[shF[0]-f*2+Math.sin(T*7)*2,shF[1]+6+Math.cos(T*5)*2];bh=[shB[0]-f*2+Math.cos(T*6)*2,shB[1]+6+Math.sin(T*8)*2]}
 else{
  if(armed)fh=air?[x+f*3,y-24]:[x+f*4,y-vh+bobS];
  else if(o.pun>=0)fh=[x+f*(4+12*Math.sin(Math.min(1,o.pun/.3)*Math.PI)),shF[1]+3];
  else fh=[x+f*(air?4:2+sw*.6),shF[1]+8];
  if(air)bh=[x-f*4,shB[1]-7];
  else if(lunge)bh=[x-f*8,shB[1]+2];
  else if(armed)bh=[x-f*5+Math.sin(T*2)*.6,shB[1]+6];
  else bh=[x-f*(3-sw*.6),shB[1]+9];
 }
 if(motion&&fall<=0){
  if(air){
   const rising=(o.vy||0)<0;
   if(motion.theme==='angel'){fh=[x+f*3,y-(rising?24:19)];bh=[x-f*10,shB[1]-3]}
   else if(motion.theme==='demon'){fh=[x+f*8,y-vh-2];bh=[x-f*7,shB[1]-4]}
   else if(motion.theme==='muscle'){fh=[x+f*7,y-vh+2];bh=[x-f*9,shB[1]-1]}
   else{fh=[x+f*5,y-20];bh=[x-f*8,shB[1]-5]}
  }else if(lunge&&armed){
   const power=Math.max(.2,Math.min(1,o.ext||0));
   if(motion.theme==='angel'){fh=[x+f*(7+11*power),y-vh-5];bh=[x-f*9,shB[1]+5]}
   else if(motion.theme==='demon'){fh=[x+f*(8+13*power),y-vh+2];bh=[x-f*10,shB[1]-2]}
   else if(motion.theme==='muscle'){fh=[x+f*(7+12*power),y-vh+4];bh=[x-f*11,shB[1]+4]}
   else{fh=[x+f*(6+12*power),y-vh-2];bh=[x-f*8,shB[1]-1]}
  }else if(!armed&&o.pun>=0){
   const power=Math.sin(Math.min(1,o.pun/.3)*Math.PI);
   fh=[x+f*(4+14*power),shF[1]+(motion.theme==='muscle'?4:1)];
   bh=[x-f*8,shB[1]-2];
  }else if(!armed&&throwT>0){
   const t=1-throwT;
   if(motion.theme==='angel')fh=[x+f*(3+7*t),shF[1]-7+3*t];
   else if(motion.theme==='demon')fh=[x+f*(2+12*t),shF[1]+4-7*Math.sin(t*Math.PI)];
   else if(motion.theme==='muscle')fh=[x+f*(4+13*t),shF[1]+3-2*t];
   else fh=[x+f*(3+10*t),shF[1]+2+4*Math.sin(t*Math.PI)];
   bh=[x-f*(8+2*t),shB[1]+(motion.theme==='angel'?-3:3)];
  }
 }
 const legB=dk(L.pants),armB=dk(L.shirt),skinB=dk(L.skin);
 const form=L.form||'';
 if(form==='vampire'){
  g.fillStyle='#35102d';g.beginPath();g.moveTo(shB[0],shB[1]);g.lineTo(shB[0]-f*9,shB[1]+4);g.lineTo(hipM[0]-f*7,hipM[1]+5);g.lineTo(hipM[0]+f*2,hipM[1]+3);g.closePath();g.fill();
  g.fillStyle='#8c1d3a';g.fillRect(Math.round(shB[0]-f*5),Math.round(shB[1]+4),2,3);
 }
 leg(g,hipB[0],hipB[1],bf[0],bf[1],f,Object.assign({},L,{pants:legB}));
 arm(g,shB[0],shB[1],bh[0],bh[1],f,{shirt:armB,skin:skinB});
 LIMB(g,neck[0],neck[1],hipM[0],hipM[1],form==='muscle'?9:7,L.shirt);
 shirtOver(g,neck,hipM,L,f);
 if(form==='muscle'){
  const cx=Math.round((neck[0]+hipM[0])/2),cy=Math.round((neck[1]+hipM[1])/2);
  g.fillStyle=L.shirt;g.fillRect(cx-6,cy-3,12,5);
  g.fillStyle=dk(L.shirt);g.fillRect(cx-4,cy-2,3,2);g.fillRect(cx+2,cy-2,3,2);g.fillRect(cx-3,cy+1,6,1);
 }
 pantsHip(g,hipM,L,f);
 g.fillStyle='#1c1410';g.fillRect(Math.round(hipM[0])-3,Math.round(hipM[1])-3,6,1);
 g.fillStyle='#ffd24a';g.fillRect(Math.round(hipM[0])-1,Math.round(hipM[1])-3,2,1);
 const hx=Math.round(headC[0])+hsh,hy=Math.round(headC[1]);
 if(form==='demon'){
  g.fillStyle='#35102d';g.beginPath();g.moveTo(hx-3,hy-2);g.lineTo(hx-5,hy-9);g.lineTo(hx-1,hy-5);g.moveTo(hx+2,hy-3);g.lineTo(hx+5,hy-9);g.lineTo(hx+4,hy-3);g.fill();
 }else if(form==='angel'){
  g.strokeStyle='#ffd24a';g.lineWidth=1;g.beginPath();g.ellipse(hx,hy-7,5,1.5,0,0,Math.PI*2);g.stroke();
 }
 g.fillStyle=L.skin;g.fillRect(hx-3,hy-3,6,7);
 hairStyle(g,hx,hy,f,L.hs||0,L);
 skinMarks(g,hx,hy,f,L.sk||0,L,neck,hipM);
 g.fillStyle=L.shirt;g.fillRect(hx-3,hy-2,6,1);g.fillRect(f>0?hx-5:hx+4,hy-2,2,1);g.fillRect(f>0?hx-6:hx+5,hy-1,1,1);
 const blink=((T*.6+x*.013)%4)<.12;
 g.fillStyle='#000';
 if(blink)g.fillRect(f>0?hx+1:hx-2,hy,2,1);else g.fillRect(f>0?hx+1:hx-2,hy-1,2,2);
 g.fillStyle=skinB;g.fillRect(f>0?hx+2:hx-3,hy+2,1,1);
 if(form==='vampire'){g.fillStyle='#fff';g.fillRect(hx+f,hy+1,1,2);g.fillRect(hx+f*2,hy+1,1,1)}
 leg(g,hipF[0],hipF[1],ff[0],ff[1],f,L);
 if(armed&&!fall){const hx2=fh[0],hy2=Math.round(fh[1]),len=o.len||16+18*(o.ext||0);swordStyle(g,hx2,hy2,f,len,L.sw||0)}
 g.fillStyle=dk(L.shirt);g.fillRect(Math.round(shF[0])-3,Math.round(shF[1])-2,5,3);
 g.fillStyle=L.shirt;g.fillRect(Math.round(shF[0])-2,Math.round(shF[1])-2,4,1);
 arm(g,shF[0],shF[1],fh[0],fh[1],f,L);
 if(motion&&lunge&&armed&&!fall&&(o.ext||0)>.12){
  const power=Math.min(1,o.ext),start=motion.theme==='angel'?-Math.PI*.9:-Math.PI*.65;
  g.save();g.globalAlpha=.25+power*.4;g.strokeStyle=motion.accent;g.lineWidth=1+motion.variant*.35;
  g.beginPath();g.arc(fh[0]+f*4,fh[1],6+power*7,start,start+Math.PI*.72,false);g.stroke();g.restore()
 }
 if(motion&&throwT>0&&!armed&&!fall){
  g.save();g.globalAlpha=throwT*.55;g.fillStyle=motion.accent;
  g.fillRect(Math.round(fh[0])-1,Math.round(fh[1])-1,2,2);
  g.fillRect(Math.round(fh[0]-f*4)-1,Math.round(fh[1]+2),2,1);g.restore()
 }
}

/* ===== skin styles: 10 tones (set by the skin color) x 10 marks ===== */
const SKIN_TONES=['#ffe4c4','#f0c896','#c68e5a','#a8703f','#7a4a2a','#4a2c1a','#dfe9f5','#e8805a','#d9a0a0','#b8d8c8'];
function skinMarks(g,hx,hy,f,sk,L,neck,hip){
 const nx=Math.round(neck[0]),ny=Math.round(neck[1]),hx2=Math.round(hip[0]),hy2=Math.round(hip[1]);
 if(sk>=100){const fam2=sk%10,t=(sk/10|0)-10,ac=ACC[t%10];
  switch(fam2){
   case 0:g.fillStyle='#c1121f';g.fillRect(hx-3,hy-6,2,3);g.fillRect(hx+1,hy-6,2,3);g.fillStyle='#ff2a2a';g.fillRect(f>0?hx+1:hx-2,hy-1,2,2);break;
   case 1:g.fillStyle='#ffd24a';g.fillRect(hx-3,hy-7,6,1);g.fillRect(hx-4,hy-6,1,1);g.fillRect(hx+3,hy-6,1,1);break;
   case 2:g.fillStyle='rgba(181,108,255,.55)';g.fillRect(hx-3,hy-2,6,1);g.fillRect(nx-2,ny+2,4,3);break;
   case 3:g.fillStyle=ac;g.fillRect(hx-2,hy-3,1,1);g.fillRect(hx+1,hy+1,1,1);g.fillRect(hx-2,hy+2,1,1);break;
   case 4:g.fillStyle='#ffd24a';g.fillRect(hx-3,hy-3,6,1);g.fillRect(f>0?hx+2:hx-3,hy-3,1,3);break;
   case 5:g.fillStyle=ac;g.fillRect(hx-3,hy+2,6,1);g.fillRect(nx-3,ny+3,6,1);break;
   case 6:g.fillStyle='#ff7a2a';g.fillRect(hx-1,hy-3,1,2);g.fillRect(nx,ny+2,1,5);break;
   case 7:g.fillStyle='#7dff7a';g.fillRect(hx-2,hy+1,1,1);g.fillRect(hx+1,hy+2,1,1);g.fillRect(hx2-2,hy2-5,2,2);break;
   case 8:g.fillStyle='rgba(255,255,255,.55)';g.fillRect(hx-3,hy-4,6,1);g.fillRect(hx-2,hy+3,4,1);break;
   case 9:g.fillStyle='#2ad4c4';g.fillRect(f>0?hx+1:hx-2,hy-1,2,2);g.fillRect(nx-1,ny+2,2,4);break;
  }
  return}
 const fam=sk%10,v=(sk/10|0),ac=ACC[v%10];
 switch(fam){
  case 1:g.fillStyle=dk(L.skin);g.fillRect(hx-2,hy+1,1,1);g.fillRect(hx+1,hy+2,1,1);g.fillRect(hx+2,hy,1,1);break;
  case 2:g.fillStyle='#8a3a3a';g.fillRect(hx-2,hy-2,1,3);break;
  case 3:g.fillStyle=ac;g.fillRect(hx-3,hy+1,6,1);break;
  case 4:g.fillStyle=ac;g.fillRect(nx-3,ny+3,6,1);break;
  case 5:g.fillStyle='rgba(255,255,255,.35)';g.fillRect(hx-4,hy-4,1,8);g.fillRect(hx+3,hy-4,1,8);break;
  case 6:g.fillStyle='#5a1a3a';g.fillRect(hx-2,hy+3,2,1);g.fillRect(hx2-2,hy2-6,2,2);break;
  case 7:g.fillStyle=ac;g.fillRect(hx-2,hy-3,1,6);g.fillRect(hx+1,hy-3,1,6);break;
  case 8:g.fillStyle='#ff7a2a';g.fillRect(nx,ny+2,1,4);g.fillRect(hx2-1,hy2-5,1,3);break;
  case 9:g.fillStyle='#bff3ff';g.fillRect(hx-1,hy-3,1,3);g.fillRect(hx,hy-1,2,1);break;
 }
}

function swordAt(g,x,y,f,len,s){const keep=TIP;TIP=null;swordStyle(g,x,y,f,len,s);TIP=keep}
function portrait(c,L,w){const g=c.getContext('2d');g.clearRect(0,0,48,60);fig(g,34,54,-1,L,{st:0,armed:1,len:22,ph:.6})}
function headIcon(g,x,y,L,f,s){
 const form=L.form||'';
 g.save();g.translate(Math.round(x),Math.round(y));g.scale(s||1,s||1);
 if(form==='angel'){g.strokeStyle='#ffd24a';g.lineWidth=1;g.beginPath();g.ellipse(0,-7,5,1.5,0,0,Math.PI*2);g.stroke()}
 g.fillStyle='#100b14';g.fillRect(-4,-4,8,9);
 g.fillStyle=L.skin;g.fillRect(-3,-3,6,7);
 hairStyle(g,0,0,f,L.hs||0,L);
 if(form==='demon'){
  g.fillStyle='#35102d';g.beginPath();g.moveTo(-3,-2);g.lineTo(-5,-9);g.lineTo(-1,-5);g.lineTo(2,-3);g.lineTo(5,-9);g.lineTo(4,-2);g.fill();
 }
 g.fillStyle='#000';g.fillRect(f>0?1:-2,-1,2,2);
 if(form==='vampire'){g.fillStyle='#fff';g.fillRect(f,1,1,2)}
 if(form==='muscle'){g.fillStyle=dk(L.skin);g.fillRect(-2,-3,4,1)}
 g.restore()
}