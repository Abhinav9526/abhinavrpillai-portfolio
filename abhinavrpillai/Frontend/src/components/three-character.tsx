"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type RobotAnimation =
  | "Idle"
  | "Walking"
  | "Running"
  | "Dance"
  | "Wave"
  | "Jump"
  | "Punch"
  | "ThumbsUp"
  | "Walk"
  | "Run"
  | "walk"
  | "run"
  | "idle";

interface ThreeCharacterProps {
  modelPath?: string;
  animation?: string;
  facing?: "right" | "left" | "front";
  size?: number;
  className?: string;
  prop?: "roller" | "none";
  onAnimationsLoaded?: (names: string[]) => void;
}

export default function ThreeCharacter({
  modelPath = "/models/RobotExpressive.glb",
  animation = "Walking",
  facing = "right",
  size = 120,
  className = "",
  prop = "none",
  onAnimationsLoaded,
}: ThreeCharacterProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Record<string, THREE.AnimationAction>>({});
  const activeActionRef = useRef<THREE.AnimationAction | null>(null);
  const modelRef = useRef<THREE.Group | null>(null);
  const rightArmBoneRef = useRef<THREE.Object3D | null>(null);
  const rightForeArmBoneRef = useRef<THREE.Object3D | null>(null);
  const targetYawRef = useRef<number>(Math.PI / 2);

  useEffect(() => {
    targetYawRef.current =
      facing === "right" ? Math.PI / 2 : facing === "left" ? -Math.PI / 2 : 0;
  }, [facing]);

  const findAction = (wanted: string) => {
    const map = actionsRef.current;
    if (map[wanted]) return map[wanted];
    const lower = wanted.toLowerCase();
    const key = Object.keys(map).find((k) => k.toLowerCase().includes(lower));
    return key ? map[key] : Object.values(map)[0];
  };

  useEffect(() => {
    const next = findAction(animation);
    if (next && activeActionRef.current !== next) {
      activeActionRef.current?.fadeOut(0.2);
      next.reset().fadeIn(0.2).play();
      activeActionRef.current = next;
    }
  }, [animation]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 1.4, 5.2);
    camera.lookAt(0, 1.1, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const hemi = new THREE.HemisphereLight(0xffffff, 0x444444, 2.4);
    hemi.position.set(0, 10, 0);
    scene.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 2.6);
    dir.position.set(4, 8, 6);
    scene.add(dir);

    let frameId: number;
    const clock = new THREE.Clock();
    let disposed = false;

    const loader = new GLTFLoader();
    loader.load(modelPath, (gltf) => {
      if (disposed) return;
      const model = gltf.scene;

      // Wrap in a unit-scale root so props & facing rotation never inherit raw GLB scale
      const root = new THREE.Group();
      const box = new THREE.Box3().setFromObject(model);
      const height = box.max.y - box.min.y || 1;
      const scaleFactor = 2.3 / height;
      model.scale.setScalar(scaleFactor);

      // Center X/Z and place feet at y = 0
      const scaledBox = new THREE.Box3().setFromObject(model);
      const center = new THREE.Vector3();
      scaledBox.getCenter(center);
      model.position.x -= center.x;
      model.position.z -= center.z;
      model.position.y -= scaledBox.min.y;
      if (modelPath.toLowerCase().includes("miku")) {
        model.rotation.y = Math.PI;
      }

      root.add(model);
      root.rotation.y = targetYawRef.current;
      scene.add(root);
      modelRef.current = root;

      const mixer = new THREE.AnimationMixer(model);
      mixerRef.current = mixer;

      const names: string[] = [];
      actionsRef.current = {};
      gltf.animations.forEach((clip) => {
        names.push(clip.name);
        actionsRef.current[clip.name] = mixer.clipAction(clip);
      });
      onAnimationsLoaded?.(names);

      // Attach 3D paint roller directly to RightHand bone if rigged, else unit-space fallback
      rightArmBoneRef.current = null;
      rightForeArmBoneRef.current = null;
      if (prop === "roller") {
        const rightHand =
          model.getObjectByName("mixamorig:RightHand") ||
          model.getObjectByName("mixamorigRightHand") ||
          model.getObjectByName("HandR");
        rightArmBoneRef.current =
          model.getObjectByName("mixamorig:RightArm") ||
          model.getObjectByName("mixamorigRightArm") ||
          null;
        rightForeArmBoneRef.current =
          model.getObjectByName("mixamorig:RightForeArm") ||
          model.getObjectByName("mixamorigRightForeArm") ||
          null;

        const rollerGroup = new THREE.Group();
        const handle = new THREE.Mesh(
          new THREE.CylinderGeometry(0.03, 0.03, 0.48, 12),
          new THREE.MeshStandardMaterial({ color: 0x1e293b })
        );
        handle.position.set(0, 0.24, 0);
        const head = new THREE.Mesh(
          new THREE.CylinderGeometry(0.08, 0.08, 0.36, 16),
          new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.4 })
        );
        head.rotation.z = Math.PI / 2;
        head.position.set(0, 0.49, 0.05);
        rollerGroup.add(handle, head);

        if (rightHand) {
          const handWorldScale = new THREE.Vector3();
          rightHand.getWorldScale(handWorldScale);
          const inv = 1 / (handWorldScale.x || 1);
          rollerGroup.scale.setScalar(inv);
          rollerGroup.rotation.x = Math.PI / 2;
          rightHand.add(rollerGroup);
        } else {
          rollerGroup.position.set(0.55, 1.05, 0.28);
          rollerGroup.rotation.x = 0.25;
          rollerGroup.rotation.z = -0.25;
          root.add(rollerGroup);
        }
      }

      const initialAction = findAction(animation);
      if (initialAction) {
        initialAction.play();
        activeActionRef.current = initialAction;
      }
    });

    const animate = () => {
      const dt = clock.getDelta();
      const elapsed = clock.elapsedTime;
      mixerRef.current?.update(dt);

      // Procedural upper-arm & forearm painting sweep layered over the walking legs
      if (prop === "roller" && rightArmBoneRef.current && rightForeArmBoneRef.current) {
        rightArmBoneRef.current.rotation.x = -0.95 + Math.sin(elapsed * 8) * 0.42;
        rightArmBoneRef.current.rotation.z = -0.35;
        rightForeArmBoneRef.current.rotation.x = -0.55 + Math.cos(elapsed * 8) * 0.35;
      }

      if (modelRef.current) {
        const hasClips = Object.keys(actionsRef.current).length > 0;
        const paintSway = hasClips ? 0 : Math.sin(elapsed * 7) * 0.16;
        const paintBob = hasClips ? 0 : Math.abs(Math.sin(elapsed * 7)) * 0.12;
        modelRef.current.position.y = paintBob;
        modelRef.current.rotation.z = hasClips ? 0 : Math.sin(elapsed * 7) * 0.08;
        modelRef.current.rotation.y = THREE.MathUtils.lerp(
          modelRef.current.rotation.y,
          targetYawRef.current + paintSway,
          0.18
        );
      }
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [modelPath, size]);

  return (
    <div
      ref={mountRef}
      style={{ width: size, height: size }}
      className={className}
    />
  );
}
