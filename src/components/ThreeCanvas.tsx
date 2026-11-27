import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useThreeScroll } from '../context/ScrollContext';
import { useTheme } from '../context/ThemeContext';

/**
 * Full-viewport WebGL canvas driven by Three.js.
 * Synchronizes a 3D camera, ambient spatial particle field, and subtle architectural
 * wireframe accents with the static scroll engine so the entire viewport travels
 * smoothly through 3D space without disturbing the exact Figma visual composition.
 */
export const ThreeCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollStateRef } = useThreeScroll();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, 14);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Subtle spatial particle field spanning the full vertical camera travel
    const particleCount = 160;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Exact Figma hero gradient palette: purple #9845E8, cyan #33D2FF, pink #DD5789
    const paletteDark = [
      new THREE.Color('#9845E8'),
      new THREE.Color('#33D2FF'),
      new THREE.Color('#DD5789'),
      new THREE.Color('#6CACE4'),
    ];
    const paletteLight = [
      new THREE.Color('#9845E8'),
      new THREE.Color('#004E93'),
      new THREE.Color('#DD5789'),
      new THREE.Color('#33D2FF'),
    ];

    const seedValues: number[] = [];
    for (let i = 0; i < particleCount; i++) {
      // Spread particles along X (-16..16), Y (6..-46 matching vertical camera travel), Z (-16..3)
      const x = (Math.random() - 0.5) * 30;
      const y = 6 - Math.random() * 52;
      const z = -14 + Math.random() * 16;
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      seedValues.push(i % 4);
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Subtle architectural geometric wireframe accents drifting along scroll sections
    const accentGroup = new THREE.Group();
    const shapes: THREE.LineSegments[] = [];
    const wireMaterial = new THREE.LineBasicMaterial({
      color: '#6CACE4',
      transparent: true,
      opacity: 0.08,
    });

    const shapeConfigs = [
      { geo: new THREE.IcosahedronGeometry(2.4, 0), pos: [8.5, -1.5, -6] as const },
      { geo: new THREE.OctahedronGeometry(2.1, 0), pos: [-9.2, -11.5, -7] as const },
      { geo: new THREE.BoxGeometry(2.8, 2.8, 2.8), pos: [9.0, -23.0, -8] as const },
      { geo: new THREE.IcosahedronGeometry(2.2, 0), pos: [-8.8, -34.5, -6.5] as const },
    ];

    shapeConfigs.forEach(({ geo, pos }) => {
      const edges = new THREE.EdgesGeometry(geo);
      const line = new THREE.LineSegments(edges, wireMaterial);
      line.position.set(pos[0], pos[1], pos[2]);
      accentGroup.add(line);
      shapes.push(line);
      geo.dispose();
    });

    scene.add(accentGroup);

    const applyThemePalette = (mode: 'dark' | 'light') => {
      const activePalette = mode === 'dark' ? paletteDark : paletteLight;
      const colorAttr = particleGeometry.getAttribute('color') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const c = activePalette[seedValues[i]];
        colorAttr.setXYZ(i, c.r, c.g, c.b);
      }
      colorAttr.needsUpdate = true;

      particleMaterial.opacity = mode === 'dark' ? 0.32 : 0.24;
      wireMaterial.color.set(mode === 'dark' ? '#6CACE4' : '#004E93');
      wireMaterial.opacity = mode === 'dark' ? 0.075 : 0.065;
    };

    applyThemePalette(themeRef.current);
    let lastAppliedTheme = themeRef.current;

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    const clock = new THREE.Clock();
    let smoothCamX = 0;
    let smoothCamY = 0;
    let smoothTilt = 0;
    let rafId = 0;

    const renderLoop = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const s = scrollStateRef.current;

      if (themeRef.current !== lastAppliedTheme) {
        applyThemePalette(themeRef.current);
        lastAppliedTheme = themeRef.current;
      }

      // Map virtual scroll progress to vertical Three.js camera travel
      const targetCamY = -s.progress * 36 + s.pointerY * 0.45;
      const targetCamX = s.pointerX * 0.65;
      const clampedVel = THREE.MathUtils.clamp(s.velocity / 2400, -1, 1);

      smoothCamX = THREE.MathUtils.damp(smoothCamX, targetCamX, 4.5, dt);
      smoothCamY = THREE.MathUtils.damp(smoothCamY, targetCamY, 6.0, dt);
      smoothTilt = THREE.MathUtils.damp(smoothTilt, clampedVel * 0.035, 5.5, dt);

      camera.position.x = smoothCamX;
      camera.position.y = smoothCamY;
      camera.position.z = 14 + Math.abs(smoothTilt) * 8;
      camera.rotation.x = -smoothTilt;
      camera.rotation.y = -smoothCamX * 0.025;

      // Gentle ambient rotation
      particles.rotation.y = elapsed * 0.015;
      shapes.forEach((shape, idx) => {
        shape.rotation.x = elapsed * (0.09 + idx * 0.02) + s.progress * 2.2;
        shape.rotation.y = elapsed * (0.12 + idx * 0.015) - s.progress * 1.6;
      });

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      particleGeometry.dispose();
      particleMaterial.dispose();
      shapes.forEach((s) => s.geometry.dispose());
      wireMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollStateRef]);

  return <div ref={containerRef} className="three-canvas-layer" aria-hidden="true" />;
};
