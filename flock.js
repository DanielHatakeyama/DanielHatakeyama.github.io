/* A murmuration: each bird steers apart from, along with and toward its neighbours, and the whole cloud follows a slow wandering point. */
(()=>{
const c=document.getElementById('sky'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,R=42;
let W,H,B=[],P=null,t=Math.random()*99;
function size(){const d=devicePixelRatio||1,w=W;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);
  const n=Math.max(140,Math.min(420,Math.round(W*H/3200)));while(B.length<n){const a=Math.random()*6.28,r=Math.sqrt(Math.random())*Math.min(W,H)*.3;B.push({x:W*.55+r*1.5*Math.cos(a),y:H*.66+r*.6*Math.sin(a),vx:1,vy:0,s:.7+Math.random()*.6})}B.length=n}
function step(){t+=.006;const gx=W*(.5+.33*Math.sin(t)),gy=H*(.68+.15*Math.sin(t*1.7)),g=new Map();
  for(const b of B){const k=(b.x/R|0)+','+(b.y/R|0);(g.get(k)||g.set(k,[]).get(k)).push(b)}
  for(const b of B){let sx=0,sy=0,ax=0,ay=0,cx=0,cy=0,n=0;const i=b.x/R|0,j=b.y/R|0;
    for(let p=i-1;p<=i+1;p++)for(let q=j-1;q<=j+1;q++)for(const o of g.get(p+','+q)||[]){if(o===b)continue;const dx=o.x-b.x,dy=o.y-b.y,d=dx*dx+dy*dy;if(d>R*R)continue;n++;ax+=o.vx;ay+=o.vy;cx+=dx;cy+=dy;if(d<190){sx-=dx/(d+4);sy-=dy/(d+4)}}
    if(n){b.vx+=(ax/n-b.vx)*.06+cx/n*.002+sx*.5;b.vy+=(ay/n-b.vy)*.06+cy/n*.002+sy*.5}
    const dx=gx-b.x,dy=gy-b.y,d=Math.hypot(dx/1.6,dy)+1;if(d>H*.1){b.vx+=dx/d*.035;b.vy+=dy/d*.04}
    if(P){const ex=b.x-P.x,ey=b.y-P.y,e=Math.hypot(ex,ey)+1;if(e<130){b.vx+=ex/e*.5;b.vy+=ey/e*.5}}
    const v=Math.hypot(b.vx,b.vy)||1,m=Math.max(1.5,Math.min(2.8,v));b.vx*=m/v;b.vy*=m/v;b.x+=b.vx;b.y+=b.vy}}
function draw(){x.clearRect(0,0,W,H);x.fillStyle=getComputedStyle(c).color;for(const b of B){const v=Math.hypot(b.vx,b.vy),u=b.vx/v*b.s,w=b.vy/v*b.s,p=(a,d)=>[b.x+a*u-d*w,b.y+a*w+d*u];x.beginPath();x.moveTo(...p(6,0));x.lineTo(...p(-4,-4));x.lineTo(...p(-1.5,0));x.lineTo(...p(-4,4));x.fill()}}
let last=0;function go(now){if(!document.hidden&&now-last>15){last=now;step();draw()}requestAnimationFrame(go)}
size();for(let i=0;i<240;i++)step();draw();addEventListener('resize',()=>{size();draw()});
addEventListener('pointermove',e=>P={x:e.clientX,y:e.clientY});document.addEventListener('pointerleave',()=>P=null);addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')P=null});
if(!still)requestAnimationFrame(go);
})();
