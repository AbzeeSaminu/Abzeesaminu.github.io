(()=>{
const cv=document.getElementById('galaxy'),x=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,stars=[],shoot=[],mx=0,my=0;
function init(){
  W=cv.width=innerWidth;H=cv.height=innerHeight;
  const n=Math.min(420,Math.floor(W*H/4500));
  stars=Array.from({length:n},()=>{const z=Math.random();return{x:Math.random()*W,y:Math.random()*H,z,r:.3+z*1.4,t:Math.random()*6.28,s:.005+Math.random()*.02,h:[200,260,300,180][Math.random()*4|0]}});
}
addEventListener('resize',init);
addEventListener('mousemove',e=>{mx=(e.clientX/W-.5);my=(e.clientY/H-.5)});
function frame(){
  x.clearRect(0,0,W,H);
  for(const s of stars){
    s.t+=s.s;const a=.35+.65*Math.abs(Math.sin(s.t));
    if(!calm){s.y+=s.z*.08;if(s.y>H)s.y=0}
    const px=s.x-mx*s.z*28,py=s.y-my*s.z*28;
    x.beginPath();x.arc(px,py,s.r,0,6.28);
    x.fillStyle=`hsla(${s.h},90%,${75+s.z*20}%,${a})`;
    x.shadowBlur=s.z>.8?8:0;x.shadowColor=`hsl(${s.h},100%,70%)`;x.fill();
  }
  x.shadowBlur=0;
  if(!calm&&Math.random()<.008)shoot.push({x:Math.random()*W,y:Math.random()*H*.4,v:9+Math.random()*6,l:0});
  shoot=shoot.filter(m=>m.l<60);
  for(const m of shoot){
    m.x+=m.v;m.y+=m.v*.45;m.l++;
    const g=x.createLinearGradient(m.x,m.y,m.x-90,m.y-40);
    g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(1,'rgba(139,92,246,0)');
    x.strokeStyle=g;x.lineWidth=1.6;x.beginPath();x.moveTo(m.x,m.y);x.lineTo(m.x-90,m.y-40);x.stroke();
  }
  requestAnimationFrame(frame);
}
init();frame();
})();
