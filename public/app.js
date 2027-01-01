(() => {
  const menu = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') === 'true';
    menu.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('open', !open);
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.setAttribute('aria-expanded','false'); nav.classList.remove('open');
  }));
  document.addEventListener('keydown', e => { if(e.key==='Escape'){menu.setAttribute('aria-expanded','false'); nav.classList.remove('open');} });
  const filters = Array.from(document.querySelectorAll('.filter'));
  const search = document.querySelector('#project-search');
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const count = document.querySelector('#result-count');
  const noResults = document.querySelector('#no-results');
  let selected = 'all';
  const render = () => {
    const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean); let visible=0;
    cards.forEach(card => {
      const match=(selected==='all'||card.dataset.category===selected)&&terms.every(t=>card.dataset.search.includes(t));
      card.hidden=!match; if(match)visible++;
    });
    filters.forEach(el=>{const active=el.dataset.filter===selected;el.classList.toggle('active',active);el.setAttribute('aria-pressed',String(active));});
    count.textContent=visible+' '+(visible===1?'project':'projects')+(visible!==cards.length?' of '+cards.length:'');
    noResults.hidden=visible>0;
  };
  filters.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;render()}));search.addEventListener('input',render);
  document.querySelector('#reset-filters').addEventListener('click',()=>{selected='all';search.value='';render();search.focus()});
  const counter=document.querySelector('#visit-count');const caption=document.querySelector('#visit-caption');
  async function loadVisits(){
    try {
      const res=await fetch('/api/visits',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:'{}',cache:'no-store'});
      if(!res.ok)throw Error('unavailable');let data=await res.json();
      if(!Number.isSafeInteger(data.count)||data.count<0)throw Error('invalid');
      counter.textContent=new Intl.NumberFormat('en-IN').format(data.count);
    } catch { counter.textContent='—'; caption.textContent='Temporarily unavailable'; }
  }
  loadVisits();
})();
