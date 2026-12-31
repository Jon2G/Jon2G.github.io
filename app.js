const btn=document.getElementById('lang');
function apply(lang){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=el.dataset[lang];});
  btn.textContent=lang==='es'?'EN':'ES';
  document.title=lang==='es'?'Jonathan García — Ingeniero de software':'Jonathan García — Software Engineer';
}
let lang=(localStorage.getItem('lang')||navigator.language||'en').slice(0,2)==='es'?'es':'en';
apply(lang);
btn.addEventListener('click',()=>{lang=lang==='es'?'en':'es';localStorage.setItem('lang',lang);apply(lang);});
document.getElementById('year').textContent=new Date().getFullYear();
