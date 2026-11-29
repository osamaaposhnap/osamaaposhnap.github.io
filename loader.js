(function(){
  var page = document.currentScript.dataset.page;
  function get(u){ return fetch(u + '?v=' + Date.now()).then(function(r){ return r.ok ? r.json() : {}; }).catch(function(){ return {}; }); }
  function clean(p){ return String(p||'').replace(/^\/+/, ''); }
  Promise.all([get('data/work.json'), get('data/clients.json'), get('data/stats.json')]).then(function(r){
    var w = r[0] || {}, W = {};
    ['designs','reels','ads'].forEach(function(k){
      W[k] = (w[k] || []).map(function(it){ it = Object.assign({}, it); if (it.file) it.file = clean(it.file); if (!it.file && !it.link) return null; if (!it.link) delete it.link; return it; }).filter(Boolean);
    });
    window.WORKDATA = W;
    window.PHOTOS = {work: [], clients: ((r[1] || {}).clients || []).map(function(f){ return clean(f).split('/').pop(); }).filter(Boolean)};
    var st = (r[2] || {}).stats;
    if (st && st.length) document.querySelectorAll('.stat').forEach(function(el, i){
      var s = st[i]; if (!s) return;
      var b = el.querySelector('b'), l = el.querySelector('span');
      if (b){ b.dataset.n = s.number; b.dataset.s = s.suffix || ''; b.textContent = s.number + (s.suffix || ''); }
      if (l) l.textContent = s.label;
    });
    var sc = document.createElement('script'); sc.src = page + '.js'; document.body.appendChild(sc);
  });
})();
