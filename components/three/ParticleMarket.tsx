"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { BufferAttribute, BufferGeometry, PerspectiveCamera, Points, ShaderMaterial, Vector2 } from "three";
import { opening } from "@/lib/opening";
import { clamp, ease, mix } from "@/lib/store";

/**
 * One cloud of square particles, like loose spreadsheet cells.
 * Home: they assemble into a candlestick chart. Further down they settle into a quiet
 * volatility surface behind the content, which lifts again at Contact.
 */
const CANDLES = 30;
const MID = [2, 2.6, 2.2, 3, 3.8, 3.3, 2.7, 3.4, 4.3, 5, 4.6, 4, 4.7, 5.6, 6.3, 5.8, 5.1, 5.5, 6.5, 7.4, 8.1, 7.6, 7, 7.9, 8.9, 9.6, 9.1, 10, 10.9, 11.6];

function build(count: number) {
  const chart = new Float32Array(count * 3);
  const cloud = new Float32Array(count * 3);
  const surface = new Float32Array(count * 2);
  const look = new Float32Array(count * 4); // order, kind (-1 down, 1 up, 0 neutral), live candle, random
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const cols = Math.round(Math.sqrt(count * 2));
  const rows = Math.ceil(count / cols);

  for (let i = 0; i < count; i++) {
    const pick = rnd();
    let x = 0, y = 0, z = 0, kind = 0, live = 0;
    const c = Math.floor(rnd() * CANDLES);
    const cx = (c - (CANDLES - 1) / 2) * 0.64;
    const mid = MID[c] * 0.58 - 3.9;
    const before = c ? MID[c - 1] * 0.58 - 3.9 : mid - 0.4;
    const half = Math.max(0.2, Math.abs(mid - before) * 0.95);
    if (pick < 0.66) {
      // Candle bodies: points on the faces of a box
      kind = mid >= before ? 1 : -1;
      live = c === CANDLES - 1 ? 1 : 0;
      const face = rnd();
      const u = rnd() - 0.5, v = rnd() - 0.5;
      const w = 0.42, d = 0.42;
      if (face < 0.4) { x = u * w; y = v * 2 * half; z = d / 2; }
      else if (face < 0.75) { x = (rnd() < 0.5 ? -0.5 : 0.5) * w; y = v * 2 * half; z = u * d; }
      else { x = u * w; y = (rnd() < 0.8 ? 1 : -1) * half; z = v * d; }
      x += cx; y += mid;
    } else if (pick < 0.74) {
      kind = mid >= before ? 1 : -1;
      live = c === CANDLES - 1 ? 1 : 0;
      x = cx + (rnd() - 0.5) * 0.03; y = mid + (rnd() - 0.5) * (2 * half + 1.1 + (c % 4) * 0.3); z = (rnd() - 0.5) * 0.03;
    } else if (pick < 0.83) {
      // Moving average
      const t = rnd() * (CANDLES - 1);
      const a = Math.floor(t);
      const avg = (k: number) => { let s = 0; for (let j = 0; j < 5; j++) s += MID[Math.max(0, k - j)]; return s / 5; };
      x = (t - (CANDLES - 1) / 2) * 0.64; y = mix(avg(a), avg(Math.min(CANDLES - 1, a + 1)), t - a) * 0.58 - 4.15; z = 0.9 + (rnd() - 0.5) * 0.05;
    } else {
      // Floor grid, drawn as cells
      const along = rnd() < 0.5;
      x = along ? (rnd() - 0.5) * 24 : (Math.floor(rnd() * 25) - 12);
      z = along ? Math.floor(rnd() * 11) - 6 : rnd() * 11 - 6;
      y = -4.5;
    }
    chart.set([x, y, z], i * 3);
    cloud.set([(rnd() - 0.5) * 30, (rnd() - 0.5) * 15, (rnd() - 0.5) * 14 - 2], i * 3);
    surface.set([(i % cols) / (cols - 1), Math.floor(i / cols) / (rows - 1)], i * 2);
    look.set([clamp(x / 20 + 0.5), kind, live, rnd()], i * 4);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new BufferAttribute(chart, 3));
  g.setAttribute("aCloud", new BufferAttribute(cloud, 3));
  g.setAttribute("aSurface", new BufferAttribute(surface, 2));
  g.setAttribute("aLook", new BufferAttribute(look, 4));
  return g;
}

