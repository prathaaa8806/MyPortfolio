import * as THREE from 'three';

/**
 * Interactive 3D Railway Platform Luggage Trolley Engine (Three.js)
 * Renders an aged steel & timber luggage trolley standing on a stone station
 * platform beside a yellow safety line, rail edge behind, and one warm station lamp.
 * Framed certificates rest slightly overlapping on the deck with string-tied
 * paper luggage tags (short name + year).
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

    this.stageRoot = null;
    this.trolleyGroup = null;
    this.wheels = [];
    this.certMeshes = [];

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2(-99, -99);
    this.pointerNorm = new THREE.Vector2(0, 0);
    this.hoveredCertId = null;
    this.extractingItem = null;

    this.isDragging = false;
    this.dragMoved = false;
    this.pointerDownPos = { x: 0, y: 0 };
    this.lastPointerPos = { x: 0, y: 0 };

    this.defaultRotY = -0.36;
    this.defaultRotX = 0.08;
    this.targetRotY = this.defaultRotY;
    this.currentRotY = this.defaultRotY;
    this.targetRotX = this.defaultRotX;
    this.currentRotX = this.defaultRotX;

    this.clock = new THREE.Clock();
    this.disposables = [];

    this.init();
  }

  track(obj) {
    this.disposables.push(obj);
    return obj;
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
    this.camera = new THREE.PerspectiveCamera(36, this.width / Math.max(1, this.height), 0.1, 40);
    this.updateCameraDistance();

    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.04;

    this.container.appendChild(this.renderer.domElement);

    this.setupEnvironmentReflections();
    this.setupLighting();

    this.stageRoot = new THREE.Group();
    this.trolleyGroup = new THREE.Group();
    this.stageRoot.add(this.trolleyGroup);
    this.scene.add(this.stageRoot);

    this.buildPlatformAndTrack();
    this.buildStationLamp();
    this.buildLuggageTrolley();
    this.buildFramedCertificates();
    this.bindEvents();

    this.animate = this.animate.bind(this);
    this.animId = requestAnimationFrame(this.animate);
  }

  updateCameraDistance() {
    if (!this.camera) return;
    const aspect = this.width / Math.max(1, this.height);
    const dist = aspect < 0.95 ? 6.8 : aspect < 1.4 ? 5.6 : 4.9;
    this.camera.aspect = aspect;
    this.camera.position.set(0.15, 1.85, dist);
    this.camera.lookAt(0, 0.25, -0.15);
    this.camera.updateProjectionMatrix();
  }

  setupEnvironmentReflections() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(this.isDark ? 0x161418 : 0xdad3c8);

    const skyMat = new THREE.MeshBasicMaterial({ color: 0xf4dec0, side: THREE.DoubleSide });
    const skyPanel = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), skyMat);
    skyPanel.position.set(0, 6, 0);
    skyPanel.rotation.x = Math.PI / 2;
    envScene.add(skyPanel);

    const lampReflectMat = new THREE.MeshBasicMaterial({ color: 0xffd38c, side: THREE.DoubleSide });
    const sideReflect = new THREE.Mesh(new THREE.PlaneGeometry(5, 4), lampReflectMat);
    sideReflect.position.set(-4, 4, -2);
    sideReflect.lookAt(0, 0, 0);
    envScene.add(sideReflect);

    this.envRT = pmrem.fromScene(envScene, 0.04);
    this.scene.environment = this.envRT.texture;

    skyPanel.geometry.dispose();
    skyMat.dispose();
    sideReflect.geometry.dispose();
    lampReflectMat.dispose();
    pmrem.dispose();
  }

  setupLighting() {
    this.ambientLight = new THREE.AmbientLight(0xd9cfc4, this.isDark ? 0.56 : 0.92);
    this.scene.add(this.ambientLight);

    // Subtle cool night/platform sky fill from front-right
    const fillLight = new THREE.DirectionalLight(0xcdd6e6, this.isDark ? 0.45 : 0.72);
    fillLight.position.set(3.5, 4.2, 4.5);
    this.scene.add(fillLight);

    // One warm station lamp spotlight illuminating the trolley and certificates
    this.stationLampLight = new THREE.SpotLight(0xffcf87, 18, 14, Math.PI * 0.36, 0.62, 1.35);
    this.stationLampLight.position.set(-1.35, 1.54, -0.68);
    this.stationLampLight.target.position.set(0.15, 0.05, 0.05);
    this.stationLampLight.castShadow = true;
    this.stationLampLight.shadow.mapSize.width = 1024;
    this.stationLampLight.shadow.mapSize.height = 1024;
    this.stationLampLight.shadow.bias = -0.0005;
    this.scene.add(this.stationLampLight);
    this.scene.add(this.stationLampLight.target);
  }

  setTheme(isDark) {
    this.isDark = isDark;
    if (this.ambientLight) {
      this.ambientLight.intensity = isDark ? 0.56 : 0.92;
    }
    if (this.stationLampLight) {
      this.stationLampLight.intensity = isDark ? 16 : 12;
    }
  }

  /** Compact 256px aged steel texture with fine scratches and rust patina */
  createAgedMetalTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#383d46';
    ctx.fillRect(0, 0, 256, 256);

    // Subtle rust oxidation patches
    for (let i = 0; i < 28; i++) {
      const x = (i * 53) % 256;
      const y = (i * 97) % 256;
      const r = 14 + (i % 20);
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, 'rgba(116, 56, 26, 0.52)');
      g.addColorStop(1, 'rgba(116, 56, 26, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine metallic surface scratches
    for (let i = 0; i < 90; i++) {
      const x = (i * 41) % 256;
      const y = (i * 71) % 256;
      const len = 10 + (i % 26);
      ctx.strokeStyle = i % 3 === 0 ? 'rgba(195, 206, 218, 0.34)' : 'rgba(22, 24, 28, 0.42)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y + ((i % 5) - 2) * 2);
      ctx.stroke();
    }

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /** Compact 256px weathered timber plank texture for trolley deck */
  createWoodPlankTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#5c3c24';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 2) {
      const shade = Math.floor(Math.sin(y * 0.14) * 14);
      ctx.fillStyle = `rgba(${96 + shade}, ${62 + Math.floor(shade * 0.7)}, ${36 + Math.floor(shade * 0.4)}, 0.45)`;
      ctx.fillRect(0, y, 256, 2);
    }

    // Scuff & wear knots
    for (let i = 0; i < 24; i++) {
      const x = (i * 61) % 256;
      const y = (i * 47) % 256;
      ctx.fillStyle = 'rgba(32, 18, 10, 0.32)';
      ctx.fillRect(x, y, 22 + (i % 18), 2);
    }

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  /** Compact 256px railway platform stone floor + tactile yellow safety strip */
  createStonePlatformTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#333136';
    ctx.fillRect(0, 0, 256, 256);

    // Paver tile lines & mineral speckle
    for (let i = 0; i < 420; i++) {
      const x = (i * 73) % 256;
      const y = (i * 139) % 256;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.045)' : 'rgba(0,0,0,0.12)';
      ctx.fillRect(x, y, 3, 2);
    }

    ctx.strokeStyle = 'rgba(20, 18, 22, 0.55)';
    ctx.lineWidth = 2;
    for (let p = 64; p < 256; p += 64) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, 256);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, p);
      ctx.lineTo(256, p);
      ctx.stroke();
    }

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 2.5);
    return tex;
  }

  /** Manila paper luggage tag with short name and year */
  createLuggageTagTexture(shortName, year) {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#dcc59a';
    ctx.fillRect(0, 0, 256, 128);

    // Subtle paper grain & border
    ctx.strokeStyle = '#9a7e4f';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 240, 112);

    // Reinforced cardboard string eyelet on left
    ctx.fillStyle = '#8b262f';
    ctx.beginPath();
    ctx.arc(34, 64, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#261e18';
    ctx.beginPath();
    ctx.arc(34, 64, 6, 0, Math.PI * 2);
    ctx.fill();

    // Handwritten / stamped luggage tag text
    ctx.fillStyle = '#211914';
    ctx.font = 'bold 26px "Courier New", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(shortName, 64, 48);

    ctx.fillStyle = '#7e1c2a';
    ctx.font = 'bold 22px "Courier New", monospace';
    ctx.fillText(year, 64, 86);

    const tex = this.track(new THREE.CanvasTexture(canvas));
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  /** Soft oval ground contact shadow under the trolley & rubber wheels */
  createContactShadowTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 12, 64, 64, 62);
    grad.addColorStop(0, 'rgba(8, 6, 8, 0.72)');
    grad.addColorStop(0.55, 'rgba(10, 8, 10, 0.28)');
    grad.addColorStop(1, 'rgba(8, 6, 8, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    return this.track(new THREE.CanvasTexture(canvas));
  }

  /** Radial edge-fade alpha map so platform slab & ballast blend softly into page background */
  createPlatformFadeAlphaMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, 256, 256);

    const grad = ctx.createRadialGradient(128, 128, 22, 128, 128, 122);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.42, '#cfcfcf');
    grad.addColorStop(0.7, '#4a4a4a');
    grad.addColorStop(0.94, '#000000');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);

    return this.track(new THREE.CanvasTexture(canvas));
  }

  /** Horizontal 1D fade alpha map for linear platform coping, safety line, and rear rails */
  createHorizontalFadeAlphaMap() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 256, 0);
    grad.addColorStop(0, '#000000');
    grad.addColorStop(0.16, '#ffffff');
    grad.addColorStop(0.84, '#ffffff');
    grad.addColorStop(1, '#000000');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 16);
    return this.track(new THREE.CanvasTexture(canvas));
  }

  /** Warm overhead station lamp pool texture fading cleanly to transparent */
  createLampGlowPoolTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(128, 128, 8, 128, 128, 126);
    grad.addColorStop(0, 'rgba(255, 214, 145, 0.36)');
    grad.addColorStop(0.42, 'rgba(255, 198, 118, 0.14)');
    grad.addColorStop(1, 'rgba(255, 198, 118, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    return this.track(new THREE.CanvasTexture(canvas));
  }

  buildPlatformAndTrack() {
    const stoneTex = this.createStonePlatformTexture();
    const metalTex = this.createAgedMetalTexture();
    const radialFadeAlpha = this.createPlatformFadeAlphaMap();
    const edgeFadeAlpha = this.createHorizontalFadeAlphaMap();
    const lampPoolTex = this.createLampGlowPoolTexture();

    const platformMat = this.track(
      new THREE.MeshStandardMaterial({
        map: stoneTex,
        alphaMap: radialFadeAlpha,
        transparent: true,
        depthWrite: false,
        roughness: 0.88,
        metalness: 0.05
      })
    );

    // Tapered Stone Platform Floor Patch (fades softly at outer edges — no hard box wall)
    const deckGeom = this.track(new THREE.PlaneGeometry(5.6, 3.1));
    const deckMesh = new THREE.Mesh(deckGeom, platformMat);
    deckMesh.rotation.x = -Math.PI / 2;
    deckMesh.position.set(0, -0.49, 0.18);
    deckMesh.receiveShadow = true;
    this.stageRoot.add(deckMesh);

    // Concrete Platform Coping Edge + Weathered Yellow Safety Line near rear drop (faded ends)
    const copingMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x4b474d,
        alphaMap: edgeFadeAlpha,
        transparent: true,
        depthWrite: false,
        roughness: 0.85,
        metalness: 0.06
      })
    );
    const copingMesh = new THREE.Mesh(this.track(new THREE.BoxGeometry(5.4, 0.04, 0.16)), copingMat);
    copingMesh.position.set(0, -0.475, -1.22);
    copingMesh.receiveShadow = true;
    this.stageRoot.add(copingMesh);

    const yellowSafetyMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xd9a628,
        alphaMap: edgeFadeAlpha,
        transparent: true,
        depthWrite: false,
        roughness: 0.72,
        metalness: 0.04
      })
    );
    const safetyStrip = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(5.4, 0.012, 0.13)),
      yellowSafetyMat
    );
    safetyStrip.position.set(0, -0.484, -0.96);
    safetyStrip.receiveShadow = true;
    this.stageRoot.add(safetyStrip);

    // Soft Warm Station Lamp Pool on Stone Floor (fades cleanly to transparent)
    const lampPoolMat = this.track(
      new THREE.MeshBasicMaterial({
        map: lampPoolTex,
        transparent: true,
        depthWrite: false
      })
    );
    const lampPoolMesh = new THREE.Mesh(this.track(new THREE.PlaneGeometry(3.2, 2.4)), lampPoolMat);
    lampPoolMesh.rotation.x = -Math.PI / 2;
    lampPoolMesh.position.set(-0.35, -0.486, -0.15);
    this.stageRoot.add(lampPoolMesh);

    // Recessed Ballast & Steel Railway Track Behind Platform Edge (faded edges)
    const ballastMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x1c1a1d,
        alphaMap: radialFadeAlpha,
        transparent: true,
        depthWrite: false,
        roughness: 0.96,
        metalness: 0.02
      })
    );
    const trackBed = new THREE.Mesh(this.track(new THREE.PlaneGeometry(5.8, 1.35)), ballastMat);
    trackBed.rotation.x = -Math.PI / 2;
    trackBed.position.set(0, -0.71, -1.9);
    trackBed.receiveShadow = true;
    this.stageRoot.add(trackBed);

    const sleeperMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x2e2118,
        roughness: 0.9,
        metalness: 0.05
      })
    );
    for (let sx = -1.6; sx <= 1.6; sx += 0.46) {
      const sleeper = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.14, 0.045, 0.84)), sleeperMat);
      sleeper.position.set(sx, -0.69, -1.86);
      sleeper.receiveShadow = true;
      this.stageRoot.add(sleeper);
    }

    const railSteelMat = this.track(
      new THREE.MeshStandardMaterial({
        map: metalTex,
        alphaMap: edgeFadeAlpha,
        transparent: true,
        color: 0x9aa3ae,
        metalness: 0.8,
        roughness: 0.34
      })
    );
    [-1.56, -2.14].forEach((rz) => {
      const rail = new THREE.Mesh(this.track(new THREE.BoxGeometry(5.4, 0.065, 0.045)), railSteelMat);
      rail.position.set(0, -0.64, rz);
      rail.receiveShadow = true;
      this.stageRoot.add(rail);
    });
  }

  buildStationLamp() {
    const lampMetalMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x22252b,
        metalness: 0.72,
        roughness: 0.42
      })
    );
    const brassTrimMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xc29b54,
        metalness: 0.82,
        roughness: 0.28
      })
    );

    const lampGroup = new THREE.Group();
    lampGroup.position.set(-1.82, -0.49, -0.78);

    // Flanged Iron Base & Cast-Iron Station Lamp Post (framed cleanly in viewport)
    const plinth = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.08, 0.11, 0.16, 12)), lampMetalMat);
    plinth.position.y = 0.08;
    plinth.castShadow = true;
    lampGroup.add(plinth);

    const post = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.034, 0.05, 1.88, 14)), lampMetalMat);
    post.position.y = 1.04;
    post.castShadow = true;
    lampGroup.add(post);

    // Overhanging Lamp Bracket Arm
    const arm = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.022, 0.026, 0.56, 10)), lampMetalMat);
    arm.position.set(0.24, 1.96, 0.06);
    arm.rotation.z = -Math.PI / 2.22;
    arm.rotation.y = -0.18;
    lampGroup.add(arm);

    // Enamel Station Lamp Hood & Glowing Warm Bulb
    const hood = new THREE.Mesh(this.track(new THREE.ConeGeometry(0.22, 0.14, 18)), lampMetalMat);
    hood.position.set(0.46, 1.98, 0.11);
    lampGroup.add(hood);

    const brassRim = new THREE.Mesh(this.track(new THREE.TorusGeometry(0.21, 0.012, 8, 20)), brassTrimMat);
    brassRim.rotation.x = Math.PI / 2;
    brassRim.position.set(0.46, 1.91, 0.11);
    lampGroup.add(brassRim);

    const bulbMat = this.track(new THREE.MeshBasicMaterial({ color: 0xffe4a3 }));
    const bulb = new THREE.Mesh(this.track(new THREE.SphereGeometry(0.07, 12, 12)), bulbMat);
    bulb.position.set(0.46, 1.89, 0.11);
    lampGroup.add(bulb);

    this.stageRoot.add(lampGroup);
  }

  buildLuggageTrolley() {
    const agedMetalTex = this.createAgedMetalTexture();
    const woodTex = this.createWoodPlankTexture();
    const shadowTex = this.createContactShadowTexture();

    const agedSteelMat = this.track(
      new THREE.MeshStandardMaterial({
        map: agedMetalTex,
        color: 0xa2a9b4,
        metalness: 0.78,
        roughness: 0.44,
        envMapIntensity: 0.9
      })
    );

    const hubSteelMat = this.track(
      new THREE.MeshStandardMaterial({
        map: agedMetalTex,
        color: 0xc2c8d2,
        metalness: 0.84,
        roughness: 0.34,
        envMapIntensity: 1.05
      })
    );

    const rubberTireMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0x18191d,
        metalness: 0.04,
        roughness: 0.88
      })
    );

    const plankWoodMat = this.track(
      new THREE.MeshStandardMaterial({
        map: woodTex,
        color: 0xffffff,
        metalness: 0.06,
        roughness: 0.68
      })
    );

    const contactShadowMat = this.track(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity: 0.82,
        depthWrite: false
      })
    );

    const trolleyShadow = new THREE.Mesh(new THREE.PlaneGeometry(2.85, 1.6), contactShadowMat);
    trolleyShadow.rotation.x = -Math.PI / 2;
    trolleyShadow.position.set(0.05, -0.486, 0);
    this.trolleyGroup.add(trolleyShadow);

    // 1. STEEL FLATBED FRAME & TIMBER PLANK BASE
    const deckY = -0.14;
    const widthX = 2.28;
    const depthZ = 1.16;

    // Outer channel-iron frame rails
    const frontRail = new THREE.Mesh(this.track(new THREE.BoxGeometry(widthX, 0.065, 0.055)), agedSteelMat);
    frontRail.position.set(0, deckY, depthZ / 2);
    frontRail.castShadow = true;
    this.trolleyGroup.add(frontRail);

    const backRail = new THREE.Mesh(this.track(new THREE.BoxGeometry(widthX, 0.065, 0.055)), agedSteelMat);
    backRail.position.set(0, deckY, -depthZ / 2);
    backRail.castShadow = true;
    this.trolleyGroup.add(backRail);

    const leftRail = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.055, 0.065, depthZ)), agedSteelMat);
    leftRail.position.set(-widthX / 2 + 0.025, deckY, 0);
    leftRail.castShadow = true;
    this.trolleyGroup.add(leftRail);

    const rightRail = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.055, 0.065, depthZ)), agedSteelMat);
    rightRail.position.set(widthX / 2 - 0.025, deckY, 0);
    rightRail.castShadow = true;
    this.trolleyGroup.add(rightRail);

    // 5 Weathered Wooden Deck Planks
    const plankCount = 5;
    const plankDepth = (depthZ - 0.14) / plankCount - 0.015;
    for (let i = 0; i < plankCount; i++) {
      const z = -depthZ / 2 + 0.1 + i * (plankDepth + 0.018) + plankDepth / 2;
      const plank = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(widthX - 0.11, 0.036, plankDepth)),
        plankWoodMat
      );
      plank.position.set(0, deckY + 0.01, z);
      plank.castShadow = true;
      plank.receiveShadow = true;
      this.trolleyGroup.add(plank);
    }

    // Steel push handle & luggage end guard rack at left (-X)
    const handleX = -widthX / 2 + 0.04;
    const postH = 1.12;
    [-depthZ / 2 + 0.08, depthZ / 2 - 0.08].forEach((pz) => {
      const upright = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.026, 0.028, postH, 12)), agedSteelMat);
      upright.position.set(handleX, deckY + postH / 2, pz);
      upright.castShadow = true;
      this.trolleyGroup.add(upright);

      // Slanted diagonal brace down to flatbed
      const braceGeom = this.track(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 10));
      const brace = new THREE.Mesh(braceGeom, agedSteelMat);
      brace.position.set(handleX + 0.24, deckY + 0.28, pz);
      brace.rotation.z = -0.68;
      brace.castShadow = true;
      this.trolleyGroup.add(brace);
    });

    // Horizontal luggage end crossbars + top steel push handle grip
    [deckY + 0.34, deckY + 0.68, deckY + postH - 0.02].forEach((cy, idx) => {
      const radius = idx === 2 ? 0.028 : 0.016;
      const bar = new THREE.Mesh(this.track(new THREE.CylinderGeometry(radius, radius, depthZ - 0.14, 12)), agedSteelMat);
      bar.rotation.x = Math.PI / 2;
      bar.position.set(handleX, cy, 0);
      bar.castShadow = true;
      this.trolleyGroup.add(bar);
    });

    // Low front bumper stop rail at right (+X)
    const frontStopH = 0.26;
    [-depthZ / 2 + 0.08, depthZ / 2 - 0.08].forEach((pz) => {
      const stubPost = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.02, 0.02, frontStopH, 10)), agedSteelMat);
      stubPost.position.set(widthX / 2 - 0.04, deckY + frontStopH / 2, pz);
      this.trolleyGroup.add(stubPost);
    });
    const frontStopBar = new THREE.Mesh(
      this.track(new THREE.CylinderGeometry(0.018, 0.018, depthZ - 0.14, 10)),
      agedSteelMat
    );
    frontStopBar.rotation.x = Math.PI / 2;
    frontStopBar.position.set(widthX / 2 - 0.04, deckY + frontStopH, 0);
    this.trolleyGroup.add(frontStopBar);

    // 2. FOUR HEAVY RUBBER RAILWAY TROLLEY WHEELS WITH STEEL HUBS
    const wheelRadius = 0.155;
    const wheelY = -0.49 + wheelRadius; // rests cleanly at y = -0.49 platform floor!
    const wheelCoords = [
      { x: -0.82, z: -depthZ / 2 + 0.07 },
      { x: -0.82, z: depthZ / 2 - 0.07 },
      { x: 0.84, z: -depthZ / 2 + 0.07 },
      { x: 0.84, z: depthZ / 2 - 0.07 }
    ];

    wheelCoords.forEach((wc) => {
      const forkMount = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.11, 0.06, 0.09)), agedSteelMat);
      forkMount.position.set(wc.x, deckY - 0.055, wc.z);
      this.trolleyGroup.add(forkMount);

      [-0.046, 0.046].forEach((fz) => {
        const forkLeg = new THREE.Mesh(this.track(new THREE.BoxGeometry(0.055, 0.16, 0.014)), agedSteelMat);
        forkLeg.position.set(wc.x, wheelY + 0.075, wc.z + fz);
        this.trolleyGroup.add(forkLeg);
      });

      const wheelGroup = new THREE.Group();
      wheelGroup.position.set(wc.x, wheelY, wc.z);

      // Thick rubber tire cylinder
      const tireGeom = this.track(new THREE.CylinderGeometry(wheelRadius, wheelRadius, 0.066, 28));
      tireGeom.rotateX(Math.PI / 2);
      const tireMesh = new THREE.Mesh(tireGeom, rubberTireMat);
      tireMesh.castShadow = true;
      wheelGroup.add(tireMesh);

      // Solid metal inner wheel hub & center axle bolt
      const hubGeom = this.track(new THREE.CylinderGeometry(0.088, 0.088, 0.072, 20));
      hubGeom.rotateX(Math.PI / 2);
      const hubMesh = new THREE.Mesh(hubGeom, hubSteelMat);
      wheelGroup.add(hubMesh);

      const axlePin = new THREE.Mesh(this.track(new THREE.CylinderGeometry(0.025, 0.025, 0.096, 12)), agedSteelMat);
      axlePin.rotation.x = Math.PI / 2;
      wheelGroup.add(axlePin);

      // Individual wheel floor contact shadow
      const wShadow = new THREE.Mesh(this.track(new THREE.PlaneGeometry(0.42, 0.24)), contactShadowMat);
      wShadow.rotation.x = -Math.PI / 2;
      wShadow.position.set(wc.x, -0.483, wc.z);
      this.trolleyGroup.add(wShadow);

      this.wheels.push(wheelGroup);
      this.trolleyGroup.add(wheelGroup);
    });
  }

  buildFramedCertificates() {
    const loader = new THREE.TextureLoader();
    const frameWoodMat = this.track(
      new THREE.MeshStandardMaterial({
        map: this.createWoodPlankTexture(),
        color: 0x3b2619,
        metalness: 0.14,
        roughness: 0.52
      })
    );
    const frameBrassBezelMat = this.track(
      new THREE.MeshStandardMaterial({
        color: 0xc8a35a,
        metalness: 0.78,
        roughness: 0.28
      })
    );
    const stringMat = this.track(
      new THREE.MeshStandardMaterial({ color: 0xccb894, roughness: 0.9, metalness: 0.02 })
    );

    const shortTags = [
      { name: 'MSBTE STATE', year: '2026' },
      { name: 'IJAR PAPER', year: '2026' },
      { name: 'CSISM INTERN', year: '2025' }
    ];

    // Resting slightly overlapping across the wooden plank deck, tilted cleanly toward camera
    const slots = [
      { pos: new THREE.Vector3(-0.56, 0.26, -0.14), rot: new THREE.Euler(-0.46, 0.28, 0.05) },
      { pos: new THREE.Vector3(0.06, 0.30, 0.02), rot: new THREE.Euler(-0.42, 0.04, -0.02) },
      { pos: new THREE.Vector3(0.64, 0.25, 0.16), rot: new THREE.Euler(-0.45, -0.22, -0.04) }
    ];

    // Dark timber/leather wedge block resting on deck to support angled frames realistically
    const supportBlock = new THREE.Mesh(
      this.track(new THREE.BoxGeometry(1.75, 0.16, 0.24)),
      frameWoodMat
    );
    supportBlock.position.set(0.04, -0.03, -0.22);
    supportBlock.castShadow = true;
    supportBlock.receiveShadow = true;
    this.trolleyGroup.add(supportBlock);

    this.certificates.forEach((cert, idx) => {
      const slot = slots[idx % slots.length];
      const tagMeta = shortTags[idx % shortTags.length];
      const isPortrait = cert.dimensions === 'Portrait';
      const cardW = isPortrait ? 0.58 : 0.78;
      const cardH = isPortrait ? 0.76 : 0.56;

      const cardGroup = new THREE.Group();
      cardGroup.position.copy(slot.pos);
      cardGroup.rotation.copy(slot.rot);

      // Picture frame wooden backing + raised perimeter rails
      const outerW = cardW + 0.09;
      const outerH = cardH + 0.09;
      const backMesh = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(outerW, outerH, 0.024)),
        frameWoodMat
      );
      backMesh.castShadow = true;
      backMesh.receiveShadow = true;
      backMesh.userData = { cert };
      cardGroup.add(backMesh);

      const railThick = 0.022;
      const railDepth = 0.036;
      [
        [outerW, railThick, 0, outerH / 2 - railThick / 2],
        [outerW, railThick, 0, -outerH / 2 + railThick / 2],
        [railThick, outerH, -outerW / 2 + railThick / 2, 0],
        [railThick, outerH, outerW / 2 - railThick / 2, 0]
      ].forEach(([w, h, px, py]) => {
        const rail = new THREE.Mesh(
          this.track(new THREE.BoxGeometry(w, h, railDepth)),
          frameBrassBezelMat
        );
        rail.position.set(px, py, 0.008);
        rail.castShadow = true;
        cardGroup.add(rail);
      });

      // Certificate Document Artwork
      const faceMat = this.track(new THREE.MeshBasicMaterial({ color: 0xf7f1e6 }));
      if (cert.previewImage) {
        loader.load(cert.previewImage, (tex) => {
          if (this.disposed || !this.renderer) {
            tex.dispose();
            return;
          }
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.generateMipmaps = true;
          tex.minFilter = THREE.LinearMipmapLinearFilter;
          tex.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());
          this.track(tex);
          faceMat.map = tex;
          faceMat.needsUpdate = true;
        });
      }

      const faceMesh = new THREE.Mesh(this.track(new THREE.PlaneGeometry(cardW, cardH)), faceMat);
      faceMesh.position.z = 0.015;
      faceMesh.userData = { cert };
      cardGroup.add(faceMesh);

      // Paper Luggage Tag Tied by Twine String (positioned so all 3 tags stay visible despite overlapping frames)
      const tagSide = idx === 0 ? -1 : idx === 1 ? 0 : 1;
      const tagAnchorX = tagSide * (outerW / 2 - 0.06);
      const tagAnchorY = outerH / 2 - 0.02;

      const stringCord = new THREE.Mesh(
        this.track(new THREE.CylinderGeometry(0.0045, 0.0045, 0.13, 6)),
        stringMat
      );
      stringCord.position.set(tagAnchorX + (tagSide === -1 ? -0.02 : 0.02), tagAnchorY + 0.03, 0.038);
      stringCord.rotation.z = tagSide === -1 ? 0.35 : -0.35;
      cardGroup.add(stringCord);

      const tagMeshMat = this.track(
        new THREE.MeshStandardMaterial({
          map: this.createLuggageTagTexture(tagMeta.name, tagMeta.year),
          roughness: 0.85,
          metalness: 0.02
        })
      );
      const tagMesh = new THREE.Mesh(
        this.track(new THREE.BoxGeometry(0.25, 0.125, 0.008)),
        tagMeshMat
      );
      tagMesh.position.set(
        tagAnchorX + (tagSide === -1 ? -0.06 : tagSide === 1 ? 0.07 : 0.04),
        tagAnchorY + 0.07,
        0.045
      );
      tagMesh.rotation.z = tagSide === -1 ? 0.22 : -0.22;
      tagMesh.castShadow = true;
      tagMesh.userData = { cert };
      cardGroup.add(tagMesh);

      this.trolleyGroup.add(cardGroup);
      this.certMeshes.push({
        group: cardGroup,
        hitTargets: [backMesh, faceMesh, tagMesh],
        cert,
        basePos: slot.pos.clone(),
        baseRot: slot.rot.clone(),
        hoverFactor: 0,
        entranceDelay: idx * 0.12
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
        if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 6) {
          this.dragMoved = true;
        }
        this.targetRotY = THREE.MathUtils.clamp(this.targetRotY + dx * 0.008, -1.1, 0.85);
        this.targetRotX = THREE.MathUtils.clamp(this.targetRotX + dy * 0.004, -0.05, 0.28);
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
          if (hit) this.triggerExtraction(hit);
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
    this.extractingItem = { item, progress: 0, phase: 'lifting' };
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
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.setSize(this.width, this.height);
    this.updateCameraDistance();
  }

  animate() {
    this.animId = requestAnimationFrame(this.animate);
    if (!this.isInView) return;

    const delta = Math.min(this.clock.getDelta(), 0.05);
    if (this.hasEntered && this.entranceProgress < 1) {
      this.entranceProgress = Math.min(1, this.entranceProgress + delta * 1.45);
    }

    const easeEntrance = 1 - Math.pow(1 - this.entranceProgress, 3);
    const pointerTiltY = !this.isDragging && !this.isReducedMotion ? this.pointerNorm.x * 0.06 : 0;
    const pointerTiltX = !this.isDragging && !this.isReducedMotion ? -this.pointerNorm.y * 0.03 : 0;

    this.currentRotY = THREE.MathUtils.lerp(this.currentRotY, this.targetRotY + pointerTiltY, 0.09);
    this.currentRotX = THREE.MathUtils.lerp(this.currentRotX, this.targetRotX + pointerTiltX, 0.09);

    this.stageRoot.rotation.y = this.currentRotY;
    this.stageRoot.rotation.x = this.currentRotX;

    // Gentle roll-in along platform during entrance
    const prevTrolleyX = this.trolleyGroup.position.x;
    this.trolleyGroup.position.x = (1 - easeEntrance) * 0.9;
    const wheelSpin = (prevTrolleyX - this.trolleyGroup.position.x) * 4.2;
    this.wheels.forEach((w) => {
      w.rotation.z -= wheelSpin;
    });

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

    this.certMeshes.forEach((item) => {
      const isHovered = this.hoveredCertId === item.cert.id;
      const isExtracting = this.extractingItem && this.extractingItem.item === item;
      const extractEase = isExtracting
        ? 1 - Math.pow(1 - this.extractingItem.progress, 3)
        : 0;

      const targetHover = isHovered || isExtracting ? 1 : 0;
      item.hoverFactor = THREE.MathUtils.lerp(item.hoverFactor, targetHover, 0.16);

      item.group.position.x = item.basePos.x * (1 - extractEase * 0.25);
      item.group.position.y = item.basePos.y + item.hoverFactor * 0.14 + extractEase * 0.42;
      item.group.position.z = item.basePos.z + item.hoverFactor * 0.06 + extractEase * 0.28;

      item.group.rotation.x = item.baseRot.x + item.hoverFactor * 0.1;
      item.group.rotation.y = item.baseRot.y * (1 - extractEase * 0.5);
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
      if (d && typeof d.dispose === 'function') d.dispose();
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
