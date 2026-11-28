import * as THREE from "three";

/**
 * "Plan → Space": a minimal architectural scene.
 * progress 0   — flat floor plan seen from above (lines only)
 * progress 0.5 — walls extrude, camera swings to axonometry
 * progress 1   — floor material, furniture volumes and warm light
 */
export function createSpaceScene(canvas: HTMLCanvasElement, opts: { mobile: boolean }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, opts.mobile ? 1.5 : 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 200);

  const ink = new THREE.Color("#1d1c1a");
  const ivory = new THREE.Color("#f1ece3");
  const oak = new THREE.Color("#c9b496");
  const stone = new THREE.Color("#d9d0c2");
  const textile = new THREE.Color("#a99a85");

  scene.add(new THREE.HemisphereLight(0xfffaf2, 0xd6cdbf, 2.4));
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const sun = new THREE.DirectionalLight(0xffeedd, 0);
  sun.position.set(-6, 12, 8);
  scene.add(sun);

  const world = new THREE.Group();
  scene.add(world);

  const lineMat = new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: 0.9 });
  const faintMat = new THREE.LineBasicMaterial({ color: ink, transparent: true, opacity: 0.22 });

  // ── walls: [x1, z1, x2, z2] in metres, room 10 × 7
  const T = 0.18;
  const H = 2.8;
  const walls: [number, number, number, number][] = [
    [-5, -3.5, 1, -3.5], // north (gap = window)
    [3, -3.5, 5, -3.5],
    [5, -3.5, 5, 3.5], // east
    [5, 3.5, -5, 3.5], // south
    [-5, 3.5, -5, 0.4], // west (gap = door)
    [-5, -0.8, -5, -3.5],
    [-0.6, -3.5, -0.6, -1.2], // partition
    [-0.6, 0.2, -0.6, 3.5],
  ];

  const wallGroup = new THREE.Group();
  world.add(wallGroup);
  const wallMat = new THREE.MeshStandardMaterial({ color: ivory, roughness: 0.92, transparent: true, opacity: 0 });
  const wallItems: { g: THREE.Group; cut: number }[] = [];
  for (const [x1, z1, x2, z2] of walls) {
    // walls facing the camera are cut low — a classic architectural cutaway
    const facing = (z1 === 3.5 && z2 === 3.5) || (x1 === 5 && x2 === 5);
    const len = Math.hypot(x2 - x1, z2 - z1);
    const g = new THREE.Group();
    const geo = new THREE.BoxGeometry(len, 1, T);
    geo.translate(0, 0.5, 0);
    const mesh = new THREE.Mesh(geo, wallMat);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), lineMat);
    g.add(mesh, edges);
    g.position.set((x1 + x2) / 2, 0, (z1 + z2) / 2);
    g.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
    wallGroup.add(g);
    wallItems.push({ g, cut: facing ? 0.3 : 1 });
  }

  // ── window frame in the north gap
  const winGeo = new THREE.BoxGeometry(2, 1.6, 0.06);
  winGeo.translate(2, 1.6, -3.5);
  const win = new THREE.LineSegments(new THREE.EdgesGeometry(winGeo), lineMat.clone());
  (win.material as THREE.LineBasicMaterial).opacity = 0;
  world.add(win);

  // ── plan annotations: door swing arcs, dimension lines (fade out as space appears)
  const annotations = new THREE.Group();
  world.add(annotations);
  const arc = (cx: number, cz: number, r: number, a0: number, a1: number) => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const a = a0 + ((a1 - a0) * i) / 24;
      pts.push(new THREE.Vector3(cx + Math.cos(a) * r, 0.01, cz + Math.sin(a) * r));
    }
    pts.push(new THREE.Vector3(cx, 0.01, cz));
    pts.unshift(new THREE.Vector3(cx, 0.01, cz));
    annotations.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), faintMat));
  };
  arc(-5, 0.4, 1.2, -Math.PI / 2, 0);
  arc(-0.6, 0.2, 1.4, -Math.PI / 2, 0);
  const dim = (a: THREE.Vector3, b: THREE.Vector3) =>
    annotations.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), faintMat));
  dim(new THREE.Vector3(-5, 0, -4.4), new THREE.Vector3(5, 0, -4.4));
  dim(new THREE.Vector3(5.9, 0, -3.5), new THREE.Vector3(5.9, 0, 3.5));
  for (const x of [-5, 5]) dim(new THREE.Vector3(x, 0, -4.6), new THREE.Vector3(x, 0, -4.2));
  for (const z of [-3.5, 3.5]) dim(new THREE.Vector3(5.7, 0, z), new THREE.Vector3(6.1, 0, z));

  // ── floor
  const floorMat = new THREE.MeshStandardMaterial({ color: oak, roughness: 0.75, transparent: true, opacity: 0 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 7), floorMat);
  floor.rotation.x = -Math.PI / 2;
  world.add(floor);
  const grid = new THREE.GridHelper(10, 20, ink, ink);
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.08;
  grid.scale.z = 0.7;
  world.add(grid);

  // ── furniture volumes
  const furniture: { obj: THREE.Group; at: number }[] = [];
  const block = (w: number, h: number, d: number, x: number, z: number, color: THREE.Color, at: number, y = 0) => {
    const g = new THREE.Group();
    const geo = new THREE.BoxGeometry(w, h, d);
    geo.translate(0, h / 2, 0);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.85 });
    g.add(new THREE.Mesh(geo, mat), new THREE.LineSegments(new THREE.EdgesGeometry(geo), faintMat));
    g.position.set(x, y, z);
    g.scale.setScalar(0.001);
    world.add(g);
    furniture.push({ obj: g, at });
    return g;
  };
  block(2.6, 0.42, 0.95, 2.2, 2.6, textile, 0.66); // sofa seat
  block(2.6, 0.38, 0.22, 2.2, 3.05, textile, 0.68, 0.42); // sofa back
  block(1.2, 0.36, 0.7, 2.2, 1.2, stone, 0.72); // coffee table
  block(2.4, 0.9, 0.6, 2.2, -3.05, oak, 0.76); // console under window
  block(2.2, 0.95, 1.0, -2.8, -1.6, stone, 0.8); // kitchen island
  block(3.6, 0.9, 0.6, -2.8, -3.05, ivory, 0.82); // kitchen run
  block(0.5, 2.2, 0.5, 4.5, -2.9, ink.clone().lerp(ivory, 0.75), 0.86); // tall plant/lamp volume

  // ── layout & rendering
  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const range = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
  const ease = (t: number) => 1 - Math.pow(1 - t, 3);
  const camTop = new THREE.Vector3(0.001, 24, 0.6);
  const camAxo = new THREE.Vector3(13.5, 10.5, 14.5);
  const target = new THREE.Vector3(0, 0.6, 0);
  let progress = 0;
  let tiltX = 0;
  let tiltY = 0;

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement!;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function apply() {
    const p = progress;
    const extrude = ease(range(p, 0.18, 0.55));
    const swing = ease(range(p, 0.1, 0.6));
    const dress = range(p, 0.55, 0.9);

    for (const w of wallItems) w.g.scale.y = Math.max(0.02, extrude * H * w.cut);
    wallMat.opacity = 0.15 + extrude * 0.85;
    (win.material as THREE.LineBasicMaterial).opacity = extrude;
    faintMat.opacity = 0.35 * (1 - range(p, 0.5, 0.8)) + 0.12;
    floorMat.opacity = dress;
    sun.intensity = dress * 1.4;
    for (const f of furniture) f.obj.scale.setScalar(Math.max(0.001, ease(range(p, f.at - 0.08, f.at + 0.06))));

    camera.position.lerpVectors(camTop, camAxo, swing);
    world.rotation.y = tiltX * 0.18 * swing;
    world.rotation.x = tiltY * 0.04 * swing;
    camera.lookAt(target);
    camera.zoom = opts.mobile ? 0.82 : 0.95 + 0.05 * swing;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  resize();
  apply();

  return {
    setProgress(p: number) {
      progress = p;
      apply();
    },
    setPointer(x: number, y: number) {
      tiltX = x;
      tiltY = y;
      apply();
    },
    resize() {
      resize();
      apply();
    },
    dispose() {
      renderer.dispose();
      scene.traverse((o) => {
        const m = o as THREE.Mesh;
        m.geometry?.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
        else mat?.dispose();
      });
    },
  };
}
