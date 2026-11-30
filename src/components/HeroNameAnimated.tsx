import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroNameAnimatedProps {
  text: string;
}

const ANIMATION_DURATION = 0.52; // ~0.5s total duration
const DROP_PADDING_TOP = 240; // Extra space above the h1 for the brutal drop
const DROP_PADDING_X = 90;
const DROP_PADDING_BOTTOM = 60;

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aStart;
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute float aDelay;
  attribute float aSize;

  uniform float uProgress;
  uniform float uPixelRatio;

  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;

    // Normalize per-particle local time within [0, 1]
    float localT = clamp((uProgress - aDelay) / max(0.001, 1.0 - aDelay), 0.0, 1.0);

    // Phase 1 (0.0 -> 0.58): brutal accelerated gravity drop
    // Phase 2 (0.58 -> 1.0): impact crumble rebound + snappy magnetic assembly
    float dropT = clamp(localT / 0.58, 0.0, 1.0);
    float dropEase = dropT * dropT * dropT; // heavy cubic gravity slam

    float assembleT = clamp((localT - 0.58) / 0.42, 0.0, 1.0);
    float invAssemble = 1.0 - assembleT;
    float assembleEase = 1.0 - invAssemble * invAssemble * invAssemble * invAssemble; // easeOutQuart

    // Base position drops from aStart to aTarget
    vec3 pos = mix(aStart, aTarget, dropEase);

    // Impact burst right when it hits (~0.58), then snaps rapidly into exact letter form
    float impactBell = sin(assembleT * 3.14159265) * (1.0 - assembleEase);
    pos += aScatter * impactBell * 1.15;

    // Subtle vertical squash on impact
    pos.y -= impactBell * 6.0;

    // Fade in fast at start of drop
    vAlpha = smoothstep(0.0, 0.14, localT);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Slightly larger shards while falling/crumbled, tightening into crisp text pixels
    float sizeBoost = 1.0 + (1.0 - assembleEase) * 0.45;
    gl_PointSize = aSize * sizeBoost * uPixelRatio;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    // Crisp square/shard particle with subtle soft edge
    vec2 uv = gl_PointCoord - vec2(0.5);
    float edge = max(abs(uv.x), abs(uv.y));
    if (edge > 0.5) discard;
    float alpha = smoothstep(0.5, 0.32, edge) * vAlpha;
    gl_FragColor = vec4(vColor, alpha);
  }
