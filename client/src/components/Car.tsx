import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface CarProps {
  position: [number, number, number];
  rotation: number;
  color?: string;
}

export function Car({ position, rotation, color = '#ff0000' }: CarProps) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <group ref={groupRef} position={position} rotation={[0, rotation, 0]}>
      {/* Car body */}
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[0.6, 0.2, 0.3]} />
        <meshLambertMaterial color={color} />
      </mesh>
      
      {/* Car windshield */}
      <mesh position={[0.15, 0.25, 0]} castShadow>
        <boxGeometry args={[0.2, 0.15, 0.25]} />
        <meshLambertMaterial color="#87CEEB" transparent opacity={0.7} />
      </mesh>
      
      {/* Wheels */}
      <mesh position={[0.2, 0.05, 0.15]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.02]} />
        <meshLambertMaterial color="#333333" />
      </mesh>
      <mesh position={[0.2, 0.05, -0.15]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.02]} />
        <meshLambertMaterial color="#333333" />
      </mesh>
      <mesh position={[-0.2, 0.05, 0.15]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.02]} />
        <meshLambertMaterial color="#333333" />
      </mesh>
      <mesh position={[-0.2, 0.05, -0.15]} castShadow>
        <cylinderGeometry args={[0.05, 0.05, 0.02]} />
        <meshLambertMaterial color="#333333" />
      </mesh>
    </group>
  );
}