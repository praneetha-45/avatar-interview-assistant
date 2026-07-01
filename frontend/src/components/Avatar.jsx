// src/components/Avatar.jsx

import React, { useState, useEffect, useRef } from "react";
import { useGraph } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import { CORRESPONDING_VISEME } from "../constant";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export function Avatar(props) {
  // --- MAKE SURE THIS PATH IS CORRECT ---
  const { scene } = useGLTF("https://models.readyplayer.me/68d6076e9603200be591e17a.glb");
  const clone = React.useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone);
  const group = useRef();
  const currentViseme = useRef(null);

  // Fixed smoothing factor to avoid depending on 'leva'
  const morphTargetSmoothing = 0.3;

  useEffect(() => {
    if (props?.speak) {
      const utterance = new SpeechSynthesisUtterance(props.text);
      const words = props.text.toUpperCase().split("");

      utterance.onboundary = (event) => {
        const word = words[event.charIndex];
        if (!word) return;
        const viseme = CORRESPONDING_VISEME[word.toUpperCase()];
        if (viseme) {
          currentViseme.current = viseme;
          setTimeout(() => {
            if (currentViseme.current === viseme) {
              currentViseme.current = null;
            }
          }, 150);
        }
      };

      utterance.onend = () => {
        currentViseme.current = null;
      };

      speechSynthesis.speak(utterance);
      props.setSpeak(false);
    }
  }, [props?.speak, props.text, props.setSpeak]);

  useFrame(() => {
    Object.keys(nodes.Wolf3D_Head.morphTargetDictionary).forEach((key) => {
      const index = nodes.Wolf3D_Head.morphTargetDictionary[key];
      const influence = nodes.Wolf3D_Head.morphTargetInfluences[index];

      if (key === currentViseme.current) {
        nodes.Wolf3D_Head.morphTargetInfluences[index] = THREE.MathUtils.lerp(influence, 1, morphTargetSmoothing);
        nodes.Wolf3D_Teeth.morphTargetInfluences[index] = THREE.MathUtils.lerp(influence, 1, morphTargetSmoothing);
      } else {
        nodes.Wolf3D_Head.morphTargetInfluences[index] = THREE.MathUtils.lerp(influence, 0, 0.15);
        nodes.Wolf3D_Teeth.morphTargetInfluences[index] = THREE.MathUtils.lerp(influence, 0, 0.15);
      }
    });
  });

  return (
    <group {...props} dispose={null} ref={group}>
      <primitive object={nodes.Hips} />
      <skinnedMesh
        geometry={nodes.Wolf3D_Hair.geometry}
        material={materials.Wolf3D_Hair}
        skeleton={nodes.Wolf3D_Hair.skeleton}
      />
      {/* ... Add all other skinnedMesh components from your model here ... */}
      <skinnedMesh
        name="EyeLeft"
        geometry={nodes.EyeLeft.geometry}
        material={materials.Wolf3D_Eye}
        skeleton={nodes.EyeLeft.skeleton}
        morphTargetDictionary={nodes.EyeLeft.morphTargetDictionary}
        morphTargetInfluences={nodes.EyeLeft.morphTargetInfluences}
      />
      <skinnedMesh
        name="EyeRight"
        geometry={nodes.EyeRight.geometry}
        material={materials.Wolf3D_Eye}
        skeleton={nodes.EyeRight.skeleton}
        morphTargetDictionary={nodes.EyeRight.morphTargetDictionary}
        morphTargetInfluences={nodes.EyeRight.morphTargetInfluences}
      />
      <skinnedMesh
        name="Wolf3D_Head"
        geometry={nodes.Wolf3D_Head.geometry}
        material={materials.Wolf3D_Skin}
        skeleton={nodes.Wolf3D_Head.skeleton}
        morphTargetDictionary={nodes.Wolf3D_Head.morphTargetDictionary}
        morphTargetInfluences={nodes.Wolf3D_Head.morphTargetInfluences}
      />
      <skinnedMesh
        name="Wolf3D_Teeth"
        geometry={nodes.Wolf3D_Teeth.geometry}
        material={materials.Wolf3D_Teeth}
        skeleton={nodes.Wolf3D_Teeth.skeleton}
        morphTargetDictionary={nodes.Wolf3D_Teeth.morphTargetDictionary}
        morphTargetInfluences={nodes.Wolf3D_Teeth.morphTargetInfluences}
      />
    </group>
  );
}

// --- AND MAKE SURE THIS PATH IS CORRECT ---
useGLTF.preload("https://models.readyplayer.me/68d6076e9603200be591e17a.glb");