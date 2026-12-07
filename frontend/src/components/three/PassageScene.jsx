"use client";

import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "@/lib/theme";

/**
 * The Passage — one continuous architectural world behind the whole home page.
 *
 * Everything is driven by a single scroll progress value (0 → 1) owned by PassageWorld:
 * the camera walks through a colonnade of arches, the light temperature shifts per chapter,
 * and the journey ends at a lit doorway (the contact scene). Geometry is instanced and
 * materials are shared, so the scene stays a handful of draw calls.
 */

const ARCH = { outer: 3.25, inner: 2.62, spring: 4.6, depth: 0.55 };
const START_Z = 9;
const END_Z = -146;

// Light temperature per chapter, sampled by scroll progress.
const CHAPTERS = [
  // Graphite line-work that deepens toward the work (light) / brightens toward it (dark).
  { at: 0.0, color: "#ffffff", strip: "#9aa0a9", stripDark: "#4a5059", intensity: 1.0 }, // Entrance
  { at: 0.2, color: "#f7f8fa", strip: "#7c838d", stripDark: "#646b75", intensity: 0.95 }, // Builder
  { at: 0.35, color: "#ffffff", strip: "#4b525c", stripDark: "#8b929c", intensity: 1.1 }, // StayEase
  { at: 0.65, color: "#f4f6f8", strip: "#2b3038", stripDark: "#b4bac3", intensity: 1.05 }, // Services
  { at: 1.0, color: "#ffffff", strip: "#0e0f12", stripDark: "#eef1f4", intensity: 1.2 }, // Let's build
];

const PALETTE = {
  light: { bg: "#f3f4f6", arch: "#e4e7eb", floor: "#e9ebef", door: "#ffffff", ambient: 1.1, sky: "#ffffff", ground: "#cfd4da", hemi: 0.9, point: 25 },
  dark: { bg: "#111215", arch: "#2a2d33", floor: "#17191c", door: "#e8ecf1", ambient: 0.35, sky: "#cfd6e0", ground: "#0d0e10", hemi: 0.45, point: 45 },
};

const tmpA = new THREE.Color();
const tmpB = new THREE.Color();

function sampleChapter(p, out, dark = false) {
  let i = 0;
  while (i < CHAPTERS.length - 2 && p > CHAPTERS[i + 1].at) i += 1;
  const a = CHAPTERS[i];
  const b = CHAPTERS[i + 1];
  const t = THREE.MathUtils.smoothstep(p, a.at, b.at);
  out.color.copy(tmpA.set(a.color)).lerp(tmpB.set(b.color), t);
  out.strip.copy(tmpA.set(dark ? a.stripDark : a.strip)).lerp(tmpB.set(dark ? b.stripDark : b.strip), t);
  out.intensity = THREE.MathUtils.lerp(a.intensity, b.intensity, t);
  return out;
}

/** Horseshoe arch outline traced as a single polygon (no holes → clean triangulation). */
function archShape({ outer, inner, spring }, segments = 28) {
  const s = new THREE.Shape();
  s.moveTo(-outer, 0);
  s.lineTo(-outer, spring);
  s.absarc(0, spring, outer, Math.PI, 0, true);
  s.lineTo(outer, 0);
  s.lineTo(inner, 0);
  s.lineTo(inner, spring);
  s.absarc(0, spring, inner, 0, Math.PI, false);
  s.lineTo(-inner, 0);
  s.closePath();
  return s;
}

function doorwayShape({ inner, spring }) {
  const s = new THREE.Shape();
  s.moveTo(-inner, 0);
  s.lineTo(-inner, spring);
  s.absarc(0, spring, inner, Math.PI, 0, true);
  s.lineTo(inner, 0);
  s.closePath();
  return s;
}

function Colonnade({ count, spacing, archMat, stripMat }) {
  const archRef = useRef(null);
  const stripRef = useRef(null);
  const capRef = useRef(null);

  const archGeo = useMemo(() => {
    const g = new THREE.ExtrudeGeometry(archShape(ARCH), { depth: ARCH.depth, bevelEnabled: false, curveSegments: 28 });
    g.translate(0, 0, -ARCH.depth / 2);
    return g;
  }, []);
  const stripGeo = useMemo(() => new THREE.BoxGeometry(0.025, ARCH.spring, 0.025), []);
  const capGeo = useMemo(() => new THREE.BoxGeometry(ARCH.inner * 2 * 0.36, 0.018, 0.018), []);

  useLayoutEffect(() => {
    const m = new THREE.Matrix4();
    for (let i = 0; i < count; i += 1) {
      const z = -i * spacing;
      m.makeTranslation(0, 0, z);
      archRef.current.setMatrixAt(i, m);
      // two vertical light lines on the inner faces of each arch
      m.makeTranslation(-ARCH.inner + 0.02, ARCH.spring / 2, z + ARCH.depth / 2 + 0.01);
      stripRef.current.setMatrixAt(i * 2, m);
      m.makeTranslation(ARCH.inner - 0.02, ARCH.spring / 2, z + ARCH.depth / 2 + 0.01);
      stripRef.current.setMatrixAt(i * 2 + 1, m);
      // short floor-level threshold line
      m.makeTranslation(0, 0.012, z);
      capRef.current.setMatrixAt(i, m);
    }
    archRef.current.instanceMatrix.needsUpdate = true;
    stripRef.current.instanceMatrix.needsUpdate = true;
    capRef.current.instanceMatrix.needsUpdate = true;
  }, [count, spacing]);

  useEffect(
    () => () => {
      archGeo.dispose();
      stripGeo.dispose();
      capGeo.dispose();
    },
    [archGeo, stripGeo, capGeo],
  );

  return (
    <>
      <instancedMesh ref={archRef} args={[archGeo, archMat, count]} frustumCulled={false} />
      <instancedMesh ref={stripRef} args={[stripGeo, stripMat, count * 2]} frustumCulled={false} />
      <instancedMesh ref={capRef} args={[capGeo, stripMat, count]} frustumCulled={false} />
    </>
  );
}

