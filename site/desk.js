// The paper on the desk: one sheet per question. Flagged sheets lift and get a red pen ring.
import * as THREE from "./vendor/three.module.js";

export function createDesk(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(32, 2, 0.1, 100);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x0a6b47, 1.8));
  const sun = new THREE.DirectionalLight(0xfff1c9, 1.8); sun.position.set(-4, 10, 5); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 9, bottom: -9 }); sun.shadow.mapSize.set(1024, 1024); scene.add(sun);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ opacity: 0.28 }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  let sheets = [], cols = 5, rows = 2;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function face(n, state, label) {
    const c = document.createElement("canvas"); c.width = 256; c.height = 340;
    const g = c.getContext("2d");
    g.fillStyle = "#fff6dd"; g.fillRect(0, 0, 256, 340);
    g.fillStyle = "#053b2a"; g.font = "800 46px Bricolage, sans-serif"; g.fillText(`Q${n}`, 22, 60);
    g.fillStyle = "#c9b980"; for (let y = 92; y < 160; y += 24) g.fillRect(22, y, y > 120 ? 140 : 210, 8);
    for (let i = 0; i < 4; i++) { g.strokeStyle = "#7d8f86"; g.lineWidth = 4; g.beginPath(); g.arc(38, 188 + i * 34, 11, 0, 7); g.stroke(); g.fillStyle = "#c9b980"; g.fillRect(62, 184 + i * 34, 130 - i * 12, 8); }
    if (state === "flag") {
      g.strokeStyle = "#d7263d"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.ellipse(128, 160, 108, 128, -0.15, -1.2, 5.4); g.stroke();
      g.fillStyle = "#d7263d"; g.fillRect(0, 280, 256, 60); g.fillStyle = "#fff"; g.font = "800 24px Bricolage, sans-serif"; g.textAlign = "center"; g.fillText(label, 128, 318);
    } else if (state === "ok") {
      g.strokeStyle = "#00875a"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.moveTo(150, 46); g.lineTo(176, 72); g.lineTo(226, 22); g.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }

  function set(count) {
    sheets.forEach((s) => { scene.remove(s.mesh); s.mesh.material.forEach((m) => { m.map?.dispose(); m.dispose(); }); s.mesh.geometry.dispose(); });
    const shown = Math.min(count, 20);
    cols = canvas.clientWidth < 600 ? Math.min(shown, 4) : Math.min(shown, Math.max(4, Math.ceil(shown / 2)));
    rows = Math.ceil(shown / cols);
    sheets = Array.from({ length: shown }, (_, i) => {
      const side = new THREE.MeshStandardMaterial({ color: 0xe9ddb4 });
      const top = new THREE.MeshStandardMaterial({ map: face(i + 1, "idle"), roughness: 0.85 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.05, 2), [side, side, top, side, side, side]);
      mesh.castShadow = mesh.receiveShadow = true;
      const row = Math.floor(i / cols), inRow = Math.min(cols, shown - row * cols);
      const x = (i % cols - (inRow - 1) / 2) * 1.8, z = (row - (rows - 1) / 2) * 2.6;
      mesh.position.set(x, 0.05, z); mesh.rotation.y = Math.sin(i * 7.3) * 0.07; scene.add(mesh);
      return { mesh, lift: 0, state: "idle" };
    });
    size();
  }
  function mark(i, flag, label) {
    const s = sheets[i]; if (!s) return;
    s.state = flag ? "flag" : "ok";
    s.mesh.material[2].map.dispose(); s.mesh.material[2].map = face(i + 1, s.state, label); s.mesh.material[2].needsUpdate = true;
    if (still) draw(0);
  }
  function size() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const tan = Math.tan(THREE.MathUtils.degToRad(16));
    const dist = 1.14 * Math.max((cols * 1.8 + 1) / 2 / (tan * camera.aspect), (rows * 2.6 + 1.2) / 2 / tan);
    camera.position.set(0, dist * 0.86, dist * 0.6); camera.lookAt(0, 0.3, 0);
    camera.updateProjectionMatrix(); draw(0);
  }
  let busy = false;
  function draw(ms) {
    sheets.forEach((s, i) => {
      const target = s.state === "flag" ? 0.75 : 0;
      s.lift = still ? target : s.lift + (target - s.lift) * 0.08;
      const wave = busy && !still ? Math.max(0, Math.sin(ms / 260 - i * 0.55)) * 0.35 : 0;
      s.mesh.position.y = 0.05 + s.lift + wave + (s.state === "flag" && !still ? Math.sin(ms / 600 + i) * 0.05 : 0);
      s.mesh.rotation.x = s.lift * 0.28;
    });
    renderer.render(scene, camera);
  }
  new ResizeObserver(size).observe(canvas);
  if (!still) renderer.setAnimationLoop((ms) => { if (!document.hidden) draw(ms); });
  return { set, mark, busy: (b) => { busy = b; } };
}
