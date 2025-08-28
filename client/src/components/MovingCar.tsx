import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Car } from './Car';

interface MovingCarProps {
  id: string;
  startPos: [number, number];
  endPos: [number, number];
  onDestinationReached: (id: string) => void;
  color?: string;
}

export function MovingCar({ id, startPos, endPos, onDestinationReached, color }: MovingCarProps) {
  const [currentPos, setCurrentPos] = useState<[number, number, number]>([
    startPos[0] - 10, 
    0.1, 
    startPos[1] - 10
  ]);
  const [rotation, setRotation] = useState(0);
  const speed = 2; // units per second
  
  const targetPos = useMemo(() => [
    endPos[0] - 10,
    0.1,
    endPos[1] - 10
  ], [endPos]);

  useFrame((state, delta) => {
    const [x, y, z] = currentPos;
    const [targetX, targetY, targetZ] = targetPos;
    
    // Calculate direction to target
    const dx = targetX - x;
    const dz = targetZ - z;
    const distance = Math.sqrt(dx * dx + dz * dz);
    
    // If we're close enough to the target, notify completion
    if (distance < 0.2) {
      onDestinationReached(id);
      return;
    }
    
    // Normalize direction and apply speed
    const moveX = (dx / distance) * speed * delta;
    const moveZ = (dz / distance) * speed * delta;
    
    // Update rotation to face movement direction
    const angle = Math.atan2(dx, dz);
    setRotation(angle);
    
    // Update position
    setCurrentPos([x + moveX, y, z + moveZ]);
  });

  return <Car position={currentPos} rotation={rotation} color={color} />;
}