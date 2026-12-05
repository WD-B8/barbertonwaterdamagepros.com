(function(){
var mb=document.querySelector('.hamburger'),nl=document.getElementById('nav-menu');
if(mb&&nl){mb.addEventListener('click',function(){var o=nl.classList.toggle('open');mb.setAttribute('aria-expanded',o?'true':'false');mb.textContent=o?'✕':'☰';});}
document.querySelectorAll('.hasdrop>button').forEach(function(b){b.addEventListener('click',function(){var p=b.parentNode,o=p.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
var fab=document.querySelector('.callfab'),ft=document.querySelector('footer');
if(fab&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){fab.classList.toggle('off',e[0].isIntersecting);}).observe(ft);}
})();
