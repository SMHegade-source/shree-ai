"use client";

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, Mesh, Vector3 } from 'three';
import { IAvatarAttributes } from '@/lib/models/Avatar';
import { ActionType } from '@/lib/avatarParser';

interface AvatarProps {
    attributes: IAvatarAttributes;
    action: ActionType;
}

export default function Avatar({ attributes, action }: AvatarProps) {
    const group = useRef<Group>(null);

    // Body parts refs for animation
    const headRef = useRef<Mesh>(null);
    const torsoRef = useRef<Mesh>(null);
    const leftArmRef = useRef<Group>(null);
    const rightArmRef = useRef<Group>(null);
    const leftLegRef = useRef<Group>(null);
    const rightLegRef = useRef<Group>(null);

    // Derived dimensions
    const { height, build, headSize, color, topColor, bottomColor } = attributes;
    const torsoHeight = 0.8 * height;
    const torsoWidth = 0.5 * build;
    const limbLen = 0.7 * height;
    const limbWidth = 0.15 * build;
    const headScale = 0.35 * headSize;

    useFrame((state) => {
        const t = state.clock.getElapsedTime();

        // Reset poses to reasonable defaults
        if (leftArmRef.current) leftArmRef.current.rotation.set(0, 0, 0);
        if (rightArmRef.current) rightArmRef.current.rotation.set(0, 0, 0);
        if (leftLegRef.current) leftLegRef.current.rotation.set(0, 0, 0);
        if (rightLegRef.current) rightLegRef.current.rotation.set(0, 0, 0);
        if (headRef.current) headRef.current.rotation.set(0, 0, 0);
        if (group.current) group.current.position.y = 0;

        // --- ANIMATIONS ---

        if (action === 'dance') {
            // Disco-ish moves
            const speed = t * 10;
            if (leftArmRef.current) leftArmRef.current.rotation.z = Math.sin(speed) * 0.5 + 2.5; // Arms up
            if (rightArmRef.current) rightArmRef.current.rotation.z = -Math.sin(speed) * 0.5 - 2.5;

            if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(speed) * 0.5;
            if (rightLegRef.current) rightLegRef.current.rotation.x = -Math.sin(speed) * 0.5;

            if (group.current) group.current.position.y = Math.abs(Math.sin(speed * 2)) * 0.2; // Bounce
            if (headRef.current) headRef.current.rotation.y = Math.sin(speed) * 0.2;
        }
        else if (action === 'sing') {
            // Head bobbing, maybe arms out
            const speed = t * 5;
            if (headRef.current) {
                headRef.current.rotation.x = Math.sin(speed) * 0.2 - 0.2;
                headRef.current.scale.y = headScale + Math.sin(speed * 2) * 0.05; // "Talking" stretch
            }
            if (leftArmRef.current) leftArmRef.current.rotation.z = 0.5;
            if (rightArmRef.current) rightArmRef.current.rotation.z = -0.5;
        }
        else if (action === 'cry') {
            // Head down, shaking
            const speed = t * 15;
            if (headRef.current) {
                headRef.current.rotation.x = 0.5; // Look down
                headRef.current.rotation.y = Math.sin(speed) * 0.05; // Shake
            }
            if (leftArmRef.current) leftArmRef.current.rotation.z = 0.2;
            if (rightArmRef.current) rightArmRef.current.rotation.z = -0.2;

            // Shoulders shaking (Torso)
            if (torsoRef.current) torsoRef.current.rotation.z = Math.sin(speed) * 0.02;
        }
        else if (action === 'wave') {
            const speed = t * 10;
            if (rightArmRef.current) {
                rightArmRef.current.rotation.z = -2.5; // Arm up
                rightArmRef.current.rotation.x = Math.sin(speed) * 0.5; // Wave
            }
        }
        else {
            // IDLE (Breathing)
            const breath = Math.sin(t * 2) * 0.02;
            if (torsoRef.current) torsoRef.current.scale.set(torsoWidth + breath, torsoHeight, torsoWidth + breath);
            // Subtle sway
            if (group.current) group.current.rotation.y = Math.sin(t * 0.5) * 0.1;
        }
    });

    return (
        <group ref={group} position={[0, -1, 0]}>
            {/* HEAD */}
            <mesh ref={headRef} position={[0, torsoHeight * 1.5 + headScale, 0]}>
                <sphereGeometry args={[headScale, 32, 32]} />
                <meshStandardMaterial color={color} />
                {/* Simple Eyes */}
                <mesh position={[headScale * 0.4, headScale * 0.2, headScale * 0.8]}>
                    <sphereGeometry args={[headScale * 0.15, 16, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
                <mesh position={[-headScale * 0.4, headScale * 0.2, headScale * 0.8]}>
                    <sphereGeometry args={[headScale * 0.15, 16, 16]} />
                    <meshStandardMaterial color="black" />
                </mesh>
            </mesh>

            {/* TORSO */}
            <mesh ref={torsoRef} position={[0, torsoHeight, 0]}>
                <boxGeometry args={[torsoWidth * 2, torsoHeight, torsoWidth]} />
                <meshStandardMaterial color={topColor} />
            </mesh>

            {/* ARMS (Pivot at shoulder) */}
            <group ref={leftArmRef} position={[torsoWidth + limbWidth / 2, torsoHeight * 1.4, 0]}>
                {/* The actual mesh is offset so rotation happens at top */}
                <mesh position={[0, -limbLen / 2, 0]}>
                    <cylinderGeometry args={[limbWidth, limbWidth, limbLen, 16]} />
                    <meshStandardMaterial color={topColor} />
                </mesh>
            </group>

            <group ref={rightArmRef} position={[-(torsoWidth + limbWidth / 2), torsoHeight * 1.4, 0]}>
                <mesh position={[0, -limbLen / 2, 0]}>
                    <cylinderGeometry args={[limbWidth, limbWidth, limbLen, 16]} />
                    <meshStandardMaterial color={topColor} />
                </mesh>
            </group>

            {/* LEGS (Pivot at hips) */}
            <group ref={leftLegRef} position={[torsoWidth / 2, torsoHeight / 2, 0]}>
                <mesh position={[0, -limbLen / 2, 0]}>
                    <cylinderGeometry args={[limbWidth, limbWidth, limbLen, 16]} />
                    <meshStandardMaterial color={bottomColor} />
                </mesh>
            </group>

            <group ref={rightLegRef} position={[-torsoWidth / 2, torsoHeight / 2, 0]}>
                <mesh position={[0, -limbLen / 2, 0]}>
                    <cylinderGeometry args={[limbWidth, limbWidth, limbLen, 16]} />
                    <meshStandardMaterial color={bottomColor} />
                </mesh>
            </group>
        </group>
    );
}
