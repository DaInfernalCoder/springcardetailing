(()=>{const t=document.querySelector('.nav-toggle'),n=document.getElementById('site-nav');
if(t&&n){t.addEventListener('click',()=>{const o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});
n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{n.classList.remove('open');t.setAttribute('aria-expanded','false')}))}
document.querySelectorAll('[data-year]').forEach(e=>e.textContent=new Date().getFullYear());})();
