import { makeBranches } from "./branches.js";
import * as THREE from "three";
import { gsap } from "gsap";
import { CONFIG, PALETTES, QUALITY, rand, REDUCED } from "./config.js";

const TAU = Math.PI * 2;

// ========================================
// CẤU HÌNH ÁNH SÁNG XOẮN ỐC
// ========================================

const SPIRAL_CONFIG = {
  // Thời gian chạy từ gốc lên đỉnh
  duration: 5,

  // Độ dài đuôi ánh sáng
  tail: 0.14,

  // Cường độ dòng ánh sáng
  brightness: 2.2,

  // Độ sáng nền của dây đèn
  baseBrightness: 0.38,

  // Cường độ sáng thêm của ngôi sao
  starBrightness: 3,

  // Số vòng xoắn quanh cây
  turns: 3.6,

  // Số hạt trên dây đèn
  particles: 185,

  // Kích thước hạt
  particleSize: 0.52,
};

// ========================================
// VERTEX SHADER
// ========================================

const vertex = `
attribute vec3 aStart;
attribute vec3 aColor;

attribute float aSize;
attribute float aSeed;
attribute float aLight;

uniform float uTime;
uniform float uProgress;
uniform float uDpr;
uniform float uSpeed;

varying vec3 vColor;

varying float vLight;
varying float vTwinkle;
varying float vAlpha;

void main() {

  float p = smoothstep(
    0.,
    1.,
    clamp(
      (uProgress - aSeed * .28) / .72,
      0.,
      1.
    )
  );

  vec3 pos = mix(aStart, position, p);

  float angle = (1. - p) * 3.6;

  pos.xz = mat2(
    cos(angle),
    -sin(angle),
    sin(angle),
    cos(angle)
  ) * pos.xz;

  // Chuyển động nhẹ của particles

  pos += vec3(
    sin(uTime * .7 * uSpeed + aSeed * 41.),
    cos(uTime * .9 * uSpeed + aSeed * 51.),
    sin(uTime * .6 * uSpeed + aSeed * 23.)
  ) * .038 * p * uSpeed;

  vec4 mv = modelViewMatrix * vec4(pos, 1.);

  gl_Position = projectionMatrix * mv;

  gl_PointSize = clamp(
    aSize * uDpr * 105. / max(1., -mv.z),
    .65,
    20.
  );

  vColor = aColor;

  vLight = aLight;

  vTwinkle = .64 + .36 * sin(
    uTime * (1.4 + aSeed * 3.) * uSpeed
    + aSeed * 95.
  );

  vAlpha = .38 + .62 * p;
}
`;

// ========================================
// FRAGMENT SHADER CÂY THÔNG
// ========================================

const fragment = `
uniform float uLights;

varying vec3 vColor;

varying float vLight;
varying float vTwinkle;
varying float vAlpha;

void main() {

  float d = length(gl_PointCoord - .5) * 2.;

  if (d > 1.) discard;

  float core = exp(-d * d * 5.8);

  float a = pow(
    max(0., 1. - d),
    1.4
  );

  // Giữ ánh sáng vừa phải,
  // tránh cây thông bị cháy sáng.

  vec3 c = vColor * (
    .55 +
    vTwinkle * .35 +
    vLight * .8
  );

  c += vec3(.55, .43, .24)
       * vLight
       * core
       * .4;

  // Xác định hạt phát sáng

  float isLamp = step(.1, vLight);

  // Khi tắt đèn vẫn giữ hình dáng cây

  float dim = mix(.22, 1., uLights);

  float lamp = mix(
    1.,
    uLights,
    isLamp
  );

  gl_FragColor = vec4(
    c * dim,

    a *
    vAlpha *
    (.68 + vLight * .3) *
    lamp
  );
}
`;

// ========================================
// VERTEX SHADER DÂY ĐÈN XOẮN ỐC
// ========================================

