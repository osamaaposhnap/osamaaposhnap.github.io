if(document.getElementById('y'))document.getElementById('y').textContent = new Date().getFullYear();
const P = window.PHOTOS || {work: [], clients: []};
function fill(id, list, dir, n, cls) {
  const el = document.getElementById(id);
  if (list.length) {
    list.forEach(f => {
      const i = document.createElement('img');
      i.src = dir + '/' + encodeURIComponent(f); i.alt = ''; i.loading = 'lazy';
      const d = document.createElement('div'); d.className = cls; d.appendChild(i);
      d.onclick = () => { const lb = document.getElementById('lb'); lb.firstElementChild.src = i.src; lb.classList.add('on'); };
      el.appendChild(d);
    });
  } else {
    for (let k = 0; k < n; k++) {
      const d = document.createElement('div'); d.className = cls + ' ph'; d.textContent = 'Your photo here'; el.appendChild(d);
    }
  }
}
if(document.getElementById('work-grid'))fill('work-grid', P.work, 'work', 6, 'tile');
(function(){
  const el = document.getElementById('clients-grid');
  const list = P.clients;
  if (!list.length) { fill('clients-grid', list, 'clients', 6, 'logo'); return; }
  el.className = 'marquee';
  const rows = [[], []];
  list.forEach((f, i) => rows[i % 2].push(f));
  rows.forEach((r, ri) => {
    const row = document.createElement('div'); row.className = 'mrow' + (ri ? ' rev' : '');
    const track = document.createElement('div'); track.className = 'mtrack';
    track.style.animationDuration = Math.max(30, r.length * 3.2) + 's';
    [0, 1].forEach(copy => r.forEach(f => {
      const d = document.createElement('div'); d.className = 'mlogo' + (copy ? ' dup' : '');
      const i = document.createElement('img');
      i.src = (window.DATA && window.DATA['clients/' + f]) || ('clients/' + encodeURIComponent(f)); i.alt = ''; i.loading = 'lazy';
      d.appendChild(i); track.appendChild(d);
    }));
    row.appendChild(track); el.appendChild(row);
  });
})();
if(document.getElementById('lb'))document.getElementById('lb').onclick = e => e.currentTarget.classList.remove('on');

document.querySelectorAll('.stat b[data-n]').forEach(b => {
  const n = +b.dataset.n, s = b.dataset.s || '';
  const run = () => { const t0 = performance.now(); (function f(t){ const p = Math.min(1,(t-t0)/1600); b.textContent = Math.round(n*(1-Math.pow(1-p,3))) + (p<1?'':s); if(p<1) requestAnimationFrame(f); })(t0); };
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(e => { if (e[0].isIntersecting) { io.disconnect(); run(); } }); io.observe(b); }
});
