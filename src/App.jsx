import { useState } from "react";
import Header from "./components/Header";
import LanguageSwitcher from "./components/LanguageSwitcher";
import { BentoGrid, BentoCard } from "./components/BentoGrid";
import ExperienceModal from "./components/ExperienceModal";
import ProjectsSection from "./components/ProjectsSection";
import { ContainerScroll } from "./components/ContainerScroll";
import { experiencesByLang } from "./data/experiences";
import { useLanguage } from "./context/languageContext";

import {
  FaCode,
  FaGamepad,
  FaLaptopCode,
  FaUsers,
  FaChartLine,
  FaGlobe,
  FaFileCode,
  FaMicrochip,
  FaReact,
  FaFileVideo,
  FaArrowRight,
  FaChalkboardUser,
  FaCalculator,
  FaArrowUp,
} from "react-icons/fa6";

const getIcon = (id) => {
  switch (id) {
    case "atlas-ej":
      return FaCode;
    case "kodland":
      return FaGamepad;
    case "aeds-monitor":
      return FaLaptopCode;
    case "caat-vp":
      return FaUsers;
    case "pibic":
      return FaChartLine;
    case "esf-english":
      return FaGlobe;
    case "microlins":
      return FaChalkboardUser;
    case "citinova":
      return FaCalculator;
    default:
      return FaCode;
  }
};

const pipelineIcons = [FaFileCode, FaMicrochip, FaReact, FaFileVideo];

// Configuração dos filtros com cores e IDs correspondentes
const filterMapping = {
  dev: {
    id: "dev",
    count: 3,
    colorClass: "cyan",
    activeBorder: "border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.4)]",
    btnActive: "bg-cyan-500/20 border-cyan-500 text-cyan-300",
    btnHover: "hover:border-cyan-500 hover:text-cyan-300",
    ids: ["atlas-ej", "kodland", "aeds-monitor"],
  },
  dados: {
    id: "dados",
    count: 2,
    colorClass: "fuchsia",
    activeBorder: "border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)]",
    btnActive: "bg-fuchsia-500/20 border-fuchsia-500 text-fuchsia-300",
    btnHover: "hover:border-fuchsia-500 hover:text-fuchsia-300",
    ids: ["pibic", "microlins"],
  },
  ensino: {
    id: "ensino",
    count: 5,
    colorClass: "amber",
    activeBorder: "border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]",
    btnActive: "bg-amber-500/20 border-amber-500 text-amber-300",
    btnHover: "hover:border-amber-500 hover:text-amber-300",
    ids: ["kodland", "aeds-monitor", "esf-english", "microlins", "citinova"],
  },
};

