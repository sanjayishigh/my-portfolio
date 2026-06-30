import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  MeshTransmissionMaterial,
  Environment,
  Float,
  RoundedBox,
  Text,
} from "@react-three/drei";
import * as THREE from "three";

/** Floating code symbol made of refractive glass */
function GlassSymbol({
  char,
  position,
  rotation = [0, 0, 0],
  scale = 1,
  color = "#5eead4",
  speed = 1,
}: {
  char: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  color?: string;
  speed?: number;
}) {
  return (
    <Float speed={1.2 * speed} rotationIntensity={0.5} floatIntensity={0.6}>
      <group position={position} rotation={rotation} scale={scale}>
        <Text
          fontSize={1}
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/jetbrainsmono/v18/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8yKxjPVmUsaaDhw.woff"
        >
          {char}
          <MeshTransmissionMaterial
            samples={4}
            resolution={128}
            transmission={1}
            thickness={0.35}
            roughness={0.08}
            ior={1.45}
            chromaticAberration={0.04}
            anisotropy={0.25}
            distortion={0.1}
            attenuationDistance={2}
            attenuationColor={color}
            color="#ffffff"
          />
        </Text>
      </group>
    </Float>
  );
}

function CodeScene({ mouse }: { mouse: { x: number; y: number } }) {
  const group = useRef<THREE.Group>(null);
  const screenMat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((_, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * 0.1;
    const targetX = mouse.y * 0.22;
    const targetY = group.current.rotation.y + mouse.x * 0.002;
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04;

    if (screenMat.current) {
      const t = performance.now() * 0.001;
      screenMat.current.emissiveIntensity = 0.45 + Math.sin(t * 1.6) * 0.12;
    }
  });

  return (
    <group ref={group}>
      {/* Central glass code window */}
      <Float speed={1} rotationIntensity={0.15} floatIntensity={0.4}>
        <group rotation={[0, -0.2, 0]}>
          {/* Window frame */}
          <RoundedBox args={[2.6, 1.7, 0.12]} radius={0.08} smoothness={4}>
            <MeshTransmissionMaterial
              samples={6}
              resolution={256}
              transmission={1}
              thickness={0.4}
              roughness={0.08}
              ior={1.45}
              chromaticAberration={0.03}
              anisotropy={0.2}
              distortion={0.05}
              attenuationDistance={3}
              attenuationColor="#e8fffa"
              color="#ffffff"
            />
          </RoundedBox>

          {/* Glowing screen */}
          <mesh position={[0, 0, 0.07]}>
            <planeGeometry args={[2.35, 1.45]} />
            <meshStandardMaterial
              ref={screenMat}
              color="#0a1520"
              emissive="#5eead4"
              emissiveIntensity={0.45}
              roughness={0.5}
              metalness={0.05}
            />
          </mesh>

          {/* Traffic-light dots */}
          <mesh position={[-1.1, 0.65, 0.08]}>
            <circleGeometry args={[0.045, 24]} />
            <meshBasicMaterial color="#ff6b6b" />
          </mesh>
          <mesh position={[-0.98, 0.65, 0.08]}>
            <circleGeometry args={[0.045, 24]} />
            <meshBasicMaterial color="#ffd166" />
          </mesh>
          <mesh position={[-0.86, 0.65, 0.08]}>
            <circleGeometry args={[0.045, 24]} />
            <meshBasicMaterial color="#5eead4" />
          </mesh>

          {/* Code lines on screen */}
          <Text
            position={[-1.05, 0.35, 0.08]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            color="#a78bfa"
          >
            const dev = {"{"}
          </Text>
          <Text
            position={[-0.9, 0.18, 0.08]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            color="#5eead4"
          >
            name: "Sanjay",
          </Text>
          <Text
            position={[-0.9, 0.02, 0.08]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            color="#5eead4"
          >
            stack: ["ML", "Web"],
          </Text>
          <Text
            position={[-0.9, -0.14, 0.08]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            color="#fbbf77"
          >
            ship: () =&gt; build(),
          </Text>
          <Text
            position={[-1.05, -0.3, 0.08]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            color="#a78bfa"
          >
            {"}"};
          </Text>
          <Text
            position={[-1.05, -0.5, 0.08]}
            fontSize={0.11}
            anchorX="left"
            anchorY="middle"
            color="#94a3b8"
          >
            {"> "}_
          </Text>
        </group>
      </Float>

      {/* Orbiting glass code symbols */}
      <GlassSymbol char="{ }" position={[-2.2, 1.1, 0.6]} scale={0.55} color="#a78bfa" speed={0.9} />
      <GlassSymbol char="</>" position={[2.1, 0.9, 0.4]} scale={0.5} color="#5eead4" speed={1.1} />
      <GlassSymbol char=";" position={[2.3, -0.9, 0.8]} scale={0.7} color="#fbbf77" speed={1.2} />
      <GlassSymbol char="( )" position={[-2.0, -1.0, 0.5]} scale={0.55} color="#5eead4" speed={1} />
      <GlassSymbol char="=>" position={[0.2, 1.7, -0.4]} scale={0.5} color="#a78bfa" speed={0.8} />
    </group>
  );
}

export function Hero3D() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(max-width: 640px)").matches) setEnabled(false);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: -(((e.clientY - r.top) / r.height) * 2 - 1),
    });
  };

  if (!enabled) {
    return (
      <div className="relative h-full w-full">
        <div
          className="absolute inset-0 m-auto h-48 w-48 rounded-full"
          style={{
            background:
              "radial-gradient(circle, #5eead4 0%, #a78bfa 60%, transparent 100%)",
            filter: "blur(20px)",
            opacity: 0.7,
          }}
        />
      </div>
    );
  }

  return (
    <div className="relative h-full w-full" onMouseMove={onMove}>
      <Canvas
        camera={{ position: [0, 0.4, 4.2], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 5, 3]} intensity={1.4} color="#ffffff" />
        <directionalLight position={[-3, 2, -2]} intensity={0.7} color="#a78bfa" />
        <pointLight position={[0, 1.5, 1]} intensity={1} color="#5eead4" />
        <Suspense fallback={null}>
          <Environment preset="city" background={false} />
          <CodeScene mouse={mouse} />
        </Suspense>
      </Canvas>
    </div>
  );
}
