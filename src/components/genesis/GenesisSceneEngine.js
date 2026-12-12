// Project Genesis - Cinematic 3D Scene Engine
// Procedural Three.js Arc Reactor & Mechanical Capsule Vault
import * as THREE from 'three';

export class GenesisSceneEngine {
  constructor(container, options = {}) {
    this.container = container;
    this.options = options;
    this.width = container.clientWidth || window.innerWidth;
    this.height = container.clientHeight || window.innerHeight;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.animId = null;

    // Timeline & state
    this.phase = 'dormant'; // dormant (0-1s), ignition (1-2.5s), sync (2.5-4s), orbit_opening (4-6s), entry (6-7s), complete
    this.phaseTime = 0;
    this.totalTime = 0;
    this.isReducedMotion = options.isReducedMotion || false;
    this.onPhaseChange = options.onPhaseChange || (() => {});
    this.onComplete = options.onComplete || (() => {});
    this.onProgress = options.onProgress || (() => {});

    // Scene groups
    this.mainGroup = null;
    this.capsuleGroup = null;
    this.reactorGroup = null;
    this.irisGroup = null;
    this.irisBlades = [];
    this.hudGroup = null;
    this.particlesGroup = null;
    this.warpParticlesGroup = null;

    // Rotational rings
    this.ringOuter = null;
    this.ringMiddle = null;
    this.ringCoils = null;
    this.reactorCore = null;
    this.innerSingularity = null;

    // Lights
    this.coreLight = null;
    this.ambientLight = null;
    this.rimLightLeft = null;
    this.rimLightRight = null;

    // Camera targets
    this.cameraTarget = new THREE.Vector3(0, 0, 0);
    this.currentLookAt = new THREE.Vector3(0, 0, 0);

    // Particle geometries
    this.ambientParticles = null;
    this.warpParticles = null;

    this.init();
  }

  init() {
    // 1. Scene
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0B0B0E);
    this.scene.fog = new THREE.FogExp2(0x0B0B0E, 0.04);

    // 2. Camera
    this.camera = new THREE.PerspectiveCamera(45, this.width / this.height, 0.1, 100);
    this.camera.position.set(0, 0, 7.5);

    // 3. Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;
    this.container.appendChild(this.renderer.domElement);

    // 4. Lights
    this.setupLighting();

    // 5. Main 3D Hierarchy
    this.mainGroup = new THREE.Group();
    this.scene.add(this.mainGroup);

    this.buildCapsuleVault();
    this.buildMechanicalIris();
    this.buildArcReactor();
    this.buildHolographicInterface();
    this.buildParticleSystems();

