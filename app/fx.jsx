'use client';
/* Dars play — jonli effektlar (reactbits.dev / shaders.com / uiverse.io g‘oyalari asosida o‘zimiz yozdik).
   - ShaderBackdrop: WebGL «ipak-aurora» fon, milliy palitrada (lojuvard, firuza, oltin). Ekrandan chiqsa to‘xtaydi.
   - ClickSparks: bosilgan joyda oltin uchqunlar (butun sayt bo‘ylab, yengil).
   - ShinyText: matn ustidan yaltiroq nur o‘tadi.
   «Harakatni kamaytirish» yoqilgan bo‘lsa — hammasi tinch holatda. */
import { useEffect, useRef } from 'react';

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 c1;uniform vec3 c2;uniform vec3 c3;uniform vec3 bg;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=uv*vec2(r.x/r.y,1.)*1.6;float tt=t*.06;
 vec2 q=vec2(fbm(p+tt),fbm(p+vec2(5.2,1.3)-tt));
 float f=fbm(p+2.2*q+vec2(tt*1.7,-tt));
 float silk=.5+.5*sin(6.*(p.x+p.y*.6)+f*6.+t*.25);
 vec3 col=mix(bg,c1,smoothstep(.2,.9,f));
 col=mix(col,c2,smoothstep(.55,1.,q.x)*.65);
 col+=c3*pow(silk,7.)*.35*smoothstep(.3,.9,f);
 col*=.92+.08*smoothstep(1.2,.2,length(uv-.5));
 gl_FragColor=vec4(col,1.);}`;

const hex3 = (h) => { const x = parseInt(h.replace('#', ''), 16); return [(x >> 16 & 255) / 255, (x >> 8 & 255) / 255, (x & 255) / 255]; };

export function ShaderBackdrop({ className = '', colors = ['#2A4C9A', '#2A9D8F', '#E8C673'], bg = '#14204A', speed = 1, quality = 0.5 }) {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) { cv.style.background = `linear-gradient(135deg, ${bg}, ${colors[0]})`; return undefined; }
    const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) { cv.style.background = bg; return undefined; }
    gl.useProgram(pr);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = (k) => gl.getUniformLocation(pr, k);
    gl.uniform3fv(U('c1'), hex3(colors[0])); gl.uniform3fv(U('c2'), hex3(colors[1])); gl.uniform3fv(U('c3'), hex3(colors[2])); gl.uniform3fv(U('bg'), hex3(bg));
    const uR = U('r'); const uT = U('t');
    let raf = 0; let vis = true; const t0 = performance.now() - Math.random() * 40000;
    const size = () => {
      const w = Math.max(1, Math.round(cv.clientWidth * quality)); const h2 = Math.max(1, Math.round(cv.clientHeight * quality));
      if (cv.width !== w || cv.height !== h2) { cv.width = w; cv.height = h2; gl.viewport(0, 0, w, h2); }
      gl.uniform2f(uR, w, h2);
    };
    const frame = (now) => {
      size();
      gl.uniform1f(uT, ((now - t0) / 1000) * speed);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (vis && !reduce && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const io = 'IntersectionObserver' in window ? new IntersectionObserver(([e]) => {
      vis = e.isIntersecting; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame);
    }) : null;
    io?.observe(cv);
    const onVis = () => { cancelAnimationFrame(raf); if (!document.hidden) raf = requestAnimationFrame(frame); };
    document.addEventListener('visibilitychange', onVis);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); io?.disconnect(); document.removeEventListener('visibilitychange', onVis); const ext = gl.getExtension('WEBGL_lose_context'); ext?.loseContext(); };
  }, [colors.join(','), bg, speed, quality]); // eslint-disable-line react-hooks/exhaustive-deps
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none block h-full w-full ${className}`} />;
}

/** Butun sayt bo‘ylab: tugma yoki karta bosilganda oltin uchqunlar. */
export function ClickSparks() {
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const cv = document.createElement('canvas');
    cv.setAttribute('aria-hidden', 'true');
    Object.assign(cv.style, { position: 'fixed', inset: '0', width: '100vw', height: '100vh', pointerEvents: 'none', zIndex: '95' });
    document.body.appendChild(cv);
    const ctx = cv.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const fit = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    fit();
    let parts = []; let raf = 0;
    const COLS = ['#E8C673', '#DCAE4A', '#7FCFC4', '#FFFFFF'];
    const tick = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const now = performance.now();
      parts = parts.filter((p) => now - p.t0 < 520);
      parts.forEach((p) => {
        const k = (now - p.t0) / 520; const e = 1 - Math.pow(1 - k, 3);
        const d1 = 8 + e * 26; const d0 = 8 + Math.max(0, e - 0.35) * 26;
        ctx.strokeStyle = p.c; ctx.globalAlpha = 1 - k; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(p.x + Math.cos(p.a) * d0, p.y + Math.sin(p.a) * d0);
        ctx.lineTo(p.x + Math.cos(p.a) * d1, p.y + Math.sin(p.a) * d1);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      raf = parts.length ? requestAnimationFrame(tick) : 0;
    };
    const onDown = (e) => {
      const el = e.target?.closest?.('button, a, [role="button"], [role="tab"]');
      if (!el || el.disabled || el.closest('[data-nospark]')) return;
      const t0 = performance.now();
      for (let i = 0; i < 9; i++) parts.push({ x: e.clientX, y: e.clientY, a: (i / 9) * Math.PI * 2 + Math.random() * 0.3, c: COLS[i % COLS.length], t0 });
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('resize', fit);
    return () => { window.removeEventListener('pointerdown', onDown); window.removeEventListener('resize', fit); cancelAnimationFrame(raf); cv.remove(); };
  }, []);
  return null;
}

