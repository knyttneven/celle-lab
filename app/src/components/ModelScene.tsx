import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { cloneScene } from '../lib/modelLoader';

interface Props {
  gltf: GLTF;
  autoRotate: boolean;
  initialRotationY?: number;
  displayScale?: number;
  /** Tint meshes that have no baked color (gray) with this accent hex */
  accentColor?: string;
}

/**
 * 将 GLTF.scene 居中、缩放到合适大小后渲染。
 * 通过 useFrame 实现可控的自动旋转。
 */
const GRAY_THRESHOLD = 0.08; // max channel difference to be considered gray

function isGrayish(color: THREE.Color): boolean {
  return (
    Math.abs(color.r - color.g) < GRAY_THRESHOLD &&
    Math.abs(color.g - color.b) < GRAY_THRESHOLD &&
    color.r > 0.3 // ignore near-black
  );
}

export function ModelScene({
  gltf,
  autoRotate,
  initialRotationY = 0,
  displayScale = 1,
  accentColor,
}: Props) {
  const groupRef = useRef<THREE.Group>(null);

  const { centeredScene, scale } = useMemo(() => {
    const cloned = cloneScene(gltf);

    const box = new THREE.Box3().setFromObject(cloned);
    const size = new THREE.Vector3();
    box.getSize(size);
    const center = new THREE.Vector3();
    box.getCenter(center);

    cloned.position.x -= center.x;
    cloned.position.y -= center.y;
    cloned.position.z -= center.z;

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSize = 2.0;

    if (accentColor) {
      const tint = new THREE.Color(accentColor);
      cloned.traverse((obj) => {
        if (!(obj instanceof THREE.Mesh)) return;
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((mat) => {
          if (mat instanceof THREE.MeshStandardMaterial && isGrayish(mat.color)) {
            mat = mat.clone();
            mat.color.set(tint);
            mat.roughness = 0.65;
            mat.metalness = 0.0;
            obj.material = mat;
          }
        });
      });
    }

    return {
      centeredScene: cloned,
      scale: (targetSize / maxDim) * displayScale,
    };
  }, [gltf, displayScale, accentColor]);

  // 切换模型时重置旋转到默认角度
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.rotation.set(0, initialRotationY, 0);
    }
  }, [initialRotationY, gltf]);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }
  });

  return (
    <group ref={groupRef} scale={scale} rotation={[0, initialRotationY, 0]}>
      <primitive object={centeredScene} />
    </group>
  );
}
