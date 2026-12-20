"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Graph({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { points, lines } = useMemo(() => {
    const n = 70;
    const nodes: THREE.Vector3[] = [];
    for (let i = 0; i < n; i++) {
      nodes.push(new THREE.Vector3((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 4));
    }
    const p: number[] = [];
    nodes.forEach((v) => p.push(v.x, v.y, v.z));
    const l: number[] = [];
    for (let i = 0; i < n; i++)
      for (let j = i + 1; j < n; j++)
        if (nodes[i].distanceTo(nodes[j]) < 1.7) l.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z);
    return { points: new Float32Array(p), lines: new Float32Array(l) };
  }, []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g || reduced) return;
    g.rotation.y += dt * 0.06;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, state.pointer.y * 0.25, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, state.pointer.x * 0.3, 0.04);
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[points, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.07} color="#38BDF8" sizeAttenuation transparent opacity={0.9} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[lines, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#6366F1" transparent opacity={0.3} />
      </lineSegments>
    </group>
  );
}

export default function Network3D({ reduced }: { reduced: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 opacity-70">
      <Canvas camera={{ position: [0, 0, 6], fov: 55 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
        <Graph reduced={reduced} />
      </Canvas>
    </div>
  );
}
