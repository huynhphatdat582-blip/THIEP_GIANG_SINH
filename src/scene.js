import * as T from "three";

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";

import { RenderPass } from "three/addons/postprocessing/RenderPass.js";

import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import { CONFIG, MOBILE, QUALITY, REDUCED } from "./config.js";

// ========================================
// TẠO NỀN GRADIENT
// ========================================

function background() {
  const canvas = document.createElement("canvas");

  const n = MOBILE ? 512 : 1024;

  canvas.width = n;
  canvas.height = n;

  const ctx = canvas.getContext("2d");

  const g = ctx.createRadialGradient(
    n / 2,
    n * 0.459,
    0,
    n / 2,
    n * 0.459,
    n * 0.703,
  );

  g.addColorStop(0, "#183b39");
  g.addColorStop(0.2, "#12302f");
  g.addColorStop(0.4, "#0c2025");
  g.addColorStop(0.65, "#08131d");
  g.addColorStop(0.85, "#050b15");
  g.addColorStop(1, "#03070f");

  ctx.fillStyle = g;

  ctx.fillRect(0, 0, n, n);

  const map = new T.CanvasTexture(canvas);

  map.colorSpace = T.SRGBColorSpace;
  map.minFilter = T.LinearFilter;
  map.generateMipmaps = false;

  return map;
}

// ========================================
// KHỞI TẠO SCENE
// ========================================

