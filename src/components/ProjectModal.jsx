import { useEffect, useState } from "react";
import {
  FaXmark,
  FaArrowUpRightFromSquare,
  FaFilePdf,
  FaExpand,
  FaImages,
  FaCircleInfo,
  FaDatabase,
} from "react-icons/fa6";
import { useLanguage } from "../context/languageContext";

const getLinkIcon = (kind) => {
  switch ((kind || "").toLowerCase()) {
    case "pdf":
      return <FaFilePdf />;
    default:
      return <FaArrowUpRightFromSquare />;
  }
};

export default function ProjectModal({ project, isOpen, onClose }) {
  const { t } = useLanguage();
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  // Prevent body scroll while modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Close lightbox zoom first on Escape, otherwise close modal
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isZoomed, onClose]);

  if (!isOpen || !project) return null;

  const mediaList = project.media || [];
  const currentMedia = mediaList[activeMediaIndex] || mediaList[0];

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-slate-950 border border-emerald-500/30 rounded-2xl shadow-2xl p-5 sm:p-7 md:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-full transition-colors cursor-pointer"
            aria-label={t.projects.modal.closeAriaLabel}
          >
            <FaXmark className="text-xl" />
          </button>

          {/* Header */}
          <div className="pr-10 mb-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-400/10 border border-emerald-500/30 px-2.5 py-1 rounded-md">
                {project.order} • {project.category}
              </span>
              {project.futureNote && (
                <span className="text-xs font-mono text-amber-300 bg-amber-500/10 border border-amber-500/30 px-2.5 py-1 rounded-md">
                  {t.projects.futureTag}
                </span>
              )}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 leading-tight">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="text-emerald-400/90 font-mono text-xs sm:text-sm mt-1">
                {project.subtitle}
              </p>
            )}
          </div>

          {/* Role callout when applicable */}
          {project.role && (
            <div className="mb-6 flex items-start gap-3 px-4 py-3 rounded-xl bg-slate-900/90 border border-emerald-500/30 text-sm text-slate-200">
              <FaDatabase className="text-emerald-400 mt-0.5 shrink-0" />
              <span className="font-medium">{project.role}</span>
            </div>
          )}

          {/* Media gallery */}
          {currentMedia && (
            <div className="mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-2">
                  <FaImages className="text-emerald-400" />
                  {t.projects.modal.galleryHeading}
                </h4>

                {mediaList.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {mediaList.map((item, idx) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveMediaIndex(idx)}
                        className={`px-3 py-1 rounded-full text-xs font-mono border transition-all cursor-pointer ${
                          idx === activeMediaIndex
                            ? "bg-emerald-400/15 border-emerald-400 text-emerald-400 font-semibold"
                            : "bg-slate-900 border-slate-800 text-slate-400 hover:border-emerald-500/40 hover:text-slate-200"
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/80 overflow-hidden">
                <div
                  className={`relative group flex items-center justify-center ${
                    currentMedia.isLight ? "p-2 sm:p-3 bg-slate-900" : "bg-slate-950"
                  }`}
                >
                  <img
                    src={currentMedia.src}
                    alt={`${project.title} — ${currentMedia.label}`}
                    onClick={() => setIsZoomed(true)}
                    className="w-full max-h-[420px] object-contain rounded-lg cursor-zoom-in"
                  />
                  <button
                    type="button"
                    onClick={() => setIsZoomed(true)}
                    className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/85 border border-slate-700 text-xs font-mono text-slate-200 hover:border-emerald-400 hover:text-emerald-400 transition-colors shadow-lg cursor-pointer"
                  >
                    <FaExpand className="text-[11px]" />
                    {t.projects.modal.expandImage}
                  </button>
                </div>

                {currentMedia.caption && (
                  <div className="px-4 py-2.5 border-t border-slate-800 text-xs sm:text-sm text-slate-300 bg-slate-900/60">
                    <span className="font-mono text-emerald-400 mr-2">
                      [{currentMedia.label}]
                    </span>
                    {currentMedia.caption}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-3 mb-6">
            <p className="text-slate-200 text-justify text-base sm:text-lg leading-relaxed">
              {project.summary}
            </p>
            {project.details && (
              <p className="text-slate-400 text-justify text-sm sm:text-base leading-relaxed">
                {project.details}
              </p>
            )}
          </div>

          {/* Future expansion notice (BI) */}
          {project.futureNote && (
            <div className="mb-6 flex items-start gap-3 px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-200 text-sm">
              <FaCircleInfo className="text-amber-300 mt-0.5 shrink-0" />
              <span>{project.futureNote}</span>
            </div>
          )}

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-3">
                {t.projects.modal.highlightsHeading}
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-3">
                {t.projects.modal.stackHeading}
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-slate-900 border border-slate-800 text-emerald-400 rounded-full text-xs sm:text-sm font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* External / PDF Links */}
          {project.links && project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-800">
              {project.links.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-400/15 border border-emerald-400/50 text-emerald-400 hover:bg-emerald-400/25 hover:border-emerald-400 font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg"
                >
                  {getLinkIcon(link.kind)}
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {isZoomed && currentMedia && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setIsZoomed(false)}
        >
          <button
            type="button"
            onClick={() => setIsZoomed(false)}
            className="absolute top-4 right-4 flex items-center gap-2 px-3 py-2 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-emerald-400 hover:border-emerald-400 text-xs font-mono cursor-pointer"
          >
            <FaXmark className="text-base" />
            {t.projects.modal.closeZoom}
          </button>

          <div
            className="max-w-6xl w-full flex flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentMedia.src}
              alt={`${project.title} — ${currentMedia.label}`}
              className="max-h-[85vh] w-auto max-w-full object-contain rounded-xl border border-slate-800 shadow-2xl bg-slate-950"
            />
            <p className="text-xs sm:text-sm font-mono text-slate-300 text-center">
              <span className="text-emerald-400 mr-2">
                {currentMedia.label}:
              </span>
              {currentMedia.caption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
