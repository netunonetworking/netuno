"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { netunoSymbolPaths } from "@/components/brand/netuno-logo";
import { prefersReducedMotion } from "@/lib/hooks";

/** Caracteres que algumas partículas usam no lugar do quadradinho. */
export const particleGlyphs = "01{}<>/=+*#";

type RgbColor = readonly [red: number, green: number, blue: number];

/** Paradas do gradiente da marca: azul-noite, azul Netuno e violeta. */
const brandGradientStops: readonly [RgbColor, RgbColor, RgbColor] = [
  [11, 11, 74],
  [29, 29, 244],
  [106, 77, 255],
];

/** Cor do gradiente da marca na posição `position` (0 a 1), no formato `"r,g,b"`. */
export function brandGradientRgbAt(position: number): string {
  const localPosition = position < 0.5 ? position / 0.5 : (position - 0.5) / 0.5;
  const [from, to] =
    position < 0.5 ? [brandGradientStops[0], brandGradientStops[1]] : [brandGradientStops[1], brandGradientStops[2]];
  return `${Math.round(from[0] + (to[0] - from[0]) * localPosition)},${Math.round(from[1] + (to[1] - from[1]) * localPosition)},${Math.round(from[2] + (to[2] - from[2]) * localPosition)}`;
}

type Particle = {
  /** Posição final, dentro do símbolo. */
  targetX: number;
  targetY: number;
  /** Posição atual. */
  x: number;
  y: number;
  /** Posição de partida, espalhada em volta do símbolo. */
  startX: number;
  startY: number;
  /** Caractere desenhado; vazio para um quadradinho. */
  glyph: string;
  /** Lado do quadradinho (0 quando é caractere). */
  size: number;
  alpha: number;
  /** Atraso da chegada, em ms. */
  delay: number;
  /** Cor no formato `"r,g,b"`. */
  rgb: string;
};

const easeOutQuart = (progress: number) => 1 - (1 - progress) ** 4;

export type NetunoParticleMarkProps = {
  className?: string;
  /** Largura do símbolo em relação à largura do contêiner. */
  scale?: number;
  children?: ReactNode;
};

/**
 * Símbolo da Netuno formado por partículas que se juntam quando ele entra na tela,
 * com uma órbita em volta e partículas que se afastam do ponteiro.
 */
