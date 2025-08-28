import React, { useMemo, useState } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { CityTile, BUILDING_CONFIGS, ZoneType } from '../lib/cityTypes';

interface BuildingProps {
  tile: CityTile;
}

const ZONE_LABELS = {
  [ZoneType.EMPTY]: '',
  [ZoneType.RESIDENTIAL]: 'RES',
  [ZoneType.COMMERCIAL]: 'COM',
  [ZoneType.INDUSTRIAL]: 'IND',
  [ZoneType.ROAD]: 'ROAD',
  [ZoneType.PARK]: 'PARK',
  [ZoneType.POLICE]: 'POL',
  [ZoneType.FIRE]: 'FIRE',
  [ZoneType.HOSPITAL]: 'HOSP',
  [ZoneType.SCHOOL]: 'SCH'
};

export default function Building({ tile }: BuildingProps) {
  const config = BUILDING_CONFIGS[tile.zoneType];
  const [isHovered, setIsHovered] = useState(false);
  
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

  const label = ZONE_LABELS[tile.zoneType];

  return (
    <group position={[tile.x - 10, 0, tile.z - 10]}>
      <mesh 
        position={[0, actualHeight / 2, 0]} 
        castShadow 
        receiveShadow
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
      >
        <boxGeometry args={[0.9, actualHeight, 0.9]} />
        <meshLambertMaterial color={buildingColor} />
      </mesh>
      
      {/* Building label - only show on hover */}
      {isHovered && label && tile.zoneType !== ZoneType.EMPTY && (
        <Text
          position={[0, actualHeight + 0.5, 0]}
          fontSize={0.4}
          color="white"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.03}
          outlineColor="black"
        >
          {label}
        </Text>
      )}
      
      {/* Happiness indicator for populated buildings */}
      {tile.population > 0 && (
        <mesh position={[0, actualHeight + 0.1, 0]}>
          <sphereGeometry args={[0.1]} />
          <meshBasicMaterial 
            color={tile.happiness > 70 ? '#00ff00' : tile.happiness > 40 ? '#ffff00' : '#ff0000'} 
          />
        </mesh>
      )}
    </group>
  );
}
