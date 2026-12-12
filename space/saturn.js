/* Saturn / Space Simulation
 * Three.js r136 (klasik script) ile çalışır.
 */

(function () {
  const showFallback = (message) => {
    document.body.innerHTML =
      '<p style="color:#fc0;font:16px system-ui;padding:2em;line-height:1.5">' +
      message +
      "</p>";
  };

  if (!window.THREE) {
    showFallback("three.js CDN üzerinden yüklenemedi. İnternet bağlantısını kontrol edip sayfayı yenile.");
    return;
  }

  if (!window.THREE.OrbitControls) {
    showFallback("OrbitControls CDN üzerinden yüklenemedi. İnternet bağlantısını kontrol edip sayfayı yenile.");
    return;
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x160016);

  // Halka düzlemine yakın, hafif çapraz bakış
  const camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 1, 1000);
  camera.position.set(-70.5, 52.8, 81.6);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  document.body.appendChild(renderer.domElement);

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.minDistance = 110;
  controls.maxDistance = 500;

  const uniforms = {
    time: { value: 0 },
  };

  const sizes = [];
  const shift = [];

  const pushShift = () => {
    shift.push(
      Math.random() * Math.PI,
      Math.random() * Math.PI * 2,
      (Math.random() * 0.9 + 0.1) * Math.PI * 0.1,
      Math.random() * 0.9 + 0.1
    );
  };

  // Küçük ekranlarda nokta sayısını düşürerek akıcılığı koruyoruz.
  const isSmallScreen = window.innerWidth < 768;
  const coreCount = isSmallScreen ? 15000 : 50000;
  const diskCount = isSmallScreen ? 5000 : 10000;

  // Merkez küre yıldızları
  const pts = new Array(coreCount).fill().map(() => {
    sizes.push(Math.random() * 1.5 + 0.5);
    pushShift();
    return new THREE.Vector3().randomDirection().multiplyScalar(Math.random() * 0.5 + 9.5);
  });

  // Disk yıldızları
  for (let i = 0; i < diskCount; i++) {
    const r = 12;
    const R = 70;
    const rand = Math.pow(Math.random(), 1.5);
    const radius = Math.sqrt(R * R * rand + (1 - rand) * r * r);
    pts.push(
      new THREE.Vector3().setFromCylindricalCoords(
        radius,
        Math.random() * 2 * Math.PI,
        (Math.random() - 0.5) * 2
      )
    );
    sizes.push(Math.random() * 1.5 + 0.5);
    pushShift();
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(pts);
  geometry.setAttribute("sizes", new THREE.Float32BufferAttribute(sizes, 1));
  geometry.setAttribute("shift", new THREE.Float32BufferAttribute(shift, 4));

  const material = new THREE.PointsMaterial({
    size: 0.35,
    transparent: true,
    depthTest: false,
    blending: THREE.AdditiveBlending,
    onBeforeCompile: (shader) => {
      shader.uniforms.time = uniforms.time;

      // === Vertex Shader ===
      shader.vertexShader = `
        uniform float time;
        attribute float sizes;
        attribute vec4 shift;
        varying vec3 vColor;
        ${shader.vertexShader}
      `
        .replace(
          `gl_PointSize = size;`,
          `
          // Twinkle animasyonu
          float twinkle = sin(time * 0.5 + shift.x);
          twinkle = pow(max(twinkle, 0.001), 0.9);
          gl_PointSize = size * sizes * (1.0 + 0.9 * twinkle);
          `
        )
        .replace(
          `#include <color_vertex>`,
          `#include <color_vertex>
          float d = length(abs(position) / vec3(40., 10., 40.));
          d = clamp(d, 0., 1.);
          vColor = mix(vec3(227., 155., 0.), vec3(100., 50., 255.), d) / 255.;
          `
        )
        .replace(
          `#include <begin_vertex>`,
          `#include <begin_vertex>
          float t = time;
          float moveT = mod(shift.x + shift.z * t * 0.5, PI2);
          float moveS = mod(shift.y + shift.z * t, PI2);
          transformed += vec3(
            cos(moveS) * sin(moveT),
            cos(moveT),
            sin(moveS) * sin(moveT)
          ) * (shift.w * 0.3);
          `
        );

      // === Fragment Shader ===
      shader.fragmentShader = `
        varying vec3 vColor;
        ${shader.fragmentShader}
      `
        .replace(
          `#include <clipping_planes_fragment>`,
          `#include <clipping_planes_fragment>
          float d = length(gl_PointCoord.xy - 0.5);
          `
        )
        .replace(
          `vec4 diffuseColor = vec4( diffuse, opacity );`,
          `
          vec4 diffuseColor = vec4(vColor, smoothstep(0.5, 0.1, d));
          `
        );
    },
  });

  const points = new THREE.Points(geometry, material);
  points.rotation.order = "ZYX";
  points.rotation.z = THREE.MathUtils.degToRad(-25); // halkayı çapraz göstermek için eksen eğikliği
  scene.add(points);

  const clock = new THREE.Clock();

  const animate = () => {
    controls.update();
    const t = clock.getElapsedTime() * 0.5;
    uniforms.time.value = t * Math.PI;
    points.rotation.y = t * 1.9;
    renderer.render(scene, camera);
  };

  renderer.setAnimationLoop(animate);

  // Sekme/iframe görünmez olduğunda render döngüsünü durdur
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      renderer.setAnimationLoop(null);
    } else {
      renderer.setAnimationLoop(animate);
    }
  });
})();
