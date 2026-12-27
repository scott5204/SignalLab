const $=s=>document.querySelector(s), canvas=$('#scope'),ctx=canvas.getContext('2d');
const freq=$('#freq'),amount=$('#amount'),pause=$('#pause');
const modes=[...document.querySelectorAll('.modes button')];
let w,h,mode=0,t=0,last=0,frame=0,visible=true;
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const grid=document.createElement('canvas'),g=grid.getContext('2d');
const tau=Math.PI*2;
function resize(){
  const rect=canvas.getBoundingClientRect(),scale=window.devicePixelRatio||1;
  w=rect.width;h=rect.height;
  grid.width=canvas.width=Math.round(w*scale);
  grid.height=canvas.height=Math.round(h*scale);
  for(const c of [g,ctx])c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
  const line=(x,y,X,Y,ink,width=1)=>{g.beginPath();g.strokeStyle=ink;g.lineWidth=width;g.moveTo(x,y);g.lineTo(X,Y);g.stroke()};
  const pad=h*.14;
  for(let i=0;i<=50;i++){
    const x=i*w/50;
    if(i%5===0)line(x,pad,x,h-pad,i===25?'#a2d1ae66':'#88b19838');
    line(x,h/2-2,x,h/2+2,'#96c0a98c');
  }
  for(let i=0;i<=40;i++){
    const y=pad+i*(h-2*pad)/40;
    if(i%5===0)line(0,y,w,y,i===20?'#a2d1ae66':'#88b19838');
    line(w/2-2,y,w/2+2,y,'#96c0a98c');
  }
  g.fillStyle='#f5c56e';g.beginPath();g.moveTo(w/2-5,pad-7);g.lineTo(w/2+5,pad-7);g.lineTo(w/2,pad+1);g.fill();
  draw();
}
function draw(){
  if(!w)return;
  ctx.clearRect(0,0,w,h);ctx.drawImage(grid,0,0,w,h);
  const n=Math.ceil(Math.max(w*2,Number(freq.value)*70)),a=amount.value/100,fc=Number(freq.value);
  const path=new Path2D();
  for(let i=0;i<=n;i++){
    const u=i/n, phase=tau*fc*(u-.5)+t*3;
    const mod=tau*2.5*(u-.5)+t*.85;
    const signal=mode===0?(1+a*Math.cos(mod))*Math.sin(phase):
      mode===1?1.35*Math.sin(phase+fc*.32*a*Math.sin(mod)):
      1.65*Math.sin(phase)*Math.cos(tau*(1+9*a)*(u-.5)+t);
    const y=h*(.5-.72*signal/4);
    if(i===0)path.moveTo(0,y);else path.lineTo(u*w,y);
  }
  ctx.lineJoin='round';ctx.lineCap='round';
  for(const [width,ink] of [[7,'#ffaf3611'],[3.5,'#ffc35e29'],[w>420?1.65:1.3,'#ffd481']]){
    ctx.strokeStyle=ink;ctx.lineWidth=width;ctx.stroke(path);
  }
}
function animate(now){
  if(last)t+=Math.min(.05,(now-last)/1000);
  last=now;draw();frame=requestAnimationFrame(animate);
}
function sync(){
  cancelAnimationFrame(frame);last=0;
  if(!paused&&visible&&!document.hidden)frame=requestAnimationFrame(animate);
  pause.classList.toggle('hold',paused);
  pause.setAttribute('aria-label',paused?'继续波形':'暂停波形');
  $('#pause span').textContent=paused?'HOLD':'RUN';
  $('#pause path').setAttribute('d',paused?'M5 4L14 9 5 14Z':'M6 4v10m6-10v10');
}
pause.onclick=()=>{paused=!paused;sync()};
new ResizeObserver(resize).observe(canvas);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(canvas);
document.addEventListener('visibilitychange',sync);
function adjust(){
  $('#param').textContent=['调制度','频偏','本振'][mode];
  $('#modeName').textContent=['AM','FM','MIX'][mode];
  for(const input of [freq,amount]){
    const val=input===freq?freq.value+' kHz':[amount.value+'%',(freq.value*.008*amount.value).toFixed(1)+' kHz',(1+.09*amount.value).toFixed(1)+' kHz'][mode];
    input.parentElement.style.setProperty('--pos',(-135+270*(input.value-input.min)/(input.max-input.min))+'deg');
    input.setAttribute('aria-valuetext',val);
    input.closest('label').querySelector('output').value=val;
  }
  amount.setAttribute('aria-label',$('#param').textContent);
  draw();
}
for(const input of [freq,amount]){
  input.oninput=adjust;
  let start;
  input.onpointerdown=e=>{
    e.preventDefault();input.focus({preventScroll:true});input.setPointerCapture(e.pointerId);
    start=[e.clientX,e.clientY,Number(input.value)];
  };
  input.onpointermove=e=>{
    if(!start||!input.hasPointerCapture(e.pointerId))return;
    input.value=start[2]+(e.clientX-start[0]+start[1]-e.clientY)*(input.max-input.min)/160;
    adjust();
  };
  input.onlostpointercapture=()=>{start=null};
}
modes.forEach((b,i)=>b.onclick=()=>{
  mode=i;modes.forEach(x=>x.setAttribute('aria-pressed',x===b));adjust();
});
adjust();resize();sync();
const shots=[
  ['op-amp-bandwidth',$('#caption').textContent],
  ['filter-sheet','滤波器的 P1、P2 对应外层输入和输出。可用 BetterFilterSolution 重新设计，也可手工修改电路。'],
  ['peak-scope','双通道示波器。可调时基、垂直档位、触发和测量平均窗口。'],
  ['spectrum','频谱仪。可设置起止频率、RBW、VBW，用峰值标记定位谱线。'],
  ['op-amp-bode','金色为增益，绿色为相位。图上方显示 −3 dB 带宽。']
];
const tabs=[...document.querySelectorAll('.tabs button')],shot=$('#shot img'),viewer=$('#viewer'),big=$('#viewer img');
tabs.forEach((tab,i)=>tab.onclick=()=>{
  tabs.forEach(x=>x.setAttribute('aria-pressed',x===tab));
  shot.src='assets/'+shots[i][0]+'.png';shot.alt=tab.textContent+'实机截图';
  $('#caption').textContent=shots[i][1];
});
$('#shot').onclick=()=>{
  big.src=shot.src;big.alt=shot.alt;
  viewer.classList.remove('zoom');viewer.showModal();
};
$('#close').onclick=()=>viewer.close();
big.onclick=()=>viewer.classList.toggle('zoom');
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};

