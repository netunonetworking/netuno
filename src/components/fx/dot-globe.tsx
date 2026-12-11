"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

/** Latitude e longitude, em graus. */
export type GeoCoordinate = readonly [latitude: number, longitude: number];

/** Cidades destacadas no globo (Curitiba, São Paulo, Rio, Brasília, Porto Alegre, Fortaleza). */
export const dotGlobeCityCoords: readonly GeoCoordinate[] = [
  [-25.43, -49.27],
  [-23.55, -46.63],
  [-22.9, -43.2],
  [-15.79, -47.88],
  [-30.03, -51.23],
  [-3.73, -38.52],
];

/** Ponto 3D na esfera unitária, ou ponto projetado (x e y na tela, z como profundidade). */
type Vector3 = [number, number, number];

export type DotGlobeCanvasProps = {
  className?: string;
};

/** Globo de pontos girando devagar, com as cidades destacadas, desenhado em canvas 2D. */
export function DotGlobeCanvas({ className = "" }: DotGlobeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    // Pontos distribuídos na esfera pela espiral de Fibonacci.
    const spherePoints: Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let index = 0; index < 1400; index++) {
      const y = 1 - (index / 1399) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * index;
      spherePoints.push([Math.cos(theta) * ringRadius, y, Math.sin(theta) * ringRadius]);
    }
    const cityPoints = dotGlobeCityCoords.map(([latitude, longitude]): Vector3 => {
      const latitudeRadians = (latitude * Math.PI) / 180;
      const longitudeRadians = (longitude * Math.PI) / 180;
      return [
        Math.cos(latitudeRadians) * Math.cos(longitudeRadians),
        Math.sin(latitudeRadians),
        Math.cos(latitudeRadians) * Math.sin(longitudeRadians),
      ];
    });

    let frameId = 0;
    let isVisible = true;
    const reducedMotion = prefersReducedMotion();
    const startTime = performance.now();

    const draw = (time: number) => {
      frameId = 0;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.floor(width * pixelRatio)) {
        canvas.width = Math.floor(width * pixelRatio);
        canvas.height = Math.floor(height * pixelRatio);
      }
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      context.clearRect(0, 0, width, height);

      const globeRadius = Math.min(width * 0.42, height * 0.9);
      const centerX = width / 2;
      const centerY = height * 0.98;
      const yaw = reducedMotion ? -2.45 : -2.75 + ((time - startTime) / 1e3) * 0.035;
      const pitch = -0.62;

      // Gira o ponto (yaw, depois pitch) e projeta na tela; z > 0 é a face visível.
      const project = (point: Vector3): Vector3 => {
        let [x, y, z] = point;
        const cosYaw = Math.cos(yaw);
        const sinYaw = Math.sin(yaw);
        [x, z] = [x * cosYaw + z * sinYaw, -x * sinYaw + z * cosYaw];
        const cosPitch = Math.cos(pitch);
        const sinPitch = Math.sin(pitch);
        [y, z] = [y * cosPitch - z * sinPitch, y * sinPitch + z * cosPitch];
        return [centerX + x * globeRadius, centerY - y * globeRadius, z];
      };

      for (const point of spherePoints) {
        const [screenX, screenY, depth] = project(point);
        if (depth < -0.05) continue;
        const alpha = 0.16 + depth * 0.5;
        context.fillStyle = `rgba(16,16,26,${alpha})`;
        const size = 1.2 + depth * 1.3;
        context.fillRect(screenX - size / 2, screenY - size / 2, size, size);
      }
      for (const point of cityPoints) {
        const [screenX, screenY, depth] = project(point);
        if (depth < 0.05) continue;
        context.fillStyle = "rgba(29,29,244,.18)";
        context.beginPath();
        context.arc(screenX, screenY, 12, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#1d1df4";
        context.beginPath();
        context.arc(screenX, screenY, 4.5, 0, Math.PI * 2);
        context.fill();
      }

      if (!reducedMotion && isVisible) frameId = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !frameId) frameId = requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    frameId = requestAnimationFrame(draw);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
  );
}
