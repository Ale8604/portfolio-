import { useEffect, useRef, useState } from "react";

/**
 * Escena WebGL del hero: un nudo de vidrio iridiscente, una esfera dorada y
 * dos prismas pequeños. En escritorio sigue al puntero con un retardo suave.
 * En celular (o pantallas táctiles bajas) queda fija de fondo en toda la
 * página y la cámara gira alrededor de las figuras con el scroll.
 * Se pausa fuera de pantalla y queda quieta con "reducir movimiento".
 * Three.js se carga aparte para no pesar en el primer render.
 */

// mismo criterio que la media query de global.css
const SCROLL_MQ = "(max-width: 800px), (pointer: coarse) and (max-height: 520px)";

export default function GlassScene() {
  const host = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (cancelled || !host.current) return;
      const el = host.current;
      const hero = el.parentElement;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      // fondo pintado: el vidrio necesita algo detrás que refractar
      const paint = (w, h, blobs) => {
        const c = document.createElement("canvas");
        c.width = w;
        c.height = h;
        const g = c.getContext("2d");
        g.fillStyle = "#f2ebdd";
        g.fillRect(0, 0, w, h);
        for (const [x, y, r, col] of blobs) {
          const grd = g.createRadialGradient(x, y, 0, x, y, r);
          grd.addColorStop(0, col);
          grd.addColorStop(1, "rgba(242,235,221,0)");
          g.fillStyle = grd;
          g.fillRect(0, 0, w, h);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        return tex;
      };
      // escritorio: fondo plano fijo a la pantalla
      const bgTex = paint(512, 512, [
        [380, 170, 260, "rgba(255,255,255,0.9)"],
        [450, 420, 220, "rgba(30,74,210,0.22)"],
        [240, 300, 200, "rgba(20,20,19,0.10)"],
        [300, 470, 180, "rgba(184,134,43,0.25)"],
      ]);
      // celular: el fondo es una esfera alrededor de la escena, así se mueve
      // con la cámara cuando gira (manchas repartidas en los 360°)
      const roomTex = paint(1024, 512, [
        [120, 200, 200, "rgba(255,255,255,0.95)"],
        [300, 330, 190, "rgba(30,74,210,0.24)"],
        [470, 160, 210, "rgba(255,255,255,0.9)"],
        [600, 380, 170, "rgba(184,134,43,0.28)"],
        [760, 220, 200, "rgba(30,74,210,0.2)"],
        [900, 330, 190, "rgba(20,20,19,0.10)"],
        [1010, 180, 170, "rgba(255,255,255,0.9)"],
      ]);
      roomTex.wrapS = THREE.RepeatWrapping;
      const room = new THREE.Mesh(
        new THREE.SphereGeometry(30, 48, 24),
        new THREE.MeshBasicMaterial({ map: roomTex, side: THREE.BackSide, toneMapped: false })
      );
      scene.add(room);

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
      camera.position.set(0, 0, 11);

      const glass = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        transmission: 1,
        thickness: 1.6,
        roughness: 0.06,
        ior: 1.5,
        iridescence: 0.45,
        iridescenceIOR: 1.3,
        iridescenceThicknessRange: [120, 700],
        clearcoat: 1,
        clearcoatRoughness: 0.08,
        attenuationColor: new THREE.Color("#c9d4f5"),
        attenuationDistance: 3.5,
        dispersion: 3,
        envMapIntensity: 1.3,
      });
      const gold = new THREE.MeshStandardMaterial({ color: "#e2a640", metalness: 1, roughness: 0.22 });
      // perla: brillo iridiscente sin el costo de la transmisión
      const pearl = new THREE.MeshPhysicalMaterial({
        color: "#ffffff",
        roughness: 0.18,
        clearcoat: 1,
        iridescence: 0.7,
        iridescenceThicknessRange: [200, 600],
      });
      const cobalt = new THREE.MeshStandardMaterial({ color: "#1e4ad2", metalness: 0.3, roughness: 0.25 });

      const group = new THREE.Group();
      scene.add(group);
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.35, 0.44, 320, 56, 2, 3), glass);
      group.add(knot);
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.42, 64, 64), gold);
      sphere.position.set(0.15, -0.1, 0.4);
      group.add(sphere);
      const prismA = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), glass);
      prismA.position.set(-2.1, 1.55, -0.6);
      const prismB = new THREE.Mesh(new THREE.IcosahedronGeometry(0.32, 0), glass);
      prismB.position.set(1.7, -1.75, 0.3);
      group.add(prismA, prismB);

      // figuras sueltas alrededor: solo en celular, dan profundidad al girar
      const drift = new THREE.Group();
      scene.add(drift);
      const driftSpec = [
        [new THREE.SphereGeometry(0.22, 32, 32), gold, 0.2, 3.6, 2.6],
        [new THREE.OctahedronGeometry(0.3, 0), pearl, 1.1, 4.2, -2.2],
        [new THREE.TorusGeometry(0.32, 0.11, 24, 64), cobalt, 2.0, 3.9, 1.2],
        [new THREE.IcosahedronGeometry(0.28, 0), pearl, 2.9, 4.4, -0.6],
        [new THREE.SphereGeometry(0.18, 32, 32), cobalt, 3.7, 3.5, 2.9],
        [new THREE.OctahedronGeometry(0.26, 0), gold, 4.6, 4.0, -2.8],
        [new THREE.TorusGeometry(0.26, 0.09, 24, 64), pearl, 5.5, 4.3, 0.4],
      ];
      for (const [geo, mat, a, r, y] of driftSpec) {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
        m.userData.spin = 0.6 + a * 0.15;
        drift.add(m);
      }

      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(3, 4, 5);
      scene.add(key);

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const mq = window.matchMedia(SCROLL_MQ);
      let scrollMode = false;

      // posición según el modo: a la derecha en escritorio, abajo en celular
      const layout = () => {
        scrollMode = mq.matches;
        el.classList.toggle("glass--scroll", scrollMode);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, scrollMode ? 1.5 : 1.75));
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        scene.background = scrollMode ? null : bgTex;
        room.visible = scrollMode;
        drift.visible = scrollMode;
        if (!scrollMode) {
          camera.position.set(0, 0, 11);
          camera.lookAt(0, 0, 0);
          el.style.removeProperty("--veil");
        }
        if (camera.aspect >= 1.1) {
          group.position.set(2.2, -0.05, 0);
          group.scale.setScalar(0.88);
        } else {
          group.position.set(0, -2.55, 0);
          group.scale.setScalar(0.72);
        }
        home.copy(group.position);
        homeScale = group.scale.x;
        kick();
      };
      const home = new THREE.Vector3();
      let homeScale = 1;

      // ---------- desktop: puntero ----------
      const target = { x: 0, y: 0 };
      const onPointer = (e) => {
        if (scrollMode) return;
        target.x = (e.clientX / window.innerWidth) * 2 - 1;
        target.y = (e.clientY / window.innerHeight) * 2 - 1;
        if (slow) kick();
      };
      if (!still) window.addEventListener("pointermove", onPointer, { passive: true });

      // ---------- celular: scroll ----------
      // p: avance de toda la página (0 a 1); h: cuánto se salió del hero (0 a 1)
      const scrollTarget = { p: 0, h: 0 };
      const scrollNow = { p: 0, h: 0 };
      const readScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        scrollTarget.p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        scrollTarget.h = Math.min(1, Math.max(0, window.scrollY / Math.max(1, hero.offsetHeight * 0.8)));
      };
      const onScroll = () => {
        if (!scrollMode) return;
        readScroll();
        kick();
      };
      if (!still) window.addEventListener("scroll", onScroll, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      let slow = false;
      let sampled = 0, spent = 0, last = performance.now();
      const tilt = { x: 0, y: 0 };
      const kick = () => {
        if (!raf && !cancelled) raf = requestAnimationFrame(frame);
      };

      const placeScroll = () => {
        const { p, h } = scrollNow;
        // la cámara da una vuelta completa alrededor de las figuras en toda la página
        const a = p * Math.PI * 2;
        const R = 11 - h * 1.5;
        camera.position.set(Math.sin(a) * R, Math.sin(p * Math.PI * 3) * 1.4, Math.cos(a) * R);
        camera.lookAt(0, 0, 0);
        // del hero (abajo) al centro de la pantalla
        group.position.set(home.x * (1 - h), home.y + (0.2 - home.y) * h, 0);
        group.scale.setScalar(homeScale - h * 0.1);
        knot.rotation.set(0.15 + p * 1.2, p * Math.PI, 0.4 + p * Math.PI * 3);
        prismA.rotation.set(p * 9, p * 7, 0);
        prismB.rotation.set(p * 7, p * 11, 0);
        drift.rotation.y = -p * Math.PI * 0.6;
        for (const m of drift.children) m.rotation.set(p * 6 * m.userData.spin, p * 8 * m.userData.spin, 0);
        // velo crema para que el texto se lea sobre la escena
        el.style.setProperty("--veil", (h * 0.42).toFixed(3));
      };

      const frame = () => {
        raf = 0;
        if (scrollMode) {
          if (document.hidden) return;
          // retardo suave: la cámara alcanza al scroll con algo de inercia
          const k = slow ? 1 : 0.12;
          scrollNow.p += (scrollTarget.p - scrollNow.p) * k;
          scrollNow.h += (scrollTarget.h - scrollNow.h) * k;
          placeScroll();
          renderer.render(scene, camera);
          const moving = Math.abs(scrollTarget.p - scrollNow.p) > 0.0004 || Math.abs(scrollTarget.h - scrollNow.h) > 0.001;
          if (moving) raf = requestAnimationFrame(frame);
          return;
        }

        const now = performance.now();
        if (!slow && sampled < 45 && visible && !document.hidden) {
          spent += now - last;
          if (++sampled === 45 && spent / 45 > 45) slow = true;
        }
        last = now;
        if (slow || still) {
          // equipo lento o "reducir movimiento": quieta, solo responde al puntero
          tilt.x = target.y * 0.35;
          tilt.y = target.x * 0.5;
          group.rotation.set(tilt.x, tilt.y, 0);
          if (still) knot.rotation.set(0.15, 0, 0.4);
          renderer.render(scene, camera);
          return;
        }
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        // retardo suave hacia el puntero: se siente con inercia, no pegado
        tilt.x += (target.y * 0.35 - tilt.x) * 0.05;
        tilt.y += (target.x * 0.5 - tilt.y) * 0.05;
        group.rotation.x = tilt.x;
        group.rotation.y = tilt.y;
        knot.rotation.z = t * 0.12;
        knot.rotation.x = Math.sin(t * 0.3) * 0.15;
        prismA.position.y = 1.5 + Math.sin(t * 0.9) * 0.15;
        prismA.rotation.set(t * 0.4, t * 0.3, 0);
        prismB.position.y = -1.7 + Math.sin(t * 0.8 + 1.2) * 0.12;
        prismB.rotation.set(t * 0.3, t * 0.5, 0);
        renderer.render(scene, camera);
      };

      const ro = new ResizeObserver(layout);
      ro.observe(el);
      const onMode = () => {
        group.rotation.set(0, 0, 0);
        layout();
      };
      mq.addEventListener("change", onMode);
      readScroll();
      scrollNow.p = scrollTarget.p;
      scrollNow.h = scrollTarget.h;
      layout();
      el.dataset.ready = "true";

      cleanup = () => {
        cancelAnimationFrame(raf);
        raf = 0;
        ro.disconnect();
        io.disconnect();
        mq.removeEventListener("change", onMode);
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("scroll", onScroll);
        scene.traverse((o) => { o.geometry?.dispose?.(); });
        [glass, gold, pearl, cobalt, room.material].forEach((m) => m.dispose());
        bgTex.dispose();
        roomTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })().catch(() => setFailed(true));

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <div className={`glass ${failed ? "glass--still" : ""}`} ref={host} aria-hidden="true" />;
}
