// Builds the contents list for an issue from its headings.
(function () {
  var content = document.getElementById('email-content');
  var layout = document.querySelector('.issue-layout');
  var toc = document.querySelector('.issue-toc');
  var bar = document.querySelector('.issue-bar');
  if (!content || !toc) return;

  var heads = [].filter.call(content.querySelectorAll('h2, h3'), function (h) {
    return h.id && h.textContent.trim() && !/^(That.s it|About This Newsletter)/i.test(h.textContent.trim());
  });
  if (heads.length < 2) return;

  var list = toc.querySelector('ul');
  function add(id, text, sub) {
    var li = document.createElement('li'), a = document.createElement('a');
    a.href = '#' + id;
    a.textContent = text;
    if (sub) li.className = 'is-sub';
    li.appendChild(a);
    list.appendChild(li);
    return a;
  }
  var entries = [{ el: document.getElementById('email-title'), link: add('email-title', 'Top of the issue') }];
  heads.forEach(function (h) {
    entries.push({ el: h, link: add(h.id, h.textContent.trim(), h.tagName === 'H3') });
  });

  toc.hidden = bar.hidden = false;
  layout.classList.add('has-toc');
  document.body.classList.add('has-issue-bar');

  var open = bar.querySelector('[data-toc-open]'), next = bar.querySelector('[data-toc-next]');
  var tops = heads.filter(function (h) { return h.tagName === 'H2'; });
  if (!tops.length) tops = heads;

  function setOpen(on) {
    toc.classList.toggle('is-open', on);
    open.setAttribute('aria-expanded', String(on));
    open.textContent = on ? 'Close' : 'Contents';
  }
  // A heading counts as reached once it is just under the sticky header.
  function line() { return 150; }
  function nextHead() {
    return tops.filter(function (h) { return h.getBoundingClientRect().top > line(); })[0];
  }
  function update() {
    var now = entries[0];
    entries.forEach(function (e) { if (e.el.getBoundingClientRect().top <= line()) now = e; });
    entries.forEach(function (e) {
      if (e === now) e.link.setAttribute('aria-current', 'true'); else e.link.removeAttribute('aria-current');
    });
    next.disabled = !nextHead();
    // Keep the current entry visible when the list itself is long enough to scroll.
    var t = toc.getBoundingClientRect(), c = now.link.getBoundingClientRect();
    if (t.height && (c.top < t.top || c.bottom > t.bottom)) toc.scrollTop += c.top - t.top - t.height / 2;
  }

  open.addEventListener('click', function () { setOpen(!toc.classList.contains('is-open')); });
  next.addEventListener('click', function () {
    var h = nextHead();
    setOpen(false);
    if (h) h.scrollIntoView();
  });
  list.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toc.classList.contains('is-open')) { setOpen(false); open.focus(); }
  });
  var queued = false;
  window.addEventListener('scroll', function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }, { passive: true });
  update();
})();
