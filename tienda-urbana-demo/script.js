const nav=document.getElementById('nav');
document.getElementById('menuToggle').addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
let lang='es';
document.getElementById('langToggle').addEventListener('click',()=>{lang=lang==='es'?'en':'es';document.documentElement.lang=lang;document.querySelectorAll('[data-es][data-en]').forEach(el=>el.innerHTML=el.dataset[lang]);document.getElementById('langToggle').textContent=lang==='es'?'EN':'ES';});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');document.querySelectorAll('.product').forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter;});}));
let count=0;const toast=document.getElementById('toast');let toastTimer;
document.querySelectorAll('.add').forEach(btn=>btn.addEventListener('click',()=>{count++;document.getElementById('bagCount').textContent=count;toast.textContent=lang==='es'?`${btn.dataset.product} agregado a tu bolsa (demo)`:`${btn.dataset.product} added to your bag (demo)`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);}));
document.getElementById('bagButton').addEventListener('click',()=>{toast.textContent=lang==='es'?`Tu bolsa tiene ${count} producto(s). Esta es una demostración.`:`Your bag has ${count} item(s). This is a demo.`;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);});
