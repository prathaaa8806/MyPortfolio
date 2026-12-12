// Cinematic 3D Technology Museum Engine — Procedural Three.js Architecture
// Entrance Hall, Monumental Double Doors, Camera Traversal & Five Interactive Exhibition Installations
import * as THREE from 'three';

export const MUSEUM_ZONES = [
  {
    id: 'ai-intelligence',
    number: '01',
    title: 'AI & INTELLIGENCE',
    subtitle: 'Neural Networks & Reasoning Systems',
    anchor: [-6.4, 1.55, -7.2],
    cameraPos: [-3.9, 2.05, -4.3],
    lookAt: [-6.4, 1.85, -7.2]
  },
  {
    id: 'programming-lab',
    number: '02',
    title: 'PROGRAMMING LAB',
    subtitle: 'Core Languages & Computational Logic',
    anchor: [-3.4, 1.55, -10.8],
    cameraPos: [-2.1, 2.05, -7.3],
    lookAt: [-3.4, 1.85, -10.8]
  },
  {
    id: 'digital-architecture',
    number: '03',
    title: 'DIGITAL ARCHITECTURE',
    subtitle: 'Full-Stack Layers & Interface Systems',
    anchor: [0, 1.55, -12.4],
    cameraPos: [0, 2.15, -8.5],
    lookAt: [0, 1.95, -12.4]
  },
  {
    id: 'vision-perception',
    number: '04',
    title: 'VISION & PERCEPTION',
    subtitle: 'Optical Tracking & Spatial Recognition',
    anchor: [3.4, 1.55, -10.8],
    cameraPos: [2.1, 2.05, -7.3],
    lookAt: [3.4, 1.85, -10.8]
  },
  {
    id: 'data-infrastructure',
    number: '05',
    title: 'DATA & INFRASTRUCTURE',
    subtitle: 'Storage Engines & Engineering Toolchains',
    anchor: [6.4, 1.55, -7.2],
    cameraPos: [3.9, 2.05, -4.3],
    lookAt: [6.4, 1.85, -7.2]
  }
];

