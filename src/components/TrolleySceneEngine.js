import * as THREE from 'three';

/**
 * Interactive 3D Royal Artifact Trolley Engine (Three.js)
 * Combines a recognizable shopping trolley silhouette crafted from dark aged walnut wood
 * and antique champagne-gold metalwork with parchment certificates, crimson wax seals,
 * warm golden lighting, floating golden dust motes, and smooth extraction interactions.
 */
export class TrolleySceneEngine {
  constructor(container, certificates, options = {}) {
    this.container = container;
    this.certificates = certificates || [];
    this.onHoverCertificate = options.onHoverCertificate || (() => {});
    this.onSelectCertificate = options.onSelectCertificate || (() => {});
    this.onExtractionStateChange = options.onExtractionStateChange || (() => {});
    this.onWebGLError = options.onWebGLError || (() => {});
    this.isReducedMotion = options.isReducedMotion || false;
    this.isDark = options.isDark ?? true;

    this.width = container.clientWidth || 800;
    this.height = container.clientHeight || 480;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.envRT = null;
    this.animId = null;
    this.isInView = true;
    this.hasEntered = false;
    this.entranceProgress = this.isReducedMotion ? 1 : 0;

    // Scene groups & objects
    this.trolleyRoot = null;
    this.trolleyAssembly = null;
    this.wheels = [];
    this.certMeshes = [];
    this.floorRingOuter = null;
    this.floorRingInner = null;
    this.ambientParticles = null;
    this.particleBasePositions = null;

    // Interaction state
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-99, -99);
    this.pointerNorm = new THREE.Vector2(0, 0);
    this.hoveredCertId = null;

    // Extraction state
    this.extractingItem = null; // { item, progress, phase: 'lifting' | 'returning' }

    this.isDragging = false;
    this.dragMoved = false;
    this.pointerDownPos = { x: 0, y: 0 };
    this.lastPointerPos = { x: 0, y: 0 };

    // Smooth orbit angles
    this.defaultRotY = -0.44;
    this.defaultRotX = 0.1;
    this.targetRotY = this.defaultRotY;
    this.currentRotY = this.defaultRotY;
    this.targetRotX = this.defaultRotX;
    this.currentRotX = this.defaultRotX;

    this.clock = new THREE.Clock();
    this.disposables = [];

