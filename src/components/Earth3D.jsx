import { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { TextureLoader, SphereGeometry, MeshStandardMaterial, Mesh, Vector3, Raycaster, CanvasTexture } from 'three';
import { Html, OrbitControls } from '@react-three/drei';
import './Earth3D.css';

const EARTH_RADIUS = 3;

function createProceduralTexture(width, height, drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  drawFn(ctx, width, height);
  const texture = new CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createEarthTextures() {
  const size = 1024;

  const dayTexture = createProceduralTexture(size, size / 2, (ctx, w, h) => {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    gradient.addColorStop(0, '#1B4F72');
    gradient.addColorStop(0.3, '#2D6B8E');
    gradient.addColorStop(0.5, '#3A8FB8');
    gradient.addColorStop(0.6, '#2E8B57');
    gradient.addColorStop(0.7, '#3CB371');
    gradient.addColorStop(0.85, '#F4E4BC');
    gradient.addColorStop(1, '#FFF8DC');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = 'rgba(46, 139, 87, 0.4)';
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const radius = Math.random() * 80 + 20;
      ctx.beginPath();
      ctx.ellipse(x, y, radius, radius * 0.6, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = 'rgba(244, 228, 188, 0.3)';
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h * 0.3;
      const radius = Math.random() * 60 + 10;
      ctx.beginPath();
      ctx.ellipse(x, y, radius, radius * 0.5, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const nightTexture = createProceduralTexture(size, size / 2, (ctx, w, h) => {
    ctx.fillStyle = '#0B1D2E';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#FFD700';
    for (let i = 0; i < 200; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const brightness = Math.random();
      ctx.globalAlpha = brightness * 0.8 + 0.2;
      ctx.beginPath();
      ctx.arc(x, y, Math.random() * 1.5 + 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const cityLights = [
      { x: 0.15, y: 0.45 }, { x: 0.35, y: 0.35 }, { x: 0.65, y: 0.4 },
      { x: 0.8, y: 0.3 }, { x: 0.25, y: 0.6 }, { x: 0.55, y: 0.55 },
      { x: 0.75, y: 0.65 }, { x: 0.1, y: 0.75 }, { x: 0.45, y: 0.8 }
    ];

    ctx.fillStyle = '#FFE4B5';
    cityLights.forEach(light => {
      const x = light.x * w;
      const y = light.y * h;
      const spread = 15 + Math.random() * 20;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, spread);
      gradient.addColorStop(0, 'rgba(255, 228, 181, 0.9)');
      gradient.addColorStop(1, 'rgba(255, 228, 181, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, spread, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  const specularTexture = createProceduralTexture(size, size / 2, (ctx, w, h) => {
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 30; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h * 0.7;
      const radius = Math.random() * 100 + 30;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.ellipse(x, y, radius, radius * 0.4, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  });

  const cloudsTexture = createProceduralTexture(size, size / 2, (ctx, w, h) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 80; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const radius = Math.random() * 80 + 30;
      const opacity = Math.random() * 0.15 + 0.05;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.ellipse(x, y, radius, radius * 0.5, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const normalTexture = createProceduralTexture(size, size / 2, (ctx, w, h) => {
    ctx.fillStyle = '#8080FF';
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 20; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const radius = Math.random() * 60 + 20;
      ctx.fillStyle = '#A0A0FF';
      ctx.beginPath();
      ctx.ellipse(x, y, radius, radius * 0.6, Math.random() * Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  return { dayTexture, nightTexture, specularTexture, cloudsTexture, normalTexture };
}

let cachedTextures = null;

function EarthSphere({ rotationSpeed = 0.0005, mouseInfluence = 0.3 }) {
  const groupRef = useRef();
  const earthRef = useRef();
  const cloudsRef = useRef();
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const { camera } = useThree();
  const raycaster = useMemo(() => new Raycaster(), []);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const textures = useMemo(() => {
    if (!cachedTextures) {
      cachedTextures = createEarthTextures();
    }
    return cachedTextures;
  }, []);

  const { dayTexture, nightTexture, specularTexture, cloudsTexture, normalTexture } = textures;

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += rotationSpeed * delta * 60;
    }

    const targetX = mouse.x * mouseInfluence;
    const targetY = mouse.y * mouseInfluence;

    if (groupRef.current) {
      groupRef.current.rotation.x += (targetY - groupRef.current.rotation.x) * 0.02;
      groupRef.current.rotation.z += (-targetX - groupRef.current.rotation.z) * 0.02;
    }

    if (earthRef.current && camera) {
      raycaster.setFromCamera(new Vector3(mouse.x * 2 - 1, -(mouse.y * 2 - 1), 0), camera);
      const intersects = raycaster.intersectObject(earthRef.current);
      setIsIntersecting(intersects.length > 0);
    }

    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += rotationSpeed * delta * 60 * 1.02;
    }
  });

  const handleMouseMove = (e) => {
    const rect = e.target.getBoundingClientRect();
    setMouse({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height
    });
  };

  const handleTouchMove = (e) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      const rect = e.target.getBoundingClientRect();
      setMouse({
        x: (touch.clientX - rect.left) / rect.width,
        y: (touch.clientY - rect.top) / rect.height
      });
    }
  };

  return (
    <group ref={groupRef} onPointerMove={handleMouseMove} onTouchMove={handleTouchMove}>
      <mesh
        ref={earthRef}
        geometry={new SphereGeometry(EARTH_RADIUS, 128, 128)}
        material={
          new MeshStandardMaterial({
            map: dayTexture,
            normalMap: normalTexture,
            normalScale: new Vector3(0.5, 0.5),
            roughnessMap: specularTexture,
            roughness: 0.7,
            metalness: 0.1,
            aoMap: specularTexture,
            aoMapIntensity: 0.3
          })
        }
        receiveShadow
        castShadow
      />

      <mesh
        ref={cloudsRef}
        geometry={new SphereGeometry(EARTH_RADIUS * 1.015, 64, 64)}
        material={
          new MeshStandardMaterial({
            map: cloudsTexture,
            transparent: true,
            opacity: 0.35,
            depthWrite: false,
            side: 2,
            blending: 1
          })
        }
      />

      <Atmosphere />
      <ConnectionPoints />
      <GlowLayer />
    </group>
  );
}

function Atmosphere() {
  const { camera } = useThree();
  const [material] = useState(() => {
    const mat = new MeshStandardMaterial({
      transparent: true,
      opacity: 0.08,
      side: 2,
      depthWrite: false,
      blending: 1,
      color: 0x4a90d9
    });
    return mat;
  });

  useFrame(() => {
    if (camera && material) {
      const viewDir = new Vector3();
      camera.getWorldDirection(viewDir);
      material.opacity = 0.05 + 0.08 * Math.max(0, -viewDir.z);
    }
  });

  return (
    <mesh
      geometry={new SphereGeometry(EARTH_RADIUS * 1.12, 64, 64)}
      material={material}
    />
  );
}

function ConnectionPoints() {
  const points = useMemo(() => [
    { lat: -1.2921, lng: 36.8219, name: 'Nairobi', type: 'hq' },
    { lat: 51.5074, lng: -0.1278, name: 'London', type: 'office' },
    { lat: 40.7128, lng: -74.0060, name: 'New York', type: 'office' },
    { lat: 25.2048, lng: 55.2708, name: 'Dubai', type: 'office' },
    { lat: -33.8688, lng: 151.2093, name: 'Sydney', type: 'partner' },
    { lat: 35.6762, lng: 139.6503, name: 'Tokyo', type: 'partner' },
    { lat: 1.3521, lng: 103.8198, name: 'Singapore', type: 'partner' },
    { lat: -6.2088, lng: 106.8456, name: 'Jakarta', type: 'partner' },
    { lat: 6.5244, lng: 3.3792, name: 'Lagos', type: 'partner' },
    { lat: -22.9068, lng: -43.1729, name: 'Rio de Janeiro', type: 'partner' }
  ], []);

  const [pulsePhase, setPulsePhase] = useState(0);

  useFrame((_, delta) => {
    setPulsePhase((prev) => (prev + delta * 2) % (Math.PI * 2));
  });

  return (
    <group>
      {points.map((point, i) => (
        <ConnectionPoint
          key={point.name}
          point={point}
          index={i}
          pulsePhase={pulsePhase}
        />
      ))}
    </group>
  );
}

function ConnectionPoint({ point, index, pulsePhase }) {
  const meshRef = useRef();
  const [isHovered, setIsHovered] = useState(false);

  const latRad = (point.lat * Math.PI) / 180;
  const lngRad = (point.lng * Math.PI) / 180;
  const radius = EARTH_RADIUS * 1.05;

  const x = radius * Math.cos(latRad) * Math.cos(lngRad);
  const y = radius * Math.sin(latRad);
  const z = radius * Math.cos(latRad) * Math.sin(lngRad);

  const pulse = Math.sin(pulsePhase + index * 0.5) * 0.3 + 0.7;
  const scale = isHovered ? 1.5 : pulse;
  const colors = {
    hq: 0x00d4aa,
    office: 0x4a90d9,
    partner: 0xffb800
  };

  return (
    <mesh
      ref={meshRef}
      position={[x, y, z]}
      scale={scale}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      <Html
        transform
        fullscreen
        distanceFactor={10}
        zIndexRange={[100, 1000]}
        occlude
      >
        <div
          className={`connection-point ${point.type}`}
          style={{
            '--point-color': `#${colors[point.type].toString(16).padStart(6, '0')}`,
            '--pulse-opacity': isHovered ? 1 : 0.6
          }}
          role="button"
          tabIndex={0}
          aria-label={point.name}
        >
          <span className="point-pulse" />
          <span className="point-core" />
          <span className="point-label">{point.name}</span>
        </div>
      </Html>
    </mesh>
  );
}

function GlowLayer() {
  const [material] = useState(() =>
    new MeshStandardMaterial({
      transparent: true,
      opacity: 0.03,
      side: 2,
      depthWrite: false,
      blending: 1,
      color: 0xffffff
    })
  );

  return (
    <mesh
      geometry={new SphereGeometry(EARTH_RADIUS * 1.25, 32, 32)}
      material={material}
    />
  );
}

export default function Earth3D({ fallback = null, className = '' }) {
  const [hasWebGL, setHasWebGL] = useState(true);
  const [error, setError] = useState(null);
  const canvasRef = useRef();

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) {
      setHasWebGL(false);
    }
  }, []);

  if (!hasWebGL || error) {
    return (
      <div className={`earth-fallback ${className}`} role="img" aria-label="3D Earth visualization not available">
        {fallback || (
          <div className="fallback-content">
            <svg viewBox="0 0 120 120" className="fallback-globe" aria-hidden="true">
              <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
              <path d="M60 4a56 56 0 0 1 0 112M60 4a56 56 0 0 0 0 112M20 60a40 40 0 0 1 80 0M20 60a40 40 0 0 0 80 0" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.5"/>
              <ellipse cx="60" cy="60" rx="50" ry="15" fill="currentColor" opacity="0.15"/>
            </svg>
            <p className="fallback-text">Interactive 3D Earth</p>
            <p className="fallback-subtext">Requires WebGL support</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`earth-canvas-wrapper ${className}`}>
      <Canvas
        ref={canvasRef}
        camera={{ position: [0, 0, 9], fov: 35 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }}
        style={{ width: '100%', height: '100%', display: 'block' }}
        onCreated={({ gl }) => {
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }}
      >
        <color attach="background" args={['#F7F5EF']} />
        <fog attach="fog" args={['#F7F5EF', 5, 25]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 3, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-3, -2, -4]} intensity={0.4} />
        <pointLight position={[0, 8, 8]} intensity={0.3} color="#4a90d9" />
        <EarthSphere rotationSpeed={0.0004} mouseInfluence={0.25} />
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          enableRotate={false}
          autoRotate={false}
          target={[0, 0.1, 0]}
        />
      </Canvas>
    </div>
  );
}