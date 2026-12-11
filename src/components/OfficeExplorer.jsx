import { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame, useThree, useLoader } from '@react-three/fiber';
import { Html, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from 'gsap';
import './OfficeExplorer.css';

const FLOOR_PLAN = {
  walls: [
    { position: [0, 1.5, -10], rotation: [0, 0, 0], scale: [20, 3, 0.2] },
    { position: [0, 1.5, 10], rotation: [0, 0, 0], scale: [20, 3, 0.2] },
    { position: [-10, 1.5, 0], rotation: [0, Math.PI / 2, 0], scale: [20, 3, 0.2] },
    { position: [10, 1.5, 0], rotation: [0, Math.PI / 2, 0], scale: [20, 3, 0.2] }
  ],
  interiorWalls: [
    { position: [0, 1.5, -3], rotation: [0, 0, 0], scale: [8, 3, 0.2] },
    { position: [-4, 1.5, 3], rotation: [0, Math.PI / 2, 0], scale: [6, 3, 0.2] }
  ],
  doors: [
    { position: [0, 1, -8.9], rotation: [0, 0, 0], scale: [3, 2, 0.1], id: 'entrance' },
    { position: [-8.9, 1, -3], rotation: [0, Math.PI / 2, 0], scale: [1.5, 2, 0.1], id: 'meeting' },
    { position: [8.9, 1, 3], rotation: [0, Math.PI / 2, 0], scale: [1.5, 2, 0.1], id: 'dev' }
  ],
  furniture: [
    { type: 'desk', position: [-6, 0.4, -6], rotation: [0, 0, 0], scale: [1.2, 0.8, 0.6] },
    { type: 'desk', position: [-2, 0.4, -6], rotation: [0, 0, 0], scale: [1.2, 0.8, 0.6] },
    { type: 'desk', position: [2, 0.4, -6], rotation: [0, 0, 0], scale: [1.2, 0.8, 0.6] },
    { type: 'desk', position: [6, 0.4, -6], rotation: [0, 0, 0], scale: [1.2, 0.8, 0.6] },
    { type: 'chair', position: [-6, 0.3, -7.2], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'chair', position: [-2, 0.3, -7.2], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'chair', position: [2, 0.3, -7.2], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'chair', position: [6, 0.3, -7.2], rotation: [0, 0, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'meetingTable', position: [-6, 0.4, 3], rotation: [0, 0, 0], scale: [2, 0.8, 1.5] },
    { type: 'chair', position: [-7.5, 0.3, 3], rotation: [0, Math.PI, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'chair', position: [-4.5, 0.3, 3], rotation: [0, Math.PI, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'chair', position: [-6, 0.3, 4.5], rotation: [0, Math.PI / 2, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'chair', position: [-6, 0.3, 1.5], rotation: [0, -Math.PI / 2, 0], scale: [0.5, 0.5, 0.5] },
    { type: 'sofa', position: [6, 0.4, 3], rotation: [0, 0, 0], scale: [2, 0.6, 0.8] },
    { type: 'coffeeTable', position: [6, 0.2, 4.5], rotation: [0, 0, 0], scale: [0.8, 0.3, 0.8] },
    { type: 'plant', position: [-9, 0, -9], rotation: [0, 0, 0], scale: [0.8, 1.5, 0.8] },
    { type: 'plant', position: [9, 0, -9], rotation: [0, 0, 0], scale: [0.8, 1.5, 0.8] },
    { type: 'plant', position: [-9, 0, 9], rotation: [0, 0, 0], scale: [0.8, 1.5, 0.8] },
    { type: 'plant', position: [9, 0, 9], rotation: [0, 0, 0], scale: [0.8, 1.5, 0.8] }
  ],
  lights: [
    { position: [-5, 2.9, -5], color: 0xfff5e6, intensity: 1.5 },
    { position: [5, 2.9, -5], color: 0xfff5e6, intensity: 1.5 },
    { position: [-5, 2.9, 5], color: 0xfff5e6, intensity: 1.5 },
    { position: [5, 2.9, 5], color: 0xfff5e6, intensity: 1.5 },
    { position: [0, 2.9, 0], color: 0xfff5e6, intensity: 2 }
  ]
};

function OfficeScene({ mode, onModeChange, cameraPosition, onCameraPositionChange }) {
  const { scene } = useThree();
  const [hoveredDoor, setHoveredDoor] = useState(null);

  useEffect(() => {
    scene.fog = new THREE.Fog(0xF7F5EF, 15, 40);
  }, [scene]);

  useFrame(() => {});

  return (
    <>
      <ambientLight intensity={0.4} />
      <hemisphereLight groundColor="#F7F5EF" skyColor="#ffffff" intensity={0.6} />
      <directionalLight
        position={[10, 20, 10]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
        shadow-bias={-0.001}
      />

      {FLOOR_PLAN.lights.map((light, i) => (
        <pointLight
          key={i}
          position={light.position}
          color={light.color}
          intensity={light.intensity}
          distance={15}
          decay={2}
        />
      ))}

      <Floor />

      {FLOOR_PLAN.walls.map((wall, i) => (
        <Wall key={`wall-${i}`} {...wall} />
      ))}

      {FLOOR_PLAN.interiorWalls.map((wall, i) => (
        <Wall key={`int-wall-${i}`} {...wall} />
      ))}

      {FLOOR_PLAN.doors.map((door) => (
        <Door
          key={door.id}
          {...door}
          onHover={setHoveredDoor}
          hovered={hoveredDoor === door.id}
        />
      ))}

      {FLOOR_PLAN.furniture.map((item, i) => (
        <Furniture key={i} {...item} />
      ))}

      <Html
        transform
        fullscreen
        distanceFactor={10}
        zIndexRange={[100, 1000]}
        occlude
      >
        {hoveredDoor && (
          <div className="door-label" style={{ '--door-color': '#111111' }}>
            Click to enter {hoveredDoor === 'entrance' ? 'the office' : hoveredDoor === 'meeting' ? 'meeting room' : 'development area'}
          </div>
        )}
      </Html>

      <ModeToggle mode={mode} onChange={onModeChange} />
      <NavigationControls
        cameraPosition={cameraPosition}
        onCameraPositionChange={onCameraPositionChange}
      />
    </>
  );
}

function Floor() {
  return (
    <mesh
      position={[0, 0, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[20, 20, 50, 50]} />
      <meshStandardMaterial
        color="#EDEAE3"
        roughness={0.8}
        metalness={0.1}
        side={2}
      />
    </mesh>
  );
}

function Wall({ position, rotation, scale }) {
  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color="#F7F5EF"
        roughness={0.7}
        metalness={0.05}
      />
    </mesh>
  );
}

function Door({ position, rotation, scale, id, onHover, hovered }) {
  const meshRef = useRef();

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      scale={scale}
      onPointerOver={() => onHover(id)}
      onPointerOut={() => onHover(null)}
      onClick={() => {
        if (id === 'entrance') {
          window.dispatchEvent(new CustomEvent('office-mode-change', { detail: 'interior' }));
        }
      }}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={hovered ? "#4a90d9" : "#8B7355"}
        roughness={0.4}
        metalness={0.2}
        emissive={hovered ? "#4a90d9" : "#000000"}
        emissiveIntensity={hovered ? 0.3 : 0}
      />
    </mesh>
  );
}

function Furniture({ type, position, rotation, scale }) {
  const colors = {
    desk: "#8B7355",
    chair: "#5D4E37",
    meetingTable: "#6B5B4A",
    sofa: "#4A3D33",
    coffeeTable: "#5D4E37",
    plant: "#2D5A27"
  };

  const geometries = {
    desk: <boxGeometry args={[1, 1, 1]} />,
    chair: <boxGeometry args={[1, 1, 1]} />,
    meetingTable: <boxGeometry args={[1, 1, 1]} />,
    sofa: <boxGeometry args={[1, 1, 1]} />,
    coffeeTable: <cylinderGeometry args={[1, 1, 1, 8]} />,
    plant: <coneGeometry args={[1, 1.5, 8]} />
  };

  return (
    <mesh
      position={position}
      rotation={rotation}
      scale={scale}
      castShadow
      receiveShadow
    >
      {geometries[type]}
      <meshStandardMaterial
        color={colors[type]}
        roughness={0.6}
        metalness={0.1}
      />
    </mesh>
  );
}

function ModeToggle({ mode, onChange }) {
  return (
    <Html
      transform
      fullscreen
      distanceFactor={10}
      zIndexRange={[100, 1000]}
    >
      <div className="mode-toggle" style={{ top: '20px', right: '20px' }}>
        <button
          className={`mode-btn ${mode === 'exterior' ? 'active' : ''}`}
          onClick={() => onChange('exterior')}
          aria-pressed={mode === 'exterior'}
        >
          Exterior View
        </button>
        <button
          className={`mode-btn ${mode === 'interior' ? 'active' : ''}`}
          onClick={() => onChange('interior')}
          aria-pressed={mode === 'interior'}
        >
          Interior View
        </button>
      </div>
    </Html>
  );
}

function NavigationControls({ cameraPosition, onCameraPositionChange }) {
  const positions = [
    { name: 'Reception', position: [0, 4, -12], target: [0, 1.5, -5] },
    { name: 'Open Office', position: [0, 4, -6], target: [0, 1.5, -5] },
    { name: 'Meeting Room', position: [-8, 4, 3], target: [-6, 1.5, 3] },
    { name: 'Dev Area', position: [8, 4, 3], target: [6, 1.5, 3] },
    { name: 'Lounge', position: [8, 4, 6], target: [6, 1.5, 5] },
    { name: 'Overview', position: [0, 15, 0], target: [0, 0, 0] }
  ];

  return (
    <Html
      transform
      fullscreen
      distanceFactor={10}
      zIndexRange={[100, 1000]}
    >
      <div className="nav-controls" style={{ bottom: '20px', left: '50%', transform: 'translateX(-50%)' }}>
        {positions.map((pos, i) => (
          <button
            key={i}
            className="nav-btn"
            onClick={() => {
              onCameraPositionChange(pos.position, pos.target);
            }}
            aria-label={`Navigate to ${pos.name}`}
          >
            {pos.name}
          </button>
        ))}
      </div>
    </Html>
  );
}

export default function OfficeExplorer() {
  const [mode, setMode] = useState('exterior');
  const [cameraPosition, setCameraPosition] = useState([0, 15, 20]);
  const [cameraTarget, setCameraTarget] = useState([0, 0, 0]);
  const canvasRef = useRef();

  useEffect(() => {
    const handleModeChange = (e) => {
      setMode(e.detail);
      if (e.detail === 'interior') {
        setCameraPosition([0, 4, -12]);
        setCameraTarget([0, 1.5, -5]);
      } else {
        setCameraPosition([0, 15, 20]);
        setCameraTarget([0, 0, 0]);
      }
    };

    window.addEventListener('office-mode-change', handleModeChange);
    return () => window.removeEventListener('office-mode-change', handleModeChange);
  }, []);

  const handleCameraChange = (position, target) => {
    gsap.to(cameraPosition, {
      x: position[0], y: position[1], z: position[2],
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => setCameraPosition([...cameraPosition])
    });
    gsap.to(cameraTarget, {
      x: target[0], y: target[1], z: target[2],
      duration: 2,
      ease: 'power2.inOut',
      onUpdate: () => setCameraTarget([...cameraTarget])
    });
  };

  const hasWebGL = useMemo(() => {
    try {
      const canvas = document.createElement('canvas');
      return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch {
      return false;
    }
  }, []);

  if (!hasWebGL) {
    return (
      <div className="office-fallback" role="img" aria-label="3D office exploration not available">
        <div className="fallback-content">
          <svg viewBox="0 0 120 120" className="fallback-building" aria-hidden="true">
            <rect x="20" y="40" width="80" height="70" rx="4" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.3"/>
            <rect x="30" y="60" width="15" height="30" rx="2" fill="currentColor" opacity="0.2"/>
            <rect x="75" y="60" width="15" height="30" rx="2" fill="currentColor" opacity="0.2"/>
            <rect x="50" y="50" width="20" height="15" rx="2" fill="currentColor" opacity="0.15"/>
            <line x1="40" y1="80" x2="80" y2="80" stroke="currentColor" strokeWidth="1.5" opacity="0.2"/>
            <line x1="40" y1="95" x2="80" y2="95" stroke="currentColor" strokeWidth="1.5" opacity="0.2"/>
          </svg>
          <p className="fallback-text">Interactive 3D Office</p>
          <p className="fallback-subtext">Explore our workspace in 3D</p>
        </div>
      </div>
    );
  }

  return (
    <section id="office" className="office section" aria-labelledby="office-title">
      <div className="container">
        <header className="section-header reveal">
          <span className="section-label">Our Space</span>
          <h2 id="office-title" className="section-title">Office Exploration</h2>
          <p className="section-description">
            Take a virtual tour of our Nairobi headquarters. Navigate between exterior and interior views, explore workspaces, meeting rooms, and collaboration areas.
          </p>
        </header>

        <div className="office-canvas-wrapper reveal">
          <Canvas
            ref={canvasRef}
            camera={{
              position: cameraPosition,
              fov: 50,
              near: 0.1,
              far: 100
            }}
            gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance' }}
            style={{ width: '100%', height: '100%', display: 'block' }}
            onCreated={({ gl }) => {
              gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
              gl.shadowMap.enabled = true;
              gl.shadowMap.type = THREE.PCFSoftShadowMap;
            }}
          >
            <color attach="background" args={['#F7F5EF']} />
            <PerspectiveCamera
              makeDefault
              position={cameraPosition}
              fov={50}
            >
              <OrbitControls
                target={cameraTarget}
                enablePan={true}
                enableZoom={true}
                enableRotate={true}
                minDistance={5}
                maxDistance={40}
                minPolarAngle={0}
                maxPolarAngle={Math.PI / 2 - 0.05}
                dampingFactor={0.05}
              />
            </PerspectiveCamera>
            <OfficeScene
              mode={mode}
              onModeChange={setMode}
              cameraPosition={cameraPosition}
              onCameraPositionChange={handleCameraChange}
            />
          </Canvas>
        </div>

        <div className="office-legend reveal">
          <h4>Navigation</h4>
          <ul>
            <li><kbd>Mouse Drag</kbd> Rotate view</li>
            <li><kbd>Scroll</kbd> Zoom in/out</li>
            <li><kbd>Shift + Drag</kbd> Pan view</li>
            <li><kbd>Click Doors</kbd> Enter interior</li>
            <li><kbd>Buttons Below</kbd> Quick navigate</li>
          </ul>
        </div>
      </div>
    </section>
  );
}