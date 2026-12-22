import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const VIOLET = "#655CFF";
const CYAN = "#00D4FF";
const ORBITS = [0, Math.PI / 3, -Math.PI / 3];

type Painter = (context: CanvasRenderingContext2D, width: number, height: number) => void;

function useCanvasTexture(paint: Painter, width: number, height: number) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (context) paint(context, width, height);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }, [paint, width, height]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

function useRoundedBox(width: number, height: number, depth: number, radius: number) {
  const geometry = useMemo(() => new RoundedBoxGeometry(width, height, depth, 4, radius), [width, height, depth, radius]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return geometry;
}

const paintTsFace: Painter = (context, width, height) => {
  const gradient = context.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, "#3178C6");
  gradient.addColorStop(1, "#5B4FF0");
  context.fillStyle = gradient;
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#ffffff";
  context.font = "700 118px 'Space Grotesk Variable', Arial, sans-serif";
  context.textAlign = "right";
  context.fillText("TS", width - 26, height - 30);
};

/** A simple abstract mobile interface for the floating phone. */
const paintPhoneScreen: Painter = (context, width, height) => {
  const box = (x: number, y: number, w: number, h: number, r: number, fill: string | CanvasGradient) => {
    context.fillStyle = fill;
    context.beginPath();
    if (context.roundRect) context.roundRect(x, y, w, h, r);
    else context.rect(x, y, w, h);
    context.fill();
  };
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#161d3a");
  background.addColorStop(1, "#0a0e1d");
  box(0, 0, width, height, 0, background);
  box(88, 14, 80, 18, 9, "#04060d");
  box(22, 58, 112, 14, 7, "#ffffff");
  box(22, 82, 72, 9, 4, "rgba(255,255,255,0.35)");
  const card = context.createLinearGradient(22, 112, 234, 244);
  card.addColorStop(0, VIOLET);
  card.addColorStop(1, CYAN);
  box(22, 112, 212, 132, 22, card);
  box(40, 196, 96, 10, 5, "rgba(255,255,255,0.95)");
  box(40, 216, 64, 8, 4, "rgba(255,255,255,0.6)");
  for (let row = 0; row < 3; row += 1) {
    const y = 262 + row * 64;
    box(22, y, 212, 52, 16, "rgba(255,255,255,0.07)");
    box(34, y + 10, 32, 32, 10, row === 1 ? CYAN : VIOLET);
    box(78, y + 14, 98, 9, 4, "rgba(255,255,255,0.82)");
    box(78, y + 31, 128, 8, 4, "rgba(255,255,255,0.3)");
  }
  box(22, 462, 212, 34, 17, "rgba(255,255,255,0.08)");
  [54, 102, 154, 202].forEach((x, index) => box(x - 5, 474, 10, 10, 5, index === 0 ? CYAN : "rgba(255,255,255,0.4)"));
};

const paintDot: Painter = (context, size) => {
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.45, "rgba(255,255,255,0.8)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
};

interface FloatingProps {
  children: ReactNode;
  position: [number, number, number];
  started: boolean;
  delay?: number;
  scale?: number;
  /** Continuous rotation speed, or a gentle side-to-side sway when `sway` is set */
  spin?: number;
  sway?: number;
}

/** Bobs in place and scales in after the preloader lifts. */
function Floating({ children, position, started, delay = 0, scale = 1, spin = 0.3, sway }: FloatingProps) {
  const group = useRef<THREE.Group>(null);
  const waited = useRef(0);
  const entrance = useRef(0);

  useFrame(({ clock }, delta) => {
    const node = group.current;
    if (!node) return;
    if (started) waited.current += delta;
    entrance.current = THREE.MathUtils.damp(entrance.current, waited.current > delay ? 1 : 0, 3.2, delta);
    const time = clock.elapsedTime;
    node.position.set(position[0], position[1] + Math.sin(time * 0.9 + delay * 7) * 0.18, position[2]);
    node.rotation.y = sway ? Math.sin(time * 0.45 + delay * 4) * sway : node.rotation.y + delta * spin;
    node.rotation.x = Math.sin(time * 0.5 + delay * 3) * 0.16;
    node.scale.setScalar(scale * entrance.current);
  });

  return (
    <group ref={group} scale={0}>
      {children}
    </group>
  );
}

