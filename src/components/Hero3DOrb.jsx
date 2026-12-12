import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';

const skillBadges = [
  {
    name: 'PYTHON',
    color: '#C92336',
    dotColor: 'bg-[#C92336] dark:bg-[#D72638]',
    positionClasses: 'top-4 left-2 sm:top-6 sm:left-4',
    animationClass: 'animate-float',
    borderClass: 'border-[#DED6CE] dark:border-[#D72638]/50',
  },
  {
    name: 'JAVASCRIPT',
    color: '#7E1C2A',
    dotColor: 'bg-[#7E1C2A] dark:bg-[#E8DCC6]',
    positionClasses: 'top-8 right-2 sm:top-8 sm:right-6',
    animationClass: 'animate-float-slow',
    borderClass: 'border-[#DED6CE] dark:border-[#E8DCC6]/50',
  },
  {
    name: 'HTML',
    color: '#C92336',
    dotColor: 'bg-[#C92336] dark:bg-[#D72638]',
    positionClasses: 'top-1/2 -translate-y-1/2 left-0 sm:left-2',
    animationClass: 'animate-float-reverse',
    borderClass: 'border-[#DED6CE] dark:border-[#D72638]/50',
  },
  {
    name: 'CSS',
    color: '#7E1C2A',
    dotColor: 'bg-[#7E1C2A] dark:bg-[#8B1E2D]',
    positionClasses: 'top-1/2 -translate-y-1/2 right-0 sm:right-2',
    animationClass: 'animate-float',
    borderClass: 'border-[#DED6CE] dark:border-[#8B1E2D]/50',
  },
  {
    name: 'SQL',
    color: '#D8C7AD',
    dotColor: 'bg-[#D8C7AD] dark:bg-[#E8DCC6]',
    positionClasses: 'bottom-4 left-1/2 -translate-x-1/2 sm:bottom-6',
    animationClass: 'animate-float-slow',
    borderClass: 'border-[#DED6CE] dark:border-[#E8DCC6]/50',
  },
];