export function ShinyText({ children, className = '' }) {
  return <span className={`dp-shiny ${className}`}>{children}</span>;
}

/** Butun sayt: kartalar sichqonchaga qarab 3D egiladi, ustidan yorug‘lik o‘tadi.
    Juda katta bloklar, o‘yin maydoni va `data-notilt` ichidagilar egilmaydi. */
export function Tilt3D() {
  useEffect(() => {
    if (!window.matchMedia?.('(pointer: fine)').matches) return undefined;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    const SEL = '.dp-sticker, .dp-arch, [data-tilt]';
    let cur = null; let glare = null; let raf = 0; let last = null;
    const reset = (el) => {
      el.style.transform = ''; el.classList.remove('dp-tilting');
      setTimeout(() => { if (el !== cur) el.style.transition = ''; }, 200);
      if (glare) { glare.remove(); glare = null; }
    };
    const pick = (t) => {
      const el = t?.closest?.(SEL);
      if (!el || el.closest('[data-notilt], [data-cursor="game"]')) return null;
      if (el.closest('[role="dialog"]') && !el.hasAttribute('data-tilt')) return null;
      const r = el.getBoundingClientRect();
      if (r.width > 780 || r.height > 640) return null;
      return el;
    };
    const apply = () => {
      raf = 0;
      const e = last; if (!e) return;
      const el = pick(e.target);
      if (el !== cur) {
        if (cur) reset(cur);
        cur = el;
        if (el) {
          el.style.transition = 'transform .16s ease-out, box-shadow .2s ease';
          el.classList.add('dp-tilting');
          if (getComputedStyle(el).position !== 'static') {
            glare = document.createElement('span'); glare.className = 'dp-glare'; glare.setAttribute('aria-hidden', 'true');
            el.prepend(glare);
          }
        }
      }
      if (!cur) return;
      const r = cur.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      const amp = Math.max(2.5, Math.min(10, 2600 / Math.max(r.width, r.height)));
      const lift = cur.matches('button, a, .dp-sticker-hover, [data-tilt]') ? -5 : -2;
      cur.style.transform = `perspective(1000px) rotateX(${((0.5 - y) * amp).toFixed(2)}deg) rotateY(${((x - 0.5) * amp).toFixed(2)}deg) translateY(${lift}px)`;
      cur.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      cur.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    };
    const onMove = (e) => { last = e; if (!raf) raf = requestAnimationFrame(apply); };
    const onOut = (e) => { if (!e.relatedTarget && cur) { reset(cur); cur = null; } };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerout', onOut);
    return () => { window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerout', onOut); cancelAnimationFrame(raf); if (cur) reset(cur); };
  }, []);
  return null;
}

/* ---------- Interaktiv 3D sahna (three.js): oltin girih yulduzi, kitoblar, koshinlar ----------
   Sudrab aylantiriladi, bosilgan buyum sakraydi, sichqonchaga qarab yengil og‘adi.
   three.js faqat shu sahna ochilganda yuklanadi (alohida bo‘lak). */
export function Hero3D({ className = '', variant = 'home' }) {
  const ref = useRef(null);
  useEffect(() => {
    let dead = false; let stop = () => {};
    const host = ref.current;
    if (!host) return undefined;
    (async () => {
      let THREE; let RoomEnvironment = null;
      try {
        THREE = await import('three');
        try { ({ RoomEnvironment } = await import('three/examples/jsm/environments/RoomEnvironment.js')); } catch { /* yorug‘liksiz ham ishlaydi */ }
      } catch { return; }
      if (dead) return;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch { return; }
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const cv = renderer.domElement;
      Object.assign(cv.style, { width: '100%', height: '100%', display: 'block' });
      host.appendChild(cv);
      const scene = new THREE.Scene();
      let envTex = null;
      if (RoomEnvironment) {
        try { const pm = new THREE.PMREMGenerator(renderer); envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture; scene.environment = envTex; pm.dispose(); } catch { /* */ }
      }
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 10);
      scene.add(new THREE.HemisphereLight(0xfff4dc, 0x1b2440, 1.3));
      const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(4, 5, 7); scene.add(key);
      const tq = new THREE.PointLight(0x7fcfc4, 30, 30); tq.position.set(-5, -2, 4); scene.add(tq);
      const gd = new THREE.PointLight(0xffd88a, 24, 30); gd.position.set(4, -3, 3); scene.add(gd);

      const disposables = [];
      const keep = (x) => { disposables.push(x); return x; };
      const starShape = (R, k = 0.78) => {
        const sh = new THREE.Shape();
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2 + Math.PI / 16;
          const rr = i % 2 ? R * k : R;
          const x = Math.cos(a) * rr; const y = Math.sin(a) * rr;
          if (i) sh.lineTo(x, y); else sh.moveTo(x, y);
        }
        sh.closePath();
        return sh;
      };
      const extr = (shape, depth) => { const g = keep(new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.06, bevelSegments: 3, curveSegments: 4 })); g.center(); return g; };
      const M = (color, metal = 0.2, rough = 0.45, emi = 0x000000) => keep(new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough, emissive: emi, emissiveIntensity: 0.25 }));
      const pal = variant === 'rating'
        ? { star: 0xe8c673, inner: 0x775c9e, gem: 0x7fcfc4 }
        : { star: 0xdcae4a, inner: 0x2a4c9a, gem: 0x2a9d8f };

      const root = new THREE.Group(); scene.add(root);
      const center = new THREE.Group(); scene.add(center);
      const big = new THREE.Mesh(extr(starShape(1.55), 0.32), M(pal.star, 0.9, 0.22, 0x2a1c05)); center.add(big);
      const inner = new THREE.Mesh(extr(starShape(0.98, 0.72), 0.3), M(pal.inner, 0.35, 0.35)); inner.position.z = 0.24; inner.rotation.z = Math.PI / 8; center.add(inner);
      const gem = new THREE.Mesh(keep(new THREE.OctahedronGeometry(0.42, 0)), M(pal.gem, 0.3, 0.12, 0x0b3a35)); gem.position.z = 0.62; center.add(gem);
      const ring = new THREE.Mesh(keep(new THREE.TorusGeometry(2.9, 0.03, 8, 120)), M(0xe8c673, 0.9, 0.3)); ring.rotation.x = Math.PI / 2; ring.scale.set(1, 0.6, 1); root.add(ring);

      // Atrofda aylanadigan buyumlar
      const bookColors = [0xc4503f, 0x2a9d8f, 0x3d60b0, 0x775c9e];
      const pageMat = M(0xfbf7ef, 0, 0.8);
      const tileMats = [M(0x2a9d8f, 0.3, 0.3), M(0x2a4c9a, 0.3, 0.3), M(0xe8c673, 0.6, 0.3)];
      const hexGeo = keep(new THREE.CylinderGeometry(0.34, 0.34, 0.12, 6));
      const coverGeo = keep(new THREE.BoxGeometry(0.62, 0.82, 0.16));
      const pagesGeo = keep(new THREE.BoxGeometry(0.56, 0.78, 0.12));
      const miniStar = extr(starShape(0.3), 0.08);
      const pearlGeo = keep(new THREE.SphereGeometry(0.17, 20, 14));
      const orbit = [];
      const N = 10;
      for (let i = 0; i < N; i++) {
        const g = new THREE.Group();
        const type = i % 4;
        if (type === 0) {
          const cover = new THREE.Mesh(coverGeo, M(bookColors[(i / 4) % bookColors.length | 0], 0.1, 0.55));
          const pages = new THREE.Mesh(pagesGeo, pageMat); pages.position.x = 0.04;
          g.add(cover, pages);
        } else if (type === 1) {
          const t = new THREE.Mesh(hexGeo, tileMats[i % 3]); t.rotation.x = Math.PI / 2; g.add(t);
        } else if (type === 2) {
          g.add(new THREE.Mesh(miniStar, M(0xe8c673, 0.85, 0.25, 0x3a2a08)));
        } else {
          g.add(new THREE.Mesh(pearlGeo, M(0xffffff, 0.2, 0.15)));
        }
        const o = { g, a: (i / N) * Math.PI * 2, r: 2.75 + (i % 3) * 0.38, y: ((i * 37) % 7) / 7 - 0.5, sp: 0.12 + (i % 4) * 0.035, ph: i * 1.7, pop: 0, spin: new THREE.Vector3(0.4 + (i % 3) * 0.2, 0.6, 0.2) };
        g.userData.o = o;
        root.add(g); orbit.push(o);
      }

      // Holat va boshqaruv
      let rx = -0.12; let ry = 0; let vx = 0; let vy = 0.0035; let mx = 0; let my = 0;
      let drag = null; let moved = 0; let burst = 0;
      const ray = new THREE.Raycaster(); const v2 = new THREE.Vector2();
      const toNdc = (e) => { const r = cv.getBoundingClientRect(); v2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1); };
      const onDown = (e) => { drag = { x: e.clientX, y: e.clientY }; moved = 0; host.style.cursor = 'grabbing'; try { cv.setPointerCapture(e.pointerId); } catch { /* */ } };
      const onMove = (e) => {
        const r = cv.getBoundingClientRect();
        mx = ((e.clientX - r.left) / r.width) * 2 - 1; my = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (!drag) return;
        const dx = e.clientX - drag.x; const dy = e.clientY - drag.y;
        moved += Math.abs(dx) + Math.abs(dy);
        vy = dx * 0.0016; vx = dy * 0.0012;
        ry += dx * 0.008; rx = Math.max(-0.9, Math.min(0.9, rx + dy * 0.006));
        drag = { x: e.clientX, y: e.clientY };
        if (reduce) draw();
      };
      const onUp = (e) => {
        host.style.cursor = 'grab';
        if (drag && moved < 6) {
          toNdc(e); ray.setFromCamera(v2, camera);
          const hit = ray.intersectObjects(root.children, true)[0];
          let n = hit?.object; while (n && !n.userData.o && n !== root) n = n.parent;
          if (n?.userData.o) n.userData.o.pop = 1; else burst = 1;
        }
        drag = null;
      };
      cv.addEventListener('pointerdown', onDown);
      cv.addEventListener('pointermove', onMove);
      cv.addEventListener('pointerup', onUp);
      cv.addEventListener('pointercancel', () => { drag = null; });
      cv.addEventListener('pointerleave', () => { mx = 0; my = 0; });

      const fit = () => {
        const w = Math.max(1, host.clientWidth); const h = Math.max(1, host.clientHeight);
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = w / h < 0.9 ? 13 : 10;
        camera.updateProjectionMatrix();
      };
      fit();
      const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
      ro?.observe(host);

      let raf = 0; let vis = true; let t0 = performance.now(); let tt = 0;
      const draw = () => { renderer.render(scene, camera); };
      const frame = (now) => {
        const dt = Math.min(0.05, (now - t0) / 1000); t0 = now; tt += dt;
        if (!drag) { ry += vy; rx += vx; vy += (0.0035 - vy) * 0.03; vx *= 0.92; rx += (-0.12 - rx) * 0.02; }
        root.rotation.y = ry + mx * 0.18;
        root.rotation.x = rx + my * 0.12;
        center.rotation.y = Math.sin(ry) * 0.55 + mx * 0.35;
        center.rotation.x = rx * 0.5 + my * 0.25;
        center.rotation.z += dt * 0.25 + burst * 0.25;
        inner.rotation.z -= dt * 0.5;
        gem.rotation.y += dt * 1.4; gem.rotation.x += dt * 0.6;
        const s = 1 + burst * 0.18; center.scale.setScalar(s); burst *= 0.92;
        big.rotation.z = 0; 
        orbit.forEach((o) => {
          o.a += dt * o.sp;
          o.g.position.set(Math.cos(o.a) * o.r, o.y * 1.4 + Math.sin(tt * 1.3 + o.ph) * 0.22, Math.sin(o.a) * o.r);
          o.g.rotation.x += dt * o.spin.x * (1 + o.pop * 8); o.g.rotation.y += dt * o.spin.y * (1 + o.pop * 8);
          o.g.scale.setScalar(1 + o.pop * 0.6); o.g.position.y += o.pop * 0.8; o.pop *= 0.93;
        });
        draw();
        if (vis && !document.hidden) raf = requestAnimationFrame(frame);
      };
      const start = () => { cancelAnimationFrame(raf); t0 = performance.now(); if (reduce) draw(); else raf = requestAnimationFrame(frame); };
      const io = 'IntersectionObserver' in window ? new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis) start(); }) : null;
      io?.observe(host);
      const onVis = () => { if (!document.hidden) start(); };
      document.addEventListener('visibilitychange', onVis);
      start();
      stop = () => {
        cancelAnimationFrame(raf); io?.disconnect(); ro?.disconnect();
        document.removeEventListener('visibilitychange', onVis);
        disposables.forEach((d) => d.dispose?.()); envTex?.dispose?.();
        renderer.dispose(); cv.remove();
      };
      if (dead) stop();
    })();
    return () => { dead = true; stop(); };
  }, [variant]);
  return <div ref={ref} className={`select-none ${className}`} style={{ cursor: 'grab', touchAction: 'pan-y' }} aria-label="Interaktiv 3D bezak" role="img" />;
}
