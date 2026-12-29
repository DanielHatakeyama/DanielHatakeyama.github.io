(()=>{
/* A small flock: steer apart, match direction, stay together, and avoid the pointer. */
const c=document.getElementById('sky'),x=c.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W,H,B=[],P=null;
function size(){const d=devicePixelRatio||1;W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);const n=Math.min(130,Math.round(W*H/5500));while(B.length<n)B.push({x:Math.random()*W,y:Math.random()*H,a:Math.random()*7});B.length=n}
function step(){
  for(const b of B){let sx=0,sy=0,ax=0,ay=0,cx=0,cy=0,n=0;
    for(const o of B){if(o===b)continue;const dx=o.x-b.x,dy=o.y-b.y,d=dx*dx+dy*dy;if(d>3600)continue;n++;ax+=Math.cos(o.a);ay+=Math.sin(o.a);cx+=dx;cy+=dy;if(d<400){sx-=dx/(d+1);sy-=dy/(d+1)}}
    let vx=Math.cos(b.a),vy=Math.sin(b.a);
    if(n){vx+=ax/n*.09+cx/n*.0012+sx*.9;vy+=ay/n*.09+cy/n*.0012+sy*.9}
    if(P){const dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy);if(d<110){vx+=dx/d*.35;vy+=dy/d*.35}}
    b.a=Math.atan2(vy,vx)+(Math.random()-.5)*.06;b.x=(b.x+Math.cos(b.a)*1.5+W)%W;b.y=(b.y+Math.sin(b.a)*1.5+H)%H}}
function draw(){x.clearRect(0,0,W,H);x.fillStyle=getComputedStyle(c).color;x.globalAlpha=.55;for(const b of B){x.save();x.translate(b.x,b.y);x.rotate(b.a);x.beginPath();x.moveTo(9,0);x.lineTo(-6,-4.5);x.lineTo(-3,0);x.lineTo(-6,4.5);x.fill();x.restore()}}
function go(){if(!c.isConnected)return;if(!document.hidden&&scrollY<H){step();draw()}requestAnimationFrame(go)}
size();for(let i=0;i<250;i++)step();draw();addEventListener('resize',()=>{size();draw()});
const h=document.querySelector('header');h.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();P={x:e.clientX-r.left,y:e.clientY-r.top}});h.addEventListener('pointerleave',()=>P=null);
if(!still)go();
})();
