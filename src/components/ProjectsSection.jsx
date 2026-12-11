import { useState } from "react";
import {
  FaArrowUpRightFromSquare,
  FaFilePdf,
  FaImages,
  FaDatabase,
  FaCircleInfo,
} from "react-icons/fa6";
import { useLanguage } from "../context/languageContext";
import { projectsByLang } from "../data/projects";
import ProjectModal from "./ProjectModal";

export default function ProjectsSection() {
  const { language, t } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [heroMediaIndex, setHeroMediaIndex] = useState(0);

  const projects = projectsByLang[language];
  const featuredProject = projects[0];
  const gridProjects = projects.slice(1);

  const selectedProject = selectedProjectId
    ? projects.find((proj) => proj.id === selectedProjectId) || null
    : null;

  const heroMedia =
    featuredProject?.media?.[heroMediaIndex] || featuredProject?.media?.[0];

  const formatMediaBadge = (count) => {
    if (count === 1) return t.projects.mediaCountSingular;
    return `${count} ${t.projects.mediaCountSuffix}`;
  };

  return (
    <section
      id="projetos"
      className="w-[90%] max-w-[1400px] mx-auto pt-16 pb-8 flex flex-col gap-8 relative z-10"
    >
      {/* Section Heading */}
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="text-2xl font-bold text-emerald-400">
          {t.projects.heading}
        </h2>
        <p className="text-slate-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
          {t.projects.subtitle}
        </p>
      </div>

      {/* Featured Hero Card (Item 1: Prometheus) */}
      {featuredProject && (
        <article
          onClick={() => setSelectedProjectId(featuredProject.id)}
          className="group relative rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Media Showcase Column */}
            <div
              className="lg:col-span-7 bg-slate-950/70 border-b lg:border-b-0 lg:border-r border-slate-800 p-4 sm:p-5 flex flex-col justify-between gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                onClick={() => setSelectedProjectId(featuredProject.id)}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800/80 bg-slate-950 cursor-pointer"
              >
                {heroMedia && (
                  <img
                    src={heroMedia.src}
                    alt={`${featuredProject.title} — ${heroMedia.label}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                )}

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-xs font-mono font-semibold bg-slate-950/85 border border-emerald-500/40 text-emerald-400 backdrop-blur-sm">
                  {featuredProject.order} • {t.projects.featuredBadge}
                </span>
              </div>

              {/* Quick Switcher between UI and Relational DB screenshots */}
              {featuredProject.media.length > 1 && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {featuredProject.media.map((item, idx) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setHeroMediaIndex(idx)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all cursor-pointer ${
                          idx === heroMediaIndex
                            ? "bg-emerald-400/15 border-emerald-400 text-emerald-400 font-semibold"
                            : "bg-slate-900 border-slate-800 text-slate-400 hover:border-emerald-500/40 hover:text-slate-200"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {heroMedia?.caption}
                  </span>
                </div>
              )}
            </div>

            {/* Content Column */}
            <div className="lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-semibold text-emerald-400 bg-emerald-400/10 w-fit px-2.5 py-1 rounded-md">
                    {featuredProject.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {featuredProject.subtitle}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
                  {featuredProject.title}
                </h3>

                {featuredProject.role && (
                  <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-emerald-500/25 text-xs sm:text-sm text-emerald-300 font-medium">
                    <FaDatabase className="text-emerald-400 mt-0.5 shrink-0" />
                    <span>{featuredProject.role}</span>
                  </div>
                )}

                <p className="text-slate-300 text-sm leading-relaxed text-justify">
                  {featuredProject.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-slate-950/70 border border-slate-800 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-800/80">
                {featuredProject.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-400/15 border border-emerald-400/50 text-emerald-400 hover:bg-emerald-400/25 hover:border-emerald-400 text-xs sm:text-sm font-semibold transition-all duration-300"
                  >
                    <FaArrowUpRightFromSquare className="text-xs" />
                    {link.label}
                  </a>
                ))}

                <span className="text-emerald-400 text-xs sm:text-sm font-medium flex items-center gap-1.5 ml-auto group-hover:translate-x-1 transition-transform">
                  {t.projects.viewDetails}
                  <span className="text-base leading-none">→</span>
                </span>
              </div>
            </div>
          </div>
        </article>
      )}

      {/* 2x2 Grid (Items 2 to 5 in exact required order) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {gridProjects.map((project) => {
          const preview = project.media?.[0];
          const mediaCount = project.media?.length || 0;

          return (
            <article
              key={project.id}
              onClick={() => setSelectedProjectId(project.id)}
              className="group flex flex-col justify-between overflow-hidden rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              {/* Top Media Preview */}
              <div>
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 ${
                    preview?.isLight ? "p-2.5 bg-slate-950/75" : "bg-slate-950"
                  }`}
                >
                  {preview && (
                    <img
                      src={preview.src}
                      alt={`${project.title} — ${preview.label}`}
                      className={`w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] ${
                        preview.isLight ? "rounded-lg border border-slate-800/60" : ""
                      }`}
                    />
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-md text-[11px] font-mono font-semibold bg-slate-950/85 border border-emerald-500/35 text-emerald-400 backdrop-blur-sm">
                      {project.order} • {project.category}
                    </span>

                    <div className="flex items-center gap-1.5">
                      {project.futureNote && (
                        <span className="px-2 py-1 rounded-md text-[11px] font-mono bg-slate-950/85 border border-amber-500/40 text-amber-300 backdrop-blur-sm">
                          {t.projects.futureTag}
                        </span>
                      )}
                      {mediaCount > 0 && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md text-[11px] font-mono bg-slate-950/85 border border-slate-700 text-slate-200 backdrop-blur-sm">
                          <FaImages className="text-emerald-400 text-[10px]" />
                          {formatMediaBadge(mediaCount)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Text Body */}
                <div className="p-5 sm:p-6 pb-3 flex flex-col gap-2.5">
                  <div className="text-xs font-mono text-slate-400">
                    {project.subtitle}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-snug">
                    {project.title}
                  </h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  {project.futureNote && (
                    <div className="flex items-center gap-2 text-[11px] sm:text-xs text-amber-300/90 bg-amber-500/10 border border-amber-500/20 rounded-lg px-3 py-1.5 mt-1">
                      <FaCircleInfo className="shrink-0" />
                      <span>{project.futureNote}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 sm:px-6 pb-5 pt-2 flex flex-col gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-slate-950/60 border border-slate-800 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
                  {project.links && project.links.length > 0 ? (
                    <a
                      href={project.links[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400/10 border border-emerald-400/40 text-emerald-400 hover:bg-emerald-400/20 text-xs font-semibold transition-colors"
                    >
                      {project.links[0].kind === "pdf" ? (
                        <FaFilePdf className="text-xs" />
                      ) : (
                        <FaArrowUpRightFromSquare className="text-xs" />
                      )}
                      {project.links[0].label}
                    </a>
                  ) : (
                    <span />
                  )}

                  <span className="text-emerald-400 text-xs sm:text-sm font-medium flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                    {t.projects.viewDetails}
                    <span className="text-base leading-none transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Project Details & Gallery Modal */}
      <ProjectModal
        key={selectedProject?.id || "closed"}
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}
