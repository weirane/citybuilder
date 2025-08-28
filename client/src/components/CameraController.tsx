import { useFrame } from '@react-three/fiber';
import { useKeyboardControls } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

enum Controls {
  forward = 'forward',
  backward = 'backward',
  leftward = 'leftward',
  rightward = 'rightward',
  rotateLeft = 'rotateLeft',
  rotateRight = 'rotateRight',
  zoomIn = 'zoomIn',
  zoomOut = 'zoomOut',
}

export default function CameraController() {
  const [subscribe, get] = useKeyboardControls<Controls>();
  const cameraTargetRef = useRef(new THREE.Vector3(0, 0, 0));
  const cameraPositionRef = useRef(new THREE.Vector3(20, 30, 20));
  const rotationRef = useRef(0);

  useFrame((state) => {
    const controls = get();
    const moveSpeed = 0.5;
    const rotateSpeed = 0.02;
    const zoomSpeed = 1;

    // Movement
    if (controls.forward) {
      cameraTargetRef.current.z -= moveSpeed;
      cameraPositionRef.current.z -= moveSpeed;
    }
    if (controls.backward) {
      cameraTargetRef.current.z += moveSpeed;
      cameraPositionRef.current.z += moveSpeed;
    }
    if (controls.leftward) {
      cameraTargetRef.current.x -= moveSpeed;
      cameraPositionRef.current.x -= moveSpeed;
    }
    if (controls.rightward) {
      cameraTargetRef.current.x += moveSpeed;
      cameraPositionRef.current.x += moveSpeed;
    }

    // Rotation
    if (controls.rotateLeft) {
      rotationRef.current += rotateSpeed;
    }
    if (controls.rotateRight) {
      rotationRef.current -= rotateSpeed;
    }

    // Zoom
    if (controls.zoomIn) {
      const distance = cameraPositionRef.current.distanceTo(cameraTargetRef.current);
      if (distance > 10) {
        cameraPositionRef.current.lerp(cameraTargetRef.current, 0.02);
      }
    }
    if (controls.zoomOut) {
      const direction = cameraPositionRef.current.clone().sub(cameraTargetRef.current).normalize();
      cameraPositionRef.current.add(direction.multiplyScalar(zoomSpeed));
    }

    // Apply rotation around target
    const distance = cameraPositionRef.current.distanceTo(cameraTargetRef.current);
    const height = cameraPositionRef.current.y - cameraTargetRef.current.y;
    
    cameraPositionRef.current.x = cameraTargetRef.current.x + Math.cos(rotationRef.current) * Math.sqrt(distance * distance - height * height);
    cameraPositionRef.current.z = cameraTargetRef.current.z + Math.sin(rotationRef.current) * Math.sqrt(distance * distance - height * height);

    // Update camera
    state.camera.position.copy(cameraPositionRef.current);
    state.camera.lookAt(cameraTargetRef.current);
  });

  return null;
}
