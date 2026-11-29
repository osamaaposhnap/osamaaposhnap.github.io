(function(){
  const D = window.WORKDATA || {designs: [], reels: [], ads: []};
  const CATS = [
    ['designs', 'Designs', 'Logos, brand identities, social posts and print designs.'],
    ['reels', 'Reels', 'Short-form videos made for Instagram, TikTok and Facebook.'],
    ['ads', 'Ad Campaigns', 'Paid campaigns across Meta, TikTok, Google and Snapchat.']
  ];
  const root = document.getElementById('cats');
  const items = {};
  function enc(p){ return p.split('/').map(encodeURIComponent).join('/'); }
  function kind(it){ if (it.link) return 'link'; return /\.(mp4|mov|webm|m4v)$/i.test(it.file) ? 'video' : 'image'; }
  CATS.forEach(([key, label, blurb]) => {
    const sec = document.createElement('div'); sec.className = 'cat'; sec.dataset.c = key;
    sec.innerHTML = '<h2>' + label + '</h2><p class="sub">' + blurb + '</p>';
    const g = document.createElement('div'); g.className = 'cgrid' + (key === 'reels' ? ' tall' : '');
    const list = D[key] || [];
    if (!list.length) {
      for (let k = 1; k <= 4; k++) {
        const it = {ph: true, title: label.replace(/s$/, '') + ' project ' + k, desc: 'Details for this piece of work are coming soon.'};
        g.appendChild(card(key, label, it));
      }
    } else list.forEach(it => g.appendChild(card(key, label, it)));
    sec.appendChild(g); root.appendChild(sec);
  });
  function card(key, label, it) {
    const d = document.createElement('div'); d.className = 'wcard' + (it.ph ? ' ph' : '');
    if (it.ph) d.innerHTML = '<span class="wlabel">' + it.title + '</span>';
    else {
      const k = kind(it);
      if (k === 'image') { d.innerHTML = '<img loading="lazy" alt="">'; d.firstChild.src = enc(it.file); }
      else if (k === 'video') { d.innerHTML = '<video preload="metadata" muted playsinline></video><span class="playbadge">&#9654;</span>'; d.firstChild.src = enc(it.file) + '#t=0.5'; }
      else d.innerHTML = '<span class="wlabel">&#9654; ' + (it.title || 'Watch') + '</span>';
      const cap = document.createElement('div'); cap.className = 'wcap'; cap.textContent = it.title || ''; if (it.title) d.appendChild(cap);
    }
    d.onclick = () => open(label, it);
    return d;
  }
  const modal = document.getElementById('modal'), mm = document.getElementById('mmedia');
  function open(label, it) {
    mm.innerHTML = '';
    if (it.ph) mm.innerHTML = '<div class="mph">Preview coming soon</div>';
    else {
      const k = kind(it);
      if (k === 'image') { const i = document.createElement('img'); i.src = enc(it.file); mm.appendChild(i); }
      else if (k === 'video') { const v = document.createElement('video'); v.src = enc(it.file); v.controls = true; v.autoplay = true; v.playsInline = true; mm.appendChild(v); }
      else {
        const m = it.link.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
        if (m) { const f = document.createElement('iframe'); f.src = 'https://www.youtube.com/embed/' + m[1]; f.allowFullscreen = true; mm.appendChild(f); }
        else { const a = document.createElement('a'); a.className = 'btn btn-solid'; a.href = it.link; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Watch video'; mm.appendChild(a); }
      }
    }
    document.getElementById('mcat').textContent = label;
    document.getElementById('mtitle').textContent = it.title || 'Project';
    document.getElementById('mclient').textContent = it.client ? 'Client: ' + it.client : '';
    document.getElementById('mdesc').textContent = it.desc || '';
    modal.classList.add('on'); document.body.style.overflow = 'hidden';
  }
  function close() { modal.classList.remove('on'); mm.innerHTML = ''; document.body.style.overflow = ''; }
  document.getElementById('mclose').onclick = close;
  modal.onclick = e => { if (e.target === modal) close(); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  document.querySelectorAll('.tab').forEach(t => t.onclick = () => {
    document.querySelectorAll('.tab').forEach(x => x.classList.toggle('on', x === t));
    document.querySelectorAll('.cat').forEach(c => c.style.display = (t.dataset.c === 'all' || c.dataset.c === t.dataset.c) ? '' : 'none');
  });
  if (location.hash) { const t = document.querySelector('.tab[data-c="' + location.hash.slice(1) + '"]'); if (t) t.click(); }
})();
