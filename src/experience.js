import { galleryData, mediaLabels } from './portfolio.js';

export function startExperience() {


  // Read browser preferences before starting the first animation frame.
  const $ = (query, parent = document) => parent.querySelector(query);
  const $$ = (query, parent = document) => [...parent.querySelectorAll(query)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktop = matchMedia('(hover:hover) and (pointer:fine)');
  const compact = matchMedia('(max-width:800px),(max-height:540px) and (orientation:landscape)');
  const clamp = (n, a = 0, b = 1) => Math.min(b, Math.max(a, n));
  const mix = (a, b, k) => a + (b - a) * k;
  const ease = (n) => n * n * (3 - 2 * n);
  const video = $('.sun video');
  const hero = $('.hero');
  const panel = $('dialog');
  const menu = $('.toggle');
  const cursor = $('#cursor');
  const navLinks = $$('nav a');
  const chapters = navLinks.map((el) => $(el.hash));
  const aliases = {
    'page-0': 'my-background',
    'page-1': 'my-work',
    'page-2': 'projects',
    'page-6': 'projects',
    'page-3': 'ai-creativity',
  };
  let openKey = '',
    page = 0,
    closing = false,
    returnFocus,
    entered = false;
  const caseKeys = Object.keys(galleryData);
  // In each scene the canvas, type and pointer share one continuous timeline.
  const colors = {
    sea: ['#004a62', '#e8b297', '#ffffff'],
    fire: ['#c6460e', '#000000', '#000000'],
    shell: ['#e8b297', '#a9482b', '#c72617'],
    cream: ['#d6c4a3', '#883e28', '#c72617'],
    rose: ['#862e24', '#ffd2b6', '#fff2d8'],
    leaf: ['#8aa99a', '#004a62', '#004a62'],
    berry: ['#641120', '#ffe0b4', '#fff6cc'],
    lemon: ['#ecd461', '#193d32', '#004a62'],
  };
  function rgb(hex) {
    return hex
      .slice(1)
      .match(/../g)
      .map((v) => parseInt(v, 16));
  }
  const rgbTable = Object.fromEntries(
    Object.entries(colors).map(([key, values]) => [key, values.map(rgb)])
  );
  // A short time filter keeps a fast fling or a long menu jump from flashing a new palette.
  const tokens = ['--paper', '--ink', '--dot'];
  let pigment,
    goal,
    settling = false;
  function tint(dt) {
    if (!pigment || reduce) pigment = goal.map((row) => row.slice());
    const k = 1 - Math.exp(-dt / 121);
    settling = false;
    for (let i = 0; i < 3; i++) {
      const channels = pigment[i];
      for (let j = 0; j < 3; j++) {
        let value = mix(channels[j], goal[i][j], k);
        if (Math.abs(value - goal[i][j]) < 0.25) value = goal[i][j];
        else settling = true;
        channels[j] = value;
      }
      const col = 'rgb(' + channels.map(Math.round).join(',') + ')';
      if (lastPaint[i] !== col) {
        root.style.setProperty(tokens[i], col);
        lastPaint[i] = col;
      }
    }
  }

  // Build the letter animation once so the header and its mask share the same spacing.
  function flip(el) {
    if (el.querySelector('.letter')) return;
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.textContent = '';
    for (const [idx, ch] of Array.from(text).entries()) {
      const span = document.createElement('span'),
        i = document.createElement('i');
      span.className = 'letter';
      span.setAttribute('aria-hidden', 'true');
      span.style.setProperty('--n', idx * 0.019 + 's');
      i.textContent = ch;
      i.dataset.c = ch;
      span.append(i);
      el.append(span);
    }
  }
  $$('.flip').forEach(flip);
  navLinks.forEach((el, i) => el.style.setProperty('--order', i));
  const flow = $('#flow');
  const header = $('header');

  const peek = $('.peek');
  const masked = header.cloneNode(true);
  masked.classList.add('masked');
  masked.inert = true;
  masked.setAttribute('aria-hidden', 'true');
  $$('[id]', masked).forEach((node) => node.removeAttribute('id'));
  $$('a', masked).forEach((node) => node.removeAttribute('href'));
  const maskedLinks = $$('nav a', masked);
  const navigation = $$('a', header),
    maskButtons = $$('a', masked);
  navigation.forEach((link, i) => {
    link.addEventListener('pointerenter', () => maskButtons[i].classList.add('lit'));
    link.addEventListener('pointerleave', () => maskButtons[i].classList.remove('lit'));
  });

  // Reveal each block once and only play videos while they are in view.
  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        reveal.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px 1% 0px', threshold: 0.025 }
  );
  $$('.reveal').forEach((el) => reveal.observe(el));
  function play(el) {
    if (!el.getAttribute('src')) el.src = el.dataset.src;
    el.muted = true;
    el.play().catch(() => {});
  }
  const looping = new Set();
  const videoObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          looping.add(target);
          if (!panel.open && !reduce && !document.hidden) play(target);
        } else {
          target.pause();
          looping.delete(target);
        }
      }),
    { rootMargin: '0px', threshold: 0.1 }
  );
  $$('main video')
    .filter((el) => el !== video)
    .forEach((el) => videoObserver.observe(el));
  $('.sun').addEventListener('pointerenter', () => {
    if (!reduce) play(video);
  });
  $('.sun').addEventListener('pointerleave', () => video.pause());
  function mediaState() {
    for (const v of looping)
      if (document.hidden || panel.open || reduce) v.pause();
      else play(v);
    if (panel.open || document.hidden) video.pause();
  }
  document.addEventListener('visibilitychange', mediaState);
  // The scrollbar and keyboard remain native. Only the desktop content surface eases.
  const palette = $$('[data-palette]', flow);
  const ribbons = $$('.moving', flow);
  const drift = $$('[data-speed]', flow).map((el) => ({ el, k: Number(el.dataset.speed) }));
  const shapes = $$('.draw', flow).map((el) => ({
    el,
    paths: $$('path', el).map((path) => ({
      path,
      start: +path.dataset.start,
      span: +path.dataset.span,
      closed: path.classList.contains('closed'),
    })),
  }));
  const rules = $('.rulings', flow),
    strokes = $$('i', rules);

  const quad = (n) => (n < 0.5 ? 2 * n * n : 1 - 2 * (1 - n) * (1 - n));
  const styleValue = (el, key, value) => {
    el.style[key] = value;
  };
  let vh = innerHeight,
    vw = innerWidth,
    position = scrollY,
    maxScroll = 0,
    lastFrame = 0,
    chapterPositions = [],
    markPositions = [],
    dirty = true,
    scheduled = false,
    currentSection = -1;
  let smooth = false,
    from = 0,
    start = 0,
    duration = 0,
    mode = '',
    target = 0;
  let tx = 0,
    ty = 0,
    cx = 0,
    cy = 0,
    px = 0,
    py = 0,
    maskX = 0,
    maskY = 0;
  let pointerActive = false,
    peekActive = false,
    onBanner = false,
    hoverMenu = false,
    hoverControl = false;
  let radius = 8,
    bend = 0,
    velocity = 0;
  let lastPaint = [],
    clock = 0;
  const absTop = (el) => el.getBoundingClientRect().top + (smooth ? position : scrollY);
  function tick() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(update);
    }
  }

  // Measure the flow in document coordinates, even when the desktop surface is translated.
  function measure() {
    vw = innerWidth;
    vh = innerHeight;
    const use = !reduce && !compact.matches && desktop.matches;
    if (use !== smooth) {
      position = scrollY;
      root.classList.toggle('smooth', use);
      smooth = use;
    }
    if (smooth) {
      document.body.style.height = Math.ceil(flow.getBoundingClientRect().height) + 'px';
    } else {
      document.body.style.height = '';
      flow.style.transform = '';
      lens.classList.remove('active');
      activeLens = null;
      velocity = 0;
      bend = 0;
    }
    maxScroll = Math.max(0, root.scrollHeight - vh);
    position = clamp(position, 0, maxScroll);
    if (smooth) flow.style.transform = 'translate3d(0,' + -position + 'px,0)';
    chapterPositions = chapters.map(absTop);
    markPositions = palette.map((el) => ({ y: absTop(el), pair: rgbTable[el.dataset.palette] }));
    for (let i = 1; i < markPositions.length; i++) {
      const p = markPositions[i];
      p.end = Math.min(maxScroll, p.y);
      const prev = markPositions[i - 1];
      p.begin = Math.max(0, prev.end || 0, p.end - vh * 1.12);
    }
    for (const d of drift) {
      d.y = absTop(d.el) - (d.offset || 0) + d.el.offsetHeight / 2;
    }
    for (const r of ribbons) {
      r.base = absTop(r);
      r.w = r.children[1].offsetLeft - r.children[0].offsetLeft;
    }
    for (const shape of shapes) {
      shape.y = absTop(shape.el);
      shape.h = shape.el.clientHeight;
      shape.last = -1;
    }
    rules.y = absTop(rules);
    rules.h = rules.offsetHeight;
    const rect = header.getBoundingClientRect();
    maskX = rect.left;
    maskY = rect.top;
    dirty = true;
    tick();
  }
  function cancelMotion() {
    mode = '';
  }
  function glide(y) {
    const end = clamp(y, 0, maxScroll);
    cancelMotion();
    if (reduce) {
      window.scrollTo(0, end);
      return;
    }
    from = position;
    target = end;
    start = performance.now();
    duration = clamp(540 + Math.abs(end - from) * 0.155, 560, 1780);
    mode = 'link';
    tick();
  }
  function moveTo(t, instant = false) {
    const section = document.getElementById(aliases[t] || t);
    if (!section) return;
    const dest = clamp(absTop(section), 0, maxScroll);
    if (instant || reduce) {
      mode = '';
      position = dest;
      pigment = null;
      scrollTo(0, dest);
      if (smooth) flow.style.transform = 'translate3d(0,' + -dest + 'px,0)';
      dirty = true;
      tick();
    } else glide(dest);
  }

  // Use the same scroll position for the palette, drawings and moving text.
  function paint(s) {
    let a = markPositions[0],
      b = a,
      t = 0;
    for (let i = 1; i < markPositions.length; i++) {
      b = markPositions[i];
      t = quad(clamp((s - b.begin) / Math.max(1, b.end - b.begin)));
      if (t < 1) break;
      a = b;
    }
    goal = a.pair.map((base, i) => base.map((v, j) => mix(v, b.pair[i][j], t)));
    settling = true;
    let idx = -1;
    chapterPositions.forEach((y, i) => {
      if (s + vh * 0.12 >= y || s >= maxScroll - 3) idx = i;
    });
    if (idx !== currentSection) {
      navLinks.forEach((el, i) => {
        for (const item of [el, maskedLinks[i]])
          if (i === idx) item.setAttribute('aria-current', 'location');
          else item.removeAttribute('aria-current');
      });
      currentSection = idx;
    }
    if (reduce) return;
    for (const d of drift) {
      const offset = clamp(s + vh / 2 - d.y, -vh, vh) * d.k * (vw <= 650 ? 0.52 : 1);
      if (offset === d.offset) continue;
      d.offset = offset;
      styleValue(d.el, 'transform', 'translate3d(0,' + offset.toFixed(3) + 'px,0)');
    }
    for (const shape of shapes) {
      const amount = clamp((s + vh * 0.97 - shape.y) / (vh * 0.49 + shape.h * 0.46));
      if (shape.last === amount) continue;
      shape.last = amount;
      for (const [i, { path, start, span, closed }] of shape.paths.entries()) {
        const v = quad(clamp((amount - start) / span));
        // The tips swing as the strokes unroll and meet at their geometric endpoints.
        const wave = Math.sin(v * Math.PI) * Math.sin(v * 5.7 + i * 0.88) * 32;
        let curve;
        if (path.classList.contains('round')) {
          const xScale = 1 + wave / 390;
          styleValue(
            path,
            'transform',
            'scale(' + xScale + ',' + 1 / xScale + ') rotate(' + wave * 0.72 + 'deg)'
          );
        } else if (shape === shapes[0]) {
          if (closed) {
            const top = [204, 97, 4][i],
              tip = top + 264;
            curve =
              'M361 ' +
              top +
              ' Q540 ' +
              (top - wave) +
              ' 718 ' +
              top +
              ' Q' +
              (540 + wave) +
              ' ' +
              (top + 132 + wave) +
              ' 361 ' +
              tip +
              ' Q' +
              (182 - wave) +
              ' ' +
              (top + 132 + wave) +
              ' 4 ' +
              top +
              ' Q182 ' +
              (top - wave) +
              ' 361 ' +
              top +
              'Z';
          } else curve = 'M361 4 C' + (361 + wave * 2) + ' 155 ' + (361 - wave * 2) + ' 312 361 468';
        } else if (closed) {
          curve =
            'M6 4 Q330 ' +
            (4 - wave) +
            ' 655 4 Q' +
            (493 + wave) +
            ' 291 330 578 Q' +
            (168 - wave) +
            ' 291 6 4Z';
        } else
          curve =
            'M330 578 Q' +
            (587 + wave) +
            ' ' +
            (345 + wave) +
            ' 845 113 Q' +
            (988 - wave) +
            ' ' +
            (301 + wave) +
            ' 1131 489';
        if (curve) {
          path.setAttribute('d', curve);
        }
        if (closed) {
          styleValue(path, 'strokeDasharray', v * 0.5 + ' ' + (1 - v) * 0.5);
          styleValue(path, 'strokeDashoffset', 0);
        } else styleValue(path, 'strokeDashoffset', 1 - v);
      }
    }
    const lead = (s + vh * 0.88 - rules.y) / (vh * 0.54 + rules.h);
    strokes.forEach((el, i) => {
      const v = quad(clamp((lead - i * 0.164) / 0.34));
      if (el.progress === v) return;
      el.progress = v;
      styleValue(el, 'transform', 'scaleX(' + v.toFixed(4) + ')');
    });
  }
  // One displacement map per direction. Each row samples the live backdrop
  // symmetrically about its centre. Red moves pixels horizontally. Green stays neutral.
  const lens = $('.edge');
  const mapOut = $('#stretchDown feDisplacementMap');
  const mapIn = $('#stretchUp feDisplacementMap');
  function prepareMaps() {
    const tile = document.createElement('canvas');
    tile.width = 1024;
    tile.height = 128;
    const ctx = tile.getContext('2d');
    const data = ctx.createImageData(tile.width, tile.height);
    for (const [i, id] of ['stretchDown', 'stretchUp'].entries()) {
      for (let y = 0; y < tile.height; y++) {
        const t = i ? 1 - y / (tile.height - 1) : y / (tile.height - 1);
        const ramp = t / (0.712 + 0.288 * t);
        for (let x = 0; x < tile.width; x++) {
          const at = 4 * (y * tile.width + x);
          data.data[at] = Math.round(127.5 + 255 * ramp * (0.5 - x / (tile.width - 1)));
          data.data[at + 1] = 128;
          data.data[at + 3] = 255;
        }
      }
      ctx.putImageData(data, 0, 0);
      $('#' + id + ' feImage').setAttribute('href', tile.toDataURL());
    }
  }
  if (!reduce) prepareMaps();
  let activeLens = null;
  function paintEdge(dt, dist) {
    if (!smooth) return false;
    const speed = (dist * 16.667) / dt;
    // Damped spring with an analytic time step. Ratio at the fastest scroll: 1.405.
    const target = 0.288 * Math.tanh(speed / 14);
    const tau = 64,
      decay = Math.exp(-dt / tau);
    const offset = bend - target;
    const c = velocity + offset / tau;
    bend = target + (offset + c * dt) * decay;
    velocity = (velocity - (c * dt) / tau) * decay;
    if (Math.abs(bend) < 0.00022 && Math.abs(speed) < 0.02 && Math.abs(velocity) < 0.000012) {
      bend = 0;
      velocity = 0;
      lens.classList.remove('active');
      activeLens = null;
      return false;
    }
    const upper = bend < 0;
    const map = upper ? mapIn : mapOut;
    if (activeLens !== map) {
      activeLens = map;
      lens.classList.toggle('upper', upper);
      lens.classList.add('active');
    }
    map.setAttribute('scale', (Math.abs(bend) * vw).toFixed(3));
    return true;
  }

  // Keep the compact menu and the current section in sync with the URL.
  function setMenu(on) {
    document.body.classList.toggle('menu-open', on);
    menu.setAttribute('aria-expanded', on);
    menu.setAttribute('aria-label', on ? 'Close menu' : 'Menu');
    $('main').inert = on;
    $('footer').inert = on;
    cancelMotion();
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  compact.addEventListener('change', () => {
    stopCursor();
    setMenu(false);
    layout();
  });
  $$('a[href^="#"]').forEach((link) =>
    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      setMenu(false);
      const id = link.hash.slice(1);
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      moveTo(id);
    })
  );
  window.addEventListener('wheel', cancelMotion, { passive: true });
  window.addEventListener(
    'scroll',
    () => {
      dirty = true;
      tick();
    },
    { passive: true }
  );
  window.addEventListener('touchstart', cancelMotion, { passive: true });
  window.addEventListener('pointerdown', cancelMotion);
  flow.addEventListener('focusin', (e) => {
    if (!smooth || mode || panel.open || closing) return;
    if (e.target.matches(':focus-visible')) {
      const rect = e.target.getBoundingClientRect();
      if (rect.bottom > vh || rect.top < 0) glide(position + rect.top - vh * 0.36);
    }
  });

  // Reuse the thumbnail sequence for the trail behind the pointer.
  const trail = $('#trail');
  const selection = [3, 46, 27, 40, 11, 22, 43, 53, 31, 20, 9, 13, 6, 28, 8, 1];
  let trIndex = 0,
    lastDrop = -Infinity,
    travel = 0,
    originX = 0,
    originY = 0;
  const frames = selection.map((id) => {
    const img = new Image();
    img.alt = '';
    img.decoding = 'async';
    img.dataset.photo = id;
    return img;
  });
  function warmTrail() {
    for (const node of frames) {
      node.src = 'thumbs/' + node.dataset.photo + '.webp';
      node.decode().catch(() => {});
    }
  }
  function throwPhoto(x, y, dx = 0, dy = 0) {
    let el;
    for (let i = 0; i < frames.length; i++) {
      const f = frames[trIndex++ % frames.length];
      if (f.naturalWidth) {
        el = f;
        break;
      }
    }
    if (!el) return;
    el.getAnimations().forEach((anim) => anim.cancel());
    trail.append(el);
    const driftX = clamp(dx * 1.35, -38, 38),
      driftY = clamp(dy, -24, 24);
    const rot = [-2, 1.5, 0, 2, -1.5][trIndex % 5];
    const pose = (dx, dy, scale, r) =>
      'translate3d(' +
      (x + dx) +
      'px,' +
      (y + dy) +
      'px,0) translate(-50%,-50%) scale(' +
      scale +
      ') rotate(' +
      r +
      'deg)';
    const cycle = el.animate(
      [
        {
          transform: pose(-driftX, -driftY, 0.22, rot - 2),
          opacity: 0,
          easing: 'cubic-bezier(.18,.78,.22,1)',
        },
        { transform: pose(0, 0, 1, rot), opacity: 1, offset: 0.27, easing: 'ease-out' },
        {
          transform: pose(driftX * 0.24, driftY * 0.24, 1.014, rot * 0.55),
          opacity: 1,
          offset: 0.54,
          easing: 'cubic-bezier(.54,.03,.82,.52)',
        },
        { transform: pose(driftX * 0.58, vh * 0.33, 0.9, rot * 1.6), opacity: 0 },
      ],
      { duration: 1120, fill: 'none' }
    );
    cycle.onfinish = () => el.remove();
  }
  function pointerFrame(dt, now) {
    if (!pointerActive) return false;
    const k = 1 - Math.exp(-dt / (hoverMenu ? 73 : hoverControl ? 96 : 124));
    cx = mix(cx, tx, k);
    cy = mix(cy, ty, k);
    const size = Math.max(12, vw / 90) * (hoverMenu ? 1.125 : hoverControl ? 1.04 : 0.41667);
    radius = mix(radius, size, 1 - Math.exp(-dt / (hoverControl ? 74 : 110)));
    cursor.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0)';
    cursor.style.setProperty('--cursorScale', radius / 24);
    if (cx < maskX + vw * 0.21 && cy < maskY + vh * 0.5) {
      masked.style.clipPath =
        'circle(' +
        radius.toFixed(2) +
        'px at ' +
        (cx - maskX).toFixed(2) +
        'px ' +
        (cy - maskY).toFixed(2) +
        'px)';
    } else masked.style.clipPath = 'circle(0% at 0 0)';

    const dx = (tx - px) * (1 - Math.exp(-dt / 68)),
      dy = (ty - py) * (1 - Math.exp(-dt / 68));
    px += dx;
    py += dy;
    if (onBanner && entered && position < vh * 0.72) {
      const spacing = Math.max(55, Math.max(vw, vh) * 0.063);
      travel += Math.hypot(dx, dy);
      if (travel > spacing && now - lastDrop >= 42) {
        throwPhoto(px, py + position, dx, dy);
        travel %= spacing;
        lastDrop = now;
      }
    } else travel = 0;
    return (
      Math.abs(tx - cx) + Math.abs(ty - cy) > 0.22 ||
      Math.abs(radius - size) > 0.025 ||
      Math.abs(dx) + Math.abs(dy) > 0.25
    );
  }

  // One frame drives the scroll, the pointer and the edge distortion.
  function update(now) {
    scheduled = false;
    const elapsed = now - lastFrame;
    const dt = elapsed > 240 ? 16.67 : clamp(elapsed, 1, 68);
    lastFrame = now;
    clock += dt;
    const old = position;
    if (mode === 'link') {
      const t = clamp((now - start) / duration);
      position = mix(from, target, t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
      scrollTo(0, position);
      dirty = true;
      if (t === 1) mode = '';
    } else if (smooth) {
      const delta = scrollY - position;
      if (Math.abs(delta) < 0.22) position = scrollY;
      else position += delta * (1 - Math.exp(-dt / 162));
    } else position = scrollY;
    const dist = position - old;
    if (dirty || dist) {
      if (smooth) flow.style.transform = 'translate3d(0,' + (-position).toFixed(3) + 'px,0)';
      paint(position);
      dirty = false;
    }
    if (settling) tint(dt);
    let moving = false;
    if (!reduce && !panel.open) {
      for (const r of ribbons) {
        if (r.base - position > vh + 100 || position - r.base > vw * 0.24 + 140 || !r.w) continue;
        const offset = (clock * 0.071 + Math.max(0, position + vh - r.base) * 0.165) % r.w;
        styleValue(r, 'transform', 'translate3d(' + (-offset).toFixed(3) + 'px,0,0)');
        moving = true;
      }
    }
    const bending = paintEdge(dt, dist),
      following = pointerFrame(dt, now),
      followingCard = followCard(dt);
    if (
      mode ||
      settling ||
      (smooth && Math.abs(position - scrollY) > 0.02) ||
      bending ||
      following ||
      followingCard ||
      moving
    )
      tick();
  }
  function pointerTarget(e) {
    hoverMenu = !panel.open && !!e.target.closest('header a');
    hoverControl = !!e.target.closest('a,button');
    cursor.classList.toggle(
      'soft',
      !!e.target.closest('dialog,.row,.film,.film-controls,.socials') ||
        (!hoverControl && !!e.target.closest('p,h2,h3'))
    );
    onBanner = !hoverControl && !!e.target.closest('.hero');
  }
  window.addEventListener(
    'pointerover',
    (e) => {
      if (!pointerActive) return;
      pointerTarget(e);
      tick();
    },
    { passive: true }
  );
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || !desktop.matches || reduce || compact.matches) return;
      tx = e.clientX;
      ty = e.clientY;
      if (!pointerActive) {
        cx = px = tx;
        cy = py = ty;
        root.classList.add('mouse');
        pointerActive = true;
      }
      pointerTarget(e);
      tick();
    },
    { passive: true }
  );
  const lemon = $('.poster-image');
  lemon.addEventListener('pointermove', (e) => {
    if (reduce || !desktop.matches) return;
    const box = lemon.getBoundingClientRect();
    lemon.style.setProperty('--panX', (0.5 - (e.clientX - box.left) / box.width) * 5 + '%');
    lemon.style.setProperty('--panY', (0.5 - (e.clientY - box.top) / box.height) * 5 + '%');
  });
  lemon.addEventListener('pointerleave', () => {
    lemon.style.removeProperty('--panX');
    lemon.style.removeProperty('--panY');
  });
  function stopCursor() {
    pointerActive = false;
    root.classList.remove('mouse');
    hidePeek();
  }
  root.addEventListener('pointerleave', stopCursor);
  window.addEventListener('blur', stopCursor);
  // Keep a dedicated lane at the edge of the list. A single eased position
  // is shared by all six images so a change of row never resets the motion.
  const archive = $('.archive');
  let frameX = 0,
    frameY = 0,
    frameAngle = 0,
    peekReady = false,
    prevCard = null;
  function hidePeek() {
    peekActive = false;
    peek.classList.remove('shown');
    archive.classList.remove('previewing');
  }
  function followCard(dt) {
    if (!peekActive) return false;
    const width = Math.min(vw * 0.17, vh * 0.36);
    const height = width * 1.21;
    const x = vw * 0.898 - width / 2 + (tx / vw - 0.6) * vw * 0.046;
    const y = clamp(ty - height * 0.5, 24, vh - height - 24);
    if (!peekReady) {
      frameX = x;
      frameY = y;
      peekReady = true;
    }
    const k = 1 - Math.exp(-dt / 116);
    const angle = clamp((x - frameX) * 0.06 + (y - frameY) * 0.033, -5, 5);
    frameX = mix(frameX, x, k);
    frameY = mix(frameY, y, k);
    frameAngle = mix(frameAngle, angle, 1 - Math.exp(-dt / 135));
    peek.style.transform =
      'translate3d(' +
      frameX.toFixed(2) +
      'px,' +
      frameY.toFixed(2) +
      'px,0) rotate(' +
      frameAngle.toFixed(2) +
      'deg)';
    return Math.abs(frameX - x) + Math.abs(frameY - y) > 0.14 || Math.abs(frameAngle) > 0.025;
  }
  peek.addEventListener('transitionend', (e) => {
    if (e.target === peek && !peekActive) peekReady = false;
  });
  $$('.row', archive).forEach((el) => {
    const image = $('img', el).cloneNode();
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    peek.append(image);
    el.addEventListener('pointerenter', (e) => {
      if (reduce || !desktop.matches || compact.matches || e.pointerType !== 'mouse' || panel.open) return;
      tx = e.clientX;
      ty = e.clientY;
      if (prevCard !== image) {
        prevCard?.classList.remove('front');
        image.loading = 'eager';
        image.classList.add('front');
        prevCard = image;
      }
      peekActive = true;
      peek.classList.add('shown');
      archive.classList.add('previewing');
      tick();
    });
    el.addEventListener('pointerleave', (e) => {
      if (!e.relatedTarget?.closest?.('.row')) hidePeek();
    });
  });
  archive.addEventListener('pointerleave', hidePeek);
  hero.addEventListener('click', (e) => {
    if (!reduce && entered && !desktop.matches && !e.target.closest('a,button'))
      throwPhoto(e.clientX, e.clientY + position);
  });
  // Native touch momentum + snap. Mouse and pen use capture only after a real drag,
  // so a tap or a short click still opens the selected piece.
  const strips = $$('[data-strip]').map((strip) => {
    const film = $('.film', strip);
    const bar = $('.track i', strip);
    let hand = null,
      step = 1,
      limit = 0,
      snaps = [],
      blockUntil = 0;
    function progress() {
      const x = film.scrollLeft;
      bar.style.transform = 'translate3d(' + (100 * x) / film.clientWidth + '%,0,0)';
    }
    function size() {
      step = film.children[1].offsetLeft - film.children[0].offsetLeft;
      limit = Math.max(0, film.scrollWidth - film.clientWidth);
      bar.style.width = (100 * film.clientWidth) / film.scrollWidth + '%';
      snaps = [...film.children].map((_, i) => i * step).filter((x) => x < limit - 2);
      snaps.push(limit);
      progress();
    }
    function go(to) {
      film.scrollTo({ left: to, behavior: reduce ? 'instant' : 'smooth' });
    }
    function next(x, dir) {
      return dir > 0
        ? snaps.find((p) => p > x + 2)
        : snaps
            .slice()
            .reverse()
            .find((p) => p < x - 2);
    }
    $$('[data-step]', strip).forEach(
      (btn) =>
        (btn.onclick = () => {
          const dir = Number(btn.dataset.step);
          go(next(film.scrollLeft, dir) ?? (dir > 0 ? 0 : limit));
        })
    );
    film.addEventListener('dragstart', (e) => e.preventDefault());
    film.addEventListener('pointerdown', (e) => {
      blockUntil = 0;
      if (!e.isPrimary || e.pointerType === 'touch' || e.button !== 0) return;
      hand = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        origin: film.scrollLeft,
        last: e.clientX,
        time: e.timeStamp,
        speed: 0,
        drag: false,
      };
    });
    film.addEventListener('pointermove', (e) => {
      if (!hand || hand.id !== e.pointerId) return;
      if (!e.buttons) {
        endDrag(e);
        return;
      }
      const dx = e.clientX - hand.x;
      if (!hand.drag) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - hand.y)) return;
        hand.drag = true;
        film.setPointerCapture(e.pointerId);
        film.classList.add('dragging');
      }
      const dt = Math.max(1, e.timeStamp - hand.time);
      hand.speed = mix(hand.speed, clamp((hand.last - e.clientX) / dt, -3, 3), 1 - Math.exp(-dt / 35));
      hand.last = e.clientX;
      hand.time = e.timeStamp;
      film.scrollLeft = clamp(hand.origin - dx, 0, limit);
    });
    function endDrag(e) {
      if (!hand || hand.id !== e.pointerId) return;
      const h = hand;
      hand = null;
      if (!h.drag) return;
      blockUntil = performance.now() + 380;
      const distance = film.scrollLeft - h.origin;
      const speed = e.timeStamp - h.time > 90 ? 0 : h.speed;
      const predicted = film.scrollLeft + clamp(speed * 155, -step * 0.8, step * 0.8);
      let stop = snaps.reduce((best, x) =>
        Math.abs(predicted - x) < Math.abs(predicted - best) ? x : best
      );
      if (Math.abs(stop - h.origin) < 3 && Math.abs(distance) > Math.min(44, step * 0.16)) {
        stop = next(h.origin, Math.sign(distance)) ?? stop;
      }
      if (film.hasPointerCapture(e.pointerId)) film.releasePointerCapture(e.pointerId);
      const startX = film.scrollLeft;
      film.classList.remove('dragging');
      film.scrollLeft = startX;
      go(stop);
    }
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
      film.addEventListener(name, endDrag);
    film.addEventListener('pointerleave', () => {
      if (!hand?.drag) hand = null;
    });
    film.addEventListener(
      'click',
      (e) => {
        if (performance.now() < blockUntil && e.detail) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      },
      true
    );
    film.addEventListener('scroll', progress, { passive: true });
    return size;
  });
  // For each collection: one printing colour, then one paper colour per frame.
  const editions = {
    lemons: '193D32 EFD963 F9E7A5 E4CF77 F2D882 F9DE90 F6C793 E4DA86',
    identity: '6B301E F5D4AA F1B998 F6D198 F1DF9A E7CFAD',
    'home-gallery': 'FFE3B9 733622 843F30 6A342D 58362C 733C32',
    priority: '51392D EBDCCB',
    icons: '512B1F DBC6B5 BDD5D2 DDAE85 C7BEC8',
    space: 'EBE3C7 364C4B 34424B',
    'favorite-time': 'FACCB1 244338 294E46',
    valentines: '7C1427 F3BDAD F3CFBD EFA0A3',
    'love-is-love': 'FFDED0 A22E38',
    anouki: '153D31 BCD5AB E8DC84 D8DE9C ACD1B4',
    moodo: '18335B F6DE71 F3AB87 F6CB6E EAE1B9',
    'social-media': '143752 9BCACE D4E2ED B2CBCD',
    'e-commerce': 'FFE7CE A91F27',
    redberry: 'FFE0B4 641120 891B2F 721525 491424 771827',
    seasonal: 'EDD7AE 23453A',
    concepts: '24483B E7D775 B8D4B6',
    photography: '003C52 A4D3D9 EBCBB0 AAC0E0 CEC0DA E8C7B8',
    posters: '133B44 F3C986 E9AB75 DEADC1 D7B19C B1D2C3 E2C8A8 E9AB80 DCAFBB BBCFB0 E1DA85',
  };
  const viewer = $('#view');
  const bodyCopy = $('.body', panel);
  const tools = $('.tools', panel),
    gallerySteps = $('.markers', tools);
  let mediaTicket = 0;
  const coverImage = (id) =>
    typeof id === 'string' ? 'media/p' + id[1] + '.jpg' : 'media/' + id + '.webp';
  function nextStudy() {
    const group = galleryData[openKey].group;
    let keys = caseKeys.filter((k) => galleryData[k].group === group);
    if (keys.length < 2) keys = caseKeys;
    return keys[(keys.indexOf(openKey) + 1) % keys.length];
  }
  function showImage(n, dir = n < page ? -1 : 1) {
    const { images } = galleryData[openKey];
    const total = images.length;
    page = (n + total) % total;
    const id = images[page];
    const colors = editions[openKey].split(' ');
    panel.style.setProperty('--print', '#' + colors[0]);
    panel.style.setProperty('--stock', '#' + colors[page + 1]);
    const prev = viewer.lastElementChild;
    const curr = document.createElement('div');
    curr.className = 'artwork';
    curr.dataset.special =
      id === 30 ? 'phone' : id === 2 || id === 23 ? 'social' : openKey === 'moodo' ? 'moodo' : '';
    const ticket = ++mediaTicket;
    let node;
    if (typeof id === 'string') {
      node = document.createElement('video');
      node.src = 'media/' + id + '.mp4';
      node.poster = coverImage(id);
      node.loop = true;
      node.controls = true;
      node.muted = true;
      node.playsInline = true;
      node.setAttribute('aria-label', mediaLabels[id]);
      node.autoplay = true;
    } else {
      node = new Image();
      node.src = coverImage(id);
      node.alt = mediaLabels[id];
      node.draggable = false;
    }
    curr.append(node);
    function mount() {
      if (ticket !== mediaTicket || !panel.open || closing) return;
      for (const old of [...viewer.children]) {
        if (old !== prev) old.remove();
      }
      if (prev) {
        prev.inert = true;
        prev.setAttribute('aria-hidden', 'true');
        prev.querySelector('video')?.pause();
        if (reduce) prev.remove();
        else {
          prev.getAnimations().forEach((a) => a.cancel());
          const out = prev.animate(
            [
              { opacity: 1, transform: 'none' },
              { opacity: 0, transform: 'translate3d(' + -7 * dir + '%,0,0) scale(.965)' },
            ],
            { duration: 455, easing: 'cubic-bezier(.35,0,.3,1)', fill: 'forwards' }
          );
          out.onfinish = () => prev.remove();
        }
      }
      viewer.append(curr);
      if (!reduce) {
        curr.animate(
          [
            { opacity: 0, transform: 'translate3d(' + dir * (prev ? 10 : 2) + '%,0,0) scale(.965)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 665, easing: 'cubic-bezier(.2,.72,.14,1)' }
        );
      }
    }
    if (prev && !reduce && node.tagName === 'IMG' && !node.complete)
      node
        .decode()
        .catch(() => {})
        .then(mount);
    else mount();
    tools.hidden = total < 2;
    const pad = (n) => String(n).padStart(2, '0');
    $('.counter', tools).textContent = pad(page + 1) + ' / ' + pad(total);
    if (gallerySteps.dataset.project !== openKey) {
      gallerySteps.dataset.project = openKey;
      gallerySteps.replaceChildren();
      images.forEach((media, i) => {
        const b = document.createElement('button');
        b.setAttribute('aria-label', 'View ' + (i + 1) + ' of ' + total + ' · ' + mediaLabels[media]);
        b.onclick = () => {
          if (i !== page) showImage(i);
        };
        gallerySteps.append(b);
      });
    }
    [...gallerySteps.children].forEach((button, i) => {
      if (i === page) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    if (total > 1) {
      const ahead = images[(page + 1) % total];
      const next = new Image();
      next.src = coverImage(ahead);
    }
  }

  // A new project replaces the current gallery entry so Back returns to the page.
  function openCase(id, index = 0, push = true) {
    if (!Object.hasOwn(galleryData, id)) return;
    cancelMotion();
    setMenu(false);
    hidePeek();
    onBanner = false;
    hoverControl = false;
    hoverMenu = false;
    const study = galleryData[id];
    if (push) {
      const fn = panel.open ? 'replaceState' : 'pushState';
      history[fn]({ gallery: !panel.open || !!history.state?.gallery }, '', '#view/' + id);
    }
    if (!panel.open) {
      returnFocus = document.activeElement;
      panel.append(cursor);
      panel.showModal();
      mediaState();
      tick();
    }
    openKey = id;
    const after = galleryData[nextStudy()];
    $('.more img', panel).src = coverImage(after.images[0]);
    $('.more strong', panel).textContent = after.title;
    if (!reduce) {
      $('.info', panel).animate(
        [
          { opacity: 0, transform: 'translateY(22px)' },
          { opacity: 1, transform: 'translateY(0)' },
        ],
        { duration: 635, easing: 'cubic-bezier(.22,.8,.18,1)' }
      );
    }
    $('#group').textContent = study.group;
    $('#case-name').textContent = study.title;
    bodyCopy.replaceChildren();
    for (const t of [study.copy, study.extra]) {
      if (!t) continue;
      for (const line of t.split(/\n\s*\n/)) {
        const p = document.createElement('p');
        p.textContent = line;
        bodyCopy.append(p);
      }
    }
    if (study.url) {
      const a = document.createElement('a');
      a.href = study.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = 'Full Instagram Content';
      a.className = 'social flip';
      bodyCopy.append(a);
      flip(a);
    }
    showImage(Math.max(0, index));
    panel.scrollTop = 0;
    $('.close').focus({ preventScroll: true });
  }
  function closeCase() {
    if (!panel.open || closing) return;
    mediaTicket++;
    closing = true;
    panel.classList.add('closing');
    function finish() {
      viewer.replaceChildren();
      panel.close();
      cursor.classList.remove('soft');
      document.body.append(cursor);
      panel.classList.remove('closing');
      openKey = '';
      closing = false;
      mediaState();
      returnFocus?.focus({ preventScroll: true });
      measure();
    }
    if (reduce) finish();
    else setTimeout(finish, 360);
  }
  function exitCase() {
    if (history.state?.gallery) history.back();
    else {
      history.replaceState(null, '', location.pathname + location.search);
      closeCase();
    }
  }
  $$('[data-open]').forEach(
    (btn) =>
      (btn.onclick = () => {
        const { open, item } = btn.dataset;
        const index = galleryData[open].images.findIndex((n) => String(n) === item);
        openCase(open, index);
      })
  );
  $('.next').onclick = () => showImage(page + 1);
  $('.prev').onclick = () => showImage(page - 1);
  $('.close').onclick = exitCase;
  $('.more').onclick = () => openCase(nextStudy());
  panel.addEventListener('cancel', (e) => {
    e.preventDefault();
    exitCase();
  });
  // The detail viewer accepts either mouse or touch. Native video controls take priority.
  let gesture = null;
  viewer.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || tools.hidden || e.target.tagName === 'VIDEO') return;
    gesture = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp };
    viewer.setPointerCapture(e.pointerId);
  });
  viewer.addEventListener('pointermove', (e) => {
    if (!gesture || e.pointerId !== gesture.id) return;
    const x = e.clientX - gesture.x;
    if (Math.abs(x) < 6) return;
    viewer.classList.add('dragging');
    if (!reduce) viewer.style.translate = clamp(x * 0.42, -130, 130) + 'px 0';
  });
  function releaseFrame(e) {
    if (!gesture || e.pointerId !== gesture.id) return;
    const dx = e.clientX - gesture.x,
      dy = e.clientY - gesture.y;
    const flick = Math.abs(dx) / Math.max(1, e.timeStamp - gesture.time) > 0.45;
    gesture = null;
    viewer.classList.remove('dragging');
    viewer.style.translate = '';
    if (e.type === 'pointerup' && Math.abs(dx) > (flick ? 19 : 42) && Math.abs(dx) > Math.abs(dy) * 1.16)
      showImage(page + (dx < 0 ? 1 : -1));
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((name) =>
    viewer.addEventListener(name, releaseFrame)
  );
  window.addEventListener('keydown', (e) => {
    if (panel.open) {
      if (e.target.nodeName === 'VIDEO') return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        showImage(page + (e.key === 'ArrowLeft' ? -1 : 1));
      }
      return;
    }
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenu(false);
      menu.focus();
    }
    if (['ArrowDown', 'ArrowUp', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(e.key)) cancelMotion();
  });

  // Handle direct links and browser history with the same route logic.
  function route(initial) {
    const id = location.hash.slice(1);
    if (id.startsWith('view/')) {
      openCase(id.slice(5), 0, false);
      return;
    }
    if (panel.open) {
      closeCase();
      return;
    }
    moveTo(id || 'home', initial);
  }
  history.scrollRestoration = 'manual';
  window.addEventListener('popstate', () => route(false));
  function layout() {
    measure();
    strips.forEach((fn) => fn());
  }
  masked.style.clipPath = 'circle(0% at 0 0)';
  document.body.append(masked);
  window.addEventListener('resize', layout);
  desktop.addEventListener('change', () => {
    stopCursor();
    layout();
  });
  new ResizeObserver(layout).observe(flow);
  layout();
  if (location.hash) route(true);
  function begin() {
    entered = true;
    root.classList.add('entered');
    if (!reduce) warmTrail();
    layout();
    if (location.hash && !panel.open && scrollY < 5) route(true);
  }
  if (reduce || location.hash) begin();
  else {
    const delay = (ms) => new Promise((done) => setTimeout(done, ms));
    Promise.race([Promise.all([document.fonts.ready, delay(1750)]), delay(2650)]).then(begin);
  }
  document.fonts.ready.then(() => {
    layout();
    if (location.hash && !panel.open && !mode && performance.now() < 2400) route(true);
  });
}
