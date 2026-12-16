(()=>{const r=document.documentElement,tb=document.getElementById('tb'),mb=document.getElementById('mb'),nav=document.getElementById('nav');
const st=t=>{r.dataset.theme=t;tb.textContent=t==='dark'?'☼':'☾'};st(r.dataset.theme||'dark');
tb.onclick=()=>st(r.dataset.theme==='dark'?'light':'dark');mb.onclick=()=>nav.classList.toggle('open');nav.onclick=()=>nav.classList.remove('open');
const links=[...nav.querySelectorAll('a')];const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const m=[...links].find(a=>a.getAttribute('href').endsWith('#'+e.target.id));if(m)links.forEach(a=>a.classList.toggle('on',a===m))}}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>io.observe(s));
(document.getElementById('cf')||{}).onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);location.href='mailto:abutahersayem.pro@gmail.com?subject='+encodeURIComponent('Portfolio message from '+d.get('name'))+'&body='+encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\nDepartment: '+d.get('department')+'\nTopics: '+d.getAll('topic').join(', ')+'\nPreferred contact: '+d.get('cm')+'\n\nMessage:\n'+d.get('message'))}})();
;(()=>{const b=document.getElementById('cp');if(!b)return;b.onclick=async()=>{const t='abutahersayem.pro@gmail.com';let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){try{const x=document.createElement('textarea');x.value=t;document.body.appendChild(x);x.select();ok=document.execCommand('copy');x.remove()}catch(_){}}const o=b.textContent;b.textContent=ok?'Copied ✓':'Copy failed';setTimeout(()=>b.textContent=o,1600)}})();
;(()=>{const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FP=matchMedia('(pointer:fine)').matches,$=s=>[...document.querySelectorAll(s)];
const pg=document.getElementById('prog'),hd=document.querySelector('header');let tk=0;
const sc=()=>{tk=0;const m=document.documentElement.scrollHeight-innerHeight;pg.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')';hd.classList.toggle('sc',scrollY>20)};
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(sc)},{passive:true});sc();
$('.pc,.sk,.box,.crow').forEach(e=>{e.classList.add('sp');e.addEventListener('pointermove',v=>{const r=e.getBoundingClientRect(),x=v.clientX-r.left,y=v.clientY-r.top;e.style.setProperty('--mx',x+'px');e.style.setProperty('--my',y+'px');if(FP&&!RM&&e.classList.contains('pc')){e.style.setProperty('--ry',((x/r.width-.5)*8)+'deg');e.style.setProperty('--rx',((.5-y/r.height)*8)+'deg')}});e.addEventListener('pointerleave',()=>{e.style.setProperty('--rx','0deg');e.style.setProperty('--ry','0deg')})});
const cg=document.getElementById('cg');if(FP&&!RM){let x=0,y=0,q=0;addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;if(!q)q=requestAnimationFrame(()=>{q=0;cg.style.transform='translate('+(x-210)+'px,'+(y-210)+'px)';cg.style.opacity=1})},{passive:true})}
if(!RM){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target);setTimeout(()=>e.target.style.transitionDelay='',1100)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
$('.sec .sh,.box,.pc,.sk,.ti,.crow,.avail,form').forEach(e=>{const i=[...e.parentElement.children].indexOf(e);e.classList.add('rv');e.style.transitionDelay=Math.min(i,5)*80+'ms';o.observe(e)})}
const tw=document.getElementById('tw');if(tw){const W=['Cybersecurity','Software Development','Research','Practical projects'];if(!RM){let i=0,c=0,d=0;const t=()=>{const w=W[i];if(!d){c++;tw.textContent=w.slice(0,c);if(c===w.length){d=1;return setTimeout(t,1600)}setTimeout(t,70)}else{c--;tw.textContent=w.slice(0,c);if(!c){d=0;i=(i+1)%W.length;return setTimeout(t,350)}setTimeout(t,35)}};setTimeout(t,1400)}}
const tb=document.getElementById('tb');tb&&tb.addEventListener('click',()=>{tb.classList.remove('spin');void tb.offsetWidth;tb.classList.add('spin')});})();

;(()=>{const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!RM){let i=0;const go=n=>[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.nodeValue.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(' '));return}const o=document.createElement('span');o.className='wr';[...w].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=ch;o.appendChild(s)});f.appendChild(o)});c.replaceWith(f)}else if(c.tagName!=='SMALL')go(c)});document.querySelector('h1')&&go(document.querySelector('h1'))}
const hr=document.querySelector('.hero');hr&&hr.insertAdjacentHTML('afterbegin','<i class=amb></i>');
const nav=document.getElementById('nav');if(nav&&matchMedia('(min-width:861px)').matches){const p=document.createElement('i');p.id='np';nav.prepend(p);
const mv=a=>{if(!a){p.style.opacity=0;return}p.style.opacity=1;p.style.left=a.offsetLeft+'px';p.style.width=a.offsetWidth+'px'},on=()=>mv(nav.querySelector('a.on'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('pointerenter',()=>mv(a)));nav.addEventListener('pointerleave',on);
new MutationObserver(on).observe(nav,{subtree:true,attributes:true,attributeFilter:['class']});on();addEventListener('resize',on)}
const ps=[...document.querySelectorAll('.about p')];ps.forEach(p=>p.innerHTML=p.textContent.split(' ').map(w=>'<span class=wd>'+w+'</span>').join(' '));
const wr=()=>ps.forEach(p=>{const r=p.getBoundingClientRect(),k=Math.max(0,Math.min(1,(innerHeight*.9-r.top)/(innerHeight*.4+r.height*.5))),w=p.children,n=Math.round(k*w.length);for(let i=0;i<w.length;i++)w[i].classList.toggle('on',i<n)});
if(!RM){document.documentElement.classList.add('wrx');addEventListener('scroll',wr,{passive:true});wr()}})();

;(()=>{const g=document.querySelector('.grid3');if(!g)return;const L=document.createElement('div');L.className='pjl';
g.querySelectorAll('.pc').forEach((c,i)=>{const r=document.createElement('div');r.className='pjr';r.style.cssText=c.getAttribute('style')||'';
const ch=[...c.querySelectorAll('.chip')].map(x=>'<span>'+x.textContent+'</span>').join(''),ic=c.querySelector('.pic svg'),lk=c.querySelector('.pl');
r.innerHTML='<div class=pjn>0'+(i+1)+'</div><div class=pjb><div class=pjt>'+ch+'</div><h3>'+c.querySelector('h3').textContent+'</h3><p>'+c.querySelector('p').textContent+'</p><a class=pjk href="'+lk.href+'" target=_blank rel=noopener>View on GitHub <b>↗</b></a></div><div class=pjw><div><div class=pjd><i></i><i></i><i></i></div><div class=pjs><i></i><i></i><i></i><i></i></div>'+(ic?ic.outerHTML:'')+'</div></div>';L.appendChild(r)});
g.after(L);const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});L.querySelectorAll('.pjr').forEach(r=>io.observe(r))})();
;(()=>{const ab=document.getElementById('ab'),f=document.getElementById('cf');
if(ab&&f)ab.onclick=()=>{const d=new FormData(f);alert('Name: '+(d.get('name')||'-')+'\nEmail: '+(d.get('email')||'-')+'\nDepartment: '+(d.get('department')||'-')+'\nInterests: '+(d.getAll('topic').join(', ')||'None')+'\nContact method: '+d.get('cm'))};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});document.querySelectorAll('.pjr').forEach(r=>io.observe(r))})();
