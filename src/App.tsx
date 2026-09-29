import { Suspense, lazy, useEffect, useState } from "react";
import LoadingContent from "./components/Gameboy/LoadingContent";

const GameBoyScene = lazy(() => import("./components/Gameboy/GameBoyScene"));

const projects = [
  {
    title: "Game Boy Studio",
    year: "2025",
    description: "Portfolio immersif inspiré des consoles rétro et des visuels 3D.",
    stack: "React · Tailwind · Three.js",
  },
  {
    title: "Météo Glow",
    year: "2024",
    description: "Application météo visuelle avec animations, données dynamiques et interface claire.",
    stack: "React · API · Motion",
  },
  {
    title: "Mission Board",
    year: "2023",
    description: "Tableau de suivi de tâches pour gérer des projets à plusieurs étapes.",
    stack: "TypeScript · UI · UX",
  },
  {
    title: "Pixel Arcade",
    year: "2022",
    description: "Mini-projets interactifs, jeux et prototypes de mécanique de jeu.",
    stack: "JavaScript · Canvas · Game design",
  },
];

function App() {
  const [showConsole, setShowConsole] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [selectedProject, setSelectedProject] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");

    const handleChange = () => setIsMobile(mediaQuery.matches);
    handleChange();

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowConsole(true);
    }, 600);

    return () => window.clearTimeout(timer);
  }, []);

  const previousProject = () => {
    setSelectedProject((current) => (current === 0 ? projects.length - 1 : current - 1));
  };

  const nextProject = () => {
    setSelectedProject((current) => (current === projects.length - 1 ? 0 : current + 1));
  };

  const project = projects[selectedProject];

  return (
    <main className="grid min-h-screen place-items-center overflow-hidden bg-gradient-to-br from-[#fce9f2] via-[#f4cfe1] to-[#f2bfd9] p-5 md:p-16">
      <section className="grid w-full items-center gap-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="relative z-10 text-left">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.14em] text-[#a12d68] md:text-base">
            Portfolio · 42 Paris student
          </p>
          <h1 className="m-0 max-w-[10ch] text-5xl font-black leading-none tracking-[-0.08em] text-[#25121d] md:text-7xl lg:text-8xl">
            Bienvenue
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#654454] md:text-2xl md:leading-10">
            Je suis une développeuse passionnée par la création d'expériences interactives et immersives. Découvrez mes projets et mon parcours à travers ce portfolio.
          </p>
          <p className="mt-6 inline-flex rounded-full border border-[#57223d29] bg-white/40 px-5 py-3 font-mono text-sm font-semibold uppercase tracking-[0.08em] text-[#704056] md:text-base">
            Fais glisser la console pour l'observer en 3D.
          </p>
        </div>

        <div
          className="relative h-[430px] w-full overflow-hidden rounded-[2rem] border border-white/60 bg-white/20 shadow-[0_30px_80px_rgba(112,40,76,0.2)] active:cursor-grabbing md:h-[560px] lg:h-[680px]"
          aria-label="Modèle 3D d'une Game Boy Advance SP"
        >
          {showConsole && !isMobile ? (
            <Suspense
              fallback={<LoadingContent progress={0} message="Préparation de la scène 3D" />}
            >
              <GameBoyScene
                project={project}
                onPreviousProject={previousProject}
                onNextProject={nextProject}
              />
            </Suspense>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white/80 via-white/20 to-[#f4bfd9]/30 p-6 text-center text-[#4f3041]">
              <div className="max-w-xs">
                <p className="mb-3 font-mono text-sm font-bold uppercase tracking-[0.1em] text-[#a12d68]">
                  Prototype 01
                </p>
                <p className="font-mono text-lg leading-relaxed text-[#704056]">
                  Vue 3D optimisée pour les écrans plus grands.
                </p>
              </div>
            </div>
          )}

          <span className="pointer-events-none absolute bottom-5 right-5 rounded-lg bg-[#2b1721] px-4 py-2.5 font-mono text-sm font-bold uppercase tracking-[0.08em] text-white">
            Prototype 01
          </span>
        </div>
      </section>
    </main>
  );
}

export default App;
