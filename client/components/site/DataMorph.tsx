import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/lib/motion";

/**
 * Signature interaction — a data cluster that reorganizes itself.
 *
 * Every particle carries two target positions: a scattered spherical shell
 * ("raw data") and a structured lattice ("intelligence"). A single scroll-
 * driven `progress` value (0 → 1) interpolates between them, so the cloud
 * visibly resolves from noise into a grid as the user scrolls the hero.
 * Connective edges tangle in the raw state and snap clean once structured.
 */

const GX = 32;
const GY = 25;
const COUNT = GX * GY; // 800 particles
const W = 3.6; // lattice width
const H = 2.3; // lattice height
const LINE_STEP = 4; // coarse sub-lattice for connective edges

const RAW_COLOR = new THREE.Color("#4d7a63");
const GRID_COLOR = new THREE.Color("#b6f54d");

/** 0..1 → smooth ease so the morph accelerates through the middle. */
const smooth = (t: number) => t * t * (3 - 2 * t);

function buildGeometry() {
  const raw = new Float32Array(COUNT * 3);
  const grid = new Float32Array(COUNT * 3);

  for (let iy = 0; iy < GY; iy++) {
    for (let ix = 0; ix < GX; ix++) {
      const i = (iy * GX + ix) * 3;

      // Structured target: a gently undulating grid plane.
      grid[i] = (ix / (GX - 1) - 0.5) * W;
      grid[i + 1] = (iy / (GY - 1) - 0.5) * H;
      grid[i + 2] = Math.sin(ix * 0.5) * Math.cos(iy * 0.5) * 0.12;

      // Raw target: a random point on a spherical shell.
      const r = 0.55 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      raw[i] = r * Math.sin(phi) * Math.cos(theta);
      raw[i + 1] = r * Math.cos(phi);
      raw[i + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
  }

  // Connective edges over a coarse sub-lattice (right + down neighbours).
  const pairs: number[] = [];
  for (let iy = 0; iy < GY; iy += LINE_STEP) {
    for (let ix = 0; ix < GX; ix += LINE_STEP) {
      const i = iy * GX + ix;
      if (ix + LINE_STEP < GX) pairs.push(i, iy * GX + (ix + LINE_STEP));
      if (iy + LINE_STEP < GY) pairs.push(i, (iy + LINE_STEP) * GX + ix);
    }
  }

  return { raw, grid, pairs };
}

/** Copy each edge's two endpoints out of a position buffer into the line buffer. */
function fillEdges(target: Float32Array, src: Float32Array, pairs: number[]) {
  for (let e = 0; e < pairs.length; e += 2) {
    const a = pairs[e] * 3;
    const b = pairs[e + 1] * 3;
    const o = (e / 2) * 6;
    target[o] = src[a];
    target[o + 1] = src[a + 1];
    target[o + 2] = src[a + 2];
    target[o + 3] = src[b];
    target[o + 4] = src[b + 1];
    target[o + 5] = src[b + 2];
  }
}

function Particles({ progress, reduced }: { progress: MutableRefObject<number>; reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);
  const lines = useRef<THREE.LineSegments>(null);

  const { raw, grid, pairs } = useMemo(buildGeometry, []);
  // Live buffers. When reduced, start (and stay) in the resolved grid state so
  // both the points *and* their connective edges render statically.
  const positions = useMemo(() => (reduced ? grid.slice() : raw.slice()), [raw, grid, reduced]);
  const linePositions = useMemo(() => {
    const arr = new Float32Array((pairs.length / 2) * 2 * 3);
    if (reduced) fillEdges(arr, grid, pairs);
    return arr;
  }, [pairs, grid, reduced]);
  const color = useMemo(() => RAW_COLOR.clone(), []);

  // Smoothed pointer for parallax rotation (independent of scroll morph).
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (reduced) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const p = reduced ? 1 : smooth(THREE.MathUtils.clamp(progress.current, 0, 1));

    if (!reduced && points.current && lines.current) {
      const t = state.clock.elapsedTime;
      const wobble = (1 - p) * 0.12; // organic drift fades as it structures

      for (let k = 0; k < COUNT; k++) {
        const i = k * 3;
        const nx = Math.sin(t * 0.6 + k) * wobble;
        const ny = Math.cos(t * 0.5 + k * 1.3) * wobble;
        positions[i] = THREE.MathUtils.lerp(raw[i], grid[i], p) + nx;
        positions[i + 1] = THREE.MathUtils.lerp(raw[i + 1], grid[i + 1], p) + ny;
        positions[i + 2] = THREE.MathUtils.lerp(raw[i + 2], grid[i + 2], p);
      }
      (points.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;

      fillEdges(linePositions, positions, pairs);
      (lines.current.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    }

    // Edges fade in as the structure resolves.
    const lineMat = lines.current?.material as THREE.LineBasicMaterial | undefined;
    if (lineMat) lineMat.opacity = 0.05 + p * 0.35;

    // Colour shifts raw → lime with structure.
    const pointMat = points.current?.material as THREE.PointsMaterial | undefined;
    if (pointMat) {
      color.copy(RAW_COLOR).lerp(GRID_COLOR, p);
      pointMat.color.copy(color);
    }

    if (group.current) {
      const targetY = reduced ? 0 : pointer.current.x * 0.35 + state.clock.elapsedTime * 0.03;
      const targetX = reduced ? 0 : pointer.current.y * 0.16;
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, targetY, 4, d);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, targetX, 4, d);
    }
  });

  return (
    <group ref={group}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color={GRID_COLOR}
          size={0.032}
          sizeAttenuation
          transparent
          opacity={0.95}
          depthWrite={false}
        />
      </points>
      <lineSegments ref={lines}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={GRID_COLOR} transparent opacity={0.1} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

export default function DataMorph({ progress }: { progress: MutableRefObject<number> }) {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  // Pause the render loop while the hero is scrolled off-screen so 800 particles
  // aren't animated for a canvas nobody can see.
  useEffect(() => {
    const el = wrap.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Static grid → render once on demand; live morph → run only while visible.
  const frameloop = reduced ? "demand" : inView ? "always" : "never";

  return (
    <div ref={wrap} className="relative z-10 h-full w-full">
      <Canvas
        frameloop={frameloop}
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        className="h-full w-full"
      >
        {/* Remount when the motion preference flips so buffers re-initialise. */}
        <Particles key={reduced ? "static" : "live"} progress={progress} reduced={reduced} />
      </Canvas>
    </div>
  );
}
