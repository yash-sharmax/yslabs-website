"use client";

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees (applied as ±max). Default 6. */
  max?: number;
};

/**
 * Gentle real-3D pointer tilt for cards. Transform-only and rAF-lerped,
 * so it stays cheap. Pointer-fine devices only — touch devices and
 * prefers-reduced-motion get no tilt at all. The tilt is applied to this
 * wrapper; the card inside keeps its own hover lift. Children can layer
 * in depth with translateZ as long as the card sets preserve-3d.
 */
export default function TiltCard({ children, className, max = 6 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ rx: 0, ry: 0 });
  const current = useRef({ rx: 0, ry: 0 });
  const raf = useRef(0);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !reduced);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  const loop = () => {
    const el = ref.current;
    if (!el) return;
    current.current.rx += (target.current.rx - current.current.rx) * 0.12;
    current.current.ry += (target.current.ry - current.current.ry) * 0.12;
    const done =
      Math.abs(target.current.rx - current.current.rx) < 0.01 &&
      Math.abs(target.current.ry - current.current.ry) < 0.01;
    if (done) {
      current.current.rx = target.current.rx;
      current.current.ry = target.current.ry;
    }
    el.style.transform = `perspective(900px) rotateX(${current.current.rx.toFixed(2)}deg) rotateY(${current.current.ry.toFixed(2)}deg)`;
    if (!done) raf.current = requestAnimationFrame(loop);
  };

  const kick = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(loop);
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    target.current = { rx: -py * 2 * max, ry: px * 2 * max };
    kick();
  };

  const onLeave = () => {
    target.current = { rx: 0, ry: 0 };
    kick();
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
      style={{
        transformStyle: "preserve-3d",
        willChange: enabled ? "transform" : undefined,
      }}
    >
      {children}
    </div>
  );
}
