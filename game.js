(()=>{const $=id=>document.getElementById(id),c=$('world'),g=c.getContext('2d'),W=1000,H=610;
const stages={
0:{lanes:[{x:500,y:320,w:520}],time:60,jolt:.5},
1:{lanes:[{x:500,y:320,w:520}],time:55,jolt:1.2},
2:{lanes:[{x:270,y:280,w:380},{x:730,y:390,w:380}],time:48,jolt:1.8},
3:{lanes:[{x:220,y:260,w:300},{x:500,y:360,w:340},{x:780,y:255,w:300}],time:44,jolt:2.2},
4:{lanes:[{x:210,y:390,w:300},{x:500,y:275,w:340},{x:790,y:390,w:300}],time:40,jolt:2.6}
};
let level=0,platforms=[],elapsed=0,time=60,stability=100,burst=0,active=false,won=false,keys={},mouse=0,last=0,angle=0,control=0;
function setup(n){level=n;elapsed=0;time=stages[n].time;stability=100;burst=0;won=false;active=true;platforms=stages[n].lanes.map(p=>({x:p.x,y:p.y,w:p.w,a:(Math.random()-.5)*.04,v:0,token:true,tx:p.x+(Math.random()-.5)*p.w*.5}));$('level').textContent=n===0?'TRIAL / 05':'0'+n+' / 05';$('stability').textContent='100%';$('tokens').textContent='0 / '+platforms.length;$('time').textContent=time+'s';$('gyro').textContent='READY';$('next').hidden=true;$('next').textContent=n===0?'START LEVEL 1':n===4?'ALL LEVELS COMPLETE':'NEXT LEVEL →'}
function start(){$('menu').hidden=true;$('game').hidden=false;setup(0)}
function torque(){let v=0;if(keys.a||keys.arrowleft)v--;if(keys.d||keys.arrowright)v++;return Math.max(-1,Math.min(1,v+mouse))}
function burstNow(){if(active&&burst<=0){burst=4;platforms.forEach(p=>p.v*=.25);stability=Math.min(100,stability+10)}}
window.addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.code==='Space'){e.preventDefault();burstNow()}if(e.key.toLowerCase()==='r'&&!$('game').hidden)setup(level)});
window.addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
c.addEventListener('mousedown',e=>mouse=e.button===0?1:-1);window.addEventListener('mouseup',()=>mouse=0);
function update(dt){if(!active)return;elapsed+=dt;time-=dt;control=torque();burst=Math.max(0,burst-dt);
platforms.forEach((p,i)=>{let jolt=Math.sin(elapsed*(4+i))*stages[level].jolt*dt*.08;if(Math.random()<dt*.3)jolt+=(Math.random()-.5)*.12;let gust=level>=2?Math.max(0,Math.sin(elapsed*(1.7+level*.15)+i*2))*dt*(.16+(level-2)*.07):0;p.v+=(jolt+gust-control*(burst>0?4:2.3)*dt*2);p.v*=.985;p.a+=p.v*dt;p.a=Math.max(-.8,Math.min(.8,p.a));
let drift=level>=2?Math.sin(elapsed*(2+level*.12)+i)*dt*(12+(level-2)*4):0;p.tx+=drift;
if(Math.abs(p.a)>.52||Math.abs(p.tx-p.x)>p.w*.49){if(p.token){p.token=false;stability-=level===0?20:(level===1?35:(level===2?30:25))}}
});
let avg=platforms.reduce((s,p)=>s+Math.abs(p.a),0)/platforms.length;stability=Math.min(100,stability+dt*(avg<.12?1.5:-2));
let secured=platforms.filter(p=>p.token&&Math.abs(p.a)<.13).length;
$('stability').textContent=Math.max(0,Math.round(stability))+'%';$('tokens').textContent=platforms.filter(p=>!p.token).length+' / '+platforms.length;$('time').textContent=Math.max(0,time).toFixed(1)+'s';$('gyro').textContent=burst>0?'BACKSPIN':control?'PRECESSING':'IDLE';
if(platforms.every(p=>p.token)&&elapsed>4&&platforms.every(p=>Math.abs(p.a)<.14)&&time<stages[level].time-8){active=false;won=true;$('next').hidden=false}
if(platforms.some(p=>!p.token)||stability<=0||time<=0)active=false;
}
function draw(){g.clearRect(0,0,W,H);let gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#19070b');gr.addColorStop(1,'#030304');g.fillStyle=gr;g.fillRect(0,0,W,H);g.strokeStyle='#761827';g.lineWidth=3;g.strokeRect(20,80,960,480);g.fillStyle='#0d0809';g.fillRect(22,500,956,58);g.strokeStyle='#b91f35';for(let x=30;x<970;x+=35){g.beginPath();g.moveTo(x,510+Math.sin(elapsed*2+x)*4);g.lineTo(x+20,510);g.stroke()}g.fillStyle='#c8aab0';g.font='12px monospace';g.fillText(level===0?'TRIAL PIT · CONTROL PRACTICE':level===1?'TURBINE PIT A · STABILITY TRAINING':level===2?'TURBINE PIT B · SPLIT-LANE WIND TEST':level===3?'TURBINE PIT C · CHAOTIC MULTI-LANE': 'TURBINE PIT D · FINAL STORM TRIAL',40,55);
platforms.forEach((p,i)=>{g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle='#2b1015';g.fillRect(-p.w/2,0,p.w,20);g.fillStyle='#ff1f3d';g.fillRect(-p.w/2,0,p.w,4);g.restore();g.save();g.translate(p.x,p.y+68);g.rotate(elapsed*2*(control||1));g.strokeStyle='#ff7587';g.lineWidth=6;g.beginPath();g.ellipse(0,0,43,23,.3,0,7);g.stroke();g.strokeStyle='#ff1f3d';g.lineWidth=3;g.beginPath();g.ellipse(0,0,25,39,-.3,0,7);g.stroke();g.fillStyle='#fff1f3';g.beginPath();g.arc(0,0,6,0,7);g.fill();g.restore();if(p.token){let ty=p.y-20+Math.tan(p.a)*(p.tx-p.x);g.fillStyle='#ff3150';g.shadowColor='#ff1f3d';g.shadowBlur=18;g.beginPath();g.arc(p.tx,ty,11,0,7);g.fill();g.shadowBlur=0}});
g.fillStyle='#c8aab0';g.font='11px monospace';g.fillText('GYRO TORQUE',42,105);g.fillStyle='#310d13';g.fillRect(42,116,150,9);g.fillStyle='#ff1f3d';g.fillRect(42,116,(control+1)*75,9);
if(level>=2){g.fillStyle='#ff7587';g.fillText(level===4?'STORM GUSTS ACTIVE':level===3?'CHAOTIC GUSTS ACTIVE':'WIND GUSTS ACTIVE',810,55);for(let i=0;i<6;i++){let y=150+i*45;g.strokeStyle='rgba(255,31,61,.5)';g.beginPath();g.moveTo(830,y);g.lineTo(940,y+Math.sin(elapsed*(4+level)*.6+i)*6);g.stroke()}}
if(!active){g.fillStyle='rgba(3,3,4,.86)';g.fillRect(20,80,960,480);g.textAlign='center';g.fillStyle=won?'#ff1f3d':'#ff5268';g.font='bold 38px sans-serif';g.fillText(won?'PLATFORMS STABILIZED':'SYSTEM FAILURE',500,285);g.fillStyle='#fff1f3';g.font='15px monospace';g.fillText(won?'ALL ENERGY TOKENS SECURED':'TOKEN LOST OR STABILITY COLLAPSED',500,320);g.textAlign='left'}}
function loop(ts){let dt=Math.min(.04,(ts-last)/1000||0);last=ts;update(dt);draw();requestAnimationFrame(loop)}
$('start').onclick=start;$('help').onclick=()=> $('helpText').hidden=!$('helpText').hidden;$('restartTop').onclick=()=>{if(!$('game').hidden)setup(level);else start()};$('menuBtn').onclick=()=>{$('game').hidden=true;$('menu').hidden=false;active=false};$('next').onclick=()=>{if(level<4)setup(level+1);else{$('game').hidden=true;$('menu').hidden=false;active=false}};requestAnimationFrame(loop)})();