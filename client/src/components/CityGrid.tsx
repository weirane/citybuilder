import React from 'react';
import * as THREE from 'three';
import { useTexture } from '@react-three/drei';
import Building from './Building';
import { useCityState } from '../lib/stores/useCityState';

export default function CityGrid() {
  const { grid, gridSize } = useCityState();
  const grassTexture = useTexture('/textures/grass.png');
  
  // Configure texture for tiling
  grassTexture.wrapS = grassTexture.wrapT = THREE.RepeatWrapping;
  grassTexture.repeat.set(gridSize, gridSize);

  return (
    <group>
      {/* Ground plane */}
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[gridSize * 2, gridSize * 2]} />
        <meshLambertMaterial map={grassTexture} />
      </mesh>

      {/* Grid lines */}
      <group>
        {Array.from({ length: gridSize + 1 }, (_, i) => (
          <React.Fragment key={i}>
            {/* Vertical lines */}
            <line>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  count={2}
                  array={new Float32Array([
                    i - gridSize/2, 0, -gridSize/2,
                    i - gridSize/2, 0, gridSize/2
                  ])}
                  itemSize={3}
                />
              </bufferGeometry>
              <lineBasicMaterial color="#666666" opacity={0.3} transparent />
            </line>
            {/* Horizontal lines */}
            <line>
              <bufferGeometry>
                <bufferAttribute
                  attach="attributes-position"
                  count={2}
                  array={new Float32Array([
                    -gridSize/2, 0, i - gridSize/2,
                    gridSize/2, 0, i - gridSize/2
                  ])}
                  itemSize={3}
                />
              </bufferGeometry>
              <lineBasicMaterial color="#666666" opacity={0.3} transparent />
            </line>
          </React.Fragment>
        ))}
      </group>

      {/* Buildings */}
      {grid.map((row, x) =>
        row.map((tile, z) => (
          <Building key={`${x}-${z}`} tile={tile} />
        ))
      )}
    </group>
  );
}