export function createScene(host) {
  const scene = new T.Scene();

  const light = CONFIG.lighting;

  // ========================================
  // WEBGL RENDERER
  // ========================================

  const renderer = new T.WebGLRenderer({
    antialias: !MOBILE,

    powerPreference: MOBILE ? "default" : "high-performance",

    alpha: false,
  });

  renderer.outputColorSpace = T.SRGBColorSpace;

  renderer.toneMapping = T.ACESFilmicToneMapping;

  renderer.toneMappingExposure = light.exposure;

  host.appendChild(renderer.domElement);

  renderer.domElement.setAttribute(
    "aria-label",
    "Kéo để xoay cây, chạm để mở quà",
  );

  scene.background = background();

  scene.fog = new T.FogExp2(0x08131d, 0.014);

  // ========================================
  // CAMERA
  // ========================================

  const camera = new T.PerspectiveCamera(42, 1, 0.1, 110);

  // ========================================
  // ĐIỀU KHIỂN CAMERA
  // ========================================

  const controls = new OrbitControls(camera, renderer.domElement);

  Object.assign(controls, {
    enableDamping: true,

    dampingFactor: 0.065,

    enablePan: false,

    minDistance: 4,

    maxDistance: 45,

    minPolarAngle: 0.48,

    maxPolarAngle: Math.PI * 0.51,

    autoRotate: !REDUCED,

    autoRotateSpeed: CONFIG.autoRotateSpeed,
  });

  // ========================================
  // TỐI ƯU HIỆU ỨNG ÁNH SÁNG
  // ========================================

  // Điện thoại render trực tiếp để giảm tải GPU.

  let composer = {
    render: () => renderer.render(scene, camera),
  };

  let bloom = null;

  // Máy tính giữ hiệu ứng Bloom.

  if (!MOBILE) {
    composer = new EffectComposer(renderer);

    const b = CONFIG.bloom;

    bloom = new UnrealBloomPass(
      new T.Vector2(1, 1),
      b.strength,
      b.radius,
      b.threshold,
    );

    composer.addPass(new RenderPass(scene, camera));

    composer.addPass(bloom);

    composer.addPass(new OutputPass());
  }

  // ========================================
  // ÁNH SÁNG
  // ========================================

  const key = new T.DirectionalLight(0xffe1ab, light.key);

  const rim = new T.DirectionalLight(0x56c5ff, light.rim);

  const fill = new T.PointLight(0xffbf77, light.fill, 12, 2);

  key.position.set(3, 9, 5);

  rim.position.set(-6, 4, -6);

  fill.position.set(0, 3.4, 2);

  const hemisphere = new T.HemisphereLight(
    0xb9ddff,
    0x433026,
    light.hemisphere,
  );

  scene.add(key, rim, fill, hemisphere);

  // ========================================
  // ENVIRONMENT MAP
  // ========================================

  const pmrem = new T.PMREMGenerator(renderer);

  const room = new RoomEnvironment();

  const env = pmrem.fromScene(room, 0.04);

  scene.environment = env.texture;

  scene.environmentIntensity = light.environment;

  room.dispose();

  pmrem.dispose();

  // ========================================
  // SÀN TUYẾT
  // ========================================

  const floor = new T.Mesh(
    new T.PlaneGeometry(38, 38),

    new T.ShaderMaterial({
      transparent: true,

      depthWrite: false,

      vertexShader: `
        varying vec3 v;

        void main() {
          vec4 p =
            modelMatrix *
            vec4(position, 1.0);

          v = p.xyz;

          gl_Position =
            projectionMatrix *
            viewMatrix *
            p;
        }
      `,

      fragmentShader: `
        varying vec3 v;

        void main() {
          float d = length(v.xz);

          float q = (d - 3.8) * 2.7;

          vec3 c = mix(
            vec3(0.003, 0.008, 0.014),
            vec3(0.018, 0.045, 0.042),
            exp(-d * d * 0.095)
          );

          c += vec3(
            0.025,
            0.038,
            0.029
          ) * exp(-q * q) * 0.2;

          gl_FragColor = vec4(
            c,
            0.8 * (
              1.0 -
              smoothstep(5.0, 18.0, d)
            )
          );

          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `,
    }),
  );

  floor.rotation.x = -Math.PI / 2;

  floor.position.y = -0.055;

  floor.renderOrder = -1;

  scene.add(floor);

  // ========================================
  // VỊ TRÍ CAMERA BAN ĐẦU
  // ========================================

  const homePosition = new T.Vector3();

  const homeTarget = new T.Vector3(0, 4.9, 0);

  let quality = QUALITY;

  let width = 0;

  let height = 0;

  // ========================================
  // TỰ ĐỘNG ĐIỀU CHỈNH MÀN HÌNH
  // ========================================

  function resize({ reset = false } = {}) {
    const w = host.clientWidth || innerWidth;

    const h = host.clientHeight || innerHeight;

    const a = w / h;

    const dpr =
      Math.min(devicePixelRatio || 1, CONFIG.maxPixelRatio) *
      Math.max(MOBILE ? 0.5 : 0.65, quality);

    // Chỉ cập nhật khi kích thước thay đổi.

    if (w !== width || h !== height || dpr !== renderer.getPixelRatio()) {
      width = w;

      height = h;

      camera.aspect = a;

      camera.fov = a < 0.8 ? 47 : 43;

      // Căn chỉnh cây thông trên màn hình dọc.

      const d =
        a < 0.8 ? Math.min(43, Math.max(MOBILE ? 18 : 16, 8.6 / a)) : 16.4;

      homePosition.set(
        d * 0.25,

        homeTarget.y + 1.7,

        d * 0.968,
      );

      camera.updateProjectionMatrix();

      renderer.setDrawingBufferSize(w, h, dpr);

      if (bloom) {
        composer.setPixelRatio(dpr);

        composer.setSize(w, h);
      }
    }

    if (reset) {
      camera.position.copy(homePosition);

      controls.target.copy(homeTarget);

      controls.update();
    }
  }

  // ========================================
  // TỰ ĐỘNG GIẢM CHẤT LƯỢNG KHI FPS THẤP
  // ========================================

  function setQuality(q) {
    quality = q;

    if (bloom) {
      bloom.strength = CONFIG.bloom.strength * (q < 0.7 ? 0.85 : 1);
    }

    resize();
  }

  // ========================================
  // KHỞI TẠO
  // ========================================

  resize({
    reset: true,
  });

  controls.saveState();

  return {
    scene,

    camera,

    controls,

    renderer,

    composer,

    bloom,

    resize,

    setQuality,

    homePosition,

    homeTarget,

    env,
  };
}
