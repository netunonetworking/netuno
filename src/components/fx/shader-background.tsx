"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/hooks";

/** Triângulo que cobre a tela inteira; o desenho todo acontece no fragment shader. */
export const shaderBackgroundVertexSource = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

/**
 * Superfície ondulada (soma de senos) iluminada pela derivada em x, nas cores da paleta.
 * Uniforms: `r` resolução, `t` tempo (s), `dark` variante, `ang` rotação (rad), `k` contraste da luz,
 * `fq` escala horizontal das ondas, `c0`/`c1`/`c2` cores da sombra à luz, `bg` fundo da variante clara.
 */
export const shaderBackgroundFragmentSource = `precision highp float;
uniform vec2 r;uniform float t;uniform float dark;uniform float ang;uniform float k;uniform float fq;
uniform vec3 c0;uniform vec3 c1;uniform vec3 c2;uniform vec3 bg;
float h(float x,float y){
  float v=0.;
  v+=sin(x*5.2+t*.16+sin(y*1.6+t*.11)*.9)*.55;
  v+=sin(x*11.3-t*.23+sin(y*2.4-t*.14)*1.1)*.28;
  v+=sin(x*23.0+t*.31+y*.8)*.09;
  v+=sin(x*2.1-t*.07)*.35;
  return v;
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 q=uv-.5;q.x*=r.x/r.y;q.x*=fq;
  float ca=cos(ang),sa=sin(ang);
  q=vec2(ca*q.x-sa*q.y,sa*q.x+ca*q.y);
  float e=.002;
  float a=h(q.x,q.y);
  float d=(h(q.x+e,q.y)-a)/e;
  float light=clamp(.5+d*k,0.,1.);
  float fold=smoothstep(.15,.95,light);
  vec3 col=mix(c0,c1,fold);
  col=mix(col,c2,pow(max(light-.62,0.)/.38,2.2)*.95);
  float spec=pow(max(0.,1.-abs(d*.05-.42)*3.2),6.);
  col+=c2*spec*.12;
  if(dark<.5){
    float vg=smoothstep(.0,.35,uv.y)*smoothstep(1.,.62,uv.y);
    col=mix(bg,col,.35+.65*vg);
  } else {
    col*=.82+.25*smoothstep(0.,1.,uv.y);
  }
  gl_FragColor=vec4(col,1.);
}`;

export type ShaderBackgroundVariant = "light" | "dark";

/** Cor RGB com componentes de 0 a 1, no formato de `vec3` do GLSL. */
export type GlColor = [red: number, green: number, blue: number];

/** Cores do shader: `c0` (sombra), `c1` (meio-tom), `c2` (luz) e `bg` (fundo). */
export type ShaderBackgroundPalette = {
  c0: GlColor;
  c1: GlColor;
  c2: GlColor;
  bg: GlColor;
};

export const shaderBackgroundPalettes: Record<ShaderBackgroundVariant, ShaderBackgroundPalette> = {
  light: {
    c0: hexToGlColor("#dcdde6"),
    c1: hexToGlColor("#f3f2ef"),
    c2: hexToGlColor("#ffffff"),
    bg: hexToGlColor("#f3f2ef"),
  },
  dark: {
    c0: hexToGlColor("#03031c"),
    c1: hexToGlColor("#1010a8"),
    c2: hexToGlColor("#7f8bff"),
    bg: hexToGlColor("#070730"),
  },
};

