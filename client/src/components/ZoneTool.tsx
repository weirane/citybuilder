import React, { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useCityState } from '../lib/stores/useCityState';
import { ZoneType, BUILDING_CONFIGS } from '../lib/cityTypes';
import * as THREE from 'three';

export default function ZoneTool() {
  const { selectedTool, placeZone, demolishZone } = useCityState();
  const { raycaster, camera, scene } = useThree();
  const [hoveredTile, setHoveredTile] = useState<{ x: number; z: number } | null>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const meshRef = useRef<THREE.Mesh>(null);

  // Create invisible ground plane for raycasting
  const groundGeometry = new THREE.PlaneGeometry(40, 40);
  const groundMaterial = new THREE.MeshBasicMaterial({ visible: false });
  const groundMesh = new THREE.Mesh(groundGeometry, groundMaterial);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.position.set(0, 0, 0);

  useFrame((state) => {
    // Add ground to scene if not already added
    if (!scene.getObjectByName('ground-raycast')) {
      groundMesh.name = 'ground-raycast';
      scene.add(groundMesh);
    }

    // Handle mouse interaction
    const mouse = state.mouse;
    raycaster.setFromCamera(mouse, camera);
    
    const intersects = raycaster.intersectObject(groundMesh);
    
    if (intersects.length > 0) {
      const point = intersects[0].point;
      const x = Math.floor(point.x + 10);
      const z = Math.floor(point.z + 10);
      
      console.log(`Mouse at: ${point.x}, ${point.z} -> Grid: ${x}, ${z}`);
      
      if (x >= 0 && x < 20 && z >= 0 && z < 20) {
        setHoveredTile({ x, z });
        
        // Handle continuous painting while mouse is down
        if (isMouseDown) {
          console.log(`Placing ${selectedTool} at ${x}, ${z}`);
          if (selectedTool === ZoneType.EMPTY) {
            demolishZone(x, z);
          } else {
            placeZone(x, z, selectedTool);
          }
        }
      } else {
        setHoveredTile(null);
      }
    } else {
      setHoveredTile(null);
    }
  });

  // Mouse event handlers
  const handlePointerDown = () => {
    console.log(`Pointer down - Mouse down: true, Hovered tile:`, hoveredTile);
    setIsMouseDown(true);
    if (hoveredTile) {
      console.log(`Attempting to place ${selectedTool} at ${hoveredTile.x}, ${hoveredTile.z}`);
      if (selectedTool === ZoneType.EMPTY) {
        demolishZone(hoveredTile.x, hoveredTile.z);
      } else {
        placeZone(hoveredTile.x, hoveredTile.z, selectedTool);
      }
    } else {
      console.log('No hovered tile found');
    }
  };

  const handlePointerUp = () => {
    setIsMouseDown(false);
  };

  return (
    <>
      {/* Invisible clickable ground plane */}
      <mesh
        position={[0, 0, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        <planeGeometry args={[40, 40]} />
        <meshBasicMaterial visible={false} />
      </mesh>
      
      {/* Preview mesh for hovered tile */}
      {hoveredTile && (
        <mesh
          position={[hoveredTile.x - 10, 0.1, hoveredTile.z - 10]}
        >
          <boxGeometry args={[0.9, 0.2, 0.9]} />
          <meshBasicMaterial 
            color={selectedTool === ZoneType.EMPTY ? '#ff0000' : BUILDING_CONFIGS[selectedTool].color}
            transparent 
            opacity={0.6} 
          />
        </mesh>
      )}
    </>
  );
}
