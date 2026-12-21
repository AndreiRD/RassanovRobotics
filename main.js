'use strict';
const byId=id=>document.getElementById(id);
const menu=byId('menu'), nav=byId('nav');
function setMenu(open){
  menu.setAttribute('aria-expanded',String(open));
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){setMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))setMenu(false)});
const labels=['Автономная уборка в ТЦ','Перевозка грузов на складе','Инспекция оборудования'];
const images=document.querySelectorAll('.visual img');
let index=0;
function move(direction){
  index=(index+direction+images.length)%images.length;
  images.forEach((img,i)=>img.classList.toggle('active',i===index));
  byId('caption').textContent=labels[index];
  byId('current').textContent=String(index+1).padStart(2,'0');
  document.querySelector('.track i').style.transform='translateX('+index*100+'%)';
}
byId('prev').onclick=()=>move(-1);
byId('next').onclick=()=>move(1);
document.querySelector('.slider').addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
});
const hero=document.querySelector('.hero-media');
let start=null;
hero.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
hero.addEventListener('touchend',e=>{
  if(!start)return;
  const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(dx)>55&&Math.abs(dx)>2*Math.abs(dy))move(dx<0?1:-1);
  start=null;
},{passive:true});
const feedback=byId('feedback');
let timer;
byId('clipboard').onclick=async()=>{
  const email=document.querySelector('.email');
  try{
    await navigator.clipboard.writeText(email.textContent);
    feedback.textContent='Адрес скопирован';
  }catch{
    const range=document.createRange(),selection=window.getSelection();
    range.selectNodeContents(email);selection.removeAllRanges();selection.addRange(range);
    feedback.textContent='Адрес выделен. Выберите «Копировать» или нажмите Ctrl+C.';
  }
  clearTimeout(timer);
  timer=setTimeout(()=>feedback.textContent='',5500);
};