    this.init();
  }

  init() {
    try {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch (err) {
      this.onWebGLError(err);
      return;
    }

    this.scene = new THREE.Scene();

    this.camera = new THREE.PerspectiveCamera(38, this.width / Math.max(1, this.height), 0.1, 50);
    this.updateCameraDistance();

    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.container.appendChild(this.renderer.domElement);

    this.setupEnvironmentReflections();
    this.setupLighting();

    this.trolleyRoot = new THREE.Group();
    this.trolleyAssembly = new THREE.Group();
    this.trolleyRoot.add(this.trolleyAssembly);
    this.scene.add(this.trolleyRoot);

    this.buildTrolley();
    this.buildFloorAndPalaceRing();
    this.buildGoldenDustParticles();
    this.buildCertificatesInBasket();
    this.bindEvents();

    this.animate = this.animate.bind(this);
    this.animId = requestAnimationFrame(this.animate);
  }

  updateCameraDistance() {
    if (!this.camera) return;
    const aspect = this.width / Math.max(1, this.height);
    const dist = aspect < 0.95 ? 6.6 : aspect < 1.35 ? 5.4 : 4.75;
    this.camera.aspect = aspect;
    this.camera.position.set(0, 1.52, dist);
    this.camera.lookAt(0, 0.5, 0);
    this.camera.updateProjectionMatrix();
  }

  track(obj) {
    this.disposables.push(obj);
    return obj;
  }

  setupEnvironmentReflections() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(this.isDark ? 0x1b1210 : 0xe9dfd1);

    const lightPanelGeo = new THREE.PlaneGeometry(10, 6);
    const topPanel = new THREE.Mesh(
      lightPanelGeo,
      new THREE.MeshBasicMaterial({ color: 0xfff3d9, side: THREE.DoubleSide })
    );
    topPanel.position.set(0, 6, 0);
    topPanel.rotation.x = Math.PI / 2;
    envScene.add(topPanel);

    const sidePanel = new THREE.Mesh(
      lightPanelGeo,
      new THREE.MeshBasicMaterial({ color: 0xe6cb99, side: THREE.DoubleSide })
    );
    sidePanel.position.set(6, 2.5, 4);
    sidePanel.lookAt(0, 0, 0);
    envScene.add(sidePanel);

    const warmDeepPanel = new THREE.Mesh(
      new THREE.PlaneGeometry(6, 4),
      new THREE.MeshBasicMaterial({ color: 0x6b1d28, side: THREE.DoubleSide })
    );
    warmDeepPanel.position.set(-6, 1.2, -4);
    warmDeepPanel.lookAt(0, 0, 0);
    envScene.add(warmDeepPanel);

    this.envRT = pmrem.fromScene(envScene, 0.04);
    this.scene.environment = this.envRT.texture;

    lightPanelGeo.dispose();
    topPanel.material.dispose();
    sidePanel.material.dispose();
    warmDeepPanel.material.dispose();
    pmrem.dispose();
  }

  setupLighting() {
    this.ambientLight = new THREE.AmbientLight(0xffe9c8, this.isDark ? 0.62 : 0.96);
    this.scene.add(this.ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff2d6, 1.68);
    keyLight.position.set(4, 7, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    const d = 3;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    this.scene.add(keyLight);

    // Warm antique champagne-gold fill light
    const goldFill = new THREE.DirectionalLight(0xe6c78d, 0.95);
    goldFill.position.set(-4.2, 3.2, 4.2);
    this.scene.add(goldFill);

    // Warm golden ambient glow centered over the parchment basket
    this.goldenBasketLight = new THREE.PointLight(0xf3d498, this.isDark ? 1.15 : 0.72, 9);
    this.goldenBasketLight.position.set(0.3, 2.35, 1.1);
    this.scene.add(this.goldenBasketLight);

    // Restrained deep crimson rim reflection matching Dark Rose Parchment
    this.crimsonRimLight = new THREE.PointLight(0x8b1e2d, this.isDark ? 1.05 : 0.45, 10);
    this.crimsonRimLight.position.set(-3.4, 2.0, -2.8);
    this.scene.add(this.crimsonRimLight);
  }

  setTheme(isDark) {
    this.isDark = isDark;
    if (this.ambientLight) {
      this.ambientLight.intensity = isDark ? 0.62 : 0.96;
    }
    if (this.goldenBasketLight) {
      this.goldenBasketLight.intensity = isDark ? 1.15 : 0.72;
    }
    if (this.crimsonRimLight) {
      this.crimsonRimLight.intensity = isDark ? 1.05 : 0.45;
    }
    if (this.shadowPlaneMat) {
      this.shadowPlaneMat.opacity = isDark ? 0.48 : 0.19;
    }
    if (this.floorRingOuterMat) {
      this.floorRingOuterMat.color.setHex(isDark ? 0xd8c7ad : 0x8b6b3e);
      this.floorRingOuterMat.opacity = isDark ? 0.28 : 0.22;
    }
    if (this.floorRingInnerMat) {
      this.floorRingInnerMat.color.setHex(isDark ? 0x8b1e2d : 0x7e1c2a);
      this.floorRingInnerMat.opacity = isDark ? 0.26 : 0.18;
    }
  }

  /** Procedural dark aged walnut wood grain texture */
  createWalnutTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#2d1a11';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 2) {
      const wave = Math.sin(y * 0.08) * 8;
      const shade = 28 + Math.floor((Math.sin(y * 0.19) + 1) * 12);
      ctx.fillStyle = `rgba(${shade + 22}, ${shade + 5}, ${shade - 4}, 0.42)`;
      ctx.fillRect(0, y + (wave % 2), 256, 1.5);
    }

    for (let i = 0; i < 45; i++) {
      const y = (i * 19) % 256;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(18, 9, 5, 0.48)' : 'rgba(84, 52, 33, 0.22)';
      ctx.lineWidth = 1 + (i % 2);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(85, y + Math.sin(i) * 5, 170, y - Math.cos(i) * 5, 256, y);
      ctx.stroke();
    }

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /** Procedural aged royal parchment texture with subtle vignette & gold double filigree rule */
  createParchmentTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createRadialGradient(256, 256, 60, 256, 256, 360);
    bgGrad.addColorStop(0, '#f3e9d6');
    bgGrad.addColorStop(0.72, '#e6d3b3');
    bgGrad.addColorStop(1, '#c9af84');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle organic parchment fibers
    for (let i = 0; i < 160; i++) {
      const x = (i * 73) % 512;
      const y = (i * 137) % 512;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(120, 88, 52, 0.05)' : 'rgba(255, 248, 232, 0.08)';
      ctx.fillRect(x, y, 18 + (i % 26), 1.5);
    }

    // Antique gold border filigree lines
    ctx.strokeStyle = '#a78345';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, 476, 476);
    ctx.strokeStyle = 'rgba(139, 30, 45, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(27, 27, 458, 458);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /** Procedural engraved antique gold crest plaque for the front basket nameplate */
  createEngravedGoldPlaqueTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 512, 160);
    grad.addColorStop(0, '#b58d4c');
    grad.addColorStop(0.5, '#e6d0a3');
    grad.addColorStop(1, '#9d763a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 160);

    // Engraved dark walnut inner recess
    ctx.fillStyle = '#24140d';
    ctx.fillRect(14, 14, 484, 132);

    ctx.strokeStyle = '#d8c7ad';
    ctx.lineWidth = 3;
    ctx.strokeRect(22, 22, 468, 116);

    // Ornamental filigree diamonds
    const drawDiamond = (cx, cy, r) => {
      ctx.fillStyle = '#d8c7ad';
      ctx.beginPath();
      ctx.moveTo(cx, cy - r);
      ctx.lineTo(cx + r, cy);
      ctx.lineTo(cx, cy + r);
      ctx.lineTo(cx - r, cy);
      ctx.closePath();
      ctx.fill();
    };
    drawDiamond(58, 80, 10);
    drawDiamond(454, 80, 10);

    ctx.fillStyle = '#e8dcc6';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('ROYAL CREDENTIALS', 256, 68);

    ctx.fillStyle = '#c9a66b';
    ctx.font = '600 15px Georgia, serif';
    ctx.fillText('VERIFIED ARCHIVE', 256, 104);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /** Soft glowing radial sprite texture for golden dust particles */
  createDustParticleTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    grad.addColorStop(0, 'rgba(255, 244, 212, 1)');
    grad.addColorStop(0.4, 'rgba(232, 207, 152, 0.65)');
    grad.addColorStop(1, 'rgba(216, 199, 173, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    return tex;
  }

  createStrut(p1, p2, radius, material, radialSegs = 12) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    if (len < 0.0001) return null;
    const geom = this.track(new THREE.CylinderGeometry(radius, radius, len, radialSegs));
    const mesh = new THREE.Mesh(geom, material);
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    mesh.castShadow = true;
    return mesh;
  }

  createJoint(pos, radius, material) {
    const geom = this.track(new THREE.SphereGeometry(radius, 12, 12));
    const mesh = new THREE.Mesh(geom, material);
    mesh.position.copy(pos);
    return mesh;
  }

  /** Builds turned royal collar rings & corner spires along a point/direction */
  createTurnedFinial(pos, material, scale = 1) {
    const group = new THREE.Group();
    group.position.copy(pos);

    const baseGeom = this.track(new THREE.CylinderGeometry(0.028 * scale, 0.036 * scale, 0.025 * scale, 16));
    const base = new THREE.Mesh(baseGeom, material);
    group.add(base);

    const orbGeom = this.track(new THREE.SphereGeometry(0.026 * scale, 14, 14));
    const orb = new THREE.Mesh(orbGeom, material);
    orb.position.y = 0.026 * scale;
    group.add(orb);

    const tipGeom = this.track(new THREE.ConeGeometry(0.015 * scale, 0.034 * scale, 12));
    const tip = new THREE.Mesh(tipGeom, material);
    tip.position.y = 0.056 * scale;
    group.add(tip);

    return group;
  }

  buildTrolley() {
    const walnutTex = this.createWalnutTexture();
    const engravedTex = this.createEngravedGoldPlaqueTexture();

    // Antique champagne-gold metal framework
    const antiqueGoldMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd6ba82,
        metalness: 0.88,
        roughness: 0.23,
        envMapIntensity: 1.32
      })
    );

    // Warm burnished bronze-gold wire-mesh & caster accents
    const burnishedGoldMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xb89457,
        metalness: 0.85,
        roughness: 0.28,
        envMapIntensity: 1.15
      })
    );

    // Dark aged walnut wood elements
    const walnutWoodMat = this.track(
      new THREE.MeshStandardMaterial({
        map: walnutTex,
        color: 0xffffff,
        metalness: 0.14,
        roughness: 0.44,
        envMapIntensity: 0.72
      })
    );

    // Restrained deep crimson enamel/lacquer accents
    const crimsonAccentMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x7e1c2a,
        metalness: 0.34,
        roughness: 0.32
      })
    );

    const frameGroup = new THREE.Group();
    this.trolleyAssembly.add(frameGroup);

    // 1. LOWER TUBULAR CHASSIS FRAME + WALNUT WOOD UNDERCARRIAGE DECK
    const baseY = -0.32;
    const rearX = -0.96;
    const frontX = 1.06;
    const rearHalfZ = 0.56;
    const frontHalfZ = 0.44;

    const bRL = new THREE.Vector3(rearX, baseY, -rearHalfZ);
    const bRR = new THREE.Vector3(rearX, baseY, rearHalfZ);
    const bFL = new THREE.Vector3(frontX, baseY, -frontHalfZ);
    const bFR = new THREE.Vector3(frontX, baseY, frontHalfZ);

    [
      [bRL, bFL],
      [bRR, bFR],
      [bFL, bFR],
      [bRL, bRR]
    ].forEach(([a, b]) => {
      const s = this.createStrut(a, b, 0.032, antiqueGoldMat);
      if (s) frameGroup.add(s);
    });

    [bRL, bRR, bFL, bFR].forEach((pt) => {
      frameGroup.add(this.createJoint(pt, 0.036, antiqueGoldMat));
    });

    // Dark aged walnut wood deck slats inlaid inside lower chassis
    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      const x = THREE.MathUtils.lerp(rearX + 0.12, frontX - 0.12, t);
      const z = THREE.MathUtils.lerp(rearHalfZ - 0.05, frontHalfZ - 0.05, t);
      const slatGeom = this.track(new THREE.BoxGeometry(0.14, 0.022, z * 2));
      const slat = new THREE.Mesh(slatGeom, walnutWoodMat);
      slat.position.set(x, baseY, 0);
      slat.castShadow = true;
      frameGroup.add(slat);

      const trimRod = this.createStrut(
        new THREE.Vector3(x + 0.075, baseY - 0.012, -z),
        new THREE.Vector3(x + 0.075, baseY - 0.012, z),
        0.008,
        burnishedGoldMat
      );
      if (trimRod) frameGroup.add(trimRod);
    }

    // 2. FOUR DETAILED VINTAGE ROYAL CASTER WHEELS
    const wheelPositions = [
      { x: rearX + 0.08, z: -rearHalfZ },
      { x: rearX + 0.08, z: rearHalfZ },
      { x: frontX - 0.1, z: -frontHalfZ },
      { x: frontX - 0.1, z: frontHalfZ }
    ];

    wheelPositions.forEach((pos) => {
      const caster = new THREE.Group();
      caster.position.set(pos.x, baseY, pos.z);

      // Stepped antique-gold swivel crown plate
      const plateGeom = this.track(new THREE.CylinderGeometry(0.05, 0.054, 0.026, 20));
      const plate = new THREE.Mesh(plateGeom, antiqueGoldMat);
      plate.position.y = -0.02;
      caster.add(plate);

      const collarGeom = this.track(new THREE.TorusGeometry(0.044, 0.009, 10, 20));
      collarGeom.rotateX(Math.PI / 2);
      const collar = new THREE.Mesh(collarGeom, crimsonAccentMat);
      collar.position.y = -0.032;
      caster.add(collar);

      // Ornate dual-prong vintage caster fork
      [-0.036, 0.036].forEach((zOff) => {
        const arm = this.createStrut(
          new THREE.Vector3(0, -0.025, zOff * 0.7),
          new THREE.Vector3(-0.035, -0.17, zOff),
          0.013,
          burnishedGoldMat
        );
        if (arm) caster.add(arm);
      });

      // Vintage Spoked Wheel Assembly
      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(-0.035, -0.17, 0);

      // Dark aged walnut outer tread band
      const tireGeom = this.track(new THREE.CylinderGeometry(0.118, 0.118, 0.052, 32));
      tireGeom.rotateX(Math.PI / 2);
      const tire = new THREE.Mesh(tireGeom, walnutWoodMat);
      tire.castShadow = true;
      wheelGroup.add(tire);

      // Inner hollow antique gold rim ring & trim rings
      [-0.026, 0.026].forEach((zRing) => {
        const outerTrimGeom = this.track(new THREE.TorusGeometry(0.112, 0.008, 10, 28));
        const outerTrim = new THREE.Mesh(outerTrimGeom, antiqueGoldMat);
        outerTrim.position.z = zRing;
        wheelGroup.add(outerTrim);

        const innerTrimGeom = this.track(new THREE.TorusGeometry(0.082, 0.007, 10, 24));
        const innerTrim = new THREE.Mesh(innerTrimGeom, antiqueGoldMat);
        innerTrim.position.z = zRing;
        wheelGroup.add(innerTrim);
      });

      // 6 Radial Antique-Gold Wheel Spokes
      for (let sIdx = 0; sIdx < 6; sIdx++) {
        const angle = (sIdx / 6) * Math.PI * 2;
        const spokeGeom = this.track(new THREE.CylinderGeometry(0.007, 0.007, 0.165, 8));
        const spoke = new THREE.Mesh(spokeGeom, burnishedGoldMat);
        spoke.rotation.z = angle;
        wheelGroup.add(spoke);
      }

      // Sculpted Hub & Crimson Center Jewel Cap
      const hubGeom = this.track(new THREE.CylinderGeometry(0.032, 0.032, 0.068, 18));
      hubGeom.rotateX(Math.PI / 2);
      const hub = new THREE.Mesh(hubGeom, antiqueGoldMat);
      wheelGroup.add(hub);

      [-0.036, 0.036].forEach((capZ) => {
        const capGeom = this.track(new THREE.SphereGeometry(0.015, 12, 12));
        const cap = new THREE.Mesh(capGeom, crimsonAccentMat);
        cap.position.z = capZ;
        wheelGroup.add(cap);
      });

      this.wheels.push(wheelGroup);
      caster.add(wheelGroup);
      frameGroup.add(caster);
    });

    // 3. REAR UPRIGHT HANDLE POSTS, SCROLL BRACES & ORNATE WALNUT-GOLD HANDLEBAR
    const handleTopX = -1.26;
    const handleTopY = 1.24;

    [-rearHalfZ, rearHalfZ].forEach((zSign) => {
      const handleAnchor = new THREE.Vector3(handleTopX, handleTopY, zSign * 0.96);
      const post = this.createStrut(
        new THREE.Vector3(rearX, baseY, zSign),
        handleAnchor,
        0.03,
        antiqueGoldMat
      );
      if (post) frameGroup.add(post);

      // Decorative turned post collar mid-way
      const midPost = new THREE.Vector3().lerpVectors(
        new THREE.Vector3(rearX, baseY, zSign),
        handleAnchor,
        0.58
      );
      const postCollarGeom = this.track(new THREE.TorusGeometry(0.034, 0.01, 10, 18));
      postCollarGeom.rotateX(Math.PI / 2);
      const postCollar = new THREE.Mesh(postCollarGeom, burnishedGoldMat);
      postCollar.position.copy(midPost);
      frameGroup.add(postCollar);

      // Turned gold handle bracket collar + crimson ring
      frameGroup.add(this.createJoint(handleAnchor, 0.04, antiqueGoldMat));

      // Rear basket support brace
      const brace = this.createStrut(
        new THREE.Vector3(rearX + 0.36, baseY, zSign * 0.94),
        new THREE.Vector3(-0.42, 0.27, zSign * 0.91),
        0.024,
        antiqueGoldMat
      );
      if (brace) frameGroup.add(brace);
    });

    // Carved Dark Aged Walnut Handlebar Grip
    const handleLen = rearHalfZ * 0.96 * 2;
    const gripGeom = this.track(new THREE.CylinderGeometry(0.041, 0.041, handleLen * 0.84, 20));
    gripGeom.rotateX(Math.PI / 2);
    const gripMesh = new THREE.Mesh(gripGeom, walnutWoodMat);
    gripMesh.position.set(handleTopX, handleTopY, 0);
    gripMesh.castShadow = true;
    frameGroup.add(gripMesh);

    // Inner gold core rod extending slightly beyond wood grip
    const innerHandleCore = this.createStrut(
      new THREE.Vector3(handleTopX, handleTopY, -rearHalfZ * 0.96),
      new THREE.Vector3(handleTopX, handleTopY, rearHalfZ * 0.96),
      0.028,
      antiqueGoldMat
    );
    if (innerHandleCore) frameGroup.add(innerHandleCore);

    // Ornate Gold Cuffs, Crimson Lacquer Rings & Acorn End Finials on Handle
    [-1, 1].forEach((dir) => {
      const cuffZ = dir * rearHalfZ * 0.81;
      const cuffGeom = this.track(new THREE.CylinderGeometry(0.048, 0.046, 0.045, 18));
      cuffGeom.rotateX(Math.PI / 2);
      const cuff = new THREE.Mesh(cuffGeom, antiqueGoldMat);
      cuff.position.set(handleTopX, handleTopY, cuffZ);
      frameGroup.add(cuff);

      const crimsonBandGeom = this.track(new THREE.TorusGeometry(0.046, 0.008, 10, 20));
      const crimsonBand = new THREE.Mesh(crimsonBandGeom, crimsonAccentMat);
      crimsonBand.position.set(handleTopX, handleTopY, dir * rearHalfZ * 0.77);
      frameGroup.add(crimsonBand);

      // Decorative end finial outside post
      const endFinial = this.createTurnedFinial(
        new THREE.Vector3(handleTopX, handleTopY, dir * (rearHalfZ * 0.96 + 0.032)),
        antiqueGoldMat,
        1.05
      );
      endFinial.rotation.x = dir * (Math.PI / 2);
      frameGroup.add(endFinial);
    });

    // 4. TAPERED ROYAL WIRE-MESH BASKET WITH WALNUT ACCENT RAILS & GOLD ENGRAVINGS
    const botY = 0.25;
    const topY = 1.06;

    const kBRL = new THREE.Vector3(-0.92, botY, -0.49);
    const kBRR = new THREE.Vector3(-0.92, botY, 0.49);
    const kBFL = new THREE.Vector3(0.98, botY, -0.42);
    const kBFR = new THREE.Vector3(0.98, botY, 0.42);

    const kTRL = new THREE.Vector3(-1.08, topY, -0.55);
    const kTRR = new THREE.Vector3(-1.08, topY, 0.55);
    const kTFL = new THREE.Vector3(1.16, topY - 0.03, -0.48);
    const kTFR = new THREE.Vector3(1.16, topY - 0.03, 0.48);

    // Heavy antique champagne-gold perimeter frame rails
    [
      [kBRL, kBFL],
      [kBRR, kBFR],
      [kBFL, kBFR],
      [kBRL, kBRR],
      [kTRL, kTFL],
      [kTRR, kTFR],
      [kTFL, kTFR],
      [kTRL, kTRR],
      [kBRL, kTRL],
      [kBRR, kTRR],
      [kBFL, kTFL],
      [kBFR, kTFR]
    ].forEach(([a, b]) => {
      const rail = this.createStrut(a, b, 0.023, antiqueGoldMat);
      if (rail) frameGroup.add(rail);
    });

    // Dark aged walnut wood top side rim trims & corner finials
    [
      [kTRL, kTFL],
      [kTRR, kTFR]
    ].forEach(([a, b]) => {
      const sideInlay = this.createStrut(
        a.clone().add(new THREE.Vector3(0, 0.024, 0)),
        b.clone().add(new THREE.Vector3(0, 0.024, 0)),
        0.015,
        walnutWoodMat
      );
      if (sideInlay) frameGroup.add(sideInlay);
    });

    [kBRL, kBRR, kBFL, kBFR, kTRL, kTRR, kTFL, kTFR].forEach((pt) => {
      frameGroup.add(this.createJoint(pt, 0.026, antiqueGoldMat));
    });

    // Subtle royal corner finials at top 4 basket corners
    [kTRL, kTRR, kTFL, kTFR].forEach((corner) => {
      const cornerCapGeom = this.track(new THREE.BoxGeometry(0.068, 0.048, 0.068));
      const cornerCap = new THREE.Mesh(cornerCapGeom, walnutWoodMat);
      cornerCap.position.copy(corner);
      frameGroup.add(cornerCap);

      frameGroup.add(this.createTurnedFinial(corner.clone().add(new THREE.Vector3(0, 0.022, 0)), antiqueGoldMat, 0.85));
    });

    // Horizontal burnished-gold wire mesh rings
    const hSteps = 6;
    for (let i = 1; i < hSteps; i++) {
      const t = i / hSteps;
      const rl = new THREE.Vector3().lerpVectors(kBRL, kTRL, t);
      const rr = new THREE.Vector3().lerpVectors(kBRR, kTRR, t);
      const fl = new THREE.Vector3().lerpVectors(kBFL, kTFL, t);
      const fr = new THREE.Vector3().lerpVectors(kBFR, kTFR, t);

      [
        [rl, fl],
        [rr, fr],
        [fl, fr],
        [rl, rr]
      ].forEach(([a, b]) => {
        const w = this.createStrut(a, b, 0.0082, burnishedGoldMat, 8);
        if (w) frameGroup.add(w);
      });
    }

    // Vertical wire mesh ribs along Left & Right walls
    const sideCols = 13;
    for (let i = 1; i < sideCols; i++) {
      const t = i / sideCols;
      const lBot = new THREE.Vector3().lerpVectors(kBRL, kBFL, t);
      const lTop = new THREE.Vector3().lerpVectors(kTRL, kTFL, t);
      const lWire = this.createStrut(lBot, lTop, 0.008, burnishedGoldMat, 8);
      if (lWire) frameGroup.add(lWire);

      const rBot = new THREE.Vector3().lerpVectors(kBRR, kBFR, t);
      const rTop = new THREE.Vector3().lerpVectors(kTRR, kTFR, t);
      const rWire = this.createStrut(rBot, rTop, 0.008, burnishedGoldMat, 8);
      if (rWire) frameGroup.add(rWire);
    }

    // Vertical wire ribs along Front & Rear walls + Basket Floor Grid
    const endCols = 7;
    for (let i = 1; i < endCols; i++) {
      const t = i / endCols;
      const fBot = new THREE.Vector3().lerpVectors(kBFL, kBFR, t);
      const fTop = new THREE.Vector3().lerpVectors(kTFL, kTFR, t);
      const fWire = this.createStrut(fBot, fTop, 0.008, burnishedGoldMat, 8);
      if (fWire) frameGroup.add(fWire);

      const bBot = new THREE.Vector3().lerpVectors(kBRL, kBRR, t);
      const bTop = new THREE.Vector3().lerpVectors(kTRL, kTRR, t);
      const bWire = this.createStrut(bBot, bTop, 0.008, burnishedGoldMat, 8);
      if (bWire) frameGroup.add(bWire);

      const floorWire = this.createStrut(bBot, fBot, 0.0085, burnishedGoldMat, 8);
      if (floorWire) frameGroup.add(floorWire);
    }

    // Basket floor cross wires + two subtle dark walnut interior base runners
    for (let i = 1; i < 10; i++) {
      const t = i / 10;
      const leftPt = new THREE.Vector3().lerpVectors(kBRL, kBFL, t);
      const rightPt = new THREE.Vector3().lerpVectors(kBRR, kBFR, t);
      const crossWire = this.createStrut(leftPt, rightPt, 0.0085, burnishedGoldMat, 8);
      if (crossWire) frameGroup.add(crossWire);
    }

    [-0.22, 0.22].forEach((zRunner) => {
      const runnerGeom = this.track(new THREE.BoxGeometry(1.78, 0.018, 0.09));
      const runner = new THREE.Mesh(runnerGeom, walnutWoodMat);
      runner.position.set(0.03, botY + 0.012, zRunner);
      frameGroup.add(runner);
    });

    // Engraved Royal Credentials Crest Plaque on Front Upper Basket Face
    const plaqueGroup = new THREE.Group();
    plaqueGroup.position.set(1.132, 0.87, 0);
    plaqueGroup.rotation.order = 'YXZ';
    plaqueGroup.rotation.y = Math.PI / 2;
    plaqueGroup.rotation.x = 0.22;

    const plaqueBackingGeom = this.track(new THREE.BoxGeometry(0.56, 0.18, 0.022));
    const plaqueBacking = new THREE.Mesh(plaqueBackingGeom, walnutWoodMat);
    plaqueGroup.add(plaqueBacking);

    const plaqueFaceGeom = this.track(new THREE.PlaneGeometry(0.52, 0.155));
    const plaqueFaceMat = this.track(
      new THREE.MeshStandardMaterial({
        map: engravedTex,
        metalness: 0.55,
        roughness: 0.34
      })
    );
    const plaqueFace = new THREE.Mesh(plaqueFaceGeom, plaqueFaceMat);
    plaqueFace.position.z = 0.012;
    plaqueGroup.add(plaqueFace);
    frameGroup.add(plaqueGroup);

    // Side Decorative Engraved Medallions on Left & Right Top Side Beams
    [-1, 1].forEach((sideSign) => {
      const medGeom = this.track(new THREE.CylinderGeometry(0.052, 0.052, 0.018, 20));
      medGeom.rotateX(Math.PI / 2);
      const med = new THREE.Mesh(medGeom, antiqueGoldMat);
      med.position.set(0.04, topY - 0.015, sideSign * 0.525);
      frameGroup.add(med);

      const jewelGeom = this.track(new THREE.SphereGeometry(0.022, 12, 12));
      const jewel = new THREE.Mesh(jewelGeom, crimsonAccentMat);
      jewel.position.set(0.04, topY - 0.015, sideSign * 0.535);
      frameGroup.add(jewel);
    });

    // Child-seat / inner rear walnut & antique-gold divider bar
    const dividerTopL = new THREE.Vector3(-0.72, 0.96, -0.51);
    const dividerTopR = new THREE.Vector3(-0.72, 0.96, 0.51);
    const dividerBar = this.createStrut(dividerTopL, dividerTopR, 0.016, walnutWoodMat);
    if (dividerBar) frameGroup.add(dividerBar);
  }

  buildFloorAndPalaceRing() {
    // Grounded soft walnut-charcoal contact shadow under wheels
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 20, 128, 128, 125);
    grad.addColorStop(0, 'rgba(18, 11, 9, 0.72)');
    grad.addColorStop(0.55, 'rgba(24, 14, 11, 0.24)');
    grad.addColorStop(1, 'rgba(18, 11, 9, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    const shadowTex = this.track(new THREE.CanvasTexture(canvas));
    this.shadowPlaneMat = this.track(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: this.isDark ? 0.48 : 0.19,
        depthWrite: false
      })
    );
    const planeGeom = this.track(new THREE.PlaneGeometry(3.45, 2.25));
    planeGeom.rotateX(-Math.PI / 2);
    const plane = new THREE.Mesh(planeGeom, this.shadowPlaneMat);
    plane.position.set(0.02, -0.608, 0);
    this.trolleyRoot.add(plane);

    // Subtle antique champagne-gold & restrained crimson floor plinth inlay rings
    const outerRingGeo = this.track(new THREE.RingGeometry(1.48, 1.502, 72));
    outerRingGeo.rotateX(-Math.PI / 2);
    this.floorRingOuterMat = this.track(
      new THREE.MeshBasicMaterial({
        color: this.isDark ? 0xd8c7ad : 0x8b6b3e,
        transparent: true,
        opacity: this.isDark ? 0.28 : 0.22,
        side: THREE.DoubleSide
      })
    );
    this.floorRingOuter = new THREE.Mesh(outerRingGeo, this.floorRingOuterMat);
    this.floorRingOuter.position.set(0.02, -0.602, 0);
    this.trolleyRoot.add(this.floorRingOuter);

    const innerRingGeo = this.track(new THREE.RingGeometry(1.26, 1.274, 72));
    innerRingGeo.rotateX(-Math.PI / 2);
    this.floorRingInnerMat = this.track(
      new THREE.MeshBasicMaterial({
        color: this.isDark ? 0x8b1e2d : 0x7e1c2a,
        transparent: true,
        opacity: this.isDark ? 0.26 : 0.18,
        side: THREE.DoubleSide
      })
    );
    this.floorRingInner = new THREE.Mesh(innerRingGeo, this.floorRingInnerMat);
    this.floorRingInner.position.set(0.02, -0.602, 0);
    this.trolleyRoot.add(this.floorRingInner);
  }

  buildGoldenDustParticles() {
    const count = 36;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const cChampagne = new THREE.Color(0xf0d7a2);
    const cWarmGold = new THREE.Color(0xd5b06b);
    const cDeepAmber = new THREE.Color(0xbd8d4b);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 1.1 + Math.random() * 0.95;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -0.3 + Math.random() * 1.75;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      const c = i % 3 === 0 ? cWarmGold : i % 3 === 1 ? cChampagne : cDeepAmber;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    this.particleBasePositions = positions.slice();

    const pGeo = this.track(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const dustTex = this.createDustParticleTexture();
    const pMat = this.track(
      new THREE.PointsMaterial({
        size: 0.055,
        map: dustTex,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        depthWrite: false
      })
    );
    this.ambientParticles = new THREE.Points(pGeo, pMat);
    this.trolleyRoot.add(this.ambientParticles);
  }

  buildCertificatesInBasket() {
    const loader = new THREE.TextureLoader();
    const parchmentTex = this.createParchmentTexture();

    const slots = [
      { pos: new THREE.Vector3(-0.46, 0.82, -0.14), rot: new THREE.Euler(-0.18, 0.36, 0.04) },
      { pos: new THREE.Vector3(0.06, 0.86, 0.04), rot: new THREE.Euler(-0.22, 0.08, -0.02) },
      { pos: new THREE.Vector3(0.56, 0.80, 0.14), rot: new THREE.Euler(-0.26, -0.28, -0.05) }
    ];

    const goldBorderMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd8b878,
        metalness: 0.88,
        roughness: 0.24,
        emissive: new THREE.Color(0xc99c52),
        emissiveIntensity: 0.05
      })
    );

    const waxSealMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x8b1e2d,
        metalness: 0.18,
        roughness: 0.42
      })
    );

    const ribbonMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x7e1c2a,
        metalness: 0.1,
        roughness: 0.58
      })
    );

    this.certificates.forEach((cert, idx) => {
      const slot = slots[idx % slots.length];
      const isPortrait = cert.dimensions === 'Portrait';
      const cardW = isPortrait ? 0.62 : 0.82;
      const cardH = isPortrait ? 0.84 : 0.60;

      const cardGroup = new THREE.Group();
      cardGroup.position.copy(slot.pos);
      cardGroup.rotation.copy(slot.rot);

      // Aged parchment document sheet behind the certificate face
      const parchmentW = cardW + 0.095;
      const parchmentH = cardH + 0.095;
      const parchmentGeom = this.track(new THREE.BoxGeometry(parchmentW, parchmentH, 0.018));
      const parchmentMat = this.track(
        new THREE.MeshStandardMaterial({
          map: parchmentTex,
          color: 0xffffff,
          metalness: 0.05,
          roughness: 0.78,
          emissive: new THREE.Color(0xd8b878),
          emissiveIntensity: 0.03
        })
      );
      const parchmentMesh = new THREE.Mesh(parchmentGeom, parchmentMat);
      parchmentMesh.castShadow = true;
      parchmentMesh.userData = { cert };
      cardGroup.add(parchmentMesh);

      // Antique gold trim bezel rails around parchment edges + 4 corner rosettes
      const halfPW = parchmentW / 2;
      const halfPH = parchmentH / 2;
      const bezelThick = 0.014;
      const bezelDepth = 0.022;

      const topRail = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(parchmentW + 0.012, bezelThick, bezelDepth)),
        goldBorderMat
      );
      topRail.position.set(0, halfPH, 0);
      cardGroup.add(topRail);

      const botRail = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(parchmentW + 0.012, bezelThick, bezelDepth)),
        goldBorderMat
      );
      botRail.position.set(0, -halfPH, 0);
      cardGroup.add(botRail);

      const leftRail = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(bezelThick, parchmentH + 0.012, bezelDepth)),
        goldBorderMat
      );
      leftRail.position.set(-halfPW, 0, 0);
      cardGroup.add(leftRail);

      const rightRail = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(bezelThick, parchmentH + 0.012, bezelDepth)),
        goldBorderMat
      );
      rightRail.position.set(halfPW, 0, 0);
      cardGroup.add(rightRail);

      [
        [-halfPW, halfPH],
        [halfPW, halfPH],
        [-halfPW, -halfPH],
        [halfPW, -halfPH]
      ].forEach(([cx, cy]) => {
        const stud = new THREE.Mesh(
          this.track(new THREE.SphereGeometry(0.016, 10, 10)),
          goldBorderMat
        );
        stud.position.set(cx, cy, 0.008);
        cardGroup.add(stud);
      });

      // Warm antique-gold selection outline (edges)
      const edgesGeo = this.track(new THREE.EdgesGeometry(parchmentGeom));
      const edgesMat = this.track(
        new THREE.LineBasicMaterial({
          color: 0xe6cb99,
          transparent: true,
          opacity: 0.24
        })
      );
      const outlineMesh = new THREE.LineSegments(edgesGeo, edgesMat);
      outlineMesh.scale.set(1.018, 1.018, 1.08);
      cardGroup.add(outlineMesh);

      // Authentic front & back certificate preview faces
      const faceGeom = this.track(new THREE.PlaneGeometry(cardW, cardH));
      const faceMat = this.track(
        new THREE.MeshBasicMaterial({
          color: 0xfefaf2
        })
      );

      if (cert.previewImage) {
        loader.load(cert.previewImage, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          this.track(tex);
          faceMat.map = tex;
          faceMat.needsUpdate = true;
        });
      }

      const frontFace = new THREE.Mesh(faceGeom, faceMat);
      frontFace.position.z = 0.011;
      frontFace.userData = { cert };
      cardGroup.add(frontFace);

      const backFace = new THREE.Mesh(faceGeom, faceMat);
      backFace.position.z = -0.011;
      backFace.rotation.y = Math.PI;
      backFace.userData = { cert };
      cardGroup.add(backFace);

      // Antique crimson wax seal + gold embossed ring on bottom-right corner
      const sealGroup = new THREE.Group();
      const sealX = cardW * 0.36;
      const sealY = -cardH * 0.36;
      sealGroup.position.set(sealX, sealY, 0.016);

      const waxDiskGeom = this.track(new THREE.CylinderGeometry(0.044, 0.048, 0.01, 20));
      waxDiskGeom.rotateX(Math.PI / 2);
      const waxDisk = new THREE.Mesh(waxDiskGeom, waxSealMat);
      waxDisk.userData = { cert };
      sealGroup.add(waxDisk);

      const sealGoldRingGeom = this.track(new THREE.TorusGeometry(0.028, 0.0045, 8, 20));
      const sealGoldRing = new THREE.Mesh(sealGoldRingGeom, goldBorderMat);
      sealGoldRing.position.z = 0.0055;
      sealGroup.add(sealGoldRing);

      // Two short crimson silk ribbon tails emerging beneath the wax seal
      [-0.22, 0.24].forEach((ribRot, rIdx) => {
        const ribGeom = this.track(new THREE.BoxGeometry(0.016, 0.075, 0.003));
        const rib = new THREE.Mesh(ribGeom, ribbonMat);
        rib.position.set(rIdx === 0 ? -0.012 : 0.014, -0.045, -0.003);
        rib.rotation.z = ribRot;
        sealGroup.add(rib);
      });
      cardGroup.add(sealGroup);

      // Soft golden light sweep beam across the hovered/selected parchment
      const scanGeom = this.track(new THREE.PlaneGeometry(cardW, 0.036));
      const scanMat = this.track(
        new THREE.MeshBasicMaterial({
          color: 0xf4dcab,
          transparent: true,
          opacity: 0,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      const scanBeam = new THREE.Mesh(scanGeom, scanMat);
      scanBeam.position.set(0, 0, 0.014);
      cardGroup.add(scanBeam);

      this.trolleyAssembly.add(cardGroup);
      this.certMeshes.push({
        group: cardGroup,
        hitTargets: [parchmentMesh, frontFace, backFace, waxDisk],
        frameMat: parchmentMat,
        edgesMat,
        scanBeam,
        scanMat,
        cardH,
        cert,
        basePos: slot.pos.clone(),
        baseRot: slot.rot.clone(),
        hoverFactor: 0,
        entranceDelay: idx * 0.13
      });
    });
  }

  bindEvents() {
    const dom = this.renderer.domElement;

    this.onPointerDown = (e) => {
      if (this.extractingItem) return;
      this.isDragging = true;
      this.dragMoved = false;
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      this.lastPointerPos = { x: e.clientX, y: e.clientY };
      dom.style.cursor = 'grabbing';
    };

    this.onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.pointerNorm.set(
        THREE.MathUtils.clamp(this.pointer.x, -1, 1),
        THREE.MathUtils.clamp(this.pointer.y, -1, 1)
      );

      if (this.isDragging) {
        const dx = e.clientX - this.lastPointerPos.x;
        const dy = e.clientY - this.lastPointerPos.y;

        if (
          Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 6
        ) {
          this.dragMoved = true;
        }

        this.targetRotY += dx * 0.0085;
        this.targetRotX = THREE.MathUtils.clamp(this.targetRotX + dy * 0.005, -0.15, 0.4);
        this.lastPointerPos = { x: e.clientX, y: e.clientY };
      } else {
        this.updateHover();
      }
    };

    this.onPointerUp = (e) => {
      if (this.isDragging && !this.dragMoved && !this.extractingItem) {
        const rect = dom.getBoundingClientRect();
        this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        this.updateHover();

        if (this.hoveredCertId) {
          const hit = this.certMeshes.find((c) => c.cert.id === this.hoveredCertId);
          if (hit) {
            this.triggerExtraction(hit);
          }
        }
      }
      this.isDragging = false;
      dom.style.cursor = this.hoveredCertId ? 'pointer' : 'grab';
    };

    this.onPointerLeave = () => {
      this.isDragging = false;
      this.pointer.set(-99, -99);
      this.pointerNorm.set(0, 0);
      if (this.hoveredCertId !== null) {
        this.hoveredCertId = null;
        this.onHoverCertificate(null);
      }
      dom.style.cursor = 'grab';
    };

    dom.style.cursor = 'grab';
    dom.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    dom.addEventListener('pointerleave', this.onPointerLeave);
  }

  updateHover() {
    if (!this.camera || this.extractingItem) return;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const targets = this.certMeshes.flatMap((c) => c.hitTargets);
    const intersects = this.raycaster.intersectObjects(targets, false);

    const hitCert = intersects.length > 0 ? intersects[0].object.userData?.cert : null;
    const nextId = hitCert ? hitCert.id : null;

    if (nextId !== this.hoveredCertId) {
      this.hoveredCertId = nextId;
      this.onHoverCertificate(hitCert || null);
      if (!this.isDragging) {
        this.renderer.domElement.style.cursor = nextId ? 'pointer' : 'grab';
      }
    }
  }

  triggerExtraction(item) {
    if (this.isReducedMotion) {
      this.onSelectCertificate(item.cert);
      return;
    }
    this.extractingItem = {
      item,
      progress: 0,
      phase: 'lifting'
    };
    this.onExtractionStateChange(true);
  }

  resetView() {
    this.targetRotY = this.defaultRotY;
    this.targetRotX = this.defaultRotX;
  }

  setInView(visible) {
    this.isInView = visible;
    if (visible) {
      this.hasEntered = true;
      this.clock.getDelta();
    }
  }

  handleResize() {
    if (!this.container || !this.renderer) return;
    this.width = this.container.clientWidth || 800;
    this.height = this.container.clientHeight || 480;
    this.renderer.setSize(this.width, this.height);
    this.updateCameraDistance();
  }

  animate() {
    this.animId = requestAnimationFrame(this.animate);
    if (!this.isInView) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    if (this.hasEntered && this.entranceProgress < 1) {
      this.entranceProgress = Math.min(1, this.entranceProgress + delta * 1.4);
    }

    const easeEntrance = 1 - Math.pow(1 - this.entranceProgress, 3);

    // Subtle pointer tilt + gentle idle royal float & rotation sway
    const pointerTiltY = !this.isDragging && !this.isReducedMotion ? this.pointerNorm.x * 0.08 : 0;
    const pointerTiltX = !this.isDragging && !this.isReducedMotion ? -this.pointerNorm.y * 0.04 : 0;
    const idleSwayY = !this.isDragging && !this.isReducedMotion ? Math.sin(elapsed * 0.62) * 0.055 : 0;
    const floatY = !this.isReducedMotion ? Math.sin(elapsed * 0.95) * 0.022 : 0;

    const prevRotY = this.currentRotY;
    this.currentRotY = THREE.MathUtils.lerp(
      this.currentRotY,
      this.targetRotY + pointerTiltY + idleSwayY,
      0.08
    );
    this.currentRotX = THREE.MathUtils.lerp(
      this.currentRotX,
      this.targetRotX + pointerTiltX,
      0.08
    );

    const slideX = (1 - easeEntrance) * 1.3;
    this.trolleyRoot.position.x = slideX;
    this.trolleyRoot.rotation.y = this.currentRotY;
    this.trolleyRoot.rotation.x = this.currentRotX;
    this.trolleyAssembly.position.y = floatY;

    // Vintage spoked wheel rotation
    const wheelDelta = (this.currentRotY - prevRotY) * 2.4 + (1 - easeEntrance) * -0.14;
    this.wheels.forEach((w) => {
      w.rotation.z -= wheelDelta;
    });

    // Subtle golden dust mote drift & gentle vertical shimmer
    if (this.ambientParticles && !this.isReducedMotion) {
      this.ambientParticles.rotation.y += delta * 0.045;
      if (this.particleBasePositions) {
        const posAttr = this.ambientParticles.geometry.getAttribute('position');
        for (let i = 0; i < posAttr.count; i++) {
          posAttr.setY(
            i,
            this.particleBasePositions[i * 3 + 1] + Math.sin(elapsed * 0.9 + i * 0.7) * 0.06
          );
        }
        posAttr.needsUpdate = true;
      }
    }

    // Extraction animation state machine
    if (this.extractingItem) {
      const ext = this.extractingItem;
      if (ext.phase === 'lifting') {
        ext.progress = Math.min(1, ext.progress + delta * 2.8);
        if (ext.progress >= 1) {
          this.onSelectCertificate(ext.item.cert);
          ext.phase = 'returning';
        }
      } else if (ext.phase === 'returning') {
        ext.progress = Math.max(0, ext.progress - delta * 2.4);
        if (ext.progress <= 0) {
          this.extractingItem = null;
          this.onExtractionStateChange(false);
        }
      }
    }

    // Animate each parchment certificate inside the basket
    this.certMeshes.forEach((item, idx) => {
      const isHovered = this.hoveredCertId === item.cert.id;
      const isExtracting = this.extractingItem && this.extractingItem.item === item;
      const extractEase = isExtracting
        ? 1 - Math.pow(1 - this.extractingItem.progress, 3)
        : 0;

      const targetHover = isHovered || isExtracting ? 1 : 0;
      item.hoverFactor = THREE.MathUtils.lerp(item.hoverFactor, targetHover, 0.15);

      // Entrance drop
      const localProgress = THREE.MathUtils.clamp(
        (this.entranceProgress - item.entranceDelay) / 0.65,
        0,
        1
      );
      const cardEase = 1 - Math.pow(1 - localProgress, 3);
      const dropOffset = (1 - cardEase) * 1.0;

      const cardFloatY = this.isReducedMotion
        ? 0
        : Math.sin(elapsed * 1.35 + idx * 1.15) * 0.011;

      item.group.position.x = item.basePos.x * (1 - extractEase * 0.35);
      item.group.position.y =
        item.basePos.y + dropOffset + item.hoverFactor * 0.18 + extractEase * 0.55 + cardFloatY;
      item.group.position.z = item.basePos.z + extractEase * 0.42;

      item.group.rotation.x = item.baseRot.x + item.hoverFactor * 0.12;
      item.group.rotation.y = item.baseRot.y * (1 - extractEase * 0.6);

      // Warm golden parchment highlight & edge glow
      item.frameMat.emissiveIntensity = 0.03 + item.hoverFactor * 0.24 + extractEase * 0.22;
      item.edgesMat.opacity = 0.24 + item.hoverFactor * 0.72;

      // Subtle warm golden light sweep across hovered or extracting parchment
      if (item.hoverFactor > 0.05 && !this.isReducedMotion) {
        const scanRange = item.cardH * 0.44;
        item.scanBeam.position.y = Math.sin(elapsed * 3.8) * scanRange;
        item.scanMat.opacity = item.hoverFactor * 0.42;
      } else {
        item.scanMat.opacity = 0;
      }
    });

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }

    const dom = this.renderer?.domElement;
    if (dom) {
      dom.removeEventListener('pointerdown', this.onPointerDown);
      dom.removeEventListener('pointerleave', this.onPointerLeave);
      if (dom.parentNode === this.container) {
        this.container.removeChild(dom);
      }
    }
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);

    this.disposables.forEach((d) => {
      if (d && typeof d.dispose === 'function') {
        d.dispose();
      }
    });
    this.disposables = [];

    if (this.envRT) {
      this.envRT.dispose();
      this.envRT = null;
    }

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer = null;
    }
  }
}
