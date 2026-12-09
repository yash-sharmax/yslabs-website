"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type DollyRef = React.MutableRefObject<number>;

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

function CoreScene({ dollyRef }: { dollyRef: DollyRef }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const panels = useRef<THREE.Group>(null);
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
    const g = group.current;
    if (g) {
      g.rotation.y += delta * 0.12;
      // gentle pointer follow (clamped, subtle)
      g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * -0.18, 0.04);
      g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, state.pointer.x * 0.1, 0.04);
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.35;
      inner.current.rotation.x += delta * 0.2;
    }
    if (panels.current) {
      panels.current.children.forEach((child, i) => {
        child.position.y = Math.sin(t * 0.6 + i * 2.1) * 0.12;
      });
    }
    // GSAP scroll dolly: camera moves toward the core as the user scrolls
    const d = dollyRef.current;
    camera.position.z = 7.2 - d * 2.4;
    camera.position.y = d * 0.55;
    camera.lookAt(0, 0, 0);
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
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.32} />
      </mesh>
      {/* glowing inner core */}
      <mesh ref={inner}>
        <octahedronGeometry args={[0.55, 0]} />
        <meshStandardMaterial
          color="#06b6d4"
          metalness={0.6}
          roughness={0.3}
          emissive="#06b6d4"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* floating glass panels */}
      <group ref={panels}>
        {[
          { p: [2.35, 0.5, -0.6] as const, r: [0.2, 0.5, 0.35] as const },
          { p: [-2.3, -0.6, 0.3] as const, r: [-0.3, -0.4, 0.2] as const },
          { p: [0.4, 2.1, -1.2] as const, r: [0.5, 0.1, -0.3] as const },
        ].map((panel, i) => (
          <mesh key={i} position={[panel.p[0], panel.p[1], panel.p[2]]} rotation={[panel.r[0], panel.r[1], panel.r[2]]}>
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

      {/* connected data nodes + lines */}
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
            color="#2563eb"
            emissive="#2563eb"
            emissiveIntensity={0.9}
            metalness={0.4}
            roughness={0.3}
          />
        </mesh>
      ))}

      {/* particles */}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particles, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.035} color="#2563eb" transparent opacity={0.55} sizeAttenuation />
      </points>
    </group>
  );
}

/**
 * Interactive 3D digital core. DPR capped at 1.5, no shadows, ~220 particles.
 * The render loop pauses when the canvas is off-screen or the tab is hidden.
 */
export default function DigitalCore({ dollyRef }: { dollyRef: DollyRef }) {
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
        camera={{ position: [0, 0, 7.2], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        frameloop={active ? "always" : "never"}
      >
        <CoreScene dollyRef={dollyRef} />
      </Canvas>
    </div>
  );
}