export default function Hero3DOrb({ theme }) {
  const mountRef = useRef(null);
  const themeUpdaterRef = useRef(null);
  const [hasWebGLError, setHasWebGLError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 450;
    let height = container.clientHeight || 450;
    let renderer, animationFrameId;

    try {
      // Scene, Camera, Renderer
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
      camera.position.z = 7;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Group for mouse rotation
      const mainGroup = new THREE.Group();
      scene.add(mainGroup);

      const isInitiallyDark = document.documentElement.classList.contains('dark');

      // 1. Core Sphere
      const coreGeo = new THREE.SphereGeometry(1.35, 36, 36);
      const coreMat = new THREE.MeshPhongMaterial({
        color: isInitiallyDark ? 0x16161B : 0xECE7E0,
        emissive: isInitiallyDark ? 0x0B0B0E : 0xFFFFFF,
        emissiveIntensity: isInitiallyDark ? 0.55 : 0.18,
        specular: isInitiallyDark ? 0xE8DCC6 : 0xD8C7AD,
        shininess: 90,
        transparent: true,
        opacity: 0.95,
      });
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      mainGroup.add(coreMesh);

      // 2. Outer Wireframe Icosahedron
      const wireGeo = new THREE.IcosahedronGeometry(1.95, 2);
      const wireMat = new THREE.MeshBasicMaterial({
        color: isInitiallyDark ? 0x8B1E2D : 0xC92336,
        wireframe: true,
        transparent: true,
        opacity: isInitiallyDark ? 0.55 : 0.45,
      });
      const wireMesh = new THREE.Mesh(wireGeo, wireMat);
      mainGroup.add(wireMesh);

      // 3. Dense Synapse Points on Vertices
      const pointsMat = new THREE.PointsMaterial({
        color: isInitiallyDark ? 0xD72638 : 0xC92336,
        size: 0.095,
        transparent: true,
        opacity: 0.95,
      });
      const pointsMesh = new THREE.Points(wireGeo, pointsMat);
      mainGroup.add(pointsMesh);

      // 4. Orbiting Rings
      const ringGeo1 = new THREE.TorusGeometry(2.55, 0.025, 16, 100);
      const ringMat1 = new THREE.MeshBasicMaterial({
        color: isInitiallyDark ? 0xD72638 : 0xC92336,
        transparent: true,
        opacity: 0.75,
      });
      const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
      ring1.rotation.x = Math.PI / 3;
      ring1.rotation.y = Math.PI / 6;
      mainGroup.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(2.8, 0.02, 16, 100);
      const ringMat2 = new THREE.MeshBasicMaterial({
        color: isInitiallyDark ? 0xE8DCC6 : 0xD8C7AD,
        transparent: true,
        opacity: 0.65,
      });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = -Math.PI / 4;
      ring2.rotation.y = -Math.PI / 3;
      mainGroup.add(ring2);

      // 5. Cloud of floating orbital particles
      const particleCount = 180;
      const particlePositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i += 3) {
        const radius = 2.1 + Math.random() * 1.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);

        particlePositions[i] = radius * Math.sin(phi) * Math.cos(theta);
        particlePositions[i + 1] = radius * Math.sin(phi) * Math.sin(theta);
        particlePositions[i + 2] = radius * Math.cos(phi);
      }

      const particleGeo = new THREE.BufferGeometry();
      particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({
        color: isInitiallyDark ? 0xE8DCC6 : 0x7E1C2A,
        size: 0.05,
        transparent: true,
        opacity: 0.85,
      });
      const particleCloud = new THREE.Points(particleGeo, particleMat);
      mainGroup.add(particleCloud);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
      scene.add(ambientLight);

      const pointLight1 = new THREE.PointLight(isInitiallyDark ? 0xD72638 : 0xC92336, 3.2, 50);
      pointLight1.position.set(5, 5, 5);
      scene.add(pointLight1);

      const pointLight2 = new THREE.PointLight(isInitiallyDark ? 0x8B1E2D : 0xD8C7AD, 2.5, 50);
      pointLight2.position.set(-5, -5, 3);
      scene.add(pointLight2);

      // Theme update function
      const applyTheme = (isDark) => {
        coreMat.color.setHex(isDark ? 0x16161B : 0xECE7E0);
        coreMat.emissive.setHex(isDark ? 0x0B0B0E : 0xFFFFFF);
        coreMat.emissiveIntensity = isDark ? 0.55 : 0.18;
        coreMat.specular.setHex(isDark ? 0xE8DCC6 : 0xD8C7AD);

        wireMat.color.setHex(isDark ? 0x8B1E2D : 0xC92336);
        wireMat.opacity = isDark ? 0.55 : 0.45;

        pointsMat.color.setHex(isDark ? 0xD72638 : 0xC92336);
        ringMat1.color.setHex(isDark ? 0xD72638 : 0xC92336);
        ringMat2.color.setHex(isDark ? 0xE8DCC6 : 0xD8C7AD);
        particleMat.color.setHex(isDark ? 0xE8DCC6 : 0x7E1C2A);

        pointLight1.color.setHex(isDark ? 0xD72638 : 0xC92336);
        pointLight2.color.setHex(isDark ? 0x8B1E2D : 0xD8C7AD);
      };

      themeUpdaterRef.current = applyTheme;

      // Mouse Interaction Tracking
      let targetRotationX = 0;
      let targetRotationY = 0;
      let currentRotationX = 0;
      let currentRotationY = 0;

      const handleMouseMove = (event) => {
        const rect = container.getBoundingClientRect();
        const x = (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
        const y = (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

        targetRotationY = x * 0.75;
        targetRotationX = -y * 0.75;
      };

      window.addEventListener('mousemove', handleMouseMove);

      const handleResize = () => {
        if (!container) return;
        width = container.clientWidth;
        height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      };

      window.addEventListener('resize', handleResize);

      // Animation Loop
      let clock = new THREE.Clock();

      const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Autonomous rotation
        wireMesh.rotation.y = elapsedTime * 0.2;
        wireMesh.rotation.x = elapsedTime * 0.1;
        pointsMesh.rotation.y = elapsedTime * 0.2;
        pointsMesh.rotation.x = elapsedTime * 0.1;

        coreMesh.rotation.y = -elapsedTime * 0.15;
        ring1.rotation.z = elapsedTime * 0.15;
        ring2.rotation.z = -elapsedTime * 0.12;

        particleCloud.rotation.y = elapsedTime * 0.08;

        // Pulse core scale gently
        const pulse = 1 + Math.sin(elapsedTime * 1.5) * 0.035;
        coreMesh.scale.set(pulse, pulse, pulse);

        // Smooth mouse damping
        currentRotationX += (targetRotationX - currentRotationX) * 0.05;
        currentRotationY += (targetRotationY - currentRotationY) * 0.05;

        mainGroup.rotation.x = currentRotationX;
        mainGroup.rotation.y = currentRotationY;

        renderer.render(scene, camera);
        animationFrameId = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
        if (renderer && renderer.domElement && container.contains(renderer.domElement)) {
          container.removeChild(renderer.domElement);
        }
        if (renderer) renderer.dispose();
      };
    } catch (err) {
      console.warn('WebGL initialization failed in Hero3DOrb, using CSS fallback:', err);
      setHasWebGLError(true);
    }
  }, []);

  // Update theme whenever theme prop or DOM class changes
  useEffect(() => {
    const isDark = theme ? theme === 'dark' : document.documentElement.classList.contains('dark');
    if (themeUpdaterRef.current) {
      themeUpdaterRef.current(isDark);
    }
  }, [theme]);

  // Also attach a MutationObserver to catch instant dark class toggles
  useEffect(() => {
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains('dark');
      if (themeUpdaterRef.current) {
        themeUpdaterRef.current(isDark);
      }
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full h-[400px] sm:h-[460px] md:h-[500px] flex items-center justify-center select-none">
      {/* Ambient background glow */}
      <div className="absolute w-72 h-72 rounded-full bg-gradient-to-r from-[#C92336]/15 via-[#7E1C2A]/10 to-[#D8C7AD]/15 dark:from-[#D72638]/20 dark:via-[#8B1E2D]/15 dark:to-[#E8DCC6]/15 blur-[85px] pointer-events-none animate-pulse-slow" />
      
      {/* 3D Canvas Mount */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing flex items-center justify-center">
        {hasWebGLError && (
          <div className="w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-[#C92336]/40 dark:border-[#D72638]/50 bg-gradient-to-tr from-[#ECE7E0] via-white to-[#F5F2ED] dark:from-[#16161B] dark:via-[#0B0B0E] dark:to-[#1E1E24] shadow-2xl flex items-center justify-center relative animate-pulse-slow">
            <div className="absolute inset-4 rounded-full border border-dashed border-[#D8C7AD]/60 dark:border-[#E8DCC6]/50 animate-spin-slow" />
            <div className="absolute inset-10 rounded-full border border-[#C92336]/30 dark:border-[#D72638]/40 animate-reverse-spin" />
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#C92336] to-[#7E1C2A] dark:from-[#D72638] dark:to-[#8B1E2D] opacity-75 blur-sm" />
          </div>
        )}
      </div>

      {/* Five Floating Programming Language & Technical Skill Badges */}
      {skillBadges.map((badge) => (
        <div
          key={badge.name}
          className={`absolute ${badge.positionClasses} z-10 pointer-events-none`}
        >
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border shadow-pantone-sm backdrop-blur-md font-mono text-xs font-bold tracking-wider bg-white/95 dark:bg-[#1E1E24]/95 ${badge.borderClass} text-[#201B1C] dark:text-[#F8F8F8] ${badge.animationClass}`}
          >
            <span className={`w-2 h-2 rounded-full ${badge.dotColor} shadow-sm animate-pulse`} />
            <span>{badge.name}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
