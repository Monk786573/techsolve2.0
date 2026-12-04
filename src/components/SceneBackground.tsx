import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function SceneBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      canvas.style.display = 'none';
      return;
    }

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x111113, 0.03);

    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
    camera.position.z = 14;

    const group = new THREE.Group();
    scene.add(group);

    const lineMat = (color: number, opacity: number) =>
      new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity,
        blending: THREE.AdditiveBlending,
      });

    // glowing core
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.3, 1),
      new THREE.MeshBasicMaterial({ color: 0x9ef01a, wireframe: true, transparent: true, opacity: 0.6 })
    );
    group.add(core);

    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = glowCanvas.height = 128;
    const gctx = glowCanvas.getContext('2d')!;
    const grad = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, 'rgba(240,255,210,1)');
    grad.addColorStop(0.3, 'rgba(158,240,26,.45)');
    grad.addColorStop(1, 'rgba(158,240,26,0)');
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, 128, 128);
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: new THREE.CanvasTexture(glowCanvas),
        blending: THREE.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      })
    );
    glow.scale.set(6, 6, 1);
    group.add(glow);

    // tesseract: cube inside cube joined at the corners
    const tess = new THREE.Group();
    group.add(tess);
    const A = 3.4;
    const B = 1.7;
    const pts: number[] = [];
    tess.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(A, A, A)), lineMat(0xffffff, 0.85)));
    tess.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(B, B, B)), lineMat(0x9ef01a, 0.9)));
    for (let i = 0; i < 8; i++) {
      const sx = i & 1 ? 1 : -1;
      const sy = i & 2 ? 1 : -1;
      const sz = i & 4 ? 1 : -1;
      pts.push((sx * A) / 2, (sy * A) / 2, (sz * A) / 2, (sx * B) / 2, (sy * B) / 2, (sz * B) / 2);
    }
    const tessGeo = new THREE.BufferGeometry();
    tessGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    tess.add(new THREE.LineSegments(tessGeo, lineMat(0xffffff, 0.55)));

    // orbit rings with travelling nodes
    const rings: { g: THREE.Group; s: number }[] = [];
    const nodes: { m: THREE.Mesh; r: number; a: number; v: number }[] = [];
    const ringDefs: [number, number, number, number][] = [
      [4.6, 0x9ef01a, 0.2, 0.1],
      [5.6, 0xffffff, 1.1, 0.6],
      [6.6, 0xffffff, 2.0, 1.3],
    ];
    ringDefs.forEach((d, k) => {
      const g = new THREE.Group();
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(d[0], 0.012, 8, 160),
        new THREE.MeshBasicMaterial({ color: d[1], transparent: true, opacity: 0.55 })
      );
      g.add(torus);
      g.rotation.set(d[2], d[3], 0);
      group.add(g);
      rings.push({ g, s: 0.12 + k * 0.05 });
      for (let n = 0; n < 3; n++) {
        const m = new THREE.Mesh(
          new THREE.SphereGeometry(0.09, 12, 12),
          new THREE.MeshBasicMaterial({ color: d[1] })
        );
        g.add(m);
        nodes.push({ m, r: d[0], a: Math.random() * 6.28, v: (0.25 + k * 0.08) * (k % 2 ? -1 : 1) });
      }
    });

    // particle field + constellation lines
    const N = 1800;
    const pp = new Float32Array(N * 3);
    const pc = new Float32Array(N * 3);
    const c1 = new THREE.Color(0x9ef01a);
    const c2 = new THREE.Color(0xffffff);
    const c = new THREE.Color();
    for (let i = 0; i < N; i++) {
      const rr = 9 + Math.random() * 34;
      const th = Math.random() * 6.283;
      const ph = Math.acos(2 * Math.random() - 1);
      pp[i * 3] = rr * Math.sin(ph) * Math.cos(th);
      pp[i * 3 + 1] = rr * Math.sin(ph) * Math.sin(th);
      pp[i * 3 + 2] = rr * Math.cos(ph);
      c.copy(c1).lerp(c2, Math.random());
      pc[i * 3] = c.r;
      pc[i * 3 + 1] = c.g;
      pc[i * 3 + 2] = c.b;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(pp, 3));
    dustGeo.setAttribute('color', new THREE.BufferAttribute(pc, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        size: 0.09,
        vertexColors: true,
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(dust);

    const cp: THREE.Vector3[] = [];
    const cs: number[] = [];
    for (let i = 0; i < 80; i++) {
      cp.push(
        new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5)
          .normalize()
          .multiplyScalar(8 + Math.random() * 7)
      );
    }
    for (let i = 0; i < 80; i++) {
      for (let j = i + 1; j < 80; j++) {
        if (cp[i].distanceTo(cp[j]) < 4.6) {
          cs.push(cp[i].x, cp[i].y, cp[i].z, cp[j].x, cp[j].y, cp[j].z);
        }
      }
    }
    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.Float32BufferAttribute(cs, 3));
    const net = new THREE.LineSegments(netGeo, lineMat(0x9ef01a, 0.2));
    scene.add(net);

    let mx = 0;
    let my = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const size = () => {
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      if (reduce) draw(0);
    };

    const draw = (t: number) => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      const narrow = window.innerWidth < 900;
      group.position.x = narrow ? 0 : 3.9 * Math.cos(p * Math.PI * 3);
      group.position.y = narrow ? 2.4 * (1 - Math.min(1, p * 6)) : 0;
      group.rotation.y = p * Math.PI * 2.4 + t * 0.06;
      group.rotation.x = Math.sin(t * 0.2) * 0.15;
      const s = 1 + 0.04 * Math.sin(t * 1.8);
      core.scale.set(s, s, s);
      core.rotation.y = t * 0.3;
      core.rotation.x = t * 0.2;
      const glowMat = glow.material as THREE.SpriteMaterial;
      glowMat.opacity = 0.75 + 0.2 * Math.sin(t * 1.8);
      tess.rotation.x = t * 0.22;
      tess.rotation.y = t * 0.31;
      tess.rotation.z = t * 0.08;
      rings.forEach((r, k) => {
        r.g.rotation.z += r.s * 0.004 * (k % 2 ? -1 : 1);
      });
      nodes.forEach((n) => {
        n.a += n.v * 0.01;
        n.m.position.set(Math.cos(n.a) * n.r, Math.sin(n.a) * n.r, 0);
      });
      dust.rotation.y = t * 0.012 + p * 0.8;
      net.rotation.y = -t * 0.02;
      net.rotation.x = t * 0.01;
      camera.position.z = 14 - 6 * p;
      camera.position.x += (mx * 2 - camera.position.x) * 0.04;
      camera.position.y += (-my * 1.4 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    size();
    window.addEventListener('resize', size);

    let raf = 0;
    let timer: number | null = null;
    if (reduce) {
      const onScroll = () => draw(0);
      window.addEventListener('scroll', onScroll, { passive: true });
      timer = null;
      return () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', size);
        window.removeEventListener('pointermove', onPointerMove);
        renderer.dispose();
      };
    }

    const t0 = performance.now();
    const loop = (now: number) => {
      draw((now - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      if (timer) window.clearInterval(timer);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointermove', onPointerMove);
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-0 block h-full w-full" />;
}
