import React, { useMemo } from 'react';
import * as THREE from 'three';
import { CityTile, BUILDING_CONFIGS } from '../lib/cityTypes';

interface BuildingProps {
  tile: CityTile;
}

export default function Building({ tile }: BuildingProps) {
  const config = BUILDING_CONFIGS[tile.zoneType];
  
  // Calculate actual height based on building level
  const actualHeight = useMemo(() => {
    return config.height * Math.max(1, tile.buildingLevel);
  }, [config.height, tile.buildingLevel]);

  // Color based on happiness for populated buildings
  const buildingColor = useMemo(() => {
    if (tile.population === 0) {
      return config.color;
    }
    
    // Interpolate between red (unhappy) and green (happy) based on happiness
    const happiness = tile.happiness / 100;
    const red = Math.floor(255 * (1 - happiness));
    const green = Math.floor(255 * happiness);
    return `rgb(${red}, ${green}, 0)`;
  }, [config.color, tile.happiness, tile.population]);

  return (
    <mesh 
      position={[tile.x - 10, actualHeight / 2, tile.z - 10]} 
      castShadow 
      receiveShadow
    >
      <boxGeometry args={[0.9, actualHeight, 0.9]} />
      <meshLambertMaterial color={buildingColor} />
      
      {/* Happiness indicator for populated buildings */}
      {tile.population > 0 && (
        <mesh position={[0, actualHeight / 2 + 0.1, 0]}>
          <sphereGeometry args={[0.1]} />
          <meshBasicMaterial 
            color={tile.happiness > 70 ? '#00ff00' : tile.happiness > 40 ? '#ffff00' : '#ff0000'} 
          />
        </mesh>
      )}
    </mesh>
  );
}
