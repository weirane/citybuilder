import React from 'react';
import CityGrid from './CityGrid';
import ZoneTool from './ZoneTool';
import CameraController from './CameraController';

export default function CitySimulator() {
  return (
    <group>
      <CameraController />
      <CityGrid />
      <ZoneTool />
    </group>
  );
}
