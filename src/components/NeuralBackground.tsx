import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type Neuron = {
  pos: THREE.Vector3;
  layerZ: number;
  seed: number;
};

type Synapse = { a: number; b: number };

const LAYER_COUNT = 14;
const NEURONS_PER_LAYER = 22;
const TUNNEL_LENGTH = 260;
const SILVER = 0xd8d8d8;

export default function NeuralBackground() {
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x050505, 26, 150);

    const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 220);

    const root = new THREE.Group();
    scene.add(root);

    // ── neurons ─────────────────────────────────────────────
    const neurons: Neuron[] = [];
    for (let l = 0; l < LAYER_COUNT; l++) {
      const layerZ = -(l / LAYER_COUNT) * TUNNEL_LENGTH;
      for (let n = 0; n < NEURONS_PER_LAYER; n++) {
        // ring layout with jitter so the tunnel stays open around the camera path
        const angle = (n / NEURONS_PER_LAYER) * Math.PI * 2 + (l % 2 ? Math.PI / NEURONS_PER_LAYER : 0);
        const radius = 9 + Math.random() * 13;
        neurons.push({
          pos: new THREE.Vector3(
            Math.cos(angle) * radius + (Math.random() - 0.5) * 6,
            Math.sin(angle) * radius * 0.72 + (Math.random() - 0.5) * 5,
            layerZ + (Math.random() - 0.5) * 12
          ),
          layerZ,
          seed: Math.random(),
        });
      }
    }

    // neuron sprites: soft glowing discs with a bright core
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = spriteCanvas.height = 64;
    const sctx = spriteCanvas.getContext('2d')!;
    const sg = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    sg.addColorStop(0, 'rgba(255,255,255,1)');
    sg.addColorStop(0.25, 'rgba(235,235,235,.85)');
    sg.addColorStop(0.6, 'rgba(190,190,190,.25)');
    sg.addColorStop(1, 'rgba(160,160,160,0)');
    sctx.fillStyle = sg;
    sctx.fillRect(0, 0, 64, 64);
    const neuronTexture = new THREE.CanvasTexture(spriteCanvas);

    const neuronGeo = new THREE.BufferGeometry();
    const nPos = new Float32Array(neurons.length * 3);
    const nSeed = new Float32Array(neurons.length);
    const nScale = new Float32Array(neurons.length);
    neurons.forEach((n, i) => {
      nPos[i * 3] = n.pos.x;
      nPos[i * 3 + 1] = n.pos.y;
      nPos[i * 3 + 2] = n.pos.z;
      nSeed[i] = n.seed;
      nScale[i] = 1.4 + n.seed * 2.2;
    });
    neuronGeo.setAttribute('position', new THREE.BufferAttribute(nPos, 3));
    neuronGeo.setAttribute('aSeed', new THREE.BufferAttribute(nSeed, 1));
    neuronGeo.setAttribute('aScale', new THREE.BufferAttribute(nScale, 1));

    const neuronMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMap: { value: neuronTexture },
        uPulse: { value: new THREE.Vector3(999, 0, 0) },
        uPulseRadius: { value: 0 },
        uSize: { value: 1 },
      },
      vertexShader: /* glsl */ `
        attribute float aSeed;
        attribute float aScale;
        uniform float uTime;
        uniform vec3 uPulse;
        uniform float uPulseRadius;
        uniform float uSize;
        varying float vGlow;
        varying float vTwinkle;
        void main() {
          vec3 p = position;
          // idle breathing
          p.x += sin(uTime * 0.6 + aSeed * 40.0) * 0.35;
          p.y += cos(uTime * 0.5 + aSeed * 55.0) * 0.35;
          // pulse wave travelling down the tunnel brightens neurons as it passes
          float d = distance(p, uPulse);
          float wave = 1.0 - smoothstep(uPulseRadius - 6.0, uPulseRadius, d);
          vGlow = wave;
          vTwinkle = 0.75 + 0.25 * sin(uTime * (1.2 + aSeed * 2.0) + aSeed * 100.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aScale * uSize * (1.0 + wave * 1.4) * (120.0 / -mv.z);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uMap;
        varying float vGlow;
        varying float vTwinkle;
        void main() {
          vec4 tex = texture2D(uMap, gl_PointCoord);
          vec3 base = vec3(0.85);
          vec3 col = base * vTwinkle + vec3(1.0) * vGlow * 0.9;
          gl_FragColor = vec4(col, tex.a);
        }
      `,
    });

    const neuronPoints = new THREE.Points(neuronGeo, neuronMat);
    root.add(neuronPoints);

    // ── synapse lines ───────────────────────────────────────
    // connect each neuron to a few nearby neurons in the next layer
    const synapses: Synapse[] = [];
    neurons.forEach((n, i) => {
      const nextStart = Math.floor(i / NEURONS_PER_LAYER + 1) * NEURONS_PER_LAYER;
      if (nextStart >= neurons.length) return;
      const candidates: { j: number; d: number }[] = [];
      for (let j = nextStart; j < nextStart + NEURONS_PER_LAYER && j < neurons.length; j++) {
        candidates.push({ j, d: n.pos.distanceTo(neurons[j].pos) });
      }
      candidates.sort((a, b) => a.d - b.d);
      const links = 2 + Math.floor(n.seed * 2);
      for (let k = 0; k < links && k < candidates.length; k++) {
        synapses.push({ a: i, b: candidates[k].j });
      }
    });

    const synGeo = new THREE.BufferGeometry();
    const sPos = new Float32Array(synapses.length * 6);
    const sSeed = new Float32Array(synapses.length * 2);
    synapses.forEach((s, i) => {
      const a = neurons[s.a].pos;
      const b = neurons[s.b].pos;
      sPos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
      sSeed.set([neurons[s.a].seed, neurons[s.b].seed], i * 2);
    });
    synGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    synGeo.setAttribute('aSeed', new THREE.BufferAttribute(sSeed, 2));

    const synMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: new THREE.Vector3(999, 0, 0) },
        uPulseRadius: { value: 0 },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uPulse;
        uniform float uPulseRadius;
        varying float vSpark;
        void main() {
          float d = distance(position, uPulse);
          vSpark = 1.0 - smoothstep(uPulseRadius - 6.0, uPulseRadius, d);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vSpark;
        void main() {
          vec3 base = vec3(0.45, 0.45, 0.47);
          vec3 col = base + vec3(1.0) * vSpark * 0.8;
          gl_FragColor = vec4(col, 0.16 + vSpark * 0.7);
        }
      `,
    });

    const synLines = new THREE.LineSegments(synGeo, synMat);
    root.add(synLines);

    // ── signals: bright dots travelling along synapses ──────
    const SIGNALS = 90;
    const sigGeo = new THREE.BufferGeometry();
    const sigPos = new Float32Array(SIGNALS * 3);
    sigGeo.setAttribute('position', new THREE.BufferAttribute(sigPos, 3));
    const sigMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.5,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const signals = new THREE.Points(sigGeo, sigMat);
    root.add(signals);

    interface SignalState { syn: number; t: number; v: number }
    const signalStates: SignalState[] = Array.from({ length: SIGNALS }, () => ({
      syn: Math.floor(Math.random() * synapses.length),
      t: Math.random(),
      v: 0.25 + Math.random() * 0.5,
    }));

    // ── dust ────────────────────────────────────────────────
    const DUST = 900;
    const dustGeo = new THREE.BufferGeometry();
    const dPos = new Float32Array(DUST * 3);
    for (let i = 0; i < DUST; i++) {
      dPos[i * 3] = (Math.random() - 0.5) * 70;
      dPos[i * 3 + 1] = (Math.random() - 0.5) * 44;
      dPos[i * 3 + 2] = Math.random() * -TUNNEL_LENGTH;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
    const dust = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: SILVER,
        size: 0.14,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(dust);

    // ── state ───────────────────────────────────────────────
    const scroll = { u: 0, eased: 0 };
    let lastScrollY = window.scrollY;
    let mx = 0.5;
    let my = 0.5;
    const mouseAnim = { x: 0.5, y: 0.5 };
    let pulseT = 0;
    let nextPulse = 1.2;

    const onScroll = () => {
      scroll.u += window.scrollY - lastScrollY;
      lastScrollY = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onPointer = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
      my = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const size = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      neuronMat.uniforms.uSize.value = Math.min(window.innerWidth / 1400, 1.25);
    };
    size();
    window.addEventListener('resize', size);

    // camera path: gentle sine weave through the tunnel, looping layers
    const camAt = (p: number, out: THREE.Vector3) => {
      const zz = -((p % 1) * TUNNEL_LENGTH);
      out.set(
        Math.sin(p * Math.PI * 4) * 3.2,
        Math.cos(p * Math.PI * 6) * 2.0,
        zz
      );
      return out;
    };

    const camPos = new THREE.Vector3();
    const camTarget = new THREE.Vector3();
    const pulsePos = new THREE.Vector3();
    const tmp = new THREE.Vector3();

    const clock = new THREE.Clock();
    let raf = 0;
    let disposed = false;

    const draw = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = clock.elapsedTime;

      // scroll → tunnel progress (looped), eased
      const range = Math.max(1, document.documentElement.scrollHeight - window.innerHeight) * 2.4;
      const target = scroll.u / range;
      scroll.eased += (target - scroll.eased) * Math.min(1, dt * 2.2);
      const progress = reduce ? target : scroll.eased + t * 0.004; // idle forward drift

      camAt(progress, camPos);
      camera.position.lerp(camPos, reduce ? 1 : Math.min(1, dt * 3));
      camAt(progress + 0.012, camTarget);
      camera.lookAt(camTarget);

      // subtle cursor parallax
      mouseAnim.x += (mx - mouseAnim.x) * Math.min(1, dt * 3);
      mouseAnim.y += (my - mouseAnim.y) * Math.min(1, dt * 3);
      camera.position.x += (mouseAnim.x - 0.5) * 2.4;
      camera.position.y += (mouseAnim.y - 0.5) * 1.6;
      camera.lookAt(camTarget);

      // pulse wave: periodic signal emitted ahead of the camera
      pulseT += dt;
      if (pulseT > nextPulse) {
        pulseT = 0;
        nextPulse = 1.6 + Math.random() * 1.4;
        camAt(progress + 0.03, pulsePos);
        neuronMat.uniforms.uPulse.value.copy(pulsePos);
        synMat.uniforms.uPulse.value.copy(pulsePos);
        neuronMat.uniforms.uPulseRadius.value = 0;
      }
      neuronMat.uniforms.uPulseRadius.value += dt * 34;
      synMat.uniforms.uPulseRadius.value = neuronMat.uniforms.uPulseRadius.value;
      neuronMat.uniforms.uTime.value = t;
      synMat.uniforms.uTime.value = t;

      // signals flow along synapses
      for (let i = 0; i < SIGNALS; i++) {
        const st = signalStates[i];
        st.t += dt * st.v;
        if (st.t > 1) {
          st.t = 0;
          st.syn = Math.floor(Math.random() * synapses.length);
        }
        const s = synapses[st.syn];
        if (!s) continue;
        tmp.copy(neurons[s.b].pos).sub(neurons[s.a].pos).multiplyScalar(st.t).add(neurons[s.a].pos);
        sigGeo.attributes.position.setXYZ(i, tmp.x, tmp.y, tmp.z);
      }
      sigGeo.attributes.position.needsUpdate = true;

      // loop dust toward the camera
      const dArr = dustGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < DUST; i++) {
        dArr[i * 3 + 2] += dt * 6;
        if (dArr[i * 3 + 2] > 8) dArr[i * 3 + 2] -= TUNNEL_LENGTH;
      }
      dustGeo.attributes.position.needsUpdate = true;

      // gentle scene sway following the cursor
      root.rotation.z = Math.sin(t * 0.1) * 0.03;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', size);
      neuronGeo.dispose();
      synGeo.dispose();
      sigGeo.dispose();
      dustGeo.dispose();
      neuronTexture.dispose();
      neuronMat.dispose();
      synMat.dispose();
      sigMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 -z-10 block h-full w-full" />;
}
