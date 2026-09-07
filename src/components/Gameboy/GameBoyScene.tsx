import { Suspense, useEffect, useState } from "react";
import { Bounds, ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import GameBoy from "./GameBoy";
import type { Project } from "./GameBoy";
import SceneLoader from "./SceneLoader";

type GameBoySceneProps = {
  project: Project;
  onPreviousProject: () => void;
  onNextProject: () => void;
};

export default function GameBoyScene({
  project,
  onPreviousProject,
  onNextProject,
}: GameBoySceneProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleChange = () => setIsMobile(mediaQuery.matches);
    handleChange();

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return (
    <Canvas
      dpr={isMobile ? [1, 1.2] : [1, 1.75]}
      camera={{ position: [-1.6, 4, 9], fov: 34 }}
      gl={{ antialias: !isMobile, alpha: true, powerPreference: isMobile ? "low-power" : "high-performance" }}
    >
      <ambientLight intensity={1.25} />
      <directionalLight position={[5, 8, 6]} intensity={2.4} />
      <directionalLight position={[-4, 2, -3]} intensity={1.1} color="#f2b8d4" />

      <Suspense fallback={<SceneLoader />}>
        <Bounds fit clip margin={1.15}>
          <GameBoy
            rotation={[0.15, -0.15, 0]}
            project={project}
            onPreviousProject={onPreviousProject}
            onNextProject={onNextProject}
          />
        </Bounds>
        {!isMobile && (
          <>
            <ContactShadows
              position={[0, -1.8, 0]}
              opacity={0.3}
              scale={8}
              blur={2.5}
              far={5}
            />
            <Environment preset="studio" environmentIntensity={0.55} />
          </>
        )}
      </Suspense>

      <OrbitControls
        makeDefault
        enableDamping
        dampingFactor={0.1}
        enablePan={false}
        minDistance={0}
        maxDistance={5}
        minPolarAngle={0.45}
        maxPolarAngle={Math.PI / 1.7}
      />
    </Canvas>
  );
}