const spiralVertex = `
attribute vec3 aColor;

attribute float aSize;
attribute float aSeed;

uniform float uTime;
uniform float uProgress;
uniform float uDpr;

uniform float uSpiralHead;
uniform float uTail;

varying vec3 vColor;

varying float vPulse;
varying float vAlpha;

void main() {

  vec3 pos = position;

  // Khoảng cách giữa hạt và đầu dòng sáng

  float distanceToHead =
    uSpiralHead - aSeed;

  // Phần đầu của dòng sáng

  float front = smoothstep(
    -.05,
    0.,
    distanceToHead
  );

  // Phần đuôi mờ dần

  float tail = 1. - smoothstep(
    .015,
    uTail,
    distanceToHead
  );

  // Cường độ ánh sáng tại từng hạt

  float pulse = front * tail;

  vec4 mv =
    modelViewMatrix * vec4(pos, 1.);

  gl_Position =
    projectionMatrix * mv;

  // Hạt sáng lớn hơn nhẹ khi dòng sáng chạy qua

  gl_PointSize = clamp(
    aSize *
    (1. + pulse * .35) *
    uDpr *
    105. /
    max(1., -mv.z),

    .65,
    20.
  );

  vColor = aColor;

  vPulse = pulse;

  vAlpha = smoothstep(
    .75,
    1.,
    uProgress
  );
}
`;

// ========================================
// FRAGMENT SHADER DÂY ĐÈN XOẮN ỐC
// ========================================

const spiralFragment = `
uniform float uLights;

uniform float uBrightness;
uniform float uBaseBrightness;

varying vec3 vColor;

varying float vPulse;
varying float vAlpha;

void main() {

  float d =
    length(gl_PointCoord - .5) * 2.;

  if (d > 1.) discard;

  float core =
    exp(-d * d * 5.8);

  float alpha =
    pow(
      max(0., 1. - d),
      1.4
    );

  float pulse = vPulse;

  // Ánh sáng nền cộng với dòng sáng

  float brightness =
    uBaseBrightness +
    pulse * uBrightness;

  // Giữ nguyên màu của bảng màu hiện tại

  vec3 c =
    vColor * (
      .65 +
      pulse * 1.25
    );

  // Lõi sáng vàng ấm

  c += vec3(.55, .43, .24)
       * core
       * pulse
       * .6;

  gl_FragColor = vec4(
    c,

    alpha *
    brightness *
    vAlpha *
    uLights
  );
}
`;

// ========================================
// CREATE TREE
// ========================================

// Bám theo độ thuôn, nhánh và tầng lá. Làm tròn chỗ chuyển tầng.
function garlandRadius(cfg, h, a) {
  const branch = 0.75 + 0.25 * Math.pow(Math.abs(Math.sin(a * 6 + h * 17)), 0.65);
  const tier = 0.89 + 0.045 * Math.sin(TAU * 9 * h);
  return cfg.baseRadius * Math.pow(1 - h, 0.84) * tier * (0.8 + 0.2 * branch);
}

function garlandPoint(cfg, t) {
  const h = 0.08 + 0.86 * (1 - Math.pow(1 - t, 1.42));
  const a = (h - 0.08) / 0.86 * TAU * SPIRAL_CONFIG.turns + 0.6;
  return { h, a, r: Math.min(garlandRadius(cfg, h, a), cfg.baseRadius * Math.pow(1 - h, 0.84) - 0.055) };
}