const CAMERA_STATES = {
  entrance: {
    pos: new THREE.Vector3(0, 2.1, 8.6),
    lookAt: new THREE.Vector3(0, 2.15, 0)
  },
  atrium: {
    pos: new THREE.Vector3(0, 2.45, -1.6),
    lookAt: new THREE.Vector3(0, 1.75, -10.5)
  }
};

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export class TechMuseumEngine {
  constructor(container, options = {}) {
    this.container = container;
    this.isReducedMotion = !!options.isReducedMotion;
    this.isDark = options.isDark !== undefined ? options.isDark : true;

    this.onStateChange = options.onStateChange || (() => {});
    this.onHoverZone = options.onHoverZone || (() => {});
    this.onSelectZone = options.onSelectZone || (() => {});
    this.onWebGLError = options.onWebGLError || (() => {});

    this.width = container.clientWidth || 800;
    this.height = container.clientHeight || 600;

    // Detect phones / coarse-pointer / low-core or low-memory devices for smooth low-power rendering
    const isNarrowViewport = typeof window !== 'undefined' && window.innerWidth < 768;
    const isCoarsePointer =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    const lowCores =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 4;
    const lowMemory =
      typeof navigator !== 'undefined' &&
      typeof navigator.deviceMemory === 'number' &&
      navigator.deviceMemory <= 4;
    this.isLowPower = Boolean(isNarrowViewport || isCoarsePointer || lowCores || lowMemory);

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.envRT = null;
    this.animId = null;
    this.lastRenderTime = 0;
    this.isDisposed = false;
    this.isInView = true;

    // Resource tracking for clean disposal
    this.geometries = [];
    this.materials = [];
    this.textures = [];

    // Door & camera state machine: 'entrance' | 'opening' | 'atrium' | 'zone'
    this.mode = 'entrance';
    this.activeZoneId = null;
    this.hoveredZoneId = null;
    this.doorOpenProgress = 0; // 0 = closed, 1 = fully swung open
    this.doorAnimActive = false;
    this.doorAnimElapsed = 0;
    this.doorAnimDuration = this.isReducedMotion ? 0.05 : this.isLowPower ? 1.4 : 2.35;

    // Camera interpolation
    this.camPos = CAMERA_STATES.entrance.pos.clone();
    this.camTargetPos = CAMERA_STATES.entrance.pos.clone();
    this.camLook = CAMERA_STATES.entrance.lookAt.clone();
    this.camTargetLook = CAMERA_STATES.entrance.lookAt.clone();

    // Gentle pointer parallax inside museum / entrance
    this.pointer = new THREE.Vector2(0, 0);
    this.smoothPointer = new THREE.Vector2(0, 0);
    this.raycaster = new THREE.Raycaster();
    this.mouseNDC = new THREE.Vector2(-99, -99);

    // Interactive scene references
    this.leftDoorPivot = null;
    this.rightDoorPivot = null;
    this.interiorPortalLight = null;
    this.thresholdGlowMat = null;
    this.zoneGroups = new Map();
    this.zoneAnimators = [];
    this.zoneSpotlights = new Map();
    this.zoneRingMats = new Map();
    this.hitMeshes = [];
    this.dustParticles = null;

    this.clock = new THREE.Clock();

    this.handlePointerMove = this.handlePointerMove.bind(this);
    this.handlePointerLeave = this.handlePointerLeave.bind(this);
    this.handleClick = this.handleClick.bind(this);

    try {
      this.init();
    } catch (err) {
      console.warn('TechMuseumEngine WebGL init failed:', err);
      this.onWebGLError(err);
    }
  }

  trackGeo(geo) {
    this.geometries.push(geo);
    return geo;
  }

  trackMat(mat) {
    this.materials.push(mat);
    return mat;
  }

  init() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0E0E13');
    this.scene.fog = new THREE.FogExp2('#0E0E13', 0.028);

    this.camera = new THREE.PerspectiveCamera(46, this.width / this.height, 0.1, 80);
    this.camera.position.copy(this.camPos);
    this.camera.lookAt(this.camLook);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isLowPower,
      alpha: false,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(this.width, this.height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.isLowPower ? 1.25 : 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    this.renderer.shadowMap.enabled = !this.isLowPower;
    if (!this.isLowPower) {
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const canvas = this.renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    this.container.appendChild(canvas);

    this.buildEnvironmentMap();
    this.buildLighting();
    this.buildArchitectureAndFloor();
    this.buildMonumentalEntranceDoors();
    this.buildFiveExhibitionZones();
    this.buildDustParticles();

    canvas.addEventListener('pointermove', this.handlePointerMove, { passive: true });
    canvas.addEventListener('pointerleave', this.handlePointerLeave);
    canvas.addEventListener('click', this.handleClick);

    this.animate();
  }

  buildEnvironmentMap() {
    // Procedural architectural reflection environment for glossy metals & glass
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color('#141318');

    const domeLight1 = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 6),
      new THREE.MeshBasicMaterial({ color: '#E8DCC6', side: THREE.DoubleSide })
    );
    domeLight1.position.set(0, 8, -4);
    domeLight1.rotation.x = Math.PI / 2;
    envScene.add(domeLight1);

    const crimsonStrip = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 2),
      new THREE.MeshBasicMaterial({ color: '#D72638', side: THREE.DoubleSide })
    );
    crimsonStrip.position.set(0, 2.5, 9);
    envScene.add(crimsonStrip);

    const sideWarm = new THREE.Mesh(
      new THREE.PlaneGeometry(10, 4),
      new THREE.MeshBasicMaterial({ color: '#D8C7AD', side: THREE.DoubleSide })
    );
    sideWarm.position.set(-9, 3, 0);
    sideWarm.rotation.y = Math.PI / 2;
    envScene.add(sideWarm);

    this.envRT = pmrem.fromScene(envScene, 0.04);
    this.scene.environment = this.envRT.texture;
    domeLight1.geometry.dispose();
    domeLight1.material.dispose();
    crimsonStrip.geometry.dispose();
    crimsonStrip.material.dispose();
    sideWarm.geometry.dispose();
    sideWarm.material.dispose();
    pmrem.dispose();
  }

  buildLighting() {
    const hemi = new THREE.HemisphereLight('#E8DCC6', '#16161B', this.isLowPower ? 0.85 : 0.65);
    this.scene.add(hemi);

    if (!this.isLowPower) {
      // Exterior architectural downlights grazing the double doors
      const doorSpotLeft = new THREE.SpotLight('#E8DCC6', 38, 22, Math.PI / 4, 0.55, 1.4);
      doorSpotLeft.position.set(-3.2, 6.5, 5.5);
      doorSpotLeft.target.position.set(-1.1, 2.0, 0);
      doorSpotLeft.castShadow = true;
      doorSpotLeft.shadow.mapSize.set(1024, 1024);
      this.scene.add(doorSpotLeft, doorSpotLeft.target);

      const doorSpotRight = new THREE.SpotLight('#E8DCC6', 38, 22, Math.PI / 4, 0.55, 1.4);
      doorSpotRight.position.set(3.2, 6.5, 5.5);
      doorSpotRight.target.position.set(1.1, 2.0, 0);
      this.scene.add(doorSpotRight, doorSpotRight.target);

      // Exterior subtle crimson accent uplight
      const doorRimRed = new THREE.PointLight('#D72638', 9, 14, 1.5);
      doorRimRed.position.set(0, 0.6, 3.2);
      this.scene.add(doorRimRed);
    }

    // Interior warm champagne portal light emerging as doors swing open
    this.interiorPortalLight = new THREE.PointLight('#F5E6CF', 2, 24, 1.3);
    this.interiorPortalLight.position.set(0, 3.1, -3.5);
    this.scene.add(this.interiorPortalLight);

    // Grand Atrium ceiling illumination
    const atriumKey = new THREE.PointLight('#E8DCC6', 24, 30, 1.25);
    atriumKey.position.set(0, 6.4, -8.5);
    this.scene.add(atriumKey);

    if (!this.isLowPower) {
      const atriumCrimson = new THREE.PointLight('#C92336', 12, 24, 1.4);
      atriumCrimson.position.set(0, 3.8, -14.5);
      this.scene.add(atriumCrimson);
    }
  }

  createFloorTileTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#15151B';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle stone/graphite marbling
    ctx.strokeStyle = 'rgba(216, 199, 173, 0.08)';
    ctx.lineWidth = 2;
    const step = 128;
    for (let i = 0; i <= 512; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, 512);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(512, i);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(9, 10);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.textures.push(tex);
    return tex;
  }

  buildArchitectureAndFloor() {
    // Reflective dark graphite museum floor spanning forecourt & interior gallery
    const floorTex = this.createFloorTileTexture();
    const floorMat = this.trackMat(
      new THREE.MeshPhysicalMaterial({
        map: floorTex,
        color: '#1A1A22',
        metalness: 0.35,
        roughness: 0.24,
        clearcoat: 0.72,
        clearcoatRoughness: 0.18,
        envMapIntensity: 1.15
      })
    );
    const floor = new THREE.Mesh(this.trackGeo(new THREE.PlaneGeometry(34, 38)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, -4);
    if (!this.isLowPower) floor.receiveShadow = true;
    this.scene.add(floor);

    // Subtle inlaid crimson & champagne threshold runner leading to doors & into gallery
    const brassStripMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#D8C7AD',
        metalness: 0.88,
        roughness: 0.22
      })
    );
    const crimsonEmissiveMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#C92336',
        emissive: '#C92336',
        emissiveIntensity: 1.5,
        roughness: 0.3
      })
    );

    [-1.65, 1.65].forEach((x) => {
      const runner = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.05, 0.012, 21)), brassStripMat);
      runner.position.set(x, 0.006, -2.5);
      this.scene.add(runner);
    });

    const thresholdLine = new THREE.Mesh(
      this.trackGeo(new THREE.BoxGeometry(4.5, 0.015, 0.08)),
      crimsonEmissiveMat
    );
    thresholdLine.position.set(0, 0.008, 0.18);
    this.scene.add(thresholdLine);

    // Exterior Portal Flanking Walls (framing the monumental doorway at z = 0)
    const wallMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#17171E',
        metalness: 0.28,
        roughness: 0.62
      })
    );
    const pillarMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#202028',
        metalness: 0.65,
        roughness: 0.32
      })
    );

    // Left & Right facade wings at z = 0
    const leftWall = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(10, 7.2, 0.9)), wallMat);
    leftWall.position.set(-7.3, 3.6, 0);
    if (!this.isLowPower) leftWall.receiveShadow = true;
    this.scene.add(leftWall);

    const rightWall = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(10, 7.2, 0.9)), wallMat);
    rightWall.position.set(7.3, 3.6, 0);
    if (!this.isLowPower) rightWall.receiveShadow = true;
    this.scene.add(rightWall);

    // Upper portal transom & champagne lintel above the 4.6m tall doors
    const upperHeader = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(5.2, 2.5, 0.9)), wallMat);
    upperHeader.position.set(0, 5.95, 0);
    this.scene.add(upperHeader);

    const lintelTrim = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(4.9, 0.12, 1.05)), brassStripMat);
    lintelTrim.position.set(0, 4.72, 0);
    this.scene.add(lintelTrim);

    // Flanking doorway architectural columns + subtle vertical crimson LED strips
    [-2.42, 2.42].forEach((x) => {
      const col = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(0.45, 5.2, 1.15)), pillarMat);
      col.position.set(x, 2.6, 0.05);
      if (!this.isLowPower) {
        col.castShadow = true;
        col.receiveShadow = true;
      }
      this.scene.add(col);

      const ledStrip = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.035, 4.4, 0.04)),
        crimsonEmissiveMat
      );
      ledStrip.position.set(x + (x < 0 ? -0.22 : 0.22), 2.35, 0.63);
      this.scene.add(ledStrip);

      const champagneEdge = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.03, 4.65, 0.03)),
        brassStripMat
      );
      champagneEdge.position.set(x + (x < 0 ? 0.21 : -0.21), 2.35, 0.63);
      this.scene.add(champagneEdge);
    });

    // Interior Museum Hall Enclosure (Curved Rear Rotunda Wall + Side Gallery Walls + Ribbed Ceiling)
    const backRotunda = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(13.5, 13.5, 7.6, 48, 1, true, Math.PI * 0.72, Math.PI * 0.56)),
      this.trackMat(
        new THREE.MeshStandardMaterial({
          color: '#15151B',
          metalness: 0.25,
          roughness: 0.58,
          side: THREE.BackSide
        })
      )
    );
    backRotunda.position.set(0, 3.8, -5.5);
    this.scene.add(backRotunda);

    // Interior ceiling architectural ribs & skylight halo
    for (let z = -3; z >= -13; z -= 3.2) {
      const rib = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(18, 0.18, 0.22)), pillarMat);
      rib.position.set(0, 6.8, z);
      this.scene.add(rib);

      const ribGlow = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(8, 0.03, 0.04)),
        crimsonEmissiveMat
      );
      ribGlow.position.set(0, 6.68, z);
      this.scene.add(ribGlow);
    }

    // Center museum floor emblem ring
    const floorRing = new THREE.Mesh(
      this.trackGeo(new THREE.RingGeometry(2.8, 2.9, 64)),
      this.trackMat(
        new THREE.MeshBasicMaterial({
          color: '#D8C7AD',
          transparent: true,
          opacity: 0.22,
          side: THREE.DoubleSide
        })
      )
    );
    floorRing.rotation.x = -Math.PI / 2;
    floorRing.position.set(0, 0.012, -9.2);
    this.scene.add(floorRing);
  }

  buildMonumentalEntranceDoors() {
    const doorMetalMat = this.trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#1D1D25',
        metalness: 0.85,
        roughness: 0.26,
        clearcoat: 0.45,
        clearcoatRoughness: 0.25,
        envMapIntensity: 1.3
      })
    );
    const frameInsetMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#131318',
        metalness: 0.75,
        roughness: 0.42
      })
    );
    const champagneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#E8DCC6',
        metalness: 0.92,
        roughness: 0.18
      })
    );
    const crimsonLineMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#D72638',
        emissive: '#D72638',
        emissiveIntensity: 1.6,
        roughness: 0.25
      })
    );
    this.thresholdGlowMat = crimsonLineMat;

    const smokedGlassMat = this.trackMat(
      this.isLowPower
        ? new THREE.MeshStandardMaterial({
            color: '#1B181C',
            metalness: 0.1,
            roughness: 0.08,
            transparent: true,
            opacity: 0.78
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#1B181C',
            metalness: 0.1,
            roughness: 0.08,
            transmission: 0.45,
            transparent: true,
            opacity: 0.78,
            ior: 1.5
          })
    );

    const buildDoorLeaf = (isLeft) => {
      const pivot = new THREE.Group();
      pivot.position.set(isLeft ? -2.2 : 2.2, 0, 0);

      const leafOffset = isLeft ? 1.1 : -1.1;
      const leaf = new THREE.Group();
      leaf.position.set(leafOffset, 0, 0);

      // Primary brushed-metal monolithic slab
      const slab = new THREE.Mesh(this.trackGeo(new THREE.BoxGeometry(2.18, 4.62, 0.18)), doorMetalMat);
      slab.position.y = 2.31;
      if (!this.isLowPower) {
        slab.castShadow = true;
        slab.receiveShadow = true;
      }
      leaf.add(slab);

      // Recessed architectural bevel panels
      [1.25, 3.25].forEach((py, idx) => {
        const panelH = idx === 0 ? 1.65 : 1.85;
        const panel = new THREE.Mesh(
          this.trackGeo(new THREE.BoxGeometry(1.55, panelH, 0.04)),
          frameInsetMat
        );
        panel.position.set(0, py, 0.09);
        leaf.add(panel);
      });

      // Vertical smoked-glass vision slit near meeting seam
      const slitX = isLeft ? 0.62 : -0.62;
      const glassSlit = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.18, 3.6, 0.2)),
        smokedGlassMat
      );
      glassSlit.position.set(slitX, 2.35, 0);
      leaf.add(glassSlit);

      // Champagne-gold trim frame & monumental pull handle
      const handleX = isLeft ? 0.88 : -0.88;
      const handle = new THREE.Mesh(
        this.trackGeo(new THREE.CylinderGeometry(0.032, 0.032, 1.55, 16)),
        champagneMat
      );
      handle.position.set(handleX, 2.05, 0.15);
      leaf.add(handle);

      [-0.72, 0.72].forEach((hy) => {
        const standoff = new THREE.Mesh(
          this.trackGeo(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 12)),
          champagneMat
        );
        standoff.rotation.x = Math.PI / 2;
        standoff.position.set(handleX, 2.05 + hy, 0.1);
        leaf.add(standoff);
      });

      // Vertical crimson light accent inlay along meeting edge
      const seamX = isLeft ? 1.07 : -1.07;
      const seamGlow = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.022, 4.3, 0.19)),
        crimsonLineMat
      );
      seamGlow.position.set(seamX, 2.3, 0);
      leaf.add(seamGlow);

      // Subtle champagne horizontal trim bars
      [0.32, 2.22, 4.28].forEach((ty) => {
        const bar = new THREE.Mesh(
          this.trackGeo(new THREE.BoxGeometry(2.14, 0.028, 0.2)),
          champagneMat
        );
        bar.position.set(0, ty, 0);
        leaf.add(bar);
      });

      pivot.add(leaf);
      return pivot;
    };

    this.leftDoorPivot = buildDoorLeaf(true);
    this.rightDoorPivot = buildDoorLeaf(false);
    this.scene.add(this.leftDoorPivot, this.rightDoorPivot);
  }

  buildPedestalBase(zone, spotlightColor = '#E8DCC6') {
    const group = new THREE.Group();
    group.position.set(zone.anchor[0], 0, zone.anchor[2]);
    group.userData = { zoneId: zone.id };

    const obsidianMat = this.trackMat(
      new THREE.MeshPhysicalMaterial({
        color: '#191921',
        metalness: 0.6,
        roughness: 0.25,
        clearcoat: 0.65
      })
    );
    const champagneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#D8C7AD',
        metalness: 0.9,
        roughness: 0.2
      })
    );
    const ringMat = this.trackMat(
      new THREE.MeshBasicMaterial({
        color: '#C92336',
        transparent: true,
        opacity: 0.5,
        side: THREE.DoubleSide
      })
    );
    this.zoneRingMats.set(zone.id, ringMat);

    // Two-step architectural plinth
    const lowerBase = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(1.12, 1.24, 0.18, 32)),
      obsidianMat
    );
    lowerBase.position.y = 0.09;
    if (!this.isLowPower) lowerBase.receiveShadow = true;
    group.add(lowerBase);

    const plinth = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.84, 0.96, 0.92, 32)),
      obsidianMat
    );
    plinth.position.y = 0.64;
    if (!this.isLowPower) {
      plinth.castShadow = true;
      plinth.receiveShadow = true;
    }
    group.add(plinth);

    const trimRing = new THREE.Mesh(
      this.trackGeo(new THREE.TorusGeometry(0.85, 0.02, 12, 48)),
      champagneMat
    );
    trimRing.rotation.x = Math.PI / 2;
    trimRing.position.y = 1.1;
    group.add(trimRing);

    // Subtle floor illumination halo around pedestal
    const floorHalo = new THREE.Mesh(
      this.trackGeo(new THREE.RingGeometry(1.28, 1.38, 48)),
      ringMat
    );
    floorHalo.rotation.x = -Math.PI / 2;
    floorHalo.position.y = 0.015;
    group.add(floorHalo);

    // Invisible generous raycast hitbox covering pedestal + exhibit above it
    const hitMesh = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(1.3, 1.3, 3.1, 16)),
      this.trackMat(new THREE.MeshBasicMaterial({ visible: false }))
    );
    hitMesh.position.y = 1.65;
    hitMesh.userData = { zoneId: zone.id };
    group.add(hitMesh);
    this.hitMeshes.push(hitMesh);

    if (!this.isLowPower) {
      // Dedicated gallery ceiling spotlight for this exhibit
      const spot = new THREE.SpotLight(spotlightColor, 16, 11, Math.PI / 5, 0.65, 1.5);
      spot.position.set(zone.anchor[0], 5.8, zone.anchor[2] + 1.2);
      spot.target.position.set(zone.anchor[0], 1.75, zone.anchor[2]);
      this.scene.add(spot, spot.target);
      this.zoneSpotlights.set(zone.id, spot);
    }

    this.scene.add(group);
    this.zoneGroups.set(zone.id, group);
    return group;
  }

  buildFiveExhibitionZones() {
    const crimsonNodeMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#D72638',
        emissive: '#C92336',
        emissiveIntensity: 1.2,
        metalness: 0.3,
        roughness: 0.2
      })
    );
    const champagneMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#E8DCC6',
        emissive: '#D8C7AD',
        emissiveIntensity: 0.35,
        metalness: 0.85,
        roughness: 0.2
      })
    );
    const glassMat = this.trackMat(
      this.isLowPower
        ? new THREE.MeshStandardMaterial({
            color: '#232026',
            metalness: 0.1,
            roughness: 0.1,
            transparent: true,
            opacity: 0.68
          })
        : new THREE.MeshPhysicalMaterial({
            color: '#232026',
            metalness: 0.1,
            roughness: 0.1,
            transmission: 0.55,
            transparent: true,
            opacity: 0.68,
            ior: 1.48
          })
    );
    const metalFrameMat = this.trackMat(
      new THREE.MeshStandardMaterial({
        color: '#2B2B34',
        metalness: 0.85,
        roughness: 0.28
      })
    );

    // --------------------------------------------------------
    // ZONE 01: AI & INTELLIGENCE (Suspended Neural Network)
    // --------------------------------------------------------
    const z1 = this.buildPedestalBase(MUSEUM_ZONES[0], '#F2DFC4');
    const neuralRig = new THREE.Group();
    neuralRig.position.y = 1.98;
    const layers = [
      [[-0.45, -0.25, 0.18], [-0.45, 0.25, -0.18]],
      [[0, -0.38, -0.2], [0, 0, 0.28], [0, 0.38, -0.12]],
      [[0.45, -0.22, 0.15], [0.45, 0.22, -0.15]]
    ];
    const nodePositions = [];
    layers.forEach((col, cIdx) => {
      col.forEach((pos) => {
        const node = new THREE.Mesh(
          this.trackGeo(new THREE.SphereGeometry(cIdx === 1 ? 0.085 : 0.068, 18, 18)),
          cIdx === 1 ? crimsonNodeMat : champagneMat
        );
        node.position.set(pos[0], pos[1], pos[2]);
        neuralRig.add(node);
        nodePositions.push({ v: new THREE.Vector3(...pos), col: cIdx });
      });
    });
    // Connect adjacent layers with fine filaments
    const lineMat = this.trackMat(
      new THREE.LineBasicMaterial({ color: '#D72638', transparent: true, opacity: 0.55 })
    );
    nodePositions.forEach((a) => {
      nodePositions.forEach((b) => {
        if (b.col === a.col + 1) {
          const geo = this.trackGeo(new THREE.BufferGeometry().setFromPoints([a.v, b.v]));
          neuralRig.add(new THREE.Line(geo, lineMat));
        }
      });
    });
    z1.add(neuralRig);
    this.zoneAnimators.push((t, hovered) => {
      neuralRig.rotation.y = t * (hovered ? 0.55 : 0.25);
      neuralRig.position.y = 1.98 + Math.sin(t * 1.6) * 0.05;
    });

    // --------------------------------------------------------
    // ZONE 02: PROGRAMMING LAB (Floating Holographic Terminals)
    // --------------------------------------------------------
    const z2 = this.buildPedestalBase(MUSEUM_ZONES[1], '#E8DCC6');
    const labRig = new THREE.Group();
    labRig.position.y = 1.85;
    [-0.42, 0, 0.42].forEach((px, idx) => {
      const screen = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.42, 0.62, 0.025)),
        glassMat
      );
      screen.position.set(px, idx === 1 ? 0.1 : -0.02, idx === 1 ? -0.1 : 0.08);
      screen.rotation.y = idx === 0 ? 0.38 : idx === 2 ? -0.38 : 0;
      labRig.add(screen);

      // Stylized syntax bars inside screen
      for (let b = 0; b < 4; b++) {
        const w = 0.14 + ((b * 7 + idx * 3) % 4) * 0.04;
        const bar = new THREE.Mesh(
          this.trackGeo(new THREE.BoxGeometry(w, 0.028, 0.03)),
          b === 0 ? crimsonNodeMat : champagneMat
        );
        bar.position.set(px - (0.14 - w / 2), (idx === 1 ? 0.24 : 0.12) - b * 0.11, screen.position.z + 0.01);
        bar.rotation.y = screen.rotation.y;
        labRig.add(bar);
      }
    });
    const codePrism = new THREE.Mesh(
      this.trackGeo(new THREE.OctahedronGeometry(0.14, 0)),
      crimsonNodeMat
    );
    codePrism.position.set(0, -0.38, 0.22);
    labRig.add(codePrism);
    z2.add(labRig);
    this.zoneAnimators.push((t, hovered) => {
      codePrism.rotation.y = t * (hovered ? 1.2 : 0.55);
      labRig.position.y = 1.85 + Math.sin(t * 1.4 + 1) * 0.04;
    });

    // --------------------------------------------------------
    // ZONE 03: DIGITAL ARCHITECTURE (Layered Full-Stack Monolith)
    // --------------------------------------------------------
    const z3 = this.buildPedestalBase(MUSEUM_ZONES[2], '#F5E6CF');
    const archRig = new THREE.Group();
    archRig.position.y = 1.48;
    const slabSizes = [1.05, 0.92, 0.78, 0.64];
    const slabs = [];
    slabSizes.forEach((size, idx) => {
      const layer = new THREE.Group();
      layer.position.y = idx * 0.26;
      const plate = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(size, 0.045, size)),
        glassMat
      );
      const border = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(size + 0.03, 0.02, size + 0.03)),
        idx % 2 === 0 ? champagneMat : crimsonNodeMat
      );
      layer.add(plate, border);
      archRig.add(layer);
      slabs.push(layer);
    });
    // Vertical architectural spine
    const spire = new THREE.Mesh(
      this.trackGeo(new THREE.CylinderGeometry(0.03, 0.03, 1.05, 16)),
      crimsonNodeMat
    );
    spire.position.y = 0.44;
    archRig.add(spire);
    z3.add(archRig);
    this.zoneAnimators.push((t, hovered) => {
      archRig.rotation.y = t * (hovered ? 0.5 : 0.22);
      slabs.forEach((s, idx) => {
        s.position.y = idx * 0.26 + Math.sin(t * 1.8 + idx * 0.6) * (hovered ? 0.035 : 0.015);
      });
    });

    // --------------------------------------------------------
    // ZONE 04: VISION & PERCEPTION (Optical Gimbal & Scan Lens)
    // --------------------------------------------------------
    const z4 = this.buildPedestalBase(MUSEUM_ZONES[3], '#E8DCC6');
    const visionRig = new THREE.Group();
    visionRig.position.y = 1.98;
    const outerGimbal = new THREE.Mesh(
      this.trackGeo(new THREE.TorusGeometry(0.5, 0.028, 16, 48)),
      champagneMat
    );
    const innerGimbal = new THREE.Mesh(
      this.trackGeo(new THREE.TorusGeometry(0.36, 0.022, 16, 40)),
      crimsonNodeMat
    );
    const coreLens = new THREE.Mesh(
      this.trackGeo(new THREE.SphereGeometry(0.14, 24, 24)),
      glassMat
    );
    const irisCore = new THREE.Mesh(
      this.trackGeo(new THREE.SphereGeometry(0.075, 16, 16)),
      crimsonNodeMat
    );
    const scanRing = new THREE.Mesh(
      this.trackGeo(new THREE.RingGeometry(0.24, 0.27, 32)),
      champagneMat
    );
    visionRig.add(outerGimbal, innerGimbal, coreLens, irisCore, scanRing);
    z4.add(visionRig);
    this.zoneAnimators.push((t, hovered) => {
      const mult = hovered ? 1.8 : 1;
      outerGimbal.rotation.y = t * 0.35 * mult;
      outerGimbal.rotation.x = Math.sin(t * 0.8) * 0.25;
      innerGimbal.rotation.x = t * 0.45 * mult;
      innerGimbal.rotation.z = t * 0.25 * mult;
      scanRing.scale.setScalar(1 + Math.sin(t * 2.4) * 0.14);
    });

    // --------------------------------------------------------
    // ZONE 05: DATA & INFRASTRUCTURE (Glass Data Vault Blades)
    // --------------------------------------------------------
    const z5 = this.buildPedestalBase(MUSEUM_ZONES[4], '#F2DFC4');
    const dataRig = new THREE.Group();
    dataRig.position.y = 1.82;
    const blades = [];
    for (let i = -2; i <= 2; i++) {
      const bladeGroup = new THREE.Group();
      bladeGroup.position.set(i * 0.18, 0, 0);
      const blade = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.055, 0.88, 0.62)),
        glassMat
      );
      const rail = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.068, 0.04, 0.65)),
        metalFrameMat
      );
      rail.position.y = -0.44;
      const telemetryBar = new THREE.Mesh(
        this.trackGeo(new THREE.BoxGeometry(0.062, 0.28, 0.035)),
        i === 0 ? crimsonNodeMat : champagneMat
      );
      telemetryBar.position.set(0, (i % 2) * 0.12, 0.31);
      bladeGroup.add(blade, rail, telemetryBar);
      dataRig.add(bladeGroup);
      blades.push(bladeGroup);
    }
    z5.add(dataRig);
    this.zoneAnimators.push((t, hovered) => {
      dataRig.rotation.y = Math.sin(t * 0.45) * 0.28;
      blades.forEach((b, idx) => {
        b.position.y = Math.sin(t * 1.7 + idx * 0.7) * (hovered ? 0.06 : 0.025);
      });
    });
  }

  buildDustParticles() {
    // Restrained floating architectural light motes inside the gallery
    const count = this.isLowPower ? 30 : 90;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = 0.5 + Math.random() * 5.2;
      positions[i * 3 + 2] = 5 - Math.random() * 19;
    }
    const geo = this.trackGeo(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = this.trackMat(
      new THREE.PointsMaterial({
        color: '#E8DCC6',
        size: 0.045,
        transparent: true,
        opacity: 0.38
      })
    );
    this.dustParticles = new THREE.Points(geo, mat);
    this.scene.add(this.dustParticles);
  }

  ensureRunning() {
    this.isInView = true;
    if (!this.isDisposed && this.animId === null) {
      this.clock.getDelta();
      this.lastRenderTime = 0;
      this.animate();
    }
  }

  enterMuseum() {
    if (this.mode === 'opening') return;
    if (this.isReducedMotion) {
      this.doorOpenProgress = 1;
      if (this.leftDoorPivot) this.leftDoorPivot.rotation.y = -1.48;
      if (this.rightDoorPivot) this.rightDoorPivot.rotation.y = 1.48;
      this.mode = 'atrium';
      this.activeZoneId = null;
      this.camPos.copy(CAMERA_STATES.atrium.pos);
      this.camTargetPos.copy(CAMERA_STATES.atrium.pos);
      this.camLook.copy(CAMERA_STATES.atrium.lookAt);
      this.camTargetLook.copy(CAMERA_STATES.atrium.lookAt);
      this.onStateChange('atrium', null);
      this.ensureRunning();
      return;
    }

    this.mode = 'opening';
    this.activeZoneId = null;
    this.doorAnimActive = true;
    this.doorAnimElapsed = 0;
    this.onStateChange('opening', null);
    this.ensureRunning();
  }

  returnToEntrance() {
    this.doorAnimActive = false;
    this.doorOpenProgress = 0;
    if (this.leftDoorPivot) this.leftDoorPivot.rotation.y = 0;
    if (this.rightDoorPivot) this.rightDoorPivot.rotation.y = 0;
    if (this.interiorPortalLight) this.interiorPortalLight.intensity = 2;
    this.mode = 'entrance';
    this.activeZoneId = null;
    this.hoveredZoneId = null;
    this.camTargetPos.copy(CAMERA_STATES.entrance.pos);
    this.camTargetLook.copy(CAMERA_STATES.entrance.lookAt);
    this.onHoverZone(null);
    this.onStateChange('entrance', null);
  }

  focusAtrium() {
    if (this.mode === 'entrance') {
      this.enterMuseum();
      return;
    }
    this.mode = 'atrium';
    this.activeZoneId = null;
    this.camTargetPos.copy(CAMERA_STATES.atrium.pos);
    this.camTargetLook.copy(CAMERA_STATES.atrium.lookAt);
    this.onStateChange('atrium', null);
  }

  focusZone(zoneId) {
    const zone = MUSEUM_ZONES.find((z) => z.id === zoneId);
    if (!zone) return;

    // Ensure doors are open if jumping straight into a zone
    if (this.mode === 'entrance') {
      this.doorOpenProgress = 1;
      if (this.leftDoorPivot) this.leftDoorPivot.rotation.y = -1.48;
      if (this.rightDoorPivot) this.rightDoorPivot.rotation.y = 1.48;
    }

    this.mode = 'zone';
    this.activeZoneId = zoneId;
    this.camTargetPos.set(...zone.cameraPos);
    this.camTargetLook.set(...zone.lookAt);
    this.onStateChange('zone', zoneId);
  }

  setInView(inView) {
    if (this.isInView === inView) return;
    this.isInView = inView;
    if (inView) {
      this.ensureRunning();
    } else if (this.animId !== null) {
      window.cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }

  setTheme(isDark) {
    this.isDark = isDark;
  }

  handleResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const w = this.container.clientWidth || this.width;
    const h = this.container.clientHeight || this.height;
    if (w <= 0 || h <= 0) return;
    this.width = w;
    this.height = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  handlePointerMove(e) {
    if (!this.renderer) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.pointer.set(nx, ny);
    this.mouseNDC.set(nx, ny);

    if (this.mode === 'atrium' || this.mode === 'zone') {
      this.raycaster.setFromCamera(this.mouseNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.hitMeshes, false);
      const nextZone = hits.length > 0 ? hits[0].object.userData.zoneId : null;
      if (nextZone !== this.hoveredZoneId) {
        this.hoveredZoneId = nextZone;
        this.renderer.domElement.style.cursor = nextZone ? 'pointer' : 'default';
        this.onHoverZone(nextZone);
      }
    } else if (this.hoveredZoneId !== null) {
      this.hoveredZoneId = null;
      this.onHoverZone(null);
    }
  }

  handlePointerLeave() {
    this.pointer.set(0, 0);
    if (this.hoveredZoneId !== null) {
      this.hoveredZoneId = null;
      this.onHoverZone(null);
    }
  }

  handleClick(e) {
    if (!this.renderer) return;
    const rect = this.renderer.domElement.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    this.mouseNDC.set(nx, ny);

    if (this.mode === 'entrance') {
      this.enterMuseum();
      return;
    }

    if (this.mode === 'atrium' || this.mode === 'zone') {
      this.raycaster.setFromCamera(this.mouseNDC, this.camera);
      const hits = this.raycaster.intersectObjects(this.hitMeshes, false);
      if (hits.length > 0) {
        const zoneId = hits[0].object.userData.zoneId;
        this.focusZone(zoneId);
        this.onSelectZone(zoneId);
      }
    }
  }

  animate() {
    if (this.isDisposed || !this.isInView) {
      this.animId = null;
      return;
    }
    this.animId = window.requestAnimationFrame(() => this.animate());

    if (this.isLowPower) {
      const now = performance.now();
      if (now - this.lastRenderTime < 32.5) return;
      this.lastRenderTime = now;
    }

    const dt = Math.min(this.clock.getDelta(), this.isLowPower ? 0.06 : 0.05);
    const elapsed = this.clock.elapsedTime;

    // 1. Monumental Door Swing + Camera Entry Sequence
    if (this.doorAnimActive && this.mode === 'opening') {
      this.doorAnimElapsed += dt;
      const tNorm = Math.min(this.doorAnimElapsed / this.doorAnimDuration, 1);

      // Phase A (0 -> 0.55): Physical doors swing wide open & interior light emerges
      const doorT = easeInOutCubic(Math.min(tNorm / 0.58, 1));
      this.doorOpenProgress = doorT;
      if (this.leftDoorPivot) this.leftDoorPivot.rotation.y = -1.48 * doorT;
      if (this.rightDoorPivot) this.rightDoorPivot.rotation.y = 1.48 * doorT;

      if (this.interiorPortalLight) {
        this.interiorPortalLight.intensity = 2 + doorT * 26;
      }

      // Phase B (0.28 -> 1.0): Camera smoothly walks forward through threshold into Atrium
      const camT = easeInOutCubic(Math.max(0, Math.min((tNorm - 0.24) / 0.76, 1)));
      this.camPos.lerpVectors(CAMERA_STATES.entrance.pos, CAMERA_STATES.atrium.pos, camT);
      this.camLook.lerpVectors(CAMERA_STATES.entrance.lookAt, CAMERA_STATES.atrium.lookAt, camT);

      if (tNorm >= 1) {
        this.doorAnimActive = false;
        this.mode = 'atrium';
        this.camTargetPos.copy(CAMERA_STATES.atrium.pos);
        this.camTargetLook.copy(CAMERA_STATES.atrium.lookAt);
        this.onStateChange('atrium', null);
      }
    } else {
      // Smooth camera glide between entrance / atrium / zone views
      const camFactor = this.isLowPower ? 7 : 4.5;
      const camEase = this.isReducedMotion ? 1 : 1 - Math.exp(-camFactor * dt);
      this.camPos.lerp(this.camTargetPos, camEase);
      this.camLook.lerp(this.camTargetLook, camEase);
    }

    // 2. Subtle clamped camera look parallax
    this.smoothPointer.lerp(this.pointer, 1 - Math.exp(-5 * dt));
    const parallaxX = this.isReducedMotion ? 0 : this.smoothPointer.x * (this.mode === 'entrance' ? 0.25 : 0.42);
    const parallaxY = this.isReducedMotion ? 0 : this.smoothPointer.y * 0.18;

    this.camera.position.set(
      this.camPos.x + parallaxX * 0.35,
      this.camPos.y + parallaxY * 0.25,
      this.camPos.z
    );
    this.camera.lookAt(
      this.camLook.x + parallaxX,
      this.camLook.y + parallaxY,
      this.camLook.z
    );

    // 3. Threshold glow subtle breathing
    if (this.thresholdGlowMat && !this.isReducedMotion) {
      this.thresholdGlowMat.emissiveIntensity = 1.35 + Math.sin(elapsed * 2.1) * 0.3;
    }

    // 4. Animate the 5 Exhibition Installations + Hover/Active Spotlight Response
    if (!this.isReducedMotion) {
      MUSEUM_ZONES.forEach((zone, idx) => {
        const isHot = this.hoveredZoneId === zone.id || this.activeZoneId === zone.id;
        const animator = this.zoneAnimators[idx];
        if (animator) animator(elapsed, isHot);

        const spot = this.zoneSpotlights.get(zone.id);
        if (spot) {
          const targetInt = isHot ? 34 : 15;
          spot.intensity += (targetInt - spot.intensity) * 0.1;
        }
        const ringMat = this.zoneRingMats.get(zone.id);
        if (ringMat) {
          const targetOp = isHot ? 0.92 : 0.42;
          ringMat.opacity += (targetOp - ringMat.opacity) * 0.12;
        }
      });

      if (this.dustParticles) {
        this.dustParticles.rotation.y = elapsed * 0.015;
      }
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.isDisposed = true;
    if (this.animId !== null) {
      window.cancelAnimationFrame(this.animId);
      this.animId = null;
    }

    if (this.renderer && this.renderer.domElement) {
      const canvas = this.renderer.domElement;
      canvas.removeEventListener('pointermove', this.handlePointerMove);
      canvas.removeEventListener('pointerleave', this.handlePointerLeave);
      canvas.removeEventListener('click', this.handleClick);
      if (canvas.parentNode === this.container) {
        this.container.removeChild(canvas);
      }
    }

    this.geometries.forEach((g) => g.dispose());
    this.materials.forEach((m) => m.dispose());
    this.textures.forEach((t) => t.dispose());
    if (this.envRT) this.envRT.dispose();
    if (this.renderer) this.renderer.dispose();
  }
}
