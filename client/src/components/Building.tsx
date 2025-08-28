import React, { useMemo } from 'react';
import * as THREE from 'three';
import { CityTile, BUILDING_CONFIGS, ZoneType } from '../lib/cityTypes';
import { useCityState } from '../lib/stores/useCityState';

interface BuildingProps {
  tile: CityTile;
}


export default function Building({ tile }: BuildingProps) {
  const config = BUILDING_CONFIGS[tile.zoneType];
  const { setHoveredBuilding } = useCityState();
  
  // Calculate actual height based on building level
  const actualHeight = useMemo(() => {
    return config.height * Math.max(1, tile.buildingLevel);
  }, [config.height, tile.buildingLevel]);

  // Always use the base building color to keep types distinct
  const buildingColor = config.color;


  const renderBuilding = () => {
    const commonProps = {
      position: [0, actualHeight / 2, 0] as [number, number, number],
      castShadow: true,
      receiveShadow: true,
      onPointerEnter: () => setHoveredBuilding(tile),
      onPointerLeave: () => setHoveredBuilding(null)
    };

    switch (tile.zoneType) {
      case ZoneType.RESIDENTIAL:
        // House shape - box with triangular roof
        return (
          <group>
            <mesh {...commonProps}>
              <boxGeometry args={[0.9, actualHeight, 0.9]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
            <mesh position={[0, actualHeight + 0.2, 0]} {...commonProps}>
              <coneGeometry args={[0.6, 0.4, 4]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
          </group>
        );

      case ZoneType.COMMERCIAL:
        // Cylindrical tower
        return (
          <mesh {...commonProps}>
            <cylinderGeometry args={[0.45, 0.45, actualHeight, 8]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );

      case ZoneType.INDUSTRIAL:
        // Wider rectangular building
        return (
          <mesh {...commonProps}>
            <boxGeometry args={[0.9, actualHeight, 1.2]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );

      case ZoneType.PARK:
        // Multiple small spheres (trees)
        return (
          <group>
            <mesh 
              position={[0.2, 0.2, 0.2]}
              castShadow 
              receiveShadow
              onPointerEnter={() => setHoveredBuilding(tile)}
              onPointerLeave={() => setHoveredBuilding(null)}
            >
              <sphereGeometry args={[0.2]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
            <mesh 
              position={[-0.2, 0.2, -0.2]}
              castShadow 
              receiveShadow
              onPointerEnter={() => setHoveredBuilding(tile)}
              onPointerLeave={() => setHoveredBuilding(null)}
            >
              <sphereGeometry args={[0.15]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
            <mesh 
              position={[0.1, 0.2, -0.3]}
              castShadow 
              receiveShadow
              onPointerEnter={() => setHoveredBuilding(tile)}
              onPointerLeave={() => setHoveredBuilding(null)}
            >
              <sphereGeometry args={[0.18]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
          </group>
        );

      case ZoneType.POLICE:
        // Octagonal building
        return (
          <mesh {...commonProps}>
            <cylinderGeometry args={[0.45, 0.45, actualHeight, 8]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );

      case ZoneType.FIRE:
        // Cone shape (like a fire tower)
        return (
          <mesh {...commonProps}>
            <coneGeometry args={[0.45, actualHeight, 6]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );

      case ZoneType.HOSPITAL:
        // Cross shape
        return (
          <group>
            <mesh {...commonProps}>
              <boxGeometry args={[0.9, actualHeight, 0.3]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
            <mesh {...commonProps}>
              <boxGeometry args={[0.3, actualHeight, 0.9]} />
              <meshLambertMaterial color={buildingColor} />
            </mesh>
          </group>
        );

      case ZoneType.SCHOOL:
        // Dome shape
        return (
          <mesh {...commonProps}>
            <sphereGeometry args={[0.45, 8, 6]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );

      case ZoneType.ROAD:
        // Flat rectangle
        return (
          <mesh {...commonProps}>
            <boxGeometry args={[0.9, actualHeight, 0.9]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );

      default:
        // Default box
        return (
          <mesh {...commonProps}>
            <boxGeometry args={[0.9, actualHeight, 0.9]} />
            <meshLambertMaterial color={buildingColor} />
          </mesh>
        );
    }
  };

  return (
    <group position={[tile.x - 10, 0, tile.z - 10]}>
      {renderBuilding()}
      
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