function Doorway({ z, mat }) {
  const geo = useMemo(() => new THREE.ShapeGeometry(doorwayShape(ARCH), 32), []);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} material={mat} position={[0, 0, z]} />;
}

function World({ progressRef, isMobile, dark }) {
  const pal = dark ? PALETTE.dark : PALETTE.light;
  const { camera, scene } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const cam = useRef({ z: START_Z, x: 0, y: 2.6 });
  const lightRef = useRef(null);
  const glowRef = useRef(null);
  const chapter = useMemo(() => ({ color: new THREE.Color(), strip: new THREE.Color(), intensity: 1 }), []);

  const spacing = isMobile ? 7.5 : 6;
  const count = Math.ceil((START_Z - END_Z) / spacing) + 2;
  const doorZ = -(count - 1) * spacing - 4;

  const mats = useMemo(
    () => ({
      arch: new THREE.MeshStandardMaterial({ color: "#e4e7eb", roughness: 0.9, metalness: 0.02 }),
      strip: new THREE.MeshBasicMaterial({ color: "#eef1f4", toneMapped: false }),
      floor: new THREE.MeshStandardMaterial({ color: "#e9ebef", roughness: 0.45, metalness: 0.08 }),
      axis: new THREE.MeshBasicMaterial({ color: "#eef1f4", transparent: true, opacity: 0.38, toneMapped: false }),
      door: new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false, fog: false }),
    }),
    [],
  );
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);

  useEffect(() => {
    scene.fog = new THREE.FogExp2(pal.bg, isMobile ? 0.05 : 0.042);
    scene.background = new THREE.Color(pal.bg);
    mats.arch.color.set(pal.arch);
    mats.floor.color.set(pal.floor);
    mats.door.color.set(pal.door);
    return () => {
      scene.fog = null;
    };
  }, [scene, isMobile, pal, mats]);

  useEffect(() => {
    if (isMobile) return undefined;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [isMobile]);

  useFrame((state, dt) => {
    const p = THREE.MathUtils.clamp(progressRef.current || 0, 0, 1);
    const k = 1 - Math.exp(-Math.min(dt, 0.05) * 3.2);
    const c = cam.current;

    // Ease the walk so the camera lingers slightly at the start and the doorway.
    const walk = THREE.MathUtils.smootherstep(p, 0, 1) * 0.35 + p * 0.65;
    const targetZ = THREE.MathUtils.lerp(START_Z, doorZ + 7.5, walk);
    c.z += (targetZ - c.z) * k;
    c.x += (pointer.current.x * 0.55 - c.x) * k * 0.6;
    c.y += (2.6 - pointer.current.y * 0.25 - c.y) * k * 0.6;

    const t = state.clock.elapsedTime;
    camera.position.set(c.x + Math.sin(t * 0.25) * 0.06, c.y + Math.sin(t * 0.4) * 0.03, c.z);
    camera.lookAt(c.x * 0.35, 2.75, c.z - 12);
    camera.rotation.z = -c.x * 0.02;

    sampleChapter(p, chapter, dark);
    mats.strip.color.copy(chapter.strip);
    mats.axis.color.copy(chapter.strip);
    if (lightRef.current) {
      lightRef.current.color.copy(chapter.color);
      lightRef.current.intensity = pal.point * chapter.intensity;
      lightRef.current.position.set(0, 4.2, c.z - 7);
    }
    if (glowRef.current) {
      glowRef.current.color.copy(chapter.color);
      glowRef.current.position.set(0, 3, doorZ + 2);
      // The doorway brightens as you approach the end of the passage.
      glowRef.current.intensity = 10 + 80 * THREE.MathUtils.smoothstep(p, 0.75, 1);
    }
  });

  return (
    <>
      <ambientLight intensity={pal.ambient} color="#ffffff" />
      <hemisphereLight key={dark ? "d" : "l"} args={[pal.sky, pal.ground, pal.hemi]} />
      <pointLight ref={lightRef} distance={26} decay={2} />
      <pointLight ref={glowRef} distance={34} decay={2} />

      <Colonnade count={count} spacing={spacing} archMat={mats.arch} stripMat={mats.strip} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, (START_Z + doorZ) / 2]} material={mats.floor}>
        <planeGeometry args={[30, START_Z - doorZ + 40]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.006, (START_Z + doorZ) / 2]} material={mats.axis}>
        <planeGeometry args={[0.035, START_Z - doorZ]} />
      </mesh>

      <Doorway z={doorZ} mat={mats.door} />
    </>
  );
}

export default function PassageScene({ progressRef, running = true, isMobile = false, onContextLost }) {
  const dark = useTheme() === "dark";
  return (
    <Canvas
      dpr={isMobile ? [1, 1.25] : [1, 1.5]}
      frameloop={running ? "always" : "never"}
      gl={{ antialias: !isMobile, powerPreference: "high-performance", alpha: false }}
      camera={{ position: [0, 2.6, START_Z], fov: isMobile ? 62 : 52, near: 0.1, far: 120 }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener(
          "webglcontextlost",
          (e) => {
            e.preventDefault();
            onContextLost?.();
          },
          false,
        );
      }}
      data-testid="passage-canvas"
    >
      <World progressRef={progressRef} isMobile={isMobile} dark={dark} />
    </Canvas>
  );
}
