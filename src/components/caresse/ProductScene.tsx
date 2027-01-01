import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls } from '@react-three/drei';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer, Vignette, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode } from 'postprocessing';

function Bottle({ angle }: { angle: number }) {
  const group = useRef<THREE.Group>(null);
  const { invalidate } = useThree();
  const roughnessMap = useMemo(() => {
    const data = new Uint8Array(64 * 64 * 4);
    for (let i = 0; i < data.length; i += 4) {
      const value = 140 + Math.floor(18 * Math.sin(i * 1.78));
      data[i] = value; data[i + 1] = value; data[i + 2] = value; data[i + 3] = 255;
    }
    const texture = new THREE.DataTexture(data, 64, 64); texture.needsUpdate = true; return texture;
  }, []);
  const label = useMemo(() => {
    const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 512;
    const ctx = canvas.getContext('2d');
    if (ctx) { ctx.fillStyle = '#064E3B'; ctx.fillRect(0, 0, 1024, 512); ctx.fillStyle = '#D6C3A5'; ctx.textAlign = 'center'; ctx.font = '88px Georgia'; ctx.fillText('Caresse', 512, 260); ctx.font = '18px sans-serif'; ctx.fillText('L A B O R A T O I R E', 512, 160); }
    const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
  }, []);
  const points = useMemo(() => [new THREE.Vector2(0, -1.5), new THREE.Vector2(.52, -1.5), new THREE.Vector2(.59, -1.44), new THREE.Vector2(.6, -1.35), new THREE.Vector2(.6, .9), new THREE.Vector2(.58, 1.02), new THREE.Vector2(.51, 1.12), new THREE.Vector2(.36, 1.19), new THREE.Vector2(.36, 1.3), new THREE.Vector2(0, 1.3)], []);
  useEffect(() => {
    const update = () => { if (group.current) { const motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; group.current.rotation.y = angle + (motion ? 0 : (window.scrollY / window.innerHeight) * .3); group.current.rotation.z = -.08; } invalidate(); };
    update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update);
  }, [angle, invalidate]);
  useEffect(() => () => { label.dispose(); roughnessMap.dispose(); }, [label, roughnessMap]);
  return <group ref={group}>
    <mesh castShadow><latheGeometry args={[points, 96]} /><meshPhysicalMaterial color="#064E3B" metalness={.35} roughness={.25} roughnessMap={roughnessMap} clearcoat={1} clearcoatRoughness={.12} /></mesh>
    <mesh position={[0, 1.46, 0]}><cylinderGeometry args={[.43, .43, .55, 96]} /><meshStandardMaterial color="#D6C3A5" metalness={1} roughness={.27} /></mesh>
    <mesh position={[0, 1.15, 0]}><cylinderGeometry args={[.4, .4, .06, 96]} /><meshStandardMaterial color="#D6C3A5" metalness={1} roughness={.12} /></mesh>
    <mesh position={[0, -.03, .601]}><planeGeometry args={[.9, .45]} /><meshBasicMaterial map={label} /></mesh>
  </group>;
}
export default function ProductScene({ angle = 0 }: { angle?: number }) {
  return <Canvas shadows frameloop="demand" dpr={[1, 1.5]} camera={{ position: [0, .4, 6], fov: 40, near: .1, far: 30 }} gl={{ antialias: true }} aria-label="Flacon concept Caresse en trois dimensions">
    <Environment resolution={128}>
      <Lightformer intensity={4} position={[3, 2, 3]} scale={[2, 5, 1]} color="#F2E8D8" />
      <Lightformer intensity={2} position={[-3, 1, 2]} scale={[1, 5, 1]} color="#046A4E" />
      <Lightformer intensity={2} position={[0, 5, 0]} rotation-x={Math.PI / 2} scale={[5, 5, 1]} />
    </Environment>
    <directionalLight position={[3, 4, 3]} intensity={1} color="#F2E8D8" castShadow shadow-normalBias={.03} shadow-mapSize={[512, 512]} shadow-camera-left={-3} shadow-camera-right={3} shadow-camera-top={3} shadow-camera-bottom={-3} shadow-camera-far={15} />
    <mesh receiveShadow position={[0, -1.65, 0]} rotation-x={-Math.PI / 2}><planeGeometry args={[6, 6]} /><shadowMaterial transparent opacity={.18} /></mesh>
    <Bottle angle={angle} />
    <OrbitControls enableZoom={false} enablePan={false} enableDamping={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.8} />
    <EffectComposer multisampling={0}><Vignette darkness={.12} offset={.3} /><ToneMapping mode={ToneMappingMode.ACES_FILMIC} /></EffectComposer>
  </Canvas>;
}