    // 6. Start Loop
    this.clock = new THREE.Clock();
    this.animate = this.animate.bind(this);
    this.animId = requestAnimationFrame(this.animate);
  }

  setupLighting() {
    // Subtle ambient light
    this.ambientLight = new THREE.AmbientLight(0x0B0B0E, 1.2);
    this.scene.add(this.ambientLight);

    // Central Core PointLight (Heart of the reactor)
    this.coreLight = new THREE.PointLight(0xD72638, 0.2, 18, 1.5);
    this.coreLight.position.set(0, 0, 0.1);
    this.scene.add(this.coreLight);

    // Titanium cold rim light (upper-left)
    this.rimLightLeft = new THREE.DirectionalLight(0xA0A0A8, 0.6);
    this.rimLightLeft.position.set(-6, 7, 5);
    this.scene.add(this.rimLightLeft);

    // Deep crimson rim light (lower-right)
    this.rimLightRight = new THREE.DirectionalLight(0x8B1E2D, 0.8);
    this.rimLightRight.position.set(6, -5, 3);
    this.scene.add(this.rimLightRight);
  }

  // 1. Armored Time Capsule Vault Bulkhead
  buildCapsuleVault() {
    this.capsuleGroup = new THREE.Group();
    this.mainGroup.add(this.capsuleGroup);

    // Heavy outer armored casing
    const casingMat = new THREE.MeshStandardMaterial({
      color: 0x1E1E24,
      metalness: 0.88,
      roughness: 0.32,
      envMapIntensity: 1.2
    });

    const goldAccentMat = new THREE.MeshStandardMaterial({
      color: 0xC49A55,
      metalness: 0.92,
      roughness: 0.22
    });

    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x141418,
      metalness: 0.75,
      roughness: 0.45
    });

    // Outer bulkhead rim
    const outerRingGeo = new THREE.TorusGeometry(3.05, 0.28, 20, 64);
    const outerRingMesh = new THREE.Mesh(outerRingGeo, casingMat);
    this.capsuleGroup.add(outerRingMesh);

    // Stepped inner bevel ring
    const bevelRingGeo = new THREE.RingGeometry(2.4, 2.82, 48);
    const bevelRingMesh = new THREE.Mesh(bevelRingGeo, darkTrimMat);
    bevelRingMesh.position.z = 0.15;
    this.capsuleGroup.add(bevelRingMesh);

    // Backplate vault cavity
    const backplateGeo = new THREE.CylinderGeometry(2.4, 2.5, 0.6, 48, 1, false);
    backplateGeo.rotateX(Math.PI / 2);
    const backplateMesh = new THREE.Mesh(backplateGeo, darkTrimMat);
    backplateMesh.position.z = -0.35;
    this.capsuleGroup.add(backplateMesh);

    // 8 Hydraulic Locking Clamps & Structural Brackets
    this.lockingClamps = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      const clampGroup = new THREE.Group();
      clampGroup.rotation.z = angle;

      // Piston bracket
      const bracketGeo = new THREE.BoxGeometry(0.32, 0.75, 0.45);
      const bracketMesh = new THREE.Mesh(bracketGeo, goldAccentMat);
      bracketMesh.position.set(0, 3.05, 0.08);
      clampGroup.add(bracketMesh);

      // Radial Locking Pin
      const pinGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.4, 16);
      const pinMesh = new THREE.Mesh(pinGeo, casingMat);
      pinMesh.position.set(0, 2.65, 0.12);
      clampGroup.add(pinMesh);

      this.capsuleGroup.add(clampGroup);
      this.lockingClamps.push({ group: clampGroup, pin: pinMesh, originalY: 2.65 });
    }
  }

  // 2. Mechanical Iris Vault Doors (Retracts in Phase 4)
  buildMechanicalIris() {
    this.irisGroup = new THREE.Group();
    this.irisGroup.position.z = 0.22;
    this.mainGroup.add(this.irisGroup);

    const bladeMat = new THREE.MeshStandardMaterial({
      color: 0x16161B,
      metalness: 0.9,
      roughness: 0.28,
      side: THREE.DoubleSide
    });

    const edgeGoldMat = new THREE.MeshStandardMaterial({
      color: 0xC49A55,
      metalness: 0.95,
      roughness: 0.18
    });

    const bladeCount = 8;
    this.irisBlades = [];

    for (let i = 0; i < bladeCount; i++) {
      const baseAngle = (i * Math.PI * 2) / bladeCount;
      const bladePivot = new THREE.Group();
      bladePivot.rotation.z = baseAngle;

      // Create an engineered curved mechanical petal shape
      const shape = new THREE.Shape();
      shape.moveTo(0.35, 0.1);
      shape.lineTo(2.4, 0.35);
      shape.absarc(0, 0, 2.45, 0.15, 0.95, false);
      shape.lineTo(0.5, 1.25);
      shape.quadraticCurveTo(0.2, 0.6, 0.35, 0.1);

      const extrudeSettings = {
        depth: 0.06,
        bevelEnabled: true,
        bevelSegments: 2,
        steps: 1,
        bevelSize: 0.02,
        bevelThickness: 0.02
      };

      const bladeGeo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
      const bladeMesh = new THREE.Mesh(bladeGeo, bladeMat);

      // Gold accent edge strip
      const edgeGeo = new THREE.CylinderGeometry(0.03, 0.03, 1.8, 8);
      edgeGeo.rotateZ(Math.PI / 4);
      const edgeMesh = new THREE.Mesh(edgeGeo, edgeGoldMat);
      edgeMesh.position.set(1.2, 0.5, 0.08);
      bladeMesh.add(edgeMesh);

      bladePivot.add(bladeMesh);
      this.irisGroup.add(bladePivot);

      this.irisBlades.push({
        pivot: bladePivot,
        mesh: bladeMesh,
        baseAngle,
        currentRotation: 0,
        currentSlide: 0
      });
    }

    // Central aperture indicator ring (visible through closed iris)
    const centerIndicatorGeo = new THREE.RingGeometry(0.12, 0.32, 32);
    const centerIndicatorMat = new THREE.MeshBasicMaterial({
      color: 0xD72638,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7
    });
    this.dormantIndicator = new THREE.Mesh(centerIndicatorGeo, centerIndicatorMat);
    this.dormantIndicator.position.z = 0.28;
    this.capsuleGroup.add(this.dormantIndicator);
  }

  // 3. Arc Reactor Assembly (Installed deep inside vault)
  buildArcReactor() {
    this.reactorGroup = new THREE.Group();
    this.reactorGroup.position.z = -0.05;
    this.mainGroup.add(this.reactorGroup);

    // Stator Outer Housing
    const statorMat = new THREE.MeshStandardMaterial({
      color: 0x1E1E24,
      metalness: 0.92,
      roughness: 0.25
    });

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xC49A55,
      metalness: 0.95,
      roughness: 0.2
    });

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xA0A0A8,
      metalness: 0.95,
      roughness: 0.15
    });

    this.reactorCoreEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0xD72638,
      emissive: 0x8B1E2D,
      emissiveIntensity: 0.1,
      roughness: 0.15,
      metalness: 0.1
    });

    this.reactorGlowCoreMat = new THREE.MeshStandardMaterial({
      color: 0xFFFFFF,
      emissive: 0xE8DCC6,
      emissiveIntensity: 0.2,
      roughness: 0.1,
      metalness: 0.05
    });

    // --- Ring 1: Outer Rotor with Heat Dissipation Fins (Clockwise) ---
    this.ringOuter = new THREE.Group();
    const r1BaseGeo = new THREE.TorusGeometry(2.1, 0.09, 16, 64);
    const r1BaseMesh = new THREE.Mesh(r1BaseGeo, statorMat);
    this.ringOuter.add(r1BaseMesh);

    // 16 peripheral fins
    for (let i = 0; i < 16; i++) {
      const finAngle = (i * Math.PI * 2) / 16;
      const finGeo = new THREE.BoxGeometry(0.12, 0.35, 0.15);
      const finMesh = new THREE.Mesh(finGeo, silverMat);
      finMesh.position.set(Math.cos(finAngle) * 2.1, Math.sin(finAngle) * 2.1, 0);
      finMesh.rotation.z = finAngle;
      this.ringOuter.add(finMesh);
    }
    this.reactorGroup.add(this.ringOuter);

    // --- Ring 2: Middle Rotor with Locking Teeth (Counter-Clockwise) ---
    this.ringMiddle = new THREE.Group();
    const r2BaseGeo = new THREE.TorusGeometry(1.68, 0.07, 16, 56);
    const r2BaseMesh = new THREE.Mesh(r2BaseGeo, copperMat);
    this.ringMiddle.add(r2BaseMesh);

    // 12 locking teeth & optical nodes
    for (let i = 0; i < 12; i++) {
      const toothAngle = (i * Math.PI * 2) / 12;
      const toothGeo = new THREE.CylinderGeometry(0.04, 0.07, 0.2, 8);
      toothGeo.rotateZ(toothAngle + Math.PI / 2);
      const toothMesh = new THREE.Mesh(toothGeo, silverMat);
      toothMesh.position.set(Math.cos(toothAngle) * 1.68, Math.sin(toothAngle) * 1.68, 0.05);
      this.ringMiddle.add(toothMesh);
    }
    this.reactorGroup.add(this.ringMiddle);

    // --- Ring 3: Magnetic Induction Toroidal Coils (10 Coils) ---
    this.ringCoils = new THREE.Group();
    // Transparent glass conduit ring
    const glassTubeGeo = new THREE.TorusGeometry(1.22, 0.07, 16, 48);
    const glassTubeMat = new THREE.MeshStandardMaterial({
      color: 0x202028,
      transparent: true,
      opacity: 0.65,
      roughness: 0.1,
      metalness: 0.1
    });
    const glassTubeMesh = new THREE.Mesh(glassTubeGeo, glassTubeMat);
    this.ringCoils.add(glassTubeMesh);

    // 10 radial toroidal copper confinement coils
    this.coilMeshes = [];
    for (let i = 0; i < 10; i++) {
      const coilAngle = (i * Math.PI * 2) / 10;
      const coilGeo = new THREE.TorusGeometry(0.18, 0.045, 14, 24);
      coilGeo.rotateX(Math.PI / 2);
      const coilMesh = new THREE.Mesh(coilGeo, copperMat);
      coilMesh.position.set(Math.cos(coilAngle) * 1.22, Math.sin(coilAngle) * 1.22, 0);
      coilMesh.rotation.z = coilAngle;

      // Inner illuminated core for each coil
      const innerCoreGeo = new THREE.CylinderGeometry(0.06, 0.06, 0.18, 12);
      innerCoreGeo.rotateZ(Math.PI / 2);
      const innerCoreMesh = new THREE.Mesh(innerCoreGeo, this.reactorCoreEmissiveMat);
      coilMesh.add(innerCoreMesh);

      this.ringCoils.add(coilMesh);
      this.coilMeshes.push(innerCoreMesh);
    }
    this.reactorGroup.add(this.ringCoils);

    // --- Central Tri-Core / Energy Singularity ---
    this.reactorCore = new THREE.Group();

    // Hexagonal cage bracket
    const cageGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.28, 6, 1, true);
    cageGeo.rotateX(Math.PI / 2);
    const cageMesh = new THREE.Mesh(cageGeo, silverMat);
    this.reactorCore.add(cageMesh);

    // Inner faceted energy crystal
    const crystalGeo = new THREE.CylinderGeometry(0.48, 0.48, 0.22, 12);
    crystalGeo.rotateX(Math.PI / 2);
    this.crystalMesh = new THREE.Mesh(crystalGeo, this.reactorCoreEmissiveMat);
    this.reactorCore.add(this.crystalMesh);

    // Central focal singularity
    const singularityGeo = new THREE.SphereGeometry(0.25, 24, 24);
    this.innerSingularity = new THREE.Mesh(singularityGeo, this.reactorGlowCoreMat);
    this.innerSingularity.position.z = 0.05;
    this.reactorCore.add(this.innerSingularity);

    this.reactorGroup.add(this.reactorCore);
  }

  // 4. Holographic Interface & HUD Overlays
  buildHolographicInterface() {
    this.hudGroup = new THREE.Group();
    this.hudGroup.position.z = 0.45;
    this.mainGroup.add(this.hudGroup);

    this.hologramMat = new THREE.MeshBasicMaterial({
      color: 0xD72638,
      transparent: true,
      opacity: 0,
      wireframe: true,
      side: THREE.DoubleSide
    });

    this.hudGoldMat = new THREE.MeshBasicMaterial({
      color: 0xE8DCC6,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide
    });

    // Outer scanning ring with tick dashes
    const hudRing1Geo = new THREE.RingGeometry(2.65, 2.7, 64);
    this.hudRing1 = new THREE.Mesh(hudRing1Geo, this.hologramMat);
    this.hudGroup.add(this.hudRing1);

    // Mid targeting bracket ring
    const hudRing2Geo = new THREE.RingGeometry(1.85, 1.88, 48);
    this.hudRing2 = new THREE.Mesh(hudRing2Geo, this.hudGoldMat);
    this.hudGroup.add(this.hudRing2);

    // Hexagonal targeting reticle
    const reticleGeo = new THREE.RingGeometry(0.9, 0.94, 6);
    this.hudReticle = new THREE.Mesh(reticleGeo, this.hologramMat);
    this.hudGroup.add(this.hudReticle);
  }

  // 5. Particle Systems
  buildParticleSystems() {
    this.particlesGroup = new THREE.Group();
    this.mainGroup.add(this.particlesGroup);

    // Ambient floating metallic micro-particles (500 motes)
    const particleCount = 500;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const c1 = new THREE.Color(0xD72638);
    const c2 = new THREE.Color(0xE8DCC6);
    const c3 = new THREE.Color(0xA0A0A8);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 6;

      const mixed = Math.random() < 0.5 ? c1 : (Math.random() < 0.5 ? c2 : c3);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    this.particleMat = new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending
    });

    this.ambientParticles = new THREE.Points(pGeo, this.particleMat);
    this.particlesGroup.add(this.ambientParticles);

    // Warp / Dive Streaks (used in Phase 5)
    const warpCount = 350;
    const warpPositions = new Float32Array(warpCount * 3);
    for (let i = 0; i < warpCount; i++) {
      const radius = 0.3 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      warpPositions[i * 3] = Math.cos(theta) * radius;
      warpPositions[i * 3 + 1] = Math.sin(theta) * radius;
      warpPositions[i * 3 + 2] = -Math.random() * 8;
    }

    const warpGeo = new THREE.BufferGeometry();
    warpGeo.setAttribute('position', new THREE.BufferAttribute(warpPositions, 3));

    this.warpMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0xE8DCC6,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending
    });

    this.warpParticles = new THREE.Points(warpGeo, this.warpMat);
    this.particlesGroup.add(this.warpParticles);
  }

  // Update loop
  animate() {
    this.animId = requestAnimationFrame(this.animate);
    const delta = this.clock.getDelta();
    this.totalTime += delta;
    this.phaseTime += delta;

    this.updatePhases();
    this.updateRotations(delta);
    this.updateParticles(delta);
    this.updateCamera(delta);

    // Continuous 0 to 100% synchronization progress calculation starting at 0%
    const totalDuration = this.isReducedMotion ? 2.5 : 6.3;
    const currentPercent = Math.min(100, Math.max(0, Math.floor((this.totalTime / totalDuration) * 100)));
    this.onProgress(currentPercent);

    this.renderer.render(this.scene, this.camera);
  }

  setPhase(newPhase) {
    if (this.phase === newPhase) return;
    this.phase = newPhase;
    this.phaseTime = 0;
    this.onPhaseChange(newPhase);
  }

  // Phase controller timeline
  updatePhases() {
    const t = this.totalTime;

    if (this.isReducedMotion) {
      // Streamlined 2.5s timeline for reduced-motion
      if (t < 1.0) {
        this.setPhase('dormant');
      } else if (t < 2.0) {
        this.setPhase('ignition');
        this.openIris(1.0);
      } else {
        this.setPhase('complete');
        this.onComplete();
      }
      return;
    }

    // Standard Full Cinematic Timeline
    // Phase 1: Dormant (0 - 1.0s)
    if (t < 1.0) {
      if (this.phase !== 'dormant') this.setPhase('dormant');
      const pulse = Math.sin(t * 6) * 0.5 + 0.5;
      this.coreLight.intensity = 0.3 + pulse * 0.4;
      this.coreLight.color.setHex(0xD72638);
      if (this.dormantIndicator) this.dormantIndicator.material.opacity = 0.4 + pulse * 0.6;
    }
    // Phase 2: Ignition (1.0 - 2.5s)
    else if (t < 2.5) {
      if (this.phase !== 'ignition') this.setPhase('ignition');
      const progress = (t - 1.0) / 1.5;
      // Reactor energy flares with synchronized audio hum
      const audioPulse = Math.sin(t * 11) * 0.35;
      this.coreLight.intensity = 0.8 + progress * 3.2 + audioPulse;
      this.reactorCoreEmissiveMat.emissiveIntensity = 0.3 + progress * 2.2;
      this.reactorGlowCoreMat.emissiveIntensity = 0.5 + progress * 2.6;
      this.rimLightRight.intensity = 0.9 + progress * 1.4;
      if (this.particleMat) {
        this.particleMat.opacity = 0.35 + progress * 0.35;
      }
    }
    // Phase 3: System Synchronization (2.5 - 4.0s)
    else if (t < 4.0) {
      if (this.phase !== 'sync') this.setPhase('sync');
      const progress = (t - 2.5) / 1.5;

      // Holographic elements illuminate with refined depth
      this.hologramMat.opacity = Math.min(progress * 1.5, 0.75);
      this.hudGoldMat.opacity = Math.min(progress * 1.2, 0.7);

      // Release mechanical locking clamps
      const unclampProgress = Math.min(progress * 1.4, 1.0);
      this.lockingClamps.forEach((clamp) => {
        clamp.pin.position.y = clamp.originalY + unclampProgress * 0.35;
      });

      const syncPulse = Math.sin(t * 14) * 0.6;
      this.coreLight.intensity = 3.6 + syncPulse;
    }
    // Phase 4: Camera Orbit & Capsule Iris Opening (4.0 - 6.0s)
    else if (t < 6.0) {
      if (this.phase !== 'orbit_opening') this.setPhase('orbit_opening');
      const progress = (t - 4.0) / 2.0;

      // Smooth mechanical iris opening
      this.openIris(progress);

      // Core reaches maximum brilliant output (Crimson -> Beige)
      this.coreLight.intensity = 4.5 + progress * 4.0;
      this.coreLight.color.lerpColors(new THREE.Color(0xD72638), new THREE.Color(0xE8DCC6), progress * 0.6);
      this.reactorGlowCoreMat.emissiveIntensity = 2.8 + progress * 3.4;

      // Retract locking pins completely
      this.lockingClamps.forEach(clamp => {
        clamp.pin.position.y = clamp.originalY + 0.45;
      });
    }
    // Phase 5: Reactor Entry Dive Transition (6.0 - 7.0s)
    else if (t < 7.0) {
      if (this.phase !== 'entry') this.setPhase('entry');
      const progress = (t - 6.0) / 1.0;

      // Hyper warp particles rush past with controlled intensity
      this.warpMat.opacity = Math.min(progress * 2.2, 1.0);
      this.warpParticles.position.z += 0.42;

      // Powerful final ignition moment: brilliant burst with pure beige core & crimson rim
      this.coreLight.intensity = 9.0 + progress * 20.0;
      this.coreLight.color.setHex(0xE8DCC6);
    }
    // Phase 6: Completed
    else {
      if (this.phase !== 'complete') {
        this.setPhase('complete');
        this.onComplete();
      }
    }
  }

  // Smooth Iris Petal Rotation & Translation
  openIris(progress) {
    const easeProgress = Math.sin((progress * Math.PI) / 2); // Ease out
    this.irisBlades.forEach((blade, i) => {
      // Rotate blade around eccentric pivot
      blade.mesh.rotation.z = easeProgress * 0.95;
      // Slide blade radially outward
      blade.mesh.position.x = Math.cos(blade.baseAngle) * easeProgress * 1.45;
      blade.mesh.position.y = Math.sin(blade.baseAngle) * easeProgress * 1.45;
    });

    if (this.dormantIndicator) {
      this.dormantIndicator.material.opacity = Math.max(0, 1 - easeProgress * 2.5);
    }
  }

  // Mechanical ring counter-rotations
  updateRotations(delta) {
    const t = this.totalTime;
    let speedMult = 0.15;
    if (t > 1.0 && t <= 2.5) {
      speedMult = 0.15 + ((t - 1.0) / 1.5) * 0.85;
    } else if (t > 2.5 && t <= 6.0) {
      speedMult = 1.0 + Math.sin(t * 3) * 0.08;
    } else if (t > 6.0) {
      speedMult = 1.6;
    }

    if (this.ringOuter) {
      this.ringOuter.rotation.z += delta * 0.52 * speedMult;
    }
    if (this.ringMiddle) {
      this.ringMiddle.rotation.z -= delta * 0.82 * speedMult;
    }
    if (this.ringCoils) {
      this.ringCoils.rotation.z += delta * 0.32 * speedMult;
    }
    if (this.reactorCore) {
      this.reactorCore.rotation.z -= delta * 0.42 * speedMult;
      // Enhanced subtle reactor core energy pulses synced with audio LFO
      const pulseSpeed = t < 2.5 ? 6 : 11;
      const pulseAmp = t < 2.5 ? 0.04 : 0.075;
      const scale = 1 + Math.sin(t * pulseSpeed) * pulseAmp;
      if (this.innerSingularity) {
        this.innerSingularity.scale.set(scale, scale, scale);
      }
    }

    // Holographic HUD rotations
    if (this.hudRing1) this.hudRing1.rotation.z -= delta * 0.35;
    if (this.hudRing2) this.hudRing2.rotation.z += delta * 0.55;
    if (this.hudReticle) this.hudReticle.rotation.z -= delta * 0.22;
  }

  // Particle drift & warp streaks
  updateParticles(delta) {
    if (this.ambientParticles) {
      this.ambientParticles.rotation.y += delta * 0.04;
      this.ambientParticles.rotation.x += delta * 0.02;
    }
  }

  // Cinematic 3D Camera Path Choreography
  updateCamera(delta) {
    const t = this.totalTime;

    if (this.isReducedMotion) {
      // Still camera with gentle zoom
      this.camera.position.set(0, 0, 7.0 - Math.min(t * 0.5, 1.2));
      this.camera.lookAt(0, 0, 0);
      return;
    }

    // Phase 1 (0-1s): Front facing, subtle breathing
    if (t < 1.0) {
      const breath = Math.sin(t * 2) * 0.05;
      this.camera.position.set(0, breath, 7.5);
      this.cameraTarget.set(0, 0, 0);
    }
    // Phase 2 (1-2.5s): Smooth push in with slight yaw
    else if (t < 2.5) {
      const p = (t - 1.0) / 1.5;
      const targetZ = THREE.MathUtils.lerp(7.5, 6.4, p);
      const targetX = THREE.MathUtils.lerp(0, 0.4, p);
      this.camera.position.set(targetX, 0, targetZ);
      this.cameraTarget.set(0, 0, 0);
    }
    // Phase 3 (2.5-4s): Engineering technical inspection angle
    else if (t < 4.0) {
      const p = (t - 2.5) / 1.5;
      const targetX = THREE.MathUtils.lerp(0.4, -0.6, p);
      const targetY = THREE.MathUtils.lerp(0, 0.3, p);
      const targetZ = THREE.MathUtils.lerp(6.4, 5.8, p);
      this.camera.position.set(targetX, targetY, targetZ);
      this.cameraTarget.set(0, 0, 0);
    }
    // Phase 4 (4-6s): Majestic 3D Cinematic Partial Orbit
    else if (t < 6.0) {
      const p = (t - 4.0) / 2.0;
      // Controlled orbit arc: reveals depth, bevels, and metallic reflections
      const orbitAngle = Math.sin(p * Math.PI) * 0.55;
      const targetX = Math.sin(orbitAngle) * 5.2;
      const targetY = Math.sin(p * Math.PI) * 1.1;
      const targetZ = Math.cos(orbitAngle) * 5.2 - (1 - Math.sin(p * Math.PI)) * 0.6;
      this.camera.position.set(targetX, targetY, Math.max(targetZ, 3.8));
      this.cameraTarget.set(0, 0, 0);
    }
    // Phase 5 (6-7s): Reactor Entry Hyper-Dive!
    else if (t < 7.0) {
      const p = (t - 6.0) / 1.0;
      const diveProgress = Math.pow(p, 2.8); // Exponential acceleration into the core
      const targetZ = THREE.MathUtils.lerp(3.8, 0.25, diveProgress);
      this.camera.position.set(0, 0, targetZ);
      this.cameraTarget.set(0, 0, 0);
    }

    this.currentLookAt.lerp(this.cameraTarget, delta * 8);
    this.camera.lookAt(this.currentLookAt);
  }

  handleResize(newWidth, newHeight) {
    if (!this.renderer || !this.camera) return;
    this.width = newWidth;
    this.height = newHeight;
    this.camera.aspect = newWidth / newHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(newWidth, newHeight);
  }

  dispose() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }

    // Traverse and dispose all geometries and materials
    if (this.scene) {
      this.scene.traverse((obj) => {
        if (obj.isMesh || obj.isPoints) {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            if (Array.isArray(obj.material)) {
              obj.material.forEach((mat) => mat.dispose());
            } else {
              obj.material.dispose();
            }
          }
        }
      });
    }

    if (this.renderer) {
      if (this.renderer.domElement && this.renderer.domElement.parentNode) {
        this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
      }
      this.renderer.dispose();
      this.renderer.forceContextLoss();
      this.renderer = null;
    }

    this.scene = null;
    this.camera = null;
  }
}
