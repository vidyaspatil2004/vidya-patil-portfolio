
if('IntersectionObserver' in window){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.unobserve(e.target)}}));document.querySelectorAll('.rv').forEach(e=>o.observe(e))}else document.querySelectorAll('.rv').forEach(e=>e.classList.add('in'))

const bar=document.createElement('div');bar.id='bar';document.body.appendChild(bar);
const links=[...document.querySelectorAll('nav a')];
function mark(){const d=document.documentElement,max=d.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%';
let cur=links[0];links.forEach(l=>{const s=document.querySelector(l.getAttribute('href'));if(s.getBoundingClientRect().top<innerHeight*.35)cur=l});
if(max>0&&scrollY>=max-2)cur=links[links.length-1];
links.forEach(l=>l.classList.toggle('on',l===cur))}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
