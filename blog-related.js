// Keep reading: a carousel of the other articles that can be read, so the next one is easy to pick.
(() => {
  const POSTS = [
    { href: 'blog-aggregation.html', img: 'assets/v2/23-infrastructure-1200.jpg', cat: 'industry insights', meta: 'Yaniv Green · 8 min read', title: 'Multi-Source Aggregation vs Single-Source APIs: Why Enterprise Buyers Choose Breadth' },
    { href: 'blog-infrastructure.html', img: 'assets/v2/29-blog-infrastructure-1200.jpg', cat: 'industry insights', meta: 'Yaniv Green · 12 min read', title: 'The Hidden Infrastructure Layer Powering the Global Experiences Economy' },
    { soon: true, img: 'assets/api-card-alps.jpg', cat: 'industry insights', meta: 'Yaniv Green', title: 'Experiential rewards for loyalty programs: the business case for selling experiences' },
    { soon: true, img: 'assets/hero-santorini.jpg', cat: 'industry insights', meta: 'Yaniv Green', title: 'Build vs buy: the real cost of an in-house experiences marketplace' }
  ];
  const root = document.querySelector('.blog-related'); if (!root) return;
  const here = location.pathname.split('/').pop() || '';
  const posts = POSTS.filter(p => p.href !== here); if (posts.length < 2) return;
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const arrow = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  root.innerHTML = `<div class="br-head"><h2>Keep reading.</h2>${posts.length > 1 ? `<div class="br-nav"><button type="button" class="br-prev" aria-label="Previous articles">${arrow('M15 5l-7 7 7 7')}</button><button type="button" class="br-next" aria-label="Next articles">${arrow('M9 5l7 7-7 7')}</button></div>` : ''}</div>` +
    `<div class="br-track" role="list">${posts.map(p => `<article class="blog-card br-card${p.soon ? ' is-soon' : ''}" role="listitem">${p.soon ? `<div class="blog-card-image" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy"></div>` : `<a class="blog-card-image" href="${p.href}" tabindex="-1" aria-hidden="true"><img src="${p.img}" alt="" loading="lazy"></a>`}<div class="blog-card-copy"><span class="blog-category">${p.cat}</span><h3>${p.soon ? esc(p.title) : `<a href="${p.href}">${esc(p.title)}</a>`}</h3><div class="blog-meta">${p.meta}</div>${p.soon ? '<span class="blog-link soon">Coming soon</span>' : `<a class="blog-link" href="${p.href}">Read article <span aria-hidden="true">↗</span></a>`}</div></article>`).join('')}</div><div class="br-dots" aria-hidden="true">${posts.map(() => '<i></i>').join('')}</div>`;
  const track = root.querySelector('.br-track'), prev = root.querySelector('.br-prev'), next = root.querySelector('.br-next');
  if (!prev) return;
  const step = () => (track.querySelector('.br-card')?.getBoundingClientRect().width || 320) + 16;
  const nav = root.querySelector('.br-nav'), dots = [...root.querySelectorAll('.br-dots i')], cards = [...track.querySelectorAll('.br-card')];
  const upd = () => { nav.hidden = track.scrollWidth <= track.clientWidth + 4; root.classList.toggle('br-more', track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4, idx = atEnd ? cards.length - 1 : Math.min(cards.length - 1, Math.round(track.scrollLeft / step())); dots.forEach((d, i) => d.classList.toggle('on', i === idx)); prev.disabled = track.scrollLeft < 4; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 4; };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
})();