`;

export const HeroNameAnimated: React.FC<HeroNameAnimatedProps> = ({ text }) => {
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<'animating' | 'fading' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'animating';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const h1 = h1Ref.current;
    const host = canvasHostRef.current;
    if (!h1 || !host) return;

    let disposed = false;
    let started = false;
    let rafId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;

    const startAnimation = () => {
      if (disposed || started || !h1 || !host) return;
      started = true;

      const rect = h1.getBoundingClientRect();
      const textWidth = Math.ceil(rect.width);
      const textHeight = Math.ceil(rect.height);

      if (textWidth <= 0 || textHeight <= 0) {
        setPhase('done');
        return;
      }

      const style = window.getComputedStyle(h1);
      const fontSize = parseFloat(style.fontSize) || 96;
      const fontWeight = style.fontWeight || '500';
      const fontFamily = style.fontFamily || 'Inter, sans-serif';
      const letterSpacing = style.letterSpacing || 'normal';

      // Sample the exact text & gradient on an offscreen 2D canvas
      const offscreen = document.createElement('canvas');
      offscreen.width = textWidth;
      offscreen.height = textHeight;
      const ctx = offscreen.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        setPhase('done');
        return;
      }

      ctx.clearRect(0, 0, textWidth, textHeight);
      ctx.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      if ('letterSpacing' in ctx) {
        (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          letterSpacing;
      }

      // Exact Figma hero gradient: 88.61deg, #9845E8 -> #33D2FF -> #DD5789
      const grad = ctx.createLinearGradient(0, 0, textWidth, 0);
      grad.addColorStop(0.0172, 'rgb(152, 69, 232)');
      grad.addColorStop(0.5405, 'rgb(51, 210, 255)');
      grad.addColorStop(0.9978, 'rgb(221, 87, 137)');
      ctx.fillStyle = grad;
      ctx.fillText(text, 0, textHeight * 0.52);

      const imageData = ctx.getImageData(0, 0, textWidth, textHeight).data;

      // Adaptive sampling step so we get dense, crisp particles without overloading GPU
      const step = textWidth > 600 ? 3 : 2;
      const targets: number[] = [];
      const starts: number[] = [];
      const scatters: number[] = [];
      const colors: number[] = [];
      const delays: number[] = [];
      const sizes: number[] = [];

      const canvasWidth = textWidth + DROP_PADDING_X * 2;
      const canvasHeight = textHeight + DROP_PADDING_TOP + DROP_PADDING_BOTTOM;

      // Orthographic coordinates: origin at center of canvas
      const offsetX = -canvasWidth / 2 + DROP_PADDING_X;
      const offsetY = canvasHeight / 2 - DROP_PADDING_TOP;

      for (let y = 0; y < textHeight; y += step) {
        for (let x = 0; x < textWidth; x += step) {
          const idx = (y * textWidth + x) * 4;
          const alpha = imageData[idx + 3];
          if (alpha < 60) continue;

          const tx = offsetX + x;
          const ty = offsetY - y;

          targets.push(tx, ty, 0);

          // Crumbled/shattered starting position high above the h1
          const spreadX = (Math.random() - 0.5) * 140;
          const dropY = DROP_PADDING_TOP * (0.72 + Math.random() * 0.55);
          starts.push(tx + spreadX, ty + dropY, 0);

          // Micro impact burst vector when slamming down
          const burstAngle = Math.random() * Math.PI * 2;
          const burstMag = 10 + Math.random() * 28;
          scatters.push(
            Math.cos(burstAngle) * burstMag,
            Math.sin(burstAngle) * burstMag * 0.65,
            0
          );

          colors.push(
            imageData[idx] / 255,
            imageData[idx + 1] / 255,
            imageData[idx + 2] / 255
          );

          // Tight stagger (0..0.12) so the whole word slams down together in ~0.5s
          const horizontalRatio = x / Math.max(1, textWidth);
          delays.push(horizontalRatio * 0.06 + Math.random() * 0.06);

          sizes.push(step * (1.05 + Math.random() * 0.35));
        }
      }

      if (targets.length === 0) {
        setPhase('done');
        return;
      }

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(
        -canvasWidth / 2,
        canvasWidth / 2,
        canvasHeight / 2,
        -canvasHeight / 2,
        0.1,
        10
      );
      camera.position.z = 5;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(dpr);
      renderer.setSize(canvasWidth, canvasHeight);
      renderer.setClearColor(0x000000, 0);

      host.innerHTML = '';
      host.appendChild(renderer.domElement);

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(targets, 3));
      geometry.setAttribute('aTarget', new THREE.Float32BufferAttribute(targets, 3));
      geometry.setAttribute('aStart', new THREE.Float32BufferAttribute(starts, 3));
      geometry.setAttribute('aScatter', new THREE.Float32BufferAttribute(scatters, 3));
      geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('aDelay', new THREE.Float32BufferAttribute(delays, 1));
      geometry.setAttribute('aSize', new THREE.Float32BufferAttribute(sizes, 1));

      material = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uProgress: { value: 0 },
          uPixelRatio: { value: dpr },
        },
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const startTime = performance.now();
      let triggeredFade = false;

      const tick = (now: number) => {
        if (disposed || !renderer || !material) return;

        const elapsedSec = (now - startTime) / 1000;
        const progress = Math.min(elapsedSec / ANIMATION_DURATION, 1);

        material.uniforms.uProgress.value = progress;
        renderer.render(scene, camera);

        if (progress >= 0.88 && !triggeredFade) {
          triggeredFade = true;
          setPhase('fading');
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          // Allow the quick crossfade to finish before tearing down WebGL
          window.setTimeout(() => {
            if (!disposed) {
              setPhase('done');
            }
          }, 90);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    // Wait for web fonts to be ready (with a short safety timeout) so metrics match
    const fontTimeout = window.setTimeout(startAnimation, 180);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        window.clearTimeout(fontTimeout);
        startAnimation();
      });
    }

    return () => {
      disposed = true;
      window.clearTimeout(fontTimeout);
      window.cancelAnimationFrame(rafId);
      geometry?.dispose();
      material?.dispose();
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement.parentNode) {
          renderer.domElement.parentNode.removeChild(renderer.domElement);
        }
      }
    };
  }, [text]);

  return (
    <div className="hero-name-stage">
      <div className="hero-name-anchor">
        <h1
          ref={h1Ref}
          className={`hero-name ${
            phase === 'animating'
              ? 'hero-name--hidden'
              : phase === 'fading'
              ? 'hero-name--revealing'
              : 'hero-name--visible'
          }`}
        >
          {text}
        </h1>
        {phase !== 'done' && (
          <div
            ref={canvasHostRef}
            className={`hero-name-canvas-host ${
              phase === 'fading' ? 'hero-name-canvas-host--fading' : ''
            }`}
            aria-hidden="true"
          />
        )}
      </div>
    </div>
  );
};
