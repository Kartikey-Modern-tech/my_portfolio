import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export interface UniverseSceneProps {
  isSoftwareGl: boolean;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  activeSectionRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  accentModeRef: React.MutableRefObject<'blue' | 'purple'>;
  onReady?: () => void;
}

const _dummy = new THREE.Object3D();
const _targetColor = new THREE.Color();
const _blueColor = new THREE.Color('#00A3FF');
const _purpleColor = new THREE.Color('#8B5CF6');

function createSoftParticleTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.35, 'rgba(210,235,255,0.7)');
    grad.addColorStop(0.75, 'rgba(120,170,255,0.18)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createArchitecturalGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#050608';
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(0, 163, 255, 0.16)';
    ctx.lineWidth = 1.5;
    const step = 64;
    for (let i = 0; i <= size; i += step) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, size);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(size, i);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(139, 92, 246, 0.24)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = Math.min(8, maxAnisotropy || 1);
  tex.needsUpdate = true;
  return tex;
}

function StudioEnvironment({
  isSoftwareGl,
  onReady,
}: {
  isSoftwareGl: boolean;
  onReady?: () => void;
}) {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    const pmremGenerator = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.85;

    if (!isSoftwareGl) {
      gl.compile(scene, camera);
    }

    onReady?.();

    return () => {
      scene.environment = null;
      envTarget.dispose();
      roomEnv.dispose();
      pmremGenerator.dispose();
    };
  }, [gl, scene, camera, isSoftwareGl, onReady]);

  return null;
}

/**
 * Software-WebGL frame pacer following fenceSync + afterDraw discipline
 * so headless Chromium or software rasterizers animate smoothly without
 * starving main-thread events or stalling screenshots.
 */
function SoftwareGlPacer({
  isSoftwareGl,
  reducedMotion,
}: {
  isSoftwareGl: boolean;
  reducedMotion: boolean;
}) {
  const { gl, invalidate } = useThree();

  useEffect(() => {
    if (!isSoftwareGl && !reducedMotion) return;

    // Trigger immediate first paint
    invalidate();

    if (reducedMotion) {
      const handleInteraction = () => invalidate();
      window.addEventListener('scroll', handleInteraction, { passive: true });
      window.addEventListener('resize', handleInteraction, { passive: true });
      return () => {
        window.removeEventListener('scroll', handleInteraction);
        window.removeEventListener('resize', handleInteraction);
      };
    }

    let cancelled = false;
    let timerId = 0;

    const scheduleNext = () => {
      if (cancelled) return;
      const ctx = gl.getContext() as WebGL2RenderingContext | null;
      if (ctx && typeof ctx.fenceSync === 'function') {
        const sync = ctx.fenceSync(ctx.SYNC_GPU_COMMANDS_COMPLETE, 0);
        ctx.flush();
        const poll = () => {
          if (cancelled) {
            if (sync) ctx.deleteSync(sync);
            return;
          }
          const status = sync ? ctx.getSyncParameter(sync, ctx.SYNC_STATUS) : ctx.SIGNALED;
          if (status === ctx.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) ctx.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!cancelled) {
                invalidate();
                scheduleNext();
              }
            }, 90);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(() => {
          if (!cancelled) {
            invalidate();
            scheduleNext();
          }
        }, 120);
      }
    };

    scheduleNext();

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [gl, invalidate, isSoftwareGl, reducedMotion]);

  return null;
}

function LightBeams() {
  const beamMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColorTop: { value: new THREE.Color('#00A3FF') },
        uColorBottom: { value: new THREE.Color('#8B5CF6') },
        uOpacity: { value: 0.14 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorTop;
        uniform vec3 uColorBottom;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float verticalFade = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
          float fresnel = pow(abs(dot(vNormal, vViewDir)), 1.6);
          vec3 col = mix(uColorBottom, uColorTop, vUv.y);
          float alpha = verticalFade * fresnel * uOpacity;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
  }, []);

  useEffect(() => {
    return () => {
      beamMaterial.dispose();
    };
  }, [beamMaterial]);

  return (
    <group>
      <mesh position={[0, 1.6, -0.4]} rotation={[0.12, 0, -0.22]} material={beamMaterial}>
        <coneGeometry args={[1.65, 5.2, 24, 1, true]} />
      </mesh>
      <mesh position={[0.2, -1.4, -0.5]} rotation={[Math.PI - 0.14, 0, 0.25]} material={beamMaterial}>
        <coneGeometry args={[1.45, 4.6, 24, 1, true]} />
      </mesh>
    </group>
  );
}