/** Converte `#rrggbb` em `[r, g, b]` de 0 a 1. */
export function hexToGlColor(hex: string): GlColor {
  const value = parseInt(hex.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

export type ShaderBackgroundProps = {
  variant?: ShaderBackgroundVariant;
  /** Rotação das ondas, em graus. */
  angle?: number;
  className?: string;
  /** Aplica a animação de entrada do hero (`hero-bg-in`). */
  intro?: boolean;
  /** Multiplicador da velocidade da animação. */
  speed?: number;
};

/**
 * Fundo animado em WebGL que ocupa o pai (`absolute inset-0`). Enquanto o shader não desenha
 * (ou sem WebGL), fica o gradiente CSS equivalente.
 */
export function ShaderBackground({
  variant = "light",
  angle = 0,
  className = "",
  intro = false,
  speed = 1,
}: ShaderBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      antialias: false,
      premultipliedAlpha: false,
      alpha: true,
    });
    if (!gl) return;

    const reducedMotion = prefersReducedMotion();
    let isVisible = true;
    let frameId = 0;
    let isReady = false;
    let resolutionLocation: WebGLUniformLocation | null = null;
    let timeLocation: WebGLUniformLocation | null = null;
    // O tempo do shader começa em 12 s (fase inicial das ondas).
    const startTime = performance.now() - 12e3;

    // Compila e liga o programa, envia a geometria e os uniforms fixos. Retorna se deu certo.
    const setupProgram = (): boolean => {
      const compileShader = (type: GLenum, source: string): WebGLShader | null => {
        const shader = gl.createShader(type);
        if (!shader) return null;
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        return shader;
      };
      const program = gl.createProgram();
      const vertexShader = compileShader(gl.VERTEX_SHADER, shaderBackgroundVertexSource);
      if (!vertexShader) return false;
      gl.attachShader(program, vertexShader);
      const fragmentShader = compileShader(gl.FRAGMENT_SHADER, shaderBackgroundFragmentSource);
      if (!fragmentShader) return false;
      gl.attachShader(program, fragmentShader);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
      gl.useProgram(program);

      const vertexBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const positionLocation = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(positionLocation);
      gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

      const uniformLocation = (name: string) => gl.getUniformLocation(program, name);
      const palette = shaderBackgroundPalettes[variant];
      gl.uniform3fv(uniformLocation("c0"), palette.c0);
      gl.uniform3fv(uniformLocation("c1"), palette.c1);
      gl.uniform3fv(uniformLocation("c2"), palette.c2);
      gl.uniform3fv(uniformLocation("bg"), palette.bg);
      gl.uniform1f(uniformLocation("dark"), variant === "dark" ? 1 : 0);
      gl.uniform1f(uniformLocation("ang"), (angle * Math.PI) / 180);
      gl.uniform1f(uniformLocation("k"), variant === "dark" ? 0.04 : 0.055);
      gl.uniform1f(uniformLocation("fq"), variant === "dark" ? 0.5 : 1);
      resolutionLocation = uniformLocation("r");
      timeLocation = uniformLocation("t");
      return true;
    };

    const draw = (time: number) => {
      if (isReady && !gl.isContextLost()) {
        gl.uniform1f(timeLocation, ((time - startTime) / 1e3) * speed);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };

    // Ajusta a resolução do canvas (no máximo 1,25× a densidade da tela) ao tamanho exibido.
    const resize = () => {
      if (!isReady) return;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);
      const width = Math.max(1, Math.floor(canvas.clientWidth * pixelRatio));
      const height = Math.max(1, Math.floor(canvas.clientHeight * pixelRatio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
        gl.uniform2f(resolutionLocation, width, height);
        draw(performance.now());
      } else {
        gl.uniform2f(resolutionLocation, width, height);
      }
    };

    const tick = (time: number) => {
      frameId = 0;
      draw(time);
      if (!reducedMotion && isVisible) frameId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!frameId) frameId = requestAnimationFrame(tick);
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isReady = false;
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
    };

    const handleContextRestored = () => {
      isReady = setupProgram();
      canvas.width = 0;
      resize();
      startLoop();
    };

    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);
    isReady = setupProgram();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    resize();
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startLoop();
    });
    intersectionObserver.observe(canvas);
    startLoop();

    return () => {
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      // Libera o contexto quando o canvas saiu da página (o navegador limita quantos podem existir).
      if (!canvas.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [variant, angle, speed]);

  // Fallback em CSS, visível até o primeiro quadro do shader.
  const fallbackBackground =
    variant === "dark"
      ? "linear-gradient(100deg,#05052a,#1414c8 45%,#3a3ae8 60%,#05052a)"
      : "linear-gradient(100deg,#ecebe8,#fff 40%,#e8e8ee 60%,#f3f2ef)";
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none absolute inset-0 h-full w-full ${intro ? "hero-bg-in" : ""} ${className}`}
      style={{
        background: fallbackBackground,
      }}
    />
  );
}
