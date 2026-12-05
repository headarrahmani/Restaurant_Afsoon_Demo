(function(){const cv=document.getElementById('ff');if(!cv)return;const cx=cv.getContext('2d');let W,H;const F=[];
const size=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};size();addEventListener('resize',size);
for(let i=0;i<45;i++)F.push({x:Math.random(),y:Math.random(),r:1+Math.random()*2.2,s:.0002+Math.random()*.0005,p:Math.random()*6});
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
(function draw(t){cx.clearRect(0,0,W,H);F.forEach(f=>{f.y-=f.s*16;f.x+=Math.sin(t/1500+f.p)*.0006;if(f.y<0)f.y=1;const a=.35+.65*Math.abs(Math.sin(t/700+f.p));cx.beginPath();cx.fillStyle='rgba(255,214,120,'+a+')';cx.shadowColor='#ffc857';cx.shadowBlur=14;cx.arc(f.x*W,f.y*H,f.r,0,7);cx.fill()});requestAnimationFrame(draw)})(0)})();
