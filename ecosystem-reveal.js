(() => {
  const section = document.querySelector('#tsh-ecosystem');
  if (!section || !('IntersectionObserver' in window)) return;
  const diagram = section.querySelector('.ecosystem-diagram');
  if (diagram) {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const supplierRow = diagram.querySelector('.ecosystem-circle-row');
    if (!supplierRow || preference.matches) return;

    const suppliers = [...supplierRow.querySelectorAll('.ecosystem-circle')];
    suppliers.forEach((supplier, index) => {
      supplier.style.setProperty('--card-delay', `${index * 300}ms`);
    });

    const supplierObserver = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        supplierRow.classList.add('cards-revealed');
        supplierObserver.disconnect();
      }
    }, { threshold: .25 });

    const finishReveal = () => {
      supplierObserver.disconnect();
      supplierRow.classList.remove('cards-reveal-ready');
    };
    supplierRow.classList.add('cards-reveal-ready');
    supplierObserver.observe(supplierRow);
    supplierRow.addEventListener('focusin', finishReveal, { once: true });
    preference.addEventListener('change', event => {
      if (event.matches) finishReveal();
    });
    return;
  }
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const items = [...section.querySelectorAll('.tsh-ecosystem-intro, .ecosystem-step')];
  const chain = section.querySelector('.ecosystem-chain');
  const cards = [...chain.querySelectorAll('.ecosystem-step')];
  const ns = 'http://www.w3.org/2000/svg';
  const lines = document.createElementNS(ns, 'svg');
  lines.classList.add('ecosystem-connectors');
  lines.setAttribute('aria-hidden', 'true');
  const paths = cards.slice(1).map((card, index) => {
    const path = document.createElementNS(ns, 'path');
    path.style.setProperty('--ecosystem-delay', (610 + index * 180) + 'ms');
    path.addEventListener('animationend', event => {
      if (event.animationName === 'ecosystem-line-draw') path.classList.add('connector-complete');
    });
    lines.appendChild(path);
    return path;
  });
  chain.appendChild(lines);
  chain.classList.add('has-connectors');
  const layoutLines = () => {
    lines.setAttribute('viewBox', '0 0 ' + chain.clientWidth + ' ' + chain.clientHeight);
    paths.forEach((path, i) => {
      const upper = cards[i], lower = cards[i + 1];
      const border = parseFloat(getComputedStyle(upper).borderBottomWidth);
      const start = upper.offsetTop + upper.offsetHeight - border / 2;
      const end = lower.offsetTop + parseFloat(getComputedStyle(lower).borderTopWidth) / 2;
      const divider = upper.querySelector(':scope > p');
      const referenceDivider = divider || cards[0].querySelector(':scope > p');
      const isVertical = parseFloat(getComputedStyle(referenceDivider).borderLeftWidth) > 0;
      const x = isVertical
        ? referenceDivider.getBoundingClientRect().left - chain.getBoundingClientRect().left + parseFloat(getComputedStyle(referenceDivider).borderLeftWidth) / 2
        : upper.offsetLeft + upper.offsetWidth * .40;
      const radius = Math.min(34, end - start);
      path.setAttribute('d', 'M ' + x + ' ' + start + ' V ' + (end - radius) +
        ' Q ' + x + ' ' + end + ' ' + (x - radius) + ' ' + end);
      path.style.setProperty('--connector-length', path.getTotalLength() + 1);
    });
  };
  new ResizeObserver(layoutLines).observe(chain);
  layoutLines();
  let observer;
  const showAll = () => {
    observer?.disconnect();
    section.classList.remove('ecosystem-motion-ready');
    items.forEach(item => item.classList.add('ecosystem-entered'));
  };
  if (motion.matches) return;
  items.forEach((item, index) => {
    item.style.setProperty('--ecosystem-delay', (250 + index * 180) + 'ms');
  });
  section.querySelectorAll('.ecosystem-supplier').forEach((item, index) => {
    item.style.setProperty('--supplier-delay', (index * 90) + 'ms');
  });
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('ecosystem-entered');
      const connectorIndex = cards.indexOf(entry.target) - 1;
      if (connectorIndex >= 0) paths[connectorIndex].classList.add('connector-entered');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  section.classList.add('ecosystem-motion-ready');
  items.forEach(item => observer.observe(item));
  // Reveal immediately for keyboard users, even if a delay is still pending.
  section.addEventListener('focusin', showAll, { once: true });
  motion.addEventListener('change', event => { if (event.matches) showAll(); });
})();
