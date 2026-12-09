"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { ScrubState } from "./Hero";

type ScrubRef = React.MutableRefObject<ScrubState>;

/** Fixed node positions on a sphere around the core. */
const NODES: [number, number, number][] = [
  [2.1, 0.9, 0.4],
  [-1.9, 1.3, 0.6],
  [1.4, -1.7, 0.9],
  [-2.2, -0.7, -0.5],
  [0.7, 2.0, -0.9],
  [-0.9, -1.9, -1.1],
  [2.3, -0.4, -1.0],
  [-0.4, 0.6, 2.1],
];

/** Floating glass panel bases (position + rotation). */
const PANELS: { p: [number, number, number]; r: [number, number, number] }[] = [
  { p: [2.35, 0.5, -0.6], r: [0.2, 0.5, 0.35] },
  { p: [-2.3, -0.6, 0.3], r: [-0.3, -0.4, 0.2] },
  { p: [0.4, 2.1, -1.2], r: [0.5, 0.1, -0.3] },
];

function CoreScene({ scrubRef }: { scrubRef: ScrubRef }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const panels = useRef<THREE.Group>(null);
  const nodesGroup = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const pointsMat = useRef<THREE.PointsMaterial>(null);
  const shellMat = useRef<THREE.MeshBasicMaterial>(null);
  const innerMat = useRef<THREE.MeshStandardMaterial>(null);
  const nodeMats = useRef<(THREE.MeshStandardMaterial | null)[]>([]);
  const lastFov = useRef(40);
  const { camera } = useThree();

  const particles = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // random point in a shell around the core
      const r = 2.4 + Math.random() * 1.3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  const linePositions = useMemo(() => {
    const arr = new Float32Array(NODES.length * 6);
    NODES.forEach((n, i) => {
      arr[i * 6] = 0;
      arr[i * 6 + 1] = 0;
      arr[i * 6 + 2] = 0;
      arr[i * 6 + 3] = n[0];
      arr[i * 6 + 4] = n[1];
      arr[i * 6 + 5] = n[2];
    });
    return arr;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const p = Math.min(1, Math.max(0, scrubRef.current.p));

    // --- camera: big dolly in + orbit around + slight roll (real 3D flight) ---
    const fov = 40 - p * 6;
    if (Math.abs(fov - lastFov.current) > 0.01) {
      const pc = camera as THREE.PerspectiveCamera;
      pc.fov = fov;
      pc.updateProjectionMatrix();
      lastFov.current = fov;
    }
    camera.position.z = 5.8 - p * 2.4;
    camera.position.x = p * 1.6;
    camera.position.y = 0.4 + p * 0.9;
    camera.lookAt(0, 0, 0);
    camera.rotateZ(p * 0.22);

    // --- core: full 3D rotation on all three axes across the scrub ---
    const g = group.current;
    if (g) {
      const pointerWeight = 1 - p;
      g.rotation.y = t * 0.12 + p * Math.PI * 2 + state.pointer.x * 0.1 * pointerWeight;
      g.rotation.x = p * 0.85 + state.pointer.y * -0.18 * pointerWeight;
      g.rotation.z = p * 0.5;
    }

    // --- inner core: spins and glows brighter as the film advances ---
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.35;
      inner.current.rotation.x += delta * 0.2;
      const s = 1 + p * 0.5;
      inner.current.scale.setScalar(s);
    }
    if (innerMat.current) {
      innerMat.current.emissiveIntensity = 0.7 + p * 1.2;
    }
    if (shellMat.current) {
      shellMat.current.opacity = 0.32 - p * 0.15;
    }

    // --- glass panels: separate outward in 3D depth mid-scrub, reassemble ---
    const sep = Math.sin(p * Math.PI);
    if (panels.current) {
      panels.current.children.forEach((child, i) => {
        const base = PANELS[i];
        if (!base) return;
        const f = 1 + 0.55 * sep;
        child.position.set(base.p[0] * f, base.p[1] * f + Math.sin(t * 0.6 + i * 2.1) * 0.12, base.p[2] * f + 0.9 * sep);
        child.rotation.set(base.r[0], base.r[1] + p * 0.6, base.r[2]);
      });
    }

    // --- data nodes: orbit around the core and light up in sequence ---
    if (nodesGroup.current) {
      nodesGroup.current.rotation.y = p * Math.PI * 1.25;
    }
    nodeMats.current.forEach((m, i) => {
      if (!m) return;
      const threshold = (i + 1) / NODES.length;
      const lit = Math.min(1, Math.max(0, (p - threshold + 0.14) / 0.14));
      m.emissiveIntensity = 0.35 + lit * 1.8;
    });

    // --- particles: converge toward the core and swirl as the film plays ---
    if (pointsRef.current) {
      const s = 1 - p * 0.45;
      pointsRef.current.scale.setScalar(s);
      pointsRef.current.rotation.y = p * Math.PI * 0.75;
    }
    if (pointsMat.current) {
      pointsMat.current.opacity = 0.55 + p * 0.3;
    }
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[4, 6, 4]} intensity={1.5} />
      <pointLight position={[-4, -2, 3]} color="#06b6d4" intensity={40} decay={1.5} />
      <pointLight position={[4, 2, 3]} color="#2563eb" intensity={40} decay={1.5} />

      {/* metallic core */}
      <mesh>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshStandardMaterial
          color="#2563eb"
          metalness={0.85}
          roughness={0.25}
          flatShading
          emissive="#1d4ed8"
          emissiveIntensity={0.25}
        />
      </mesh>
      {/* wireframe shell */}
      <mesh scale={1.18}>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial
          ref={shellMat}
          color="#06b6d4"
          wireframe
          transparent
          opacity={0.32}
        />
      </mesh>
      {/* glowing inner core */}
      <mesh ref={inner}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          ref={innerMat}
          color="#06b6d4"
          metalness={0.6}
          roughness={0.3}
          emissive="#06b6d4"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* floating glass panels */}
      <group ref={panels}>
        {PANELS.map((panel, i) => (
          <mesh
            key={i}
            position={[panel.p[0], panel.p[1], panel.p[2]]}
            rotation={[panel.r[0], panel.r[1], panel.r[2]]}
          >
            <boxGeometry args={[1.45, 0.95, 0.04]} />
            <meshStandardMaterial
              color="#93c5fd"
              transparent
              opacity={0.14}
              metalness={0.1}
              roughness={0.05}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>

      {/* connected data nodes + lines (orbiting group) */}
      <group ref={nodesGroup}>
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#2563eb" transparent opacity={0.45} />
        </lineSegments>
        {NODES.map((n, i) => (
          <mesh key={i} position={n}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial
              ref={(m) => {
                nodeMats.current[i] = m;
              }}
              color="#2563eb"
              emissive="#2563eb"
              emissiveIntensity={0.35}
              metalness={0.4}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>

      {/* particles */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMat}
          size={0.035}
          color="#2563eb"
          transparent
          opacity={0.55}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

/**
 * Interactive 3D digital core, driven by the hero scroll scrub.
 * DPR capped at 1.5, no shadows, ~220 particles. The render loop pauses
 * when the canvas is off-screen or the tab is hidden.
 */
export default function DigitalCore({ scrubRef }: { scrubRef: ScrubRef }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.02 }
    );
    io.observe(el);
    const onVis = () => setActive(!document.hidden && io.takeRecords().length >= 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <div ref={wrapRef} className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.4, 5.8], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={active ? "always" : "never"}
      >
        <CoreScene scrubRef={scrubRef} />
      </Canvas>
    </div>
  );
}