export default function App() {
  const { language, t } = useLanguage();
  const [selectedExpId, setSelectedExpId] = useState(null);
  const [activeFilter, setActiveFilter] = useState(null);

  const experiencesData = experiencesByLang[language];
  const timelineData = t.timeline.items;
  const pipelineSteps = t.tcc.steps.map((step, index) => ({
    ...step,
    icon: pipelineIcons[index],
  }));

  const selectedExpRaw = selectedExpId
    ? experiencesData.find((exp) => exp.id === selectedExpId)
    : null;
  const selectedExp = selectedExpRaw
    ? {
        ...selectedExpRaw,
        icon: selectedExpRaw.icon || getIcon(selectedExpRaw.id),
      }
    : null;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Lógica de ordenação: Cartões filtrados vão para o topo
  const displayExperiences = (() => {
    if (!activeFilter) return experiencesData;
    const matched = [];
    const unmatched = [];
    experiencesData.forEach((exp) => {
      if (filterMapping[activeFilter].ids.includes(exp.id)) {
        matched.push(exp);
      } else {
        unmatched.push(exp);
      }
    });
    return [...matched, ...unmatched];
  })();

  return (
    <div className="min-h-screen font-sans bg-slate-950 text-slate-100 bg-dots flex flex-col">
      {/* 0. SELETOR DE IDIOMA */}
      <div className="w-[90%] max-w-[1400px] mx-auto pt-4 sm:pt-6 flex justify-end relative z-30">
        <LanguageSwitcher />
      </div>

      {/* 1. HEADER */}
      <div className="w-[90%] max-w-[1400px] mx-auto pt-2 sm:pt-4">
        <Header />
      </div>

      {/* 2. TIMELINE INTERATIVA */}
      <div className="w-[90%] max-w-5xl mx-auto my-12 relative z-10">
        <h2 className="text-2xl font-bold text-emerald-400 text-center mb-12">
          {t.timeline.heading}
        </h2>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between relative px-0 md:px-4">
          {/* Linha conectora de fundo (cinza) perfeitamente centrada aos 14px */}
          <div className="absolute left-[14px] md:left-4 right-auto md:right-4 top-[14px] w-1 md:w-auto h-full md:h-1 bg-slate-800 -z-10 rounded-full"></div>

          {/* Linha de progresso (verde) - h-[78%] no mobile para afastar do 2027 */}
          <div className="absolute left-[14px] md:left-4 top-[14px] w-1 md:w-[85%] h-[78%] md:h-1 bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)] -z-10 rounded-full flex flex-col md:flex-row items-center justify-end md:items-center md:justify-end">
            {/* Bolinha indicadora do momento atual com alinhamento exato */}
            <div className="absolute -bottom-1 md:bottom-auto md:-right-1.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-950 shadow-[0_0_10px_rgba(16,185,129,0.8)] z-10 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:top-1/2 md:-translate-y-1/2"></div>
          </div>

          {timelineData.map((item, index) => {
            const isPast = index < 4;
            return (
              <div
                key={index}
                onClick={() =>
                  document
                    .getElementById("experiencias")
                    .scrollIntoView({ behavior: "smooth" })
                }
                className="relative group cursor-pointer flex flex-row md:flex-col items-start md:items-center mb-8 md:mb-0 last:mb-0 md:w-32 w-full gap-4 md:gap-0"
              >
                {/* Wrapper da bolinha que fixa o centro em 16px */}
                <div className="shrink-0 w-8 h-8 flex items-center justify-center">
                  <div
                    className={`w-6 h-6 rounded-full border-2 border-emerald-400 group-hover:scale-125 transition-all duration-300 z-10 flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0)] group-hover:shadow-[0_0_15px_rgba(16,185,129,0.5)] ${
                      isPast
                        ? "bg-emerald-500"
                        : "bg-slate-950 group-hover:bg-emerald-400"
                    }`}
                  ></div>
                </div>

                <div className="flex flex-col md:items-center mt-1 md:mt-4 text-left md:text-center pb-2 md:pb-0">
                  <span
                    className={`text-sm font-mono group-hover:text-emerald-400 transition-colors ${
                      isPast ? "text-emerald-300/90" : "text-slate-400"
                    }`}
                  >
                    {item.date}
                  </span>

                  <span className="md:hidden text-xs text-slate-300 mt-1.5 pr-4 leading-relaxed">
                    {item.role}
                  </span>
                </div>

                <div className="hidden md:block absolute bottom-full mb-6 md:mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none w-max max-w-[260px] text-center z-20">
                  <div className="bg-slate-800 text-slate-200 text-xs md:text-sm p-3 rounded-lg shadow-xl border border-emerald-500/30 leading-relaxed">
                    {item.role}
                  </div>
                  <div className="w-3 h-3 bg-slate-800 border-b border-r border-emerald-500/30 transform rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2"></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. OBJETIVO E DISPONIBILIDADE */}
      <div className="w-[90%] max-w-3xl mx-auto mt-8 mb-16 relative z-10">
        <div className="bg-slate-900/60 backdrop-blur-md border border-emerald-500/20 rounded-2xl p-6 md:p-8 shadow-lg shadow-emerald-900/10 transition-all hover:border-emerald-500/40">
          <h2 className="text-emerald-400 text-center font-mono text-sm mb-6 uppercase tracking-widest flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-emerald-500/30"></span>
            {t.objective.heading}
            <span className="w-8 h-px bg-emerald-500/30"></span>
          </h2>
          <p className="text-slate-300 text-justify text-lg md:text-xl leading-relaxed">
            {t.objective.part1}
            <strong className="text-emerald-300 font-semibold">
              {t.objective.highlight}
            </strong>
            {t.objective.part2}
            <i>{t.objective.thesis}</i>
            {t.objective.part3}
          </p>
        </div>
      </div>

      {/* 4. GALERIA DE PROJETOS */}
      <ProjectsSection />

      {/* 5. CARDS DE EXPERIÊNCIAS COM FILTROS */}
      <div
        id="experiencias"
        className="w-[90%] max-w-[1400px] mx-auto py-16 flex flex-col gap-6 relative z-10"
      >
        <h2 className="text-2xl font-bold text-emerald-400 text-center mb-2">
          {t.experiences.heading}
        </h2>

        {/* Botões de Filtro */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {Object.values(filterMapping).map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(isActive ? null : filter.id)}
                className={`px-5 py-2 rounded-full border text-sm font-mono transition-all duration-300 cursor-pointer ${
                  isActive
                    ? filter.btnActive
                    : `bg-slate-900 border-slate-700 text-slate-400 ${filter.btnHover}`
                }`}
              >
                {t.experiences.filters[filter.id]}{" "}
                <span className="opacity-70">({filter.count})</span>
              </button>
            );
          })}
        </div>

        {/* Grelha Ordenada e Destacada */}
        <BentoGrid className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-500">
          {displayExperiences.map((exp) => {
            const resolvedIcon = exp.icon || getIcon(exp.id);

            let highlightClasses = "";
            if (activeFilter) {
              const isMatch = filterMapping[activeFilter].ids.includes(exp.id);
              if (isMatch) {
                highlightClasses = `${filterMapping[activeFilter].activeBorder} scale-100 z-10`;
              } else {
                highlightClasses =
                  "border-slate-800/30 opacity-40 scale-[0.98] grayscale-[50%]";
              }
            }

            return (
              <BentoCard
                key={exp.id}
                name={exp.title}
                description={exp.description || exp.summary}
                badge={exp.category}
                ctaLabel={t.experiences.viewDetails}
                Icon={resolvedIcon}
                className={`col-span-1 transition-all duration-500 ease-in-out ${highlightClasses}`}
                onClick={() => setSelectedExpId(exp.id)}
              />
            );
          })}
        </BentoGrid>
      </div>

      {/* 5. TCC NO 3D */}
      <div className="flex flex-col overflow-hidden w-full mb-12">
        <ContainerScroll
          titleComponent={
            <div className="flex flex-col items-center justify-center gap-3 sm:gap-4 px-2 sm:px-4 pb-2 sm:pb-4 mt-2 sm:mt-6">
              <span className="w-fit px-4 py-1.5 sm:px-6 sm:py-2 rounded-full border border-emerald-500/80 text-emerald-400 text-xs sm:text-sm md:text-base font-mono font-bold bg-emerald-400/10 mb-2 sm:mb-4">
                {t.tcc.badge}
              </span>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-slate-100 tracking-tight leading-tight max-w-4xl text-center">
                {t.tcc.title}
                <span className="text-slate-400 text-base sm:text-xl md:text-3xl mt-2 sm:mt-4 block font-normal leading-relaxed">
                  {t.tcc.subtitle}
                </span>
              </h1>
              <p className="text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed max-w-3xl text-center mt-3 sm:mt-6">
                {t.tcc.description}
              </p>
            </div>
          }
        >
          <div className="h-full w-full bg-slate-900/80 flex flex-col items-center justify-center p-3 sm:p-6 md:p-8 lg:p-12 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(204,189,158,0.08),transparent_70%)] pointer-events-none" />
            <div className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-4 sm:gap-6 lg:gap-10">
              <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs sm:text-sm border-b border-slate-800 pb-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {t.tcc.pipelineHeading}
              </div>
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between w-full gap-2 sm:gap-3 lg:gap-2 max-w-md lg:max-w-none mx-auto">
                {pipelineSteps.map((item, index) => (
                  <div
                    key={item.step}
                    className="contents lg:flex lg:flex-1 lg:items-center"
                  >
                    <div
                      className={`flex flex-row lg:flex-col items-center lg:justify-center p-2.5 sm:p-3.5 lg:p-5 rounded-xl w-full lg:w-full lg:flex-1 shadow-lg transition-all duration-300 gap-3 lg:gap-3 group ${item.highlight ? "bg-slate-950/90 border border-emerald-500/40 shadow-[0_0_20px_rgba(204,189,158,0.12)] hover:border-emerald-400" : "bg-slate-950/70 border border-slate-800 hover:border-emerald-500/30"}`}
                    >
                      <div
                        className={`p-2 sm:p-2.5 lg:p-3 rounded-lg shrink-0 flex items-center justify-center transition-colors ${item.highlight ? "bg-emerald-400/10 text-emerald-400 border border-emerald-500/30" : "bg-slate-900 text-slate-400 border border-slate-800 group-hover:text-emerald-400"}`}
                      >
                        <item.icon
                          className={`text-xl sm:text-2xl lg:text-3xl ${item.highlight ? "animate-pulse" : ""}`}
                        />
                      </div>
                      <div className="flex-1 lg:flex-none flex flex-col items-start lg:items-center text-left lg:text-center min-w-0">
                        <span className="text-[10px] sm:text-xs font-mono text-slate-400 uppercase tracking-wider">
                          {item.phase}
                        </span>
                        <div className="text-xs sm:text-sm lg:text-base font-bold text-emerald-400 truncate w-full">
                          {item.title}
                        </div>
                        <p className="hidden md:block lg:block text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                          {item.desc}
                        </p>
                      </div>
                      <span className="shrink-0 text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-emerald-400/10 text-emerald-400 border border-emerald-500/20">
                        {item.badge}
                      </span>
                    </div>
                    {index < pipelineSteps.length - 1 && (
                      <div className="flex items-center justify-center shrink-0 py-0.5 lg:py-0 lg:px-1 self-center">
                        <FaArrowRight className="text-emerald-500/60 rotate-90 lg:rotate-0 text-xs sm:text-sm shrink-0 transition-transform" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ContainerScroll>
      </div>

      {/* 6. RODAPÉ */}
      <footer className="w-full border-t border-slate-800 mt-auto bg-slate-950/80 backdrop-blur-sm relative z-10 py-6">
        <div className="w-[90%] max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm font-mono text-center md:text-left">
            © {new Date().getFullYear()} {t.footer.copyright}
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-400/10 hover:border-emerald-400 transition-all duration-300 text-sm font-semibold group shadow-lg cursor-pointer"
          >
            {t.footer.backToTop}
            <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </footer>

      {/* Modal de Experiências */}
      <ExperienceModal
        experience={selectedExp}
        isOpen={!!selectedExp}
        onClose={() => setSelectedExpId(null)}
      />
    </div>
  );
}
