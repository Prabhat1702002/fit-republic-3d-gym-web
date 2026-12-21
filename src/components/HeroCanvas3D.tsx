import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
}

interface HeroCanvas3DProps {
  mouseTargetRef: React.RefObject<{ x: number; y: number }>;
}

export function HeroCanvas3D({ mouseTargetRef }: HeroCanvas3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const particleCount = 58;
    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: (Math.random() - 0.5) * 1.4,
      y: (Math.random() - 0.5) * 1.1,
      z: Math.random() * 1.2 + 0.3,
      vx: (Math.random() - 0.5) * 0.00028,
      vy: -Math.random() * 0.00042 - 0.00008,
      size: Math.random() * 2.1 + 0.7,
      alpha: Math.random() * 0.5 + 0.18,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    let currentMouseX = 0;
    let currentMouseY = 0;
    let time = 0;

    const project = (
      x: number,
      y: number,
      z: number,
      rotX: number,
      rotY: number,
      cx: number,
      cy: number,
      focal: number
    ) => {
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const scale = focal / (focal + z2 + 480);
      return {
        sx: cx + x1 * scale,
        sy: cy + y2 * scale,
        depth: z2,
        scale,
      };
    };

    const drawRing = (
      radius: number,
      segments: number,
      rotX: number,
      rotY: number,
      tiltZ: number,
      cx: number,
      cy: number,
      focal: number,
      strokeColor: string,
      lineWidth: number,
      dashed = false
    ) => {
      ctx.save();
      ctx.beginPath();
      if (dashed) {
        ctx.setLineDash([6, 10]);
      } else {
        ctx.setLineDash([]);
      }
      const cosZ = Math.cos(tiltZ);
      const sinZ = Math.sin(tiltZ);
      for (let i = 0; i <= segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        const bx = Math.cos(angle) * radius;
        const by = Math.sin(angle) * radius;
        const rx = bx * cosZ - by * sinZ;
        const ry = bx * sinZ + by * cosZ;
        const p = project(rx, ry, 0, rotX, rotY, cx, cy, focal);
        if (i === 0) ctx.moveTo(p.sx, p.sy);
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const targetX = mouseTargetRef.current?.x ?? 0;
      const targetY = mouseTargetRef.current?.y ?? 0;
      currentMouseX += (targetX - currentMouseX) * 0.06;
      currentMouseY += (targetY - currentMouseY) * 0.06;

      if (!prefersReduced) {
        time += 0.008;
      }

      const cx = width * 0.5;
      const cy = height * 0.46;
      const baseRadius = Math.min(width, height) * 0.42;
      const focal = Math.max(680, width * 0.8);

      const rotX = 1.12 + currentMouseY * 0.34 + Math.sin(time * 0.65) * 0.06;
      const rotY = currentMouseX * 0.48 + time * 0.36;

      // Primary outer golden geometric wireframe ring
      drawRing(
        baseRadius,
        96,
        rotX,
        rotY,
        time * 0.12,
        cx,
        cy,
        focal,
        'rgba(245, 197, 24, 0.24)',
        1.25
      );

      // Inner dashed counter-rotating ring
      drawRing(
        baseRadius * 0.78,
        72,
        rotX - 0.16,
        -rotY * 0.85,
        -time * 0.22,
        cx,
        cy,
        focal,
        'rgba(245, 197, 24, 0.18)',
        1,
        true
      );

      // Diagonal orbital meridian arc
      drawRing(
        baseRadius * 0.9,
        80,
        rotX * 0.55 + 0.55,
        rotY * 0.6 + 0.9,
        0.6,
        cx,
        cy,
        focal,
        'rgba(255, 213, 61, 0.12)',
        0.9
      );

      // Draw sparse geometric nodes along the outer ring
      const nodeCount = 12;
      for (let i = 0; i < nodeCount; i++) {
        const angle = (i / nodeCount) * Math.PI * 2 + time * 0.12;
        const p = project(
          Math.cos(angle) * baseRadius,
          Math.sin(angle) * baseRadius,
          0,
          rotX,
          rotY,
          cx,
          cy,
          focal
        );
        const nodeAlpha = Math.max(0.12, Math.min(0.65, 0.36 * p.scale));
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 2.2 * p.scale, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 197, 24, ${nodeAlpha})`;
        ctx.fill();
      }

      // Floating glowing dust & chalk particles
      for (let i = 0; i < particles.length; i++) {
        const pt = particles[i];
        if (!prefersReduced) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.y < -0.65) {
            pt.y = 0.62;
            pt.x = (Math.random() - 0.5) * 1.4;
          }
          if (pt.x > 0.78) pt.x = -0.78;
          if (pt.x < -0.78) pt.x = 0.78;
        }

        const px = cx + pt.x * width * 0.72 - currentMouseX * 42 * pt.z;
        const py = cy + pt.y * height * 0.9 - currentMouseY * 28 * pt.z;
        const twinkle = 0.72 + Math.sin(time * 2.1 + pt.phase) * 0.28;
        const a = pt.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(px, py, pt.size * pt.z, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 197, 24, ${a.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [mouseTargetRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
    />
  );
}
