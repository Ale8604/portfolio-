import { useEffect, useRef, useState } from "react";

/**
 * Escena WebGL del hero: un nudo de vidrio iridiscente, una esfera dorada y
 * dos prismas pequeños. Sigue al puntero con un retardo suave, se pausa fuera
 * de pantalla y queda quieta con "reducir movimiento". Three.js se carga
 * aparte para no pesar en el primer render.
 */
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

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
      } catch {
        setFailed(true);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      // fondo pintado: el vidrio necesita algo detrás que refractar
      const bg = document.createElement("canvas");
      bg.width = bg.height = 512;
      const g = bg.getContext("2d");
      g.fillStyle = "#f2ebdd";
      g.fillRect(0, 0, 512, 512);
      const blob = (x, y, r, c) => {
        const grd = g.createRadialGradient(x, y, 0, x, y, r);
        grd.addColorStop(0, c);
        grd.addColorStop(1, "rgba(242,235,221,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 512, 512);
      };
      blob(380, 170, 260, "rgba(255,255,255,0.9)");
      blob(450, 420, 220, "rgba(30,74,210,0.22)");
      blob(240, 300, 200, "rgba(20,20,19,0.10)");
      blob(300, 470, 180, "rgba(184,134,43,0.25)");
      const bgTex = new THREE.CanvasTexture(bg);
      bgTex.colorSpace = THREE.SRGBColorSpace;
      scene.background = bgTex;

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

      const key = new THREE.DirectionalLight(0xffffff, 1.6);
      key.position.set(3, 4, 5);
      scene.add(key);

      // posición según el ancho: a la derecha en escritorio, abajo en móvil
      const layout = () => {
        const w = el.clientWidth, h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        if (camera.aspect >= 1.1) {
          group.position.set(2.2, -0.05, 0);
          group.scale.setScalar(0.88);
        } else {
          group.position.set(0, -2.55, 0);
          group.scale.setScalar(0.72);
        }
      };
      layout();
      const ro = new ResizeObserver(layout);
      ro.observe(el);

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const target = { x: 0, y: 0 };
      const onPointer = (e) => {
        target.x = (e.clientX / window.innerWidth) * 2 - 1;
        target.y = (e.clientY / window.innerHeight) * 2 - 1;
        if (slow && !raf && visible) raf = requestAnimationFrame(frame);
      };
      if (!still) window.addEventListener("pointermove", onPointer, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
      io.observe(el);

      const clock = new THREE.Clock();
      let raf = 0;
      let slow = false;
      let sampled = 0, spent = 0, last = performance.now();
      const tilt = { x: 0, y: 0 };
      const frame = () => {
        const now = performance.now();
        if (!slow && sampled < 45 && visible && !document.hidden) {
          spent += now - last;
          if (++sampled === 45 && spent / 45 > 45) slow = true;
        }
        last = now;
        if (slow) {
          // equipo lento: se queda quieta y solo responde al puntero
          raf = 0;
          tilt.x = target.y * 0.35;
          tilt.y = target.x * 0.5;
          group.rotation.set(tilt.x, tilt.y, 0);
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
      if (still) {
        knot.rotation.set(0.15, 0, 0.4);
        renderer.render(scene, camera);
      } else {
        frame();
      }
      el.dataset.ready = "true";

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onPointer);
        scene.traverse((o) => { o.geometry?.dispose?.(); });
        glass.dispose();
        gold.dispose();
        bgTex.dispose();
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
