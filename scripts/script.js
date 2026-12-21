'use strict';
const $=s=>document.querySelector(s);
const theme=$('#theme-toggle');
function setTheme(value){document.documentElement.dataset.theme=value;if(theme)theme.setAttribute('aria-label',value==='dark'?'Switch to light theme':'Switch to dark theme');try{localStorage.setItem('portfolio-theme',value)}catch{}}
try{let value=localStorage.getItem('portfolio-theme');if(value==='dark'||value==='light')setTheme(value);else setTheme('dark')}catch{}
theme?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const menu=$('#nav-toggle'),nav=$('#navigation');
function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false')}
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});
const links=nav?[...nav.querySelectorAll('a')]:[];
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){links.forEach(l=>l.hash==='#'+e.target.id?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'))}}},{rootMargin:'-15% 0px -65% 0px'});links.forEach(l=>{const el=$(l.hash);if(el)observer.observe(el)})}
const progress=$('.progress');function updateProgress(){const max=document.documentElement.scrollHeight-window.innerHeight; if(progress)progress.style.width=(max>0?Math.max(0,Math.min(100,window.scrollY/max*100)):0)+'%'}window.addEventListener('scroll',updateProgress,{passive:true});window.addEventListener('resize',updateProgress);updateProgress();
if($('#year'))$('#year').textContent=new Date().getFullYear();
$('#copy-email')?.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('excellentndlovu398@gmail.com');$('#copy-status').textContent='Email copied.'}catch{$('#copy-status').textContent='Copy the visible email address manually.'}});
$('#contact-form')?.addEventListener('submit',event=>{event.preventDefault();const sender=$('#sender').value.trim(),email=$('#sender-email').value.trim(),message=$('#message').value.trim();if(!sender||!email||!message){$('#form-status').textContent='Please fill in all fields.';return;}const subject=encodeURIComponent('Portfolio inquiry from '+sender),body=encodeURIComponent('Name: '+sender+'\nEmail: '+email+'\n\n'+message);$('#form-status').textContent='Your email app should open with the draft. You must send it yourself.';window.location.href='mailto:excellentndlovu398@gmail.com?subject='+subject+'&body='+body;});


// Contents leave and re-enter gently as the visitor scrolls. This is a visual
// effect only: layout and keyboard navigation never depend on animation.
(function revealOnScroll(){
 if(!('IntersectionObserver' in window))return;
 const targets=[...document.querySelectorAll('.project, .about-grid>div, .timeline article, .focus-card, .skill-grid article, .cert-grid article, .notes-grid article, .process-grid article, .faq details, .contact-form, .case-content article')];
 if(!targets.length)return;
 document.documentElement.classList.add('reveal-ready');
 const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
   entry.target.classList.toggle('outside',!entry.isIntersecting);
   entry.target.classList.toggle('inside',entry.isIntersecting);
  }
 },{rootMargin:'0px 0px 5% 0px',threshold:0.015});
 targets.forEach(el=>{el.classList.add('reveal-item');observer.observe(el)});
})();
(function floatingContact(){
 const link=document.querySelector('#floating-contact'),hero=document.querySelector('#home'),contact=document.querySelector('#contact');
 if(!link||!hero||!contact)return;
 let heroVisible=true,contactVisible=false;
 const paint=()=>{const show=!heroVisible&&!contactVisible;link.classList.toggle('visible',show);link.tabIndex=show?0:-1;link.setAttribute('aria-hidden',String(!show))};
 paint();
 if('IntersectionObserver' in window){
  new IntersectionObserver(entries=>{heroVisible=entries[0].isIntersecting;paint()},{threshold:0.01}).observe(hero);
  new IntersectionObserver(entries=>{contactVisible=entries[0].isIntersecting;paint()},{threshold:0.01}).observe(contact);
 }else{window.addEventListener('scroll',()=>{heroVisible=hero.getBoundingClientRect().bottom>0;const box=contact.getBoundingClientRect();contactVisible=box.top<window.innerHeight&&box.bottom>0;paint()},{passive:true})}
})();