const makeMaterial = () =>
  new ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 }, uForm: { value: 0 }, uSettle: { value: 0 }, uRush: { value: 0 }, uLift: { value: 0 }, uAlpha: { value: 1 }, uSize: { value: 1 }, uAspect: { value: 1 },
      uPointer: { value: new Vector2(9, 9) }, uClick: { value: new Vector2(9, 9) }, uClickAge: { value: 9 },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aCloud; attribute vec2 aSurface; attribute vec4 aLook;
      uniform float uTime, uForm, uSettle, uRush, uLift, uSize, uAspect, uClickAge; uniform vec2 uPointer, uClick;
      varying vec3 vColor; varying float vFade;
      float ease(float t) { t = clamp(t, 0.0, 1.0); return t * t * (3.0 - 2.0 * t); }
      void main() {
        float order = aLook.x, kind = aLook.y, live = aLook.z, r = aLook.w;
        vec3 cloud = aCloud + 0.5 * vec3(sin(uTime * 0.3 + r * 40.0), cos(uTime * 0.25 + r * 70.0), sin(uTime * 0.2 + r * 20.0));

        vec3 chart = position;
        chart.y += live * (0.34 * sin(uTime * 1.7) + 0.16 * sin(uTime * 4.1));
        chart += 0.012 * vec3(sin(uTime * 2.0 + r * 90.0), cos(uTime * 2.3 + r * 50.0), 0.0);

        // Volatility surface: a smile across strikes that flattens with time to expiry
        vec2 g = aSurface - 0.5;
        float smile = 9.0 * g.x * g.x * (1.25 - aSurface.y);
        float wave = 0.38 * sin(g.x * 13.0 + uTime * 0.5) + 0.3 * sin(g.y * 11.0 - uTime * 0.42 + g.x * 6.0);
        vec3 surface = vec3(g.x * 36.0, -5.6 + smile + wave * (1.0 + uRush * 2.2) + uRush * (r - 0.2) * 2.4 + uLift * (0.3 + 0.9 * sin(g.x * 7.0 + 0.8)), g.y * 20.0 - 4.0);

        float form = ease(uForm * 1.9 - order * 0.75 - r * 0.15);
        float settle = ease(uSettle * 1.5 - r * 0.5);
        vec3 p = mix(mix(cloud, chart, form), surface, settle);
        p.y += sin(settle * 3.1416) * (r - 0.3) * 3.0;

        vec4 view = modelViewMatrix * vec4(p, 1.0);
        vec4 clip = projectionMatrix * view;

        // The pointer pushes cells aside and a click sends a ring through them
        vec2 stretch = vec2(uAspect, 1.0);
        vec2 d = (clip.xy / clip.w - uPointer) * stretch;
        float len = max(length(d), 1e-3);
        float push = 0.13 * exp(-len * len * 26.0) * (0.5 + r);
        vec2 dc = (clip.xy / clip.w - uClick) * stretch;
        float lc = max(length(dc), 1e-3);
        float ring = 0.16 * exp(-pow((lc - uClickAge * 1.5) * 7.0, 2.0)) * max(0.0, 1.0 - uClickAge * 0.6);
        clip.xy += (d / len * push + dc / lc * ring) / stretch * clip.w;
        gl_Position = clip;

        float size = mix(0.6, 1.25, r) * (abs(kind) > 0.5 ? 1.0 : 0.8);
        gl_PointSize = max(1.0, uSize * size * (17.0 / -view.z));

        vec3 up = vec3(0.208, 0.722, 0.467), down = vec3(0.941, 0.396, 0.31), quiet = vec3(0.36, 0.48, 0.43);
        vec3 tint = kind > 0.5 ? up : kind < -0.5 ? down : quiet;
        if (kind == 0.0 && position.z > 0.8 && position.z < 1.0 && position.y > -4.4) tint = vec3(0.91, 0.93, 0.91);
        vec3 high = mix(quiet, up, smoothstep(-5.0, -2.6, p.y));
        vColor = mix(tint, high, settle) * mix(0.72, 1.15, r) * (1.0 + 4.0 * ring + 2.5 * push);
        vFade = smoothstep(34.0, 15.0, -view.z) * mix(0.55, 1.0, form);
      }`,
    fragmentShader: /* glsl */ `
      uniform float uAlpha; varying vec3 vColor; varying float vFade;
      void main() { gl_FragColor = vec4(vColor, uAlpha * vFade); }`,
  });

function Market({ calm }: { calm: boolean }) {
  const { size, camera, gl, invalidate } = useThree();
  const points = useRef<Points>(null);
  const geometry = useMemo(() => build(size.width < 800 ? 9000 : 19000), []); // eslint-disable-line react-hooks/exhaustive-deps
  const material = useMemo(makeMaterial, []);
  const s = useRef({ form: calm ? 1 : 0, settle: 0, lift: 0, px: 0, py: 0, sway: 0, frames: 0, rush: 0, lastY: 0 });

  useEffect(() => {
    const u = material.uniforms;
    const toScreen = (e: PointerEvent) => [(e.clientX / innerWidth) * 2 - 1, 1 - (e.clientY / innerHeight) * 2] as const;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || calm) return;
      [s.current.px, s.current.py] = toScreen(e);
    };
    const click = (e: PointerEvent) => {
      if (calm) return;
      u.uClick.value.set(...toScreen(e));
      u.uClickAge.value = 0;
    };
    const redraw = () => { if (calm) invalidate(); };
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", click, { passive: true });
    addEventListener("scroll", redraw, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", click);
      removeEventListener("scroll", redraw);
      geometry.dispose();
      material.dispose();
    };
  }, [calm, geometry, material, invalidate]);

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.05);
    const u = material.uniforms;
    const c = s.current;
    const vh = innerHeight;
    const follow = calm ? 1 : 1 - Math.exp(-dt * 5);
    const settle = clamp((scrollY / vh - 0.12) / 0.75);
    const lift = ease(1 - (document.documentElement.scrollHeight - scrollY - vh) / (vh * 0.7));
    c.settle += (settle - c.settle) * follow;
    c.lift += (lift - c.lift) * follow;
    // Draw a few frames first, then wait for the opening animation's cue to assemble
    if (c.frames++ > 3) opening.ready = true;
    if (opening.revealed) c.form = Math.min(1, c.form + dt / 2.1);
    c.sway += (c.px - c.sway) * (1 - Math.exp(-dt * 2.5));

    if (!calm) u.uTime.value += dt;
    u.uForm.value = c.form;
    u.uSettle.value = c.settle;
    u.uLift.value = c.lift;
    // Fast scrolling throws the surface about, and it calms down when you stop to read
    const speed = calm ? 0 : clamp(Math.abs(scrollY - c.lastY) / vh / Math.max(dt, 0.008) / 3);
    c.lastY = scrollY;
    c.rush += (speed - c.rush) * (1 - Math.exp(-dt * (speed > c.rush ? 7 : 2)));
    u.uRush.value = c.rush;
    u.uAlpha.value = mix(mix(1, 0.34 + c.rush * 0.4, c.settle), 0.62, c.lift);
    u.uAspect.value = size.width / size.height;
    u.uSize.value = gl.getPixelRatio() * (size.height / 860) * 3;
    const ptr = u.uPointer.value as Vector2;
    if (c.px || c.py) ptr.set(ptr.x > 5 ? c.px : mix(ptr.x, c.px, 1 - Math.exp(-dt * 14)), ptr.y > 5 ? c.py : mix(ptr.y, c.py, 1 - Math.exp(-dt * 14)));
    u.uClickAge.value += dt;

    const cam = camera as PerspectiveCamera;
    const narrow = size.width < 800;
    const rise = mix(1.1, 3.2, c.settle);
    cam.position.set(c.sway * 1.1, rise, narrow ? 21 : 17.5);
    cam.lookAt(0, mix(narrow ? (size.height < 760 ? 5 : 3.1) : 0.15, -0.4, c.settle), 0);
    const group = points.current!;
    group.rotation.y = mix(narrow ? -0.3 : -0.42, 0, c.settle) + c.sway * 0.05;
    group.scale.setScalar(mix(narrow ? 1 : 0.86, 1, c.settle));
    group.position.x = mix(narrow ? -4.6 : Math.max(2.6, 3.3 * cam.aspect - 0.9), 0, c.settle);
  });

  return <points ref={points} geometry={geometry} material={material} frustumCulled={false} />;
}

export default function ParticleMarket({ calm }: { calm: boolean }) {
  return (
    <Canvas flat linear frameloop={calm ? "demand" : "always"} dpr={[1, 1.5]} camera={{ fov: 32, near: 1, far: 60 }} gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }} fallback={null}>
      <Market calm={calm} />
    </Canvas>
  );
}