function SatelliteCluster({ reducedMotion }: { reducedMotion: boolean }) {
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const count = 34;

  const seeds = useMemo(() => {
    const items: Array<{
      radius: number;
      angle: number;
      yOffset: number;
      speed: number;
      scale: number;
      tilt: number;
      color: THREE.Color;
    }> = [];
    for (let i = 0; i < count; i += 1) {
      const t = i / count;
      const radius = 2.6 + (i % 5) * 0.42;
      const angle = t * Math.PI * 2 + (i % 3) * 0.35;
      const yOffset = Math.sin(i * 1.9) * 1.35;
      const speed = (i % 2 === 0 ? 1 : -1) * (0.12 + (i % 4) * 0.04);
      const scale = 0.045 + (i % 4) * 0.018;
      const tilt = (i % 6) * 0.5;
      const color =
        i % 3 === 0
          ? new THREE.Color('#00A3FF')
          : i % 3 === 1
            ? new THREE.Color('#8B5CF6')
            : new THREE.Color('#cbd5e1');
      items.push({ radius, angle, yOffset, speed, scale, tilt, color });
    }
    return items;
  }, []);

  useEffect(() => {
    const mesh = instancedRef.current;
    if (!mesh) return;
    seeds.forEach((s, idx) => {
      _dummy.position.set(
        Math.cos(s.angle) * s.radius,
        s.yOffset,
        Math.sin(s.angle) * s.radius
      );
      _dummy.rotation.set(s.tilt, s.angle, s.tilt * 0.5);
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      mesh.setMatrixAt(idx, _dummy.matrix);
      mesh.setColorAt(idx, s.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [seeds]);

  useFrame((state) => {
    if (reducedMotion || !instancedRef.current) return;
    const t = state.clock.getElapsedTime();
    const mesh = instancedRef.current;
    for (let i = 0; i < count; i += 1) {
      const s = seeds[i];
      const theta = s.angle + t * s.speed;
      _dummy.position.set(
        Math.cos(theta) * s.radius,
        s.yOffset + Math.sin(t * 0.7 + i) * 0.16,
        Math.sin(theta) * s.radius
      );
      _dummy.rotation.set(s.tilt + t * 0.3, theta, s.tilt * 0.6);
      _dummy.scale.setScalar(s.scale);
      _dummy.updateMatrix();
      mesh.setMatrixAt(i, _dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={instancedRef} args={[undefined, undefined, count]} frustumCulled={false}>
      <octahedronGeometry args={[1, 0]} />
      <meshStandardMaterial roughness={0.28} metalness={0.85} />
    </instancedMesh>
  );
}

function AmbientParticles({ reducedMotion }: { reducedMotion: boolean }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, texture } = useMemo(() => {
    const particleCount = 220;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color('#00A3FF'),
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#e2e8f0'),
    ];

    for (let i = 0; i < particleCount; i += 1) {
      const radius = 3.5 + ((i * 37) % 100) * 0.085;
      const theta = ((i * 73) % 360) * (Math.PI / 180);
      const phi = (((i * 29) % 140) - 70) * (Math.PI / 180);

      positions[i * 3] = radius * Math.cos(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.65;
      positions[i * 3 + 2] = radius * Math.cos(phi) * Math.sin(theta) - 1.5;

      const c = palette[i % palette.length];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { geometry: geo, texture: createSoftParticleTexture() };
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame((state, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.025;
    pointsRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.12) * 0.06;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        size={0.085}
        map={texture}
        vertexColors
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

function HorizonFloor() {
  const { gl } = useThree();
  const gridTexture = useMemo(
    () => createArchitecturalGridTexture(gl.capabilities.getMaxAnisotropy()),
    [gl]
  );

  useEffect(() => {
    return () => {
      gridTexture.dispose();
    };
  }, [gridTexture]);

  return (
    <group position={[0, -3.55, -1]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[42, 42]} />
        <meshStandardMaterial
          map={gridTexture}
          color="#ffffff"
          roughness={0.86}
          metalness={0.18}
          transparent
          opacity={0.75}
        />
      </mesh>
      {/* Subtle contact grounding halo beneath sculpture */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[3.2, 40]} />
        <meshBasicMaterial
          color="#00A3FF"
          transparent
          opacity={0.06}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

function CenterpieceSculpture({
  isSoftwareGl,
  reducedMotion,
  scrollProgressRef,
  activeSectionRef,
  pointerRef,
  accentModeRef,
}: Omit<UniverseSceneProps, 'onReady'>) {
  const rootRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireShellRef = useRef<THREE.Mesh>(null);
  const innerRingRef = useRef<THREE.Mesh>(null);
  const outerRingGroupRef = useRef<THREE.Group>(null);
  const violetRingRef = useRef<THREE.Mesh>(null);
  const coreMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const filamentMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const { camera, size } = useThree();

  const pinAngles = useMemo(() => [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2], []);

  const fresnelRimMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        uColorBlue: { value: new THREE.Color('#00A3FF') },
        uColorViolet: { value: new THREE.Color('#8B5CF6') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying vec3 vPos;
        void main() {
          vPos = position;
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColorBlue;
        uniform vec3 uColorViolet;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        varying vec3 vPos;
        void main() {
          float rim = 1.0 - max(dot(vNormal, vViewDir), 0.0);
          float fresnel = pow(rim, 3.2);
          vec3 col = mix(uColorViolet, uColorBlue, smoothstep(-1.0, 1.0, vPos.y));
          gl_FragColor = vec4(col, fresnel * 0.72);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, []);

  useEffect(() => {
    return () => {
      fresnelRimMaterial.dispose();
    };
  }, [fresnelRimMaterial]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.getElapsedTime();
    const section = activeSectionRef.current;
    const scrollProgress = scrollProgressRef.current;
    const pointer = pointerRef.current;
    const isNarrow = size.width < 960;

    // Choreograph sculpture placement by active section with clean text breathing room
    let targetX = isNarrow ? 0.35 : 2.32;
    let targetY = isNarrow ? -1.45 : 0.08;
    let targetZ = isNarrow ? -1.7 : 0.05;
    let targetScale = isNarrow ? 0.62 : 0.92;

    if (section === 1) {
      // About: recede softly left-deep behind the floating glass profile card
      targetX = isNarrow ? 0 : -2.15;
      targetY = -0.1;
      targetZ = -1.75;
      targetScale = isNarrow ? 0.58 : 0.88;
    } else if (section === 2) {
      // Skills: center behind the interactive technology orbs
      targetX = 0;
      targetY = 0.2;
      targetZ = -2.35;
      targetScale = isNarrow ? 0.62 : 1.02;
    } else if (section === 3) {
      // Projects: offset upper right behind futuristic tilt cards
      targetX = isNarrow ? 0 : 2.3;
      targetY = 0.35;
      targetZ = -2.5;
      targetScale = isNarrow ? 0.58 : 0.9;
    } else if (section === 4) {
      // Education: centered softly along the vertical timeline axis
      targetX = 0;
      targetY = -0.15;
      targetZ = -2.75;
      targetScale = isNarrow ? 0.56 : 0.84;
    } else if (section >= 5) {
      // Contact: draw gently forward as luminous centerpiece anchor
      targetX = isNarrow ? 0 : -2.0;
      targetY = 0.1;
      targetZ = -1.5;
      targetScale = isNarrow ? 0.58 : 0.9;
    }

    // Smooth camera parallax driven by pointer + scroll depth
    const camTargetX = reducedMotion ? 0 : pointer.x * 0.42;
    const camTargetY = reducedMotion ? 0.3 : 0.32 + pointer.y * 0.26 - scrollProgress * 0.35;
    const camTargetZ = 6.2 - Math.sin(scrollProgress * Math.PI) * 0.45;

    camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetX, 3.6, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetY, 3.6, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetZ, 3.6, dt);
    camera.lookAt(0, 0, -0.5);

    if (rootRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(elapsed * 0.85) * 0.14;
      rootRef.current.position.x = THREE.MathUtils.damp(rootRef.current.position.x, targetX, 3.2, dt);
      rootRef.current.position.y = THREE.MathUtils.damp(
        rootRef.current.position.y,
        targetY + floatY,
        3.2,
        dt
      );
      rootRef.current.position.z = THREE.MathUtils.damp(rootRef.current.position.z, targetZ, 3.2, dt);

      const s = THREE.MathUtils.damp(rootRef.current.scale.x, targetScale, 3.2, dt);
      rootRef.current.scale.setScalar(s);

      // Cursor-responsive 3D object rotation
      const targetRotY = (reducedMotion ? 0.35 : elapsed * 0.16) + pointer.x * 0.55 + scrollProgress * 1.4;
      const targetRotX = (reducedMotion ? 0.18 : 0.18 + Math.sin(elapsed * 0.45) * 0.08) - pointer.y * 0.38;

      rootRef.current.rotation.y = THREE.MathUtils.damp(rootRef.current.rotation.y, targetRotY, 4.0, dt);
      rootRef.current.rotation.x = THREE.MathUtils.damp(rootRef.current.rotation.x, targetRotX, 4.0, dt);
    }

    if (!reducedMotion) {
      if (coreRef.current) {
        coreRef.current.rotation.y = -elapsed * 0.42;
        coreRef.current.rotation.z = elapsed * 0.24;
      }
      if (wireShellRef.current) {
        wireShellRef.current.rotation.y = elapsed * 0.26;
        wireShellRef.current.rotation.x = -elapsed * 0.18;
      }
      if (innerRingRef.current) {
        innerRingRef.current.rotation.z = elapsed * 0.28;
      }
      if (outerRingGroupRef.current) {
        outerRingGroupRef.current.rotation.x = 0.68 + Math.sin(elapsed * 0.4) * 0.12;
        outerRingGroupRef.current.rotation.y = -elapsed * 0.22;
      }
      if (violetRingRef.current) {
        violetRingRef.current.rotation.x = -0.82;
        violetRingRef.current.rotation.y = elapsed * 0.17;
      }
    }

    // Smooth accent color transition when interacting with Skills/Projects
    _targetColor.copy(accentModeRef.current === 'purple' ? _purpleColor : _blueColor);
    if (coreMatRef.current) {
      coreMatRef.current.emissive.lerp(_targetColor, Math.min(1, dt * 4));
    }
    if (filamentMatRef.current) {
      filamentMatRef.current.emissive.lerp(_targetColor, Math.min(1, dt * 4));
    }
  });

  return (
    <group ref={rootRef} position={[2.32, 0.08, 0.05]} scale={0.92}>
      {/* 1. Inner faceted crystalline obsidian-metallic energy core */}
      <mesh ref={coreRef} castShadow={!isSoftwareGl}>
        <icosahedronGeometry args={[0.64, 1]} />
        <meshStandardMaterial
          ref={coreMatRef}
          color="#081326"
          emissive="#00A3FF"
          emissiveIntensity={0.62}
          roughness={0.18}
          metalness={0.92}
          flatShading
        />
      </mesh>

      {/* 2. Inner geodesic wireframe lattice */}
      <mesh ref={wireShellRef}>
        <icosahedronGeometry args={[0.92, 1]} />
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* 3. Primary sculptural optical sapphire glass sphere */}
      <mesh renderOrder={4}>
        <sphereGeometry args={[1.18, 48, 48]} />
        <meshPhysicalMaterial
          color="#80caff"
          roughness={0.05}
          metalness={0.14}
          transmission={isSoftwareGl ? 0 : 0.92}
          thickness={1.45}
          ior={1.62}
          clearcoat={1.0}
          clearcoatRoughness={0.05}
          iridescence={0.75}
          iridescenceIOR={1.38}
          attenuationColor="#00A3FF"
          attenuationDistance={2.6}
          transparent
          opacity={isSoftwareGl ? 0.22 : 1}
          depthWrite={false}
          envMapIntensity={1.55}
        />
      </mesh>

      {/* 3b. Optical Fresnel specular rim highlight shell */}
      <mesh renderOrder={5} material={fresnelRimMaterial}>
        <sphereGeometry args={[1.19, 40, 40]} />
      </mesh>

      {/* 4. Equatorial precision machined titanium ring */}
      <mesh ref={innerRingRef} rotation={[Math.PI / 2, 0, 0]} castShadow={!isSoftwareGl}>
        <torusGeometry args={[1.48, 0.042, 24, 96]} />
        <meshStandardMaterial
          color="#cbd5e1"
          metalness={0.95}
          roughness={0.18}
        />
      </mesh>

      {/* 5. Four radial machined titanium mounting pins */}
      {pinAngles.map((angle, index) => (
        <mesh
          key={index}
          position={[Math.cos(angle) * 1.32, 0, Math.sin(angle) * 1.32]}
          rotation={[0, -angle, Math.PI / 2]}
        >
          <cylinderGeometry args={[0.024, 0.024, 0.36, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.24} />
        </mesh>
      ))}

      {/* 6. Outer brushed gimbal ring + electric luminous filament */}
      <group ref={outerRingGroupRef} rotation={[0.68, 0.25, 0.2]}>
        <mesh castShadow={!isSoftwareGl}>
          <torusGeometry args={[1.92, 0.032, 20, 108]} />
          <meshStandardMaterial
            color="#64748b"
            metalness={0.92}
            roughness={0.26}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[1.92, 0.011, 12, 108]} />
          <meshStandardMaterial
            ref={filamentMatRef}
            color="#00A3FF"
            emissive="#00A3FF"
            emissiveIntensity={2.0}
            roughness={0.2}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* 7. Counter-rotating anodized violet accent orbital ring */}
      <mesh ref={violetRingRef} rotation={[-0.82, 0.4, -0.35]}>
        <torusGeometry args={[2.36, 0.022, 16, 120]} />
        <meshStandardMaterial
          color="#312e81"
          emissive="#8B5CF6"
          emissiveIntensity={0.95}
          metalness={0.85}
          roughness={0.32}
        />
      </mesh>

      {/* 8. Subtle architectural volumetric light beams */}
      <LightBeams />

      {/* 9. Instanced orbiting geometric satellites */}
      <SatelliteCluster reducedMotion={reducedMotion} />
    </group>
  );
}

export default function UniverseScene({
  isSoftwareGl,
  reducedMotion,
  scrollProgressRef,
  activeSectionRef,
  pointerRef,
  accentModeRef,
  onReady,
}: UniverseSceneProps) {
  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 2]}
      shadows={!isSoftwareGl}
      frameloop={isSoftwareGl || reducedMotion ? 'demand' : 'always'}
      camera={{ position: [0, 0.32, 6.2], fov: 44, near: 0.1, far: 60 }}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.12,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
        });
      }}
    >
      <color attach="background" args={['#050608']} />
      <fogExp2 attach="fog" args={['#050608', 0.058]} />

      <StudioEnvironment isSoftwareGl={isSoftwareGl} onReady={onReady} />
      <SoftwareGlPacer isSoftwareGl={isSoftwareGl} reducedMotion={reducedMotion} />

      {/* Balanced 3-point warm/cool studio lighting rig */}
      <hemisphereLight args={['#7dd3fc', '#090b12', 0.72]} />
      <directionalLight
        position={[5.5, 7.5, 6]}
        intensity={1.65}
        color="#f8fafc"
        castShadow={!isSoftwareGl}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={24}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
      />
      <pointLight position={[-4.5, 2.5, 3.2]} intensity={14} distance={16} color="#00A3FF" />
      <pointLight position={[4.2, -2.2, -2.5]} intensity={12} distance={16} color="#8B5CF6" />

      <CenterpieceSculpture
        isSoftwareGl={isSoftwareGl}
        reducedMotion={reducedMotion}
        scrollProgressRef={scrollProgressRef}
        activeSectionRef={activeSectionRef}
        pointerRef={pointerRef}
        accentModeRef={accentModeRef}
      />

      <AmbientParticles reducedMotion={reducedMotion} />

      {!isSoftwareGl && !reducedMotion && (
        <Sparkles
          count={42}
          scale={[10, 6, 8]}
          size={1.6}
          speed={0.28}
          opacity={0.45}
          color="#00A3FF"
        />
      )}

      <HorizonFloor />
    </Canvas>
  );
}