export function NetunoParticleMark({ className = "", scale = 0.62, children }: NetunoParticleMarkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let particles: Particle[] = [];
    let centerX = 0;
    let centerY = 0;
    let orbitRadius = 0;
    let startTime = -1;
    let frameId = 0;
    let isVisible = false;
    const pointer = {
      x: -9999,
      y: -9999,
    };

    // Ajusta o canvas ao contêiner e recria as partículas a partir dos pixels do símbolo.
    const setup = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const markWidth = Math.min(width * (width < 640 ? Math.max(scale, 0.7) : scale), height * 1.45, 760);
      const markHeight = (97 / 174) * markWidth;
      centerX = width / 2;
      centerY = height * 0.52;
      orbitRadius = markWidth * 0.62;

      const maskCanvas = document.createElement("canvas");
      maskCanvas.width = Math.ceil(markWidth);
      maskCanvas.height = Math.ceil(markHeight);
      const maskContext = maskCanvas.getContext("2d");
      if (!maskContext) return;
      maskContext.scale(markWidth / 174, markHeight / 97);
      maskContext.fillStyle = "#000";
      netunoSymbolPaths.forEach((path) => maskContext.fill(new Path2D(path)));
      const maskPixels = maskContext.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
      const gridStep = width < 640 ? 4.5 : markWidth > 560 ? 6 : 5.5;

      particles = [];
      // Gerador pseudoaleatório com semente fixa: o desenho é sempre o mesmo.
      let seed = 3;
      const random = () => {
        seed = (seed * 16807) % 0x7fffffff;
        return seed / 0x7fffffff;
      };
      for (let gridY = 0; gridY < maskCanvas.height; gridY += gridStep)
        for (let gridX = 0; gridX < maskCanvas.width; gridX += gridStep) {
          const sampleX = gridX + (random() - 0.5) * gridStep * 0.5;
          const sampleY = gridY + (random() - 0.5) * gridStep * 0.5;
          const pixelAlpha = maskPixels[(Math.floor(sampleY) * maskCanvas.width + Math.floor(sampleX)) * 4 + 3] ?? 0;
          if (pixelAlpha < 128) continue;
          const targetX = centerX - markWidth / 2 + sampleX;
          const targetY = centerY - markHeight / 2 + sampleY;
          const startAngle = random() * Math.PI * 2;
          const startDistance = Math.max(width, height) * (0.45 + random() * 0.5);
          const isGlyph = random() < 0.16;
          // A ordem das chamadas a `random()` define o desenho: não reordenar.
          particles.push({
            targetX,
            targetY,
            x: targetX,
            y: targetY,
            startX: centerX + Math.cos(startAngle) * startDistance,
            startY: centerY + Math.sin(startAngle) * startDistance * 0.6,
            glyph: isGlyph ? particleGlyphs[Math.floor(random() * 11)] : "",
            size: isGlyph ? 0 : 1.2 + random() * 1.5,
            alpha: 0.45 + random() * 0.55,
            delay: (sampleX / maskCanvas.width) * 520 + random() * 260,
            rgb: brandGradientRgbAt(Math.min(1, Math.max(0, sampleX / maskCanvas.width))),
          });
        }
    };

    const draw = (time: number) => {
      frameId = 0;
      const elapsed = startTime < 0 ? 0 : (time - startTime) / 1e3;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);
      const orbitTilt = -0.32;
      const orbitRadiusX = orbitRadius * 1.12;
      const orbitRadiusY = orbitRadius * 0.24;
      const orbitProgress = reducedMotion ? 1 : easeOutQuart(Math.min(1, Math.max(0, (elapsed - 0.9) / 1.4)));

      // Desenha a metade de trás (isFront = false) ou da frente da órbita, com o satélite.
      const drawOrbit = (isFront: boolean) => {
        for (let step = 0; step < 150; step++) {
          const angle = (step / 150) * Math.PI * 2 + elapsed * 0.12;
          const sinAngle = Math.sin(angle);
          if ((isFront ? sinAngle < 0 : sinAngle >= 0) || step / 150 > orbitProgress) continue;
          const ellipseX = Math.cos(angle) * orbitRadiusX;
          const ellipseY = sinAngle * orbitRadiusY;
          const pointX = centerX + ellipseX * Math.cos(orbitTilt) - ellipseY * Math.sin(orbitTilt);
          const pointY = centerY + ellipseX * Math.sin(orbitTilt) + ellipseY * Math.cos(orbitTilt);
          context.fillStyle = `rgba(29,29,244,${isFront ? 0.55 : 0.22})`;
          context.fillRect(pointX - 0.9, pointY - 0.9, 1.8, 1.8);
        }
        const satelliteAngle = elapsed * 0.45 + 1.2;
        const sinSatellite = Math.sin(satelliteAngle);
        if ((isFront ? sinSatellite >= 0 : sinSatellite < 0) && orbitProgress > 0.98) {
          const ellipseX = Math.cos(satelliteAngle) * orbitRadiusX;
          const ellipseY = sinSatellite * orbitRadiusY;
          const satelliteX = centerX + ellipseX * Math.cos(orbitTilt) - ellipseY * Math.sin(orbitTilt);
          const satelliteY = centerY + ellipseX * Math.sin(orbitTilt) + ellipseY * Math.cos(orbitTilt);
          const glow = context.createRadialGradient(satelliteX, satelliteY, 0, satelliteX, satelliteY, 16);
          glow.addColorStop(0, "rgba(106,77,255,.55)");
          glow.addColorStop(1, "rgba(106,77,255,0)");
          context.fillStyle = glow;
          context.fillRect(satelliteX - 16, satelliteY - 16, 32, 32);
          context.fillStyle = "#1d1df4";
          context.beginPath();
          context.arc(satelliteX, satelliteY, 4.2, 0, Math.PI * 2);
          context.fill();
        }
      };

      drawOrbit(false);
      context.font = "600 9px ui-monospace, SFMono-Regular, Menlo, monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";
      for (const particle of particles) {
        const progress = reducedMotion
          ? 1
          : easeOutQuart(Math.min(1, Math.max(0, (elapsed * 1e3 - particle.delay) / 1500)));
        const wave = reducedMotion ? 0 : Math.sin(elapsed * 0.9 + particle.targetY * 0.045) * 1.6;
        let goalX = particle.startX + (particle.targetX + wave - particle.startX) * progress;
        let goalY = particle.startY + (particle.targetY - particle.startY) * progress;
        // Afasta as partículas num raio de 80px em volta do ponteiro.
        const deltaX = goalX - pointer.x;
        const deltaY = goalY - pointer.y;
        const distanceSquared = deltaX * deltaX + deltaY * deltaY;
        if (distanceSquared < 6400) {
          const push = (1 - Math.sqrt(distanceSquared) / 80) * 14;
          const inverseDistance = 1 / (Math.sqrt(distanceSquared) || 1);
          goalX += deltaX * inverseDistance * push;
          goalY += deltaY * inverseDistance * push;
        }
        particle.x += (goalX - particle.x) * 0.25;
        particle.y += (goalY - particle.y) * 0.25;
        const alpha = particle.alpha * (0.25 + 0.75 * progress);
        context.fillStyle = `rgba(${particle.rgb},${alpha})`;
        if (particle.glyph) {
          context.fillText(particle.glyph, particle.x, particle.y);
        } else {
          context.fillRect(particle.x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size);
        }
      }
      drawOrbit(true);

      if (!reducedMotion && isVisible) frameId = requestAnimationFrame(draw);
    };

    setup();
    const resizeObserver = new ResizeObserver(() => {
      setup();
      if (!frameId) frameId = requestAnimationFrame(draw);
    });
    resizeObserver.observe(container);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && startTime < 0) startTime = performance.now();
        if (isVisible && !frameId) frameId = requestAnimationFrame(draw);
      },
      {
        threshold: 0.15,
      },
    );
    intersectionObserver.observe(container);

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };
    const handlePointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [scale]);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <canvas ref={canvasRef} className="absolute inset-0" aria-hidden />
      {children}
    </div>
  );
}