function ReactAtom() {
  const electrons = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    electrons.current?.children.forEach((electron, index) => {
      const angle = clock.elapsedTime * 1.5 + (index * Math.PI * 2) / 3;
      const x = Math.cos(angle) * 1.6;
      const y = Math.sin(angle) * 0.6;
      const tilt = ORBITS[index];
      electron.position.set(x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt), 0);
    });
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.8} roughness={0.3} />
      </mesh>
      {ORBITS.map((tilt) => (
        <group key={tilt} rotation={[0, 0, tilt]}>
          <mesh scale={[1, 0.375, 1]}>
            <torusGeometry args={[1.6, 0.032, 16, 128]} />
            <meshStandardMaterial color={CYAN} emissive={CYAN} emissiveIntensity={0.55} metalness={0.3} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <group ref={electrons}>
        {ORBITS.map((tilt) => (
          <mesh key={tilt}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial color="#ffffff" emissive={VIOLET} emissiveIntensity={1.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function TsCube() {
  const face = useCanvasTexture(paintTsFace, 256, 256);
  const geometry = useRoundedBox(1.1, 1.1, 1.1, 0.13);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial map={face} emissive="#ffffff" emissiveMap={face} emissiveIntensity={0.3} roughness={0.35} metalness={0.1} />
    </mesh>
  );
}

function Phone() {
  const screen = useCanvasTexture(paintPhoneScreen, 256, 512);
  const body = useRoundedBox(1, 1.96, 0.14, 0.07);
  return (
    <group rotation={[0, -0.25, 0.14]}>
      <mesh geometry={body}>
        <meshStandardMaterial color="#232b4d" metalness={0.65} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0, 0.072]}>
        <planeGeometry args={[0.9, 1.8]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
    </group>
  );
}

function WireShape() {
  return (
    <group>
      <mesh>
        <icosahedronGeometry args={[0.85, 1]} />
        <meshBasicMaterial color={VIOLET} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.32, 0]} />
        <meshStandardMaterial color={VIOLET} emissive={VIOLET} emissiveIntensity={0.5} metalness={0.4} roughness={0.25} flatShading />
      </mesh>
    </group>
  );
}

function Knot() {
  return (
    <mesh>
      <torusKnotGeometry args={[0.36, 0.11, 128, 16]} />
      <meshStandardMaterial color="#8F89FF" emissive={VIOLET} emissiveIntensity={0.2} metalness={0.45} roughness={0.2} />
    </mesh>
  );
}

function Particles({ count = 380 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);
  const sprite = useCanvasTexture(paintDot, 64, 64);
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [new THREE.Color(VIOLET), new THREE.Color(CYAN)];
    for (let i = 0; i < count; i += 1) {
      positions.set([(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 8 - 2], i * 3);
      const color = palette[i % 2];
      colors.set([color.r, color.g, color.b], i * 3);
    }
    const result = new THREE.BufferGeometry();
    result.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    result.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return result;
  }, [count]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame(({ clock }) => {
    if (points.current) points.current.rotation.y = Math.sin(clock.elapsedTime * 0.06) * 0.3;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial map={sprite} size={0.075} vertexColors transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function Scene({ started }: { started: boolean }) {
  const rig = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const width = useThree((state) => state.viewport.width);
  const height = useThree((state) => state.viewport.height);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((_, delta) => {
    const node = rig.current;
    if (!node) return;
    node.rotation.y = THREE.MathUtils.damp(node.rotation.y, pointer.current.x * 0.12, 2.5, delta);
    node.rotation.x = THREE.MathUtils.damp(node.rotation.x, pointer.current.y * 0.07, 2.5, delta);
  });

  // Positions are fractions of the visible area so objects stay around the copy.
  const compact = width < 11.5;
  const size = compact ? 0.74 : 0.9;

  return (
    <>
      <group ref={rig}>
        <Floating position={[width * 0.31, height * 0.21, 0]} started={started} delay={0.6} scale={size} sway={0.5}>
          <ReactAtom />
        </Floating>
        <Floating position={[width * 0.435, -height * 0.02, 0.3]} started={started} delay={0.8} scale={size * 0.82} spin={0.45}>
          <TsCube />
        </Floating>
        <Floating position={[width * 0.13, -height * 0.27, 0]} started={started} delay={1} scale={size * 1.08} sway={0.55}>
          <Phone />
        </Floating>
        <Floating position={[-width * 0.06, height * 0.36, -2.5]} started={started} delay={1.2} scale={size * 0.85} spin={0.2}>
          <WireShape />
        </Floating>
        <Floating position={[width * 0.13, height * 0.36, -2.5]} started={started} delay={1.35} scale={size} spin={0.5}>
          <Knot />
        </Floating>
      </group>
      <Particles />
    </>
  );
}

export function HeroScene({ started, active }: { started: boolean; active: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 45 }}
      dpr={[1, 1.6]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 5, 6]} intensity={1.5} />
      <pointLight position={[-6, -2, 4]} color={VIOLET} intensity={70} />
      <pointLight position={[7, 2, 3]} color={CYAN} intensity={55} />
      <Scene started={started} />
    </Canvas>
  );
}
