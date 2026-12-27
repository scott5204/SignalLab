const $=s=>document.querySelector(s);
const keys=Object.keys(chapters), page=$('#page'), search=$('#search');
const path=(fn,n=160)=>Array.from({length:n+1},(_,i)=>i+','+fn(i/n).toFixed(2)).join(' ');
function graph(id){
 const s=Math.sin, pi=Math.PI, abs=Math.abs;
 let seed=5, prev=0;
 function y(t){
  const a=4*pi*t,x=s(a),r=(seed=seed*16807%2147483647)/1073741824-1;
  switch(id){
   case 'square':return t*2%1<.25?1:0;
   case 'triangle':return 2*Math.asin(x)/pi;
   case 'saw':return 2*(t*2%1)-1;
   case 'dc':return .5;
   case 'noise':return r;
   case 'colored':return prev=.84*prev+.36*r;
   case 'chirp':return s(16*pi*t*t);
   case 'prbs':return +'10110010'[Math.min(7,Math.floor(t*8))];
   case 'awg':return .8*x+.16*Math.cos(3*a);
   case 'tones':return .65*x+.33*s(a*1.2);
   case 'pulse':return Math.min(1,10*(t*2%1),Math.max(0,10*(.5-t*2%1)));
   case 'atten':case 'div':return x*.5;
   case 'bias':return .5+.5*x;
   case 'clip':return Math.max(-.6,Math.min(.6,x));
   case 'delay':return -Math.cos(a);
   case 'dead':return Math.sign(x)*Math.max(0,abs(x)-.2);
   case 'poly':return x-.1*x**3;
   case 'add':return .32+.65*x;
   case 'sub':return 0;
   case 'mix':return x*s(2*a);
   case 'abs':return abs(x);
   case 'invert':return -x;
   case 'pow':return x*x;
   case 'root':return Math.sqrt(abs(x));
   case 'log':return Math.log(2+x)*.9;
   case 'exp':return Math.exp(x-1);
   case 'lp':return 1/(1+(2*t)**8);
   case 'hp':return 1-1/(1+(2*t)**8);
   case 'bp':return 1/(1+((t-.5)*5)**4);
   case 'bs':return 1-1/(1+((t-.5)*5)**4);
   case 'am':return (.65+.32*x)*s(10*a);
   case 'fm':return s(8*a-3*Math.cos(a));
   case 'pm':return s(8*a+x);
   default:return x;
  }
 }
 const sticks=['usb','lsb','dsb'].includes(id);
 return '<svg viewBox="0 0 160 64" aria-hidden="true"><path opacity=".3" d="M0 32H160 M80 0V64"/>'+
 (sticks?'<path d="M0 46H160 '+(id!='usb'?'M44 46V10':'')+(id!='lsb'?'M116 46V10':'')+'"/><text x="80" y="60" xml:space="preserve" text-anchor="middle">19    20    21</text>':'<polyline points="'+path(t=>32-26*y(t))+'"/>')+'</svg>';
}
const experiment='<div class="bench"><div class="wire"><svg viewBox="0 0 540 132" role="img" aria-label="正弦波分两路，直接接 CH 1，经放大器接 CH 2"><path d="M125 35H414m-244 0V98H211m118 0H414"/><circle cx="170" cy="35" r="4"/><rect x="4" y="12" width="121" height="46" rx="5"/><rect x="211" y="75" width="118" height="46" rx="5"/><rect x="414" y="12" width="121" height="109" rx="5"/><text x="64" y="41">正弦波</text><text x="270" y="104">放大器</text><text x="475" y="41">CH 1</text><text x="475" y="104" class="gold">CH 2</text></svg></div><div class="trace"><svg viewBox="0 0 160 72" preserveAspectRatio="none"><polyline id="out"/><polyline points="'+path(t=>36-8*Math.sin(4*Math.PI*t))+'"/></svg></div><div class="read"><span>CH 1　1 Vpk</span><output class="gold"></output></div></div><label class="gain">增益 <input type="range" min="-12" max="12" step=".5" value="6"><b></b></label>';
function photo(asset,coords,title){
 return '<div class="photo"><img src="assets/'+asset+'.png" alt="'+title+'界面">'+coords.map(([x,y],i)=>'<button style="left:'+x+'%;top:'+y+'%" data-pin="'+i+'" aria-label="'+(i+1)+' '+chapters[current][2][i][0]+'">'+(i+1)+'</button>').join('')+'</div><div class="caption"><span></span><button id="large">查看大图 ↗</button></div>';
}
let current;
$('#toc').innerHTML=keys.map(k=>'<a href="#'+k+'">'+chapters[k][0]+'</a>').join('');
$('#jump').innerHTML=keys.map(k=>'<option value="'+k+'">'+chapters[k][0]+'</option>').join('');
$('#jump').onchange=e=>{search.value='';location.hash=e.target.value;render()};
function render(){
 const [key,index]=location.hash.slice(1).split('/');
 current=keys.includes(key)?key:'start';
 const [title,intro,rows,asset,coords,detail]=chapters[current],next=keys[keys.indexOf(current)+1];
 const q=search.value.trim().toLowerCase();
 $('#jump').value=current;
 document.querySelectorAll('#toc a').forEach(a=>a.classList.toggle('active',!q&&a.hash==='#'+current));
 window.scrollTo({top:0,behavior:'instant'});
 document.title=title+' · SignalLab 图解教程';
 if(q){
  const results=keys.flatMap(k=>chapters[k][2].map(([name,desc,id,setup],i)=>[chapters[k][0],name,desc,id,setup].join(' ').toLowerCase().includes(q)?'<a class="result" href="#'+k+'/'+i+'"><small>'+chapters[k][0]+'</small><b>'+name+'</b><p>'+desc+'</p></a>':'')).filter(Boolean);
  page.innerHTML='<h1>搜索结果 · '+results.length+'</h1>'+(results.join('')||'换个关键词试试，如「触发」或「AWG」。');
  return;
 }
 page.innerHTML='<h1>'+title+'</h1><p>'+intro+'</p>'+(asset?photo(asset,coords,title):current==='start'?experiment:'')+
 rows.map(([name,desc,id,setup],i)=>{
  if(current==='faq')return '<details><summary>'+name+'</summary><p>'+desc+'</p></details>';
  const art=id?'<div class="wave">'+graph(id)+'</div>':'<em>'+String(i+1).padStart(2,'0')+'</em>';
  return '<div class="entry">'+art+'<div><h2>'+name+'</h2><p>'+desc+'</p>'+(setup?'<p class="setup">'+setup+'</p>':'')+'</div></div>';
 }).join('')+(detail?'<figure class="related"><button aria-label="放大'+detail[1]+'"><img loading="lazy" src="assets/'+detail[0]+'.png" alt="'+detail[1]+'"></button><figcaption>'+detail[1]+'</figcaption></figure>':'')+
 '<a class="next" href="#'+(next||'start')+'">'+(next?'下一节　'+chapters[next][0]:'回到第一节')+' →</a>';
 if(current==='start'){
  const gain=$('.gain input');
  gain.oninput=()=>{
   const ratio=10**(gain.value/20);
   $('.gain b').textContent=gain.value+' dB';
   $('output').textContent='CH 2　'+ratio.toFixed(3)+' Vpk';
   $('#out').setAttribute('points',path(t=>36-ratio*8*Math.sin(4*Math.PI*t)));
  };
  gain.oninput();
 }
 if(asset){
  const pins=[...document.querySelectorAll('[data-pin]')];
  pins.forEach((el,i)=>el.onclick=()=>{
   pins.forEach(p=>p.setAttribute('aria-pressed',p===el));
   $('.caption span').textContent=(i+1)+' · '+rows[i][0]+'　'+rows[i][1];
  });
  (pins[Number(index)] || pins[0]).click();
  $('#large').onclick=()=>showPhoto($('.photo img'));
 }
 if(detail)$('figure.related button').onclick=()=>showPhoto($('figure.related img'));
 const target=document.querySelectorAll('#page .entry,#page details')[Number(index)];
 if(target){
  target.open=true;
  target.classList.add('found');
  target.scrollIntoView({block:'center',behavior:'instant'});
 }
}
function showPhoto(img){
 $('#viewer img').src=img.src;
 $('#viewer img').alt=img.alt;
 $('#viewer').classList.remove('zoom');
 $('#viewer').showModal();
}
$('#viewer img').onclick=()=>$('#viewer').classList.toggle('zoom');
$('#close').onclick=()=>$('#viewer').close();
window.onhashchange=()=>{search.value='';render()};
document.addEventListener('click',e=>{
 const a=e.target.closest('a');
 if(a&&a.hash===location.hash&&search.value){search.value='';render()}
});
search.oninput=render;
render();
