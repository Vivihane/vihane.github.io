import { useGLTF } from "@react-three/drei";
import { createPortal, type ThreeElements } from "@react-three/fiber";
import { useEffect, useMemo } from "react";
import { CanvasTexture, FrontSide, LinearFilter, SRGBColorSpace } from "three";
import gameBoyModel from "../../assets/gameboy_advance_sp.glb?url";

export type Project = { title: string; year: string; description: string; stack: string };

type GameBoyProps = ThreeElements["group"] & {
  project: Project;
  onPreviousProject: () => void;
  onNextProject: () => void;
};

function roundedRect(context: CanvasRenderingContext2D, x: number, y: number, width: number, height: number, radius: number) {
  context.beginPath();
  context.roundRect(x, y, width, height, radius);
}

function wrapText(context: CanvasRenderingContext2D, text: string, x: number, y: number, maxWidth: number, lineHeight: number) {
  let line = "";
  let currentY = y;
  text.split(" ").forEach((word) => {
    const candidate = `${line}${word} `;
    if (context.measureText(candidate).width > maxWidth && line) {
      context.fillText(line.trim(), x, currentY);
      line = `${word} `;
      currentY += lineHeight;
    } else {
      line = candidate;
    }
  });
  context.fillText(line.trim(), x, currentY);
}

function drawProjectScreen(context: CanvasRenderingContext2D, project: Project) {
  context.clearRect(0, 0, 1040, 700);
  context.fillStyle = "#182611";
  context.fillRect(0, 0, 1040, 700);
  context.strokeStyle = "#779162";
  context.lineWidth = 10;
  roundedRect(context, 14, 14, 1012, 672, 28);
  context.stroke();

  context.fillStyle = "#2d4a2d";
  roundedRect(context, 150, 46, 740, 608, 24);
  context.fill();
  context.strokeStyle = "rgba(200, 230, 190, 0.45)";
  context.lineWidth = 4;
  context.stroke();

  context.fillStyle = "#d7efd6";
  context.font = "bold 24px monospace";
  context.fillText("PROJECT", 194, 102);
  context.textAlign = "right";
  context.fillText(project.year, 846, 102);
  context.textAlign = "left";
  context.fillStyle = "#ffffff";
  context.font = "bold 54px sans-serif";
  context.fillText(project.title, 194, 186, 610);
  context.fillStyle = "#f4f7e8";
  context.font = "30px sans-serif";
  wrapText(context, project.description, 194, 258, 610, 44);

  context.fillStyle = "rgba(255, 255, 255, 0.12)";
  roundedRect(context, 194, 548, 610, 58, 29);
  context.fill();
  context.fillStyle = "#f4f7e8";
  context.font = "bold 20px monospace";
  context.fillText(project.stack.toUpperCase(), 220, 585, 560);

  context.fillStyle = "#d8e6c8";
  for (const centerX of [76, 964]) {
    context.beginPath();
    context.arc(centerX, 350, 48, 0, Math.PI * 2);
    context.fill();
  }
  context.fillStyle = "#2d3526";
  context.font = "bold 52px sans-serif";
  context.textAlign = "center";
  context.fillText("‹", 76, 368);
  context.fillText("›", 964, 368);
  context.textAlign = "left";
}

export default function GameBoy({ project, onPreviousProject, onNextProject, ...props }: GameBoyProps) {
  const { scene } = useGLTF(gameBoyModel);
  const screenGroup = scene.getObjectByName("Screen_grp");
  const screenTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1040;
    canvas.height = 700;
    const context = canvas.getContext("2d");
    if (context) drawProjectScreen(context, project);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.minFilter = LinearFilter;
    texture.magFilter = LinearFilter;
    return texture;
  }, [project]);

  useEffect(() => () => screenTexture.dispose(), [screenTexture]);

  return (
    <group {...props} dispose={null}>
      <primitive object={scene} />
      {screenGroup && createPortal(
        <>
          <mesh position={[0, 2.225, -8.07]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={100}>
            <planeGeometry args={[6.15, 4.15]} />
            <meshBasicMaterial
              map={screenTexture}
              side={FrontSide}
              toneMapped={false}
              depthTest
              depthWrite={false}
              polygonOffset
              polygonOffsetFactor={-4}
            />
          </mesh>
          <mesh position={[-2.63, 2.45, -8.07]} rotation={[-Math.PI / 2, 0, 0]} onClick={(event) => { event.stopPropagation(); onPreviousProject(); }}>
            <planeGeometry args={[0.8, 1.25]} />
            <meshBasicMaterial transparent opacity={0} depthTest={false} />
          </mesh>
          <mesh position={[2.63, 2.45, -8.07]} rotation={[-Math.PI / 2, 0, 0]} onClick={(event) => { event.stopPropagation(); onNextProject(); }}>
            <planeGeometry args={[0.8, 1.25]} />
            <meshBasicMaterial transparent opacity={0} depthTest={false} />
          </mesh>
        </>,
        screenGroup,
      )}
    </group>
  );
}

useGLTF.preload(gameBoyModel);