export function createTree(scene) {
  const group = new THREE.Group();
  group.scale.set(1.16, 1.19, 1.16);

  scene.add(group);

  const cfg = CONFIG.tree;

  const count = Math.round(cfg.particles * QUALITY);

  const lights = Math.round(cfg.lights * QUALITY);

  const total = count + lights;

  const pos = new Float32Array(total * 3);

  const start = new Float32Array(total * 3);

  const color = new Float32Array(total * 3);

  const size = new Float32Array(total);

  const seed = new Float32Array(total);

  const light = new Float32Array(total);

  const ornaments = new THREE.Group();

  group.add(ornaments);
  const branches=makeBranches(cfg); ornaments.add(branches.mesh);

  const ledMaterials = [];



  const ledMeshes = [];

  const col = new THREE.Color();

  // ======================================
  // TRẠNG THÁI ÁNH SÁNG
  // ======================================

  let lightsEnabled = true;

  let lightBlend = 1;

  let spiralTime = 0;

  let spiralLastTime = null;

  let palette = 0;

  let intro = null;

  // ======================================
  // TẠO PARTICLES CÂY THÔNG
  // ======================================

  for (let i = 0; i < total; i++) {
    const isLight = i >= count;

    let h;
    let theta;
    let r;

    if (isLight) {
      // Đốm sáng rải trong tán, không tạo thêm vòng dây.
      h = 0.04 + 0.91 * Math.pow(Math.random(), 1.35);
      theta = rand(0, TAU);
      r = garlandRadius(cfg, h, theta) * rand(0.72, 0.98);
    } else {
      h = Math.pow(Math.random(), 1.08);

      theta = rand(0, TAU);

      const tier = 1 - ((h * 9) % 1);

      const branch =
        0.75 + 0.25 * Math.pow(Math.abs(Math.sin(theta * 6 + h * 17)), 0.65);

      r =
        cfg.baseRadius *
        Math.pow(1 - h, 0.84) *
        (0.76 + 0.24 * tier) *
        branch *
        (Math.random() < 0.78
          ? rand(0.64, 1.04)
          : Math.sqrt(Math.random()) * 0.9);
    }

    const y = cfg.baseY + h * cfg.height + (isLight ? 0 : rand(-0.12, 0.12));

    const k = i * 3;

    pos[k] = Math.cos(theta) * r;

    pos[k + 1] = y;

    pos[k + 2] = Math.sin(theta) * r;

    // Vị trí ban đầu khi lắp ráp cây

    const a = rand(0, TAU);

    const rad = rand(6, 21);

    start[k] = Math.cos(a) * rad;

    start[k + 1] = rand(-3, 17);

    start[k + 2] = Math.sin(a) * rad;

    seed[i] = Math.random();

    light[i] = isLight ? 1 : 0;

    size[i] = isLight
      ? rand(0.55, 1.0)
      : rand(0.19, 0.65);
  }

  // ======================================
  // TRỘN PARTICLES
  // ======================================

  for (let i = total - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    for (const arr of [pos, start]) {
      for (let c = 0; c < 3; c++) {
        const a = i * 3 + c;

        const b = j * 3 + c;

        const tmp = arr[a];

        arr[a] = arr[b];

        arr[b] = tmp;
      }
    }

    for (const arr of [size, seed, light]) {
      const tmp = arr[i];

      arr[i] = arr[j];

      arr[j] = tmp;
    }
  }

  // ======================================
  // BUFFER GEOMETRY
  // ======================================

  const geo = new THREE.BufferGeometry();

  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));

  geo.setAttribute("aStart", new THREE.BufferAttribute(start, 3));

  geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));

  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));

  geo.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));

  geo.setAttribute("aLight", new THREE.BufferAttribute(light, 1));

  // ======================================
  // UNIFORMS
  // ======================================

  const uniforms = {
    uTime: {
      value: 0,
    },

    uProgress: {
      value: 0,
    },

    uDpr: {
      value: 1,
    },

    uSpeed: {
      value: REDUCED ? 0 : cfg.motionSpeed,
    },

    uLights: {
      value: 1,
    },
  };

  // ======================================
  // PARTICLE MATERIAL
  // ======================================

  const material = new THREE.ShaderMaterial({
    uniforms,

    vertexShader: vertex,

    fragmentShader: fragment,

    transparent: true,

    depthWrite: false,

    depthTest: true,

    blending: THREE.NormalBlending,
  });

  const points = new THREE.Points(geo, material);

  points.frustumCulled = false;

  group.add(points);

  // ======================================
  // THÂN CÂY THÔNG
  // ======================================

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.13, 0.25, 0.75, 14),

    new THREE.MeshStandardMaterial({
      color: 0x47301b,

      roughness: 0.92,
    }),
  );

  trunk.position.y = 0.38;

  ornaments.add(trunk);

  // ======================================
  // TẠO DẢI LED XOẮN ỐC
  // ======================================

  const spiralCount = SPIRAL_CONFIG.particles;

  const sp = new Float32Array(spiralCount * 3);

  const sc = new Float32Array(spiralCount * 3);

  const ss = new Float32Array(spiralCount);

  const sz = new Float32Array(spiralCount);

  for (let i = 0; i < spiralCount; i++) {
    // h tăng dần từ gốc lên đỉnh

    const { h, a, r } = garlandPoint(cfg, i / (spiralCount - 1));
    sp.set(
      [Math.cos(a) * (r + 0.012), cfg.baseY + h * cfg.height, Math.sin(a) * (r + 0.012)],

      i * 3,
    );

    // Thứ tự của hạt trên dây đèn

    ss[i] = i / (spiralCount - 1);

    sz[i] = SPIRAL_CONFIG.particleSize;
  }

  // ======================================
  // GEOMETRY DÂY ĐÈN
  // ======================================

  const sg = new THREE.BufferGeometry();

  for (const [name, arr, n] of [
    ["position", sp, 3],

    ["aColor", sc, 3],

    ["aSize", sz, 1],

    ["aSeed", ss, 1],
  ]) {
    sg.setAttribute(
      name,

      new THREE.BufferAttribute(arr, n),
    );
  }

  // ======================================
  // UNIFORMS DÂY ĐÈN XOẮN ỐC
  // ======================================

  const spiralUniforms = {
    ...uniforms,

    uSpiralHead: {
      value: -0.05,
    },

    uTail: {
      value: SPIRAL_CONFIG.tail,
    },

    uBrightness: {
      value: SPIRAL_CONFIG.brightness,
    },

    uBaseBrightness: {
      value: SPIRAL_CONFIG.baseBrightness,
    },
  };

  // ======================================
  // MATERIAL DÂY ĐÈN XOẮN ỐC
  // ======================================

  const spiralMat = new THREE.ShaderMaterial({
    uniforms: spiralUniforms,

    vertexShader: spiralVertex,

    fragmentShader: spiralFragment,

    transparent: true,

    depthWrite: false,

    depthTest: true,

    blending: THREE.AdditiveBlending,
  });

  const spiral = new THREE.Points(sg, spiralMat);

  spiral.frustumCulled = false;

  ornaments.add(spiral);

  // Dải satin hồng xoắn quanh cây, có viền vàng champagne.
  const ribbonPositions = [], ribbonIndices = [];
  const ribbonSteps = 600;
  for (let i = 0; i <= ribbonSteps; i++) {
    const { h, a, r } = garlandPoint(cfg, i / ribbonSteps);
    for (const side of [-1, 1]) {
      ribbonPositions.push(Math.cos(a) * r, cfg.baseY + h * cfg.height + side * 0.026 * (1 - 0.5 * h), Math.sin(a) * r);
    }
    if (i < ribbonSteps) { const k = i * 2; ribbonIndices.push(k,k+1,k+2,k+1,k+3,k+2); }
  }
  const ribbonGeo = new THREE.BufferGeometry();
  ribbonGeo.setAttribute("position", new THREE.Float32BufferAttribute(ribbonPositions, 3));
  ribbonGeo.setIndex(ribbonIndices); ribbonGeo.computeVertexNormals();
  const ribbonMat = new THREE.MeshPhysicalMaterial({color:0xe7a4af, roughness:0.38, metalness:0.22, side:THREE.DoubleSide, clearcoat:0.3});
  const ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat); ornaments.add(ribbonMesh);
  const trimMat = new THREE.MeshStandardMaterial({color:0xffd5a0, emissive:0xffb66e, emissiveIntensity:0.35, roughness:0.4});
  for (let side=0; side<2; side++) {
    const pts=[]; for(let i=0;i<=ribbonSteps;i++){const k=(i*2+side)*3;pts.push(new THREE.Vector3(...ribbonPositions.slice(k,k+3)));}
    ornaments.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),600,0.005,5,false),trimMat));
  }
  // Nơ trang trí trên các tầng cành, nơ lớn dưới ngôi sao.
  const bowMat = new THREE.MeshPhysicalMaterial({color:0xeab0bc,roughness:0.4,metalness:0.12,side:THREE.DoubleSide});
  function treeBow(h,a,scale){
    const g=new THREE.Group(); const r=cfg.baseRadius*Math.pow(1-h,0.86)+0.08;
    g.position.set(Math.cos(a)*r,cfg.baseY+h*cfg.height,Math.sin(a)*r); g.rotation.y=Math.PI/2-a; g.scale.setScalar(scale);
    for(const sign of [-1,1]){
      const shape=new THREE.Shape(); shape.moveTo(0,0); shape.bezierCurveTo(sign*0.22,0.29,sign*0.43,0.24,sign*0.38,0.02); shape.bezierCurveTo(sign*0.34,-0.13,sign*0.15,-0.07,0,0);
      const loop=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:0.035,bevelEnabled:true,bevelSize:0.025,bevelThickness:0.02,bevelSegments:2,steps:1}),bowMat); g.add(loop);
      const tail=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.32),bowMat);tail.position.set(sign*0.11,-0.16,0.02);tail.rotation.z=sign*0.35;g.add(tail);
    }
    const knot=new THREE.Mesh(new THREE.SphereGeometry(0.085,16,10),bowMat);knot.scale.set(0.8,1,0.6);g.add(knot);ornaments.add(g);
  }
  for(let j=0;j<10;j++) treeBow(0.13+(j/10)*0.72,j*2.39996,0.65);
  treeBow(0.95,Math.PI/2,1.05);

  // ======================================
  // QUẢ CHÂU TRANG TRÍ
  // ======================================

  // Các tầng lệch góc nhau, tránh vùng đặt nơ.
  const tiers = [[.115,9],[.265,8],[.41,7],[.56,5],[.70,4],[.825,3]];
  const countBalls = tiers.reduce((n, row) => n + row[1], 0);
  const ballMat = new THREE.MeshStandardMaterial({
    metalness:.54, roughness:.18, envMapIntensity:1.5, emissive:0x401123
  });
  const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(1,20,14),ballMat,countBalls);
  const caps = new THREE.InstancedMesh(new THREE.CylinderGeometry(.03,.037,.04,8),
    new THREE.MeshStandardMaterial({color:0xffdbb8,metalness:.7,roughness:.28}),countBalls);
  const stamp = new THREE.Object3D();
  const occupied = ornaments.children.filter(o=>o.isGroup).map(o=>o.position);
  let index=0;
  tiers.forEach(([height,n],level)=>{
    for(let j=0;j<n;j++){
      const h=height+.017*Math.sin(j*2.4+level);
      const size=(.17-.066*h)*(1+.11*Math.cos(j*4+level));
      const r=cfg.baseRadius*Math.pow(1-h,.84)*.963;
      const angle=TAU*(j+.43*level)/n;
      let best=-1;
      for(const offset of [0,.12,-.12,.23,-.23]){
        const a=angle+TAU*offset/n;
        const v=new THREE.Vector3(Math.cos(a)*r,cfg.baseY+h*cfg.height,Math.sin(a)*r);
        const gap=Math.min(...occupied.map(o=>o.distanceTo(v)));
        if(gap>best){stamp.position.copy(v);best=gap;}
        if(best>.51) break;
      }
      occupied.push(stamp.position.clone());
      stamp.scale.setScalar(size);
      stamp.updateMatrix();
      balls.setMatrixAt(index,stamp.matrix);
      stamp.position.y+=size+.012;
      stamp.scale.setScalar(size/.15);
      stamp.updateMatrix();
      caps.setMatrixAt(index++,stamp.matrix);
    }
  });
  ornaments.add(balls,caps);

  const ledGeo = new THREE.SphereGeometry(0.03, 8, 6);

  for (let j = 0; j < 46; j++) {
    const { h, a, r } = garlandPoint(cfg, (j + 0.5) / 46);
    const m = new THREE.MeshBasicMaterial({
      color: 0xffffff,
    });

    ledMaterials.push(m);

    const l = new THREE.Mesh(ledGeo, m);

    l.position.set(
      Math.cos(a) * r,

      cfg.baseY + h * cfg.height,

      Math.sin(a) * r,
    );

    ornaments.add(l);

    ledMeshes.push(l);
  }

  // ======================================
  // NGÔI SAO 3D TRÊN ĐỈNH CÂY
  // ======================================

  const starShape = new THREE.Shape();

  for (let i = 0; i < 16; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 8;

    const r = i % 2 ? 0.16 : (i % 4 === 0 ? 0.55 : 0.39);

    const x = Math.cos(a) * r;

    const y = Math.sin(a) * r;

    if (i) {
      starShape.lineTo(x, y);
    } else {
      starShape.moveTo(x, y);
    }
  }

  starShape.closePath();

  const starGeo = new THREE.ExtrudeGeometry(
    starShape,

    {
      depth: 0.12,

      bevelEnabled: true,

      bevelThickness: 0.055,

      bevelSize: 0.042,

      bevelSegments: 2,

      steps: 1,
    },
  );

  starGeo.translate(0, 0, -0.06);

  // Chất liệu ngôi sao

  const starMat = new THREE.MeshStandardMaterial({
    color: 0xffdfbd,

    emissive: 0xffb77e,

    emissiveIntensity: 0.25,

    metalness: 0.45,

    roughness: 0.35,
  });

  const star = new THREE.Group();

  star.position.y = cfg.baseY + cfg.height + 0.37;

  const sm = new THREE.Mesh(starGeo, starMat);

  star.add(sm);

  ornaments.add(star);

  // Ánh sáng vàng quanh ngôi sao

  const starLight = new THREE.PointLight(0xffc775, 0, 5, 2);

  star.add(starLight);

  // ======================================
  // RAYCASTER HIT MESH
  // ======================================

  const hit = new THREE.Mesh(
    new THREE.ConeGeometry(cfg.baseRadius, cfg.height, 24),

    new THREE.MeshBasicMaterial({
      colorWrite: false,

      depthWrite: false,
    }),
  );

  hit.position.y = cfg.baseY + cfg.height / 2;

  group.add(hit);

  // ======================================
  // BẬT / TẮT ĐÈN KHI XE NOEL BAY QUA
  // ======================================

  function setLights(enabled) {
    const next = Boolean(enabled);

    // Không reset liên tục khi Santa
    // gọi setLights(true) mỗi frame.

    if (lightsEnabled === next) {
      return;
    }

    lightsEnabled = next;

    // Khi chuyển trạng thái,
    // đưa dòng sáng trở về gốc cây.

    spiralTime = 0;

    spiralLastTime = null;

    spiralUniforms.uSpiralHead.value = -0.05;

    // Tắt đèn ngay khi xe bắt đầu đi qua.

    if (!next) {
      lightBlend = 0;

      uniforms.uLights.value = 0;
    }
  }

  // ======================================
  // ĐỔI MÀU CÂY THÔNG
  // ======================================

  function setPalette(index) {
    palette = ((index % PALETTES.length) + PALETTES.length) % PALETTES.length;

    const p = PALETTES[palette];
    branches.tint(p.foliage);
    ribbonMat.color.set(palette === 0 ? 0xe7a4af : p.foliage[2]);
    bowMat.color.set(palette === 0 ? 0xeab0bc : p.foliage[3]);

    // Đổi màu particles cây thông

    for (let i = 0; i < total; i++) {
      const list = light[i] ? p.lights : p.foliage;

      col.set(list[Math.floor(seed[i] * list.length)]);

      color.set(
        [col.r, col.g, col.b],

        i * 3,
      );
    }

    geo.attributes.aColor.needsUpdate = true;

    // Đổi màu dây đèn xoắn ốc

    for (let i = 0; i < spiralCount; i++) {
      col.set(p.lights[Math.floor(i / 14) % p.lights.length]);

      sc.set(
        [col.r, col.g, col.b],

        i * 3,
      );
    }

    sg.attributes.aColor.needsUpdate = true;

    // Đổi màu đèn LED

    ledMaterials.forEach((m, i) => {
      m.color.set(p.lights[i % p.lights.length]).multiplyScalar(0.8);
    });

    // Đổi màu quả châu

    const tones=palette===0 ? [0xff92bc,0xf5e9e2,0xbc315e,0xc8d5e6,0xeaa287] : p.lights;
    for(let i=0;i<countBalls;i++) balls.setColorAt(i,col.set(tones[i%tones.length]));
    balls.instanceColor.needsUpdate=true;

    return p.name;
  }

  setPalette(0);

  // ======================================
  // HIỆU ỨNG LẮP RÁP CÂY THÔNG
  // ======================================

  function assemble(done) {
    intro?.kill();

    // Reset trạng thái đèn

    lightsEnabled = true;

    lightBlend = 1;

    spiralTime = 0;

    spiralLastTime = null;

    uniforms.uLights.value = 1;

    uniforms.uProgress.value = 0;

    spiralUniforms.uSpiralHead.value = -0.05;

    ornaments.scale.setScalar(0.001);

    hit.visible = false;

    intro = gsap.timeline({
      onComplete: () => {
        hit.visible = true;

        spiralTime = 0;

        spiralLastTime = null;

        done?.();
      },
    });

    intro.to(
      uniforms.uProgress,

      {
        value: 1,

        duration: REDUCED ? 0.35 : cfg.assembleDuration,

        ease: "power2.inOut",
      },
    );

    intro.to(
      ornaments.scale,

      {
        x: 1,
        y: 1,
        z: 1,

        duration: REDUCED ? 0.15 : 0.7,

        ease: "back.out(1.2)",
      },

      "-=.28",
    );

    return intro;
  }

  // ======================================
  // UPDATE ANIMATION
  // ======================================

  function update(t, dpr) {
    uniforms.uTime.value = t;

    uniforms.uDpr.value = dpr;

    // ====================================
    // TÍNH DELTA TIME
    // ====================================

    const dt =
      spiralLastTime === null
        ? 0
        : Math.min(
            0.05,

            Math.max(0, t - spiralLastTime),
          );

    spiralLastTime = t;

    // ====================================
    // CHUYỂN TIẾP BẬT / TẮT ĐÈN
    // ====================================

    const target = lightsEnabled ? 1 : 0;

    lightBlend += (target - lightBlend) * 0.12;

    if (Math.abs(target - lightBlend) < 0.005) {
      lightBlend = target;
    }

    uniforms.uLights.value = lightBlend;
    trimMat.emissiveIntensity = 0.35 * lightBlend;
    branches.mesh.material.color.setScalar(.22+.78*lightBlend);

    // ====================================
    // ÁNH SÁNG CHẠY TỪ GỐC LÊN ĐỈNH
    // ====================================

    const treeReady = uniforms.uProgress.value >= 0.999 && hit.visible;

    if (!lightsEnabled || !treeReady) {
      // Dừng hiệu ứng khi xe Noel đi ngang
      // hoặc cây chưa lắp ráp xong.

      spiralTime = 0;
    } else if (!REDUCED) {
      spiralTime += dt;
    }

    // Chu kỳ gồm:
    //
    // 0.00 -> 1.00: chạy từ gốc lên đỉnh
    // 1.00 -> 1.25: ngôi sao phát sáng

    const phase = (spiralTime / SPIRAL_CONFIG.duration) % 1.25;

    spiralUniforms.uSpiralHead.value =
      REDUCED || !lightsEnabled || !treeReady ? -1 : phase;

    // ====================================
    // NGÔI SAO SÁNG KHI DÒNG SÁNG ĐI ĐẾN
    // ====================================

    let starPulse = 0;

    if (lightsEnabled && treeReady && !REDUCED) {
      // Sáng dần khi dòng sáng tới đỉnh

      const fadeIn = THREE.MathUtils.smoothstep(phase, 0.94, 1.015);

      // Giảm sáng nhẹ nhàng

      const fadeOut = 1 - THREE.MathUtils.smoothstep(phase, 1.07, 1.24);

      starPulse = fadeIn * fadeOut;
    }

    // Ngôi sao xoay nhẹ

    star.rotation.y = REDUCED ? 0 : t * 0.42;

    // Cường độ phát sáng của ngôi sao

    starMat.emissiveIntensity =
      (0.25 + starPulse * SPIRAL_CONFIG.starBrightness) * lightBlend;

    // Ánh sáng vàng từ ngôi sao

    starLight.intensity = (0.8 + starPulse * 0.65) * lightBlend;

    // ====================================
    // ĐÈN LED TRANG TRÍ
    // ====================================

    ledMeshes.forEach((led, i) => {
      const pulse = REDUCED
        ? 0.85
        : 0.65 + 0.42 * (1 + Math.sin(t * 2.6 + i * 1.8));

      led.visible = lightBlend > 0.02;

      led.scale.setScalar(pulse * Math.max(0.001, lightBlend));
    });

    // ====================================
    // ÁNH SÁNG QUẢ CHÂU
    // ====================================

    ballMat.emissiveIntensity = .12 * lightBlend;
  }

  // ======================================
  // ĐIỀU CHỈNH CHẤT LƯỢNG
  // ======================================

  function quality(q) {
    geo.setDrawRange(
      0,

      Math.max(
        0,

        Math.min(
          total,

          Math.round(total * q),
        ),
      ),
    );
  }

  // ======================================
  // RETURN
  // ======================================

  return {
    group,

    points,

    star,

    hit,

    ornaments,

    assemble,

    update,

    setPalette,

    quality,

    setLights,

    stop: () => intro?.kill(),
  };
}
