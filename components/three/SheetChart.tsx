"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Color, InstancedMesh, Mesh, MeshStandardMaterial, Object3D, PerspectiveCamera, Vector3 } from "three";
import { ratios } from "@/content/profile";
import { mix } from "@/lib/store";

const COLS = 13;
const ROWS = 9;
const BARS = [-3.6, 0, 3.6];
const TALL = 4.4;
const dummy = new Object3D();
const spot = new Vector3();
const heightOf = (r: number, i: number) => ((ratios[r].values[i] ?? 0) / Math.max(...ratios[r].values.map((v) => v ?? 0))) * TALL;

/** A spreadsheet lying flat. Cells under each lender rise to the height of the chosen ratio. */
function Sheet({ active, calm }: { active: number; calm: boolean }) {
  const { camera, size, gl, invalidate } = useThree();
  const cells = useRef<InstancedMesh>(null);
  const bars = useRef<(Mesh | null)[]>([]);
  const state = useRef({ h: [0, 0, 0], turn: 0.42, target: 0.42, time: 0, shown: false });
  const colors = useMemo(() => ({ best: new Color("#35b877"), rest: new Color("#5d746a"), low: new Color("#2a3d36") }), []);

  useLayoutEffect(() => {
    const mesh = cells.current!;
    for (let i = 0; i < COLS * ROWS; i++) {
      dummy.position.set((i % COLS - (COLS - 1) / 2) * 1.2, -0.06, (Math.floor(i / COLS) - (ROWS - 1) / 2) * 0.8);
      dummy.scale.set(1.15, 0.12, 0.75);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      const header = i < COLS || i % COLS === 0;
      mesh.setColorAt(i, new Color(header ? "#2b4239" : "#1a2a25"));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    invalidate();
  }, [invalidate]);

  useEffect(() => invalidate(), [active, size, invalidate]);

  // Drag to turn, start growing once the chart is on screen
  useEffect(() => {
    const box = gl.domElement.closest<HTMLElement>(".cursor-grab")!;
    const s = state.current;
    let from: number | null = null;
    const down = (e: PointerEvent) => { from = e.clientX + s.target * -240; box.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (from === null) return;
      s.target = Math.max(-1.15, Math.min(1.15, (e.clientX - from) / 240));
      invalidate();
    };
    const up = () => { from = null; };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { s.shown = true; invalidate(); } }, { threshold: 0.35 });
    io.observe(box);
    box.addEventListener("pointerdown", down);
    box.addEventListener("pointermove", move);
    box.addEventListener("pointerup", up);
    box.addEventListener("pointercancel", up);
    return () => {
      io.disconnect();
      box.removeEventListener("pointerdown", down);
      box.removeEventListener("pointermove", move);
      box.removeEventListener("pointerup", up);
      box.removeEventListener("pointercancel", up);
    };
  }, [gl, invalidate]);

  useFrame((_, raw) => {
    const dt = Math.min(raw, 0.05);
    const s = state.current;
    let moving = Math.abs(s.target - s.turn) > 0.001;
    s.turn = calm ? s.target : mix(s.turn, s.target, 1 - Math.exp(-dt * 9));

    const cam = camera as PerspectiveCamera;
    const dist = Math.max(17.5, 24 / (size.width / size.height));
    cam.position.set(Math.sin(s.turn) * dist, dist * 0.42, Math.cos(s.turn) * dist);
    cam.lookAt(0, 1.75, 0);
    cam.updateMatrixWorld();

    bars.current.forEach((bar, i) => {
      if (!bar) return;
      const goal = s.shown ? heightOf(active, i) : 0;
      s.h[i] = calm ? goal : mix(s.h[i], goal, 1 - Math.exp(-dt * (5.5 - i * 0.9)));
      if (Math.abs(goal - s.h[i]) > 0.004) moving = true;
      const h = Math.max(0.05, s.h[i]);
      bar.scale.y = h;
      bar.position.y = h / 2;
      const tint = ratios[active].values[i] === null ? colors.low : ratios[active].best === i ? colors.best : colors.rest;
      const mat = bar.material as MeshStandardMaterial;
      if (calm) mat.color.copy(tint);
      else mat.color.lerp(tint, 1 - Math.exp(-dt * 7));
      const tag = document.querySelector<HTMLElement>(`[data-bar="${i}"]`);
      if (tag) {
        spot.set(BARS[i], h + 0.15, 0).project(cam);
        tag.style.transform = `translate(${((spot.x + 1) / 2) * size.width}px, ${((1 - spot.y) / 2) * size.height}px) translate(-50%, -100%)`;
      }
    });
    if (moving) invalidate();
  });

  return (
    <>
      <hemisphereLight args={["#dff3e8", "#0c1513", 1.1]} />
      <directionalLight position={[6, 10, 7]} intensity={2.4} castShadow shadow-mapSize={[1024, 1024]} shadow-camera-left={-10} shadow-camera-right={10} shadow-camera-top={10} shadow-camera-bottom={-10} shadow-radius={5} />
      <instancedMesh ref={cells} args={[undefined, undefined, COLS * ROWS]} receiveShadow>
        <boxGeometry />
        <meshStandardMaterial roughness={0.85} />
      </instancedMesh>
      {BARS.map((x, i) => (
        <mesh key={x} ref={(m) => { bars.current[i] = m; }} position={[x, 0, 0]} scale={[2.35, 0.05, 1.55]} castShadow receiveShadow>
          <boxGeometry />
          <meshStandardMaterial color="#5d746a" roughness={0.5} />
        </mesh>
      ))}
    </>
  );
}

export default function SheetChart({ active, calm }: { active: number; calm: boolean }) {
  return (
    <Canvas shadows="percentage" frameloop="demand" dpr={[1, 1.75]} camera={{ fov: 28, near: 1, far: 80 }} gl={{ antialias: true, alpha: true }} fallback={null}>
      <Sheet active={active} calm={calm} />
    </Canvas>
  );
}
