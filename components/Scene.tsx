"use client";

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stage, Environment } from '@react-three/drei';
import Avatar from './Avatar';
import { IAvatarAttributes } from '@/lib/models/Avatar';
import { ActionType } from '@/lib/avatarParser';

interface SceneProps {
    attributes: IAvatarAttributes;
    action: ActionType;
}

export default function Scene({ attributes, action }: SceneProps) {
    return (
        <div className="w-full h-full bg-slate-900 rounded-xl overflow-hidden shadow-2xl border border-slate-700">
            <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
                {/* Lighting and Environment */}
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <Environment preset="city" />

                {/* Controls */}
                <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 1.75} />

                {/* The Content */}
                {/* Stage handles centering and basic lighting adjustment */}
                <Stage intensity={0.6} environment="city" adjustCamera={false}>
                    <Avatar attributes={attributes} action={action} />
                </Stage>

                {/* Floor grid for reference */}
                <gridHelper args={[10, 10, '#444', '#222']} position={[0, -0.01, 0]} />
            </Canvas>
        </div>
    );
}
