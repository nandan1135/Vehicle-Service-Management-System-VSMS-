window.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("lusion-webgl-bg")) return;

  const canvas = document.createElement("canvas");
  canvas.id = "lusion-webgl-bg";
  document.body.prepend(canvas);

  if (typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 6.5);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lusion-style morphing iridescent liquid-chrome sphere
  const blobGeo = new THREE.IcosahedronGeometry(2.1, 32);
  const originalPositions = blobGeo.attributes.position.array.slice();

  const blobMat = new THREE.MeshPhysicalMaterial({
    color: 0x081b29,
    emissive: 0x003b4d,
    emissiveIntensity: 0.45,
    metalness: 0.85,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    iridescence: 1.0,
    iridescenceIOR: 1.45,
    transparent: true,
    opacity: 0.82
  });

  const liquidBlob = new THREE.Mesh(blobGeo, blobMat);
  liquidBlob.position.set(1.8, 0.1, -1.2);
  scene.add(liquidBlob);

  const cageMat = new THREE.MeshBasicMaterial({
    color: 0x00e5ff,
    wireframe: true,
    transparent: true,
    opacity: 0.11
  });
  liquidBlob.add(new THREE.Mesh(new THREE.IcosahedronGeometry(2.28, 8), cageMat));

  const keyLight = new THREE.PointLight(0x00e5ff, 6, 18);
  keyLight.position.set(3, 3, 4);
  const rimLight = new THREE.PointLight(0xffaa00, 4.5, 18);
  rimLight.position.set(-4, -2, 3);
  const fillLight = new THREE.PointLight(0x7c3aed, 4, 18);
  fillLight.position.set(0, 4, -2);
  scene.add(new THREE.AmbientLight(0xffffff, 0.5), keyLight, rimLight, fillLight);

  // Velocity-reactive flowing particle stream
  const particleCount = 900;
  const pPos = new Float32Array(particleCount * 3);
  const pBase = new Float32Array(particleCount * 3);
  const pCol = new Float32Array(particleCount * 3);

  const cCyan = new THREE.Color(0x00e5ff);
  const cAmber = new THREE.Color(0xffaa00);
  const cViolet = new THREE.Color(0x8b5cf6);

  for (let i = 0; i < particleCount; i++) {
    const x = (Math.random() - 0.5) * 16;
    const y = (Math.random() - 0.5) * 10;
    const z = (Math.random() - 0.5) * 8 - 2;
    pPos[i * 3] = pBase[i * 3] = x;
    pPos[i * 3 + 1] = pBase[i * 3 + 1] = y;
    pPos[i * 3 + 2] = pBase[i * 3 + 2] = z;

    const pick = Math.random();
    const col = pick < 0.55 ? cCyan : pick < 0.8 ? cViolet : cAmber;
    pCol[i * 3] = col.r;
    pCol[i * 3 + 1] = col.g;
    pCol[i * 3 + 2] = col.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));

  const flowField = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({
      size: 0.045,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    })
  );
  scene.add(flowField);

  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  let velocity = 0;

  window.addEventListener("mousemove", (e) => {
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = -(e.clientY / window.innerHeight) * 2 + 1;
    velocity = Math.min(2.5, Math.hypot(nx - targetX, ny - targetY) * 14);
    targetX = nx;
    targetY = ny;
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    velocity *= 0.94;

    const posAttr = blobGeo.attributes.position;
    const amp = 0.22 + velocity * 0.16;
    for (let i = 0; i < posAttr.count; i++) {
      const ix = i * 3;
      const ox = originalPositions[ix];
      const oy = originalPositions[ix + 1];
      const oz = originalPositions[ix + 2];

      const wave =
        Math.sin(ox * 1.8 + t * 1.6) *
        Math.cos(oy * 1.8 + t * 1.3) *
        Math.sin(oz * 1.8 + t * 1.5);

      const scale = 1 + wave * amp;
      posAttr.array[ix] = ox * scale;
      posAttr.array[ix + 1] = oy * scale;
      posAttr.array[ix + 2] = oz * scale;
    }
    posAttr.needsUpdate = true;
    blobGeo.computeVertexNormals();

    liquidBlob.rotation.y = t * 0.22 + currentX * 0.8;
    liquidBlob.rotation.x = t * 0.15 - currentY * 0.6;
    liquidBlob.position.x = 1.8 + currentX * 0.65;
    liquidBlob.position.y = 0.1 + currentY * 0.45;

    keyLight.position.x = currentX * 6;
    keyLight.position.y = currentY * 5;

    const partAttr = pGeo.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      const ix = i * 3;
      partAttr.array[ix + 1] =
        pBase[ix + 1] + Math.sin(t * 0.9 + pBase[ix] * 0.6) * 0.25 + currentY * 0.3;
    }
    partAttr.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
});