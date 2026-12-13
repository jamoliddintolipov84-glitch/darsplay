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
