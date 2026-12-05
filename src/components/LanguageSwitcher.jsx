import { useLanguage } from "../context/languageContext";

function BrazilFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-6 h-4 rounded-[3px] shadow-sm shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#009C3B" />
      <polygon points="12,2 22,8 12,14 2,8" fill="#FFDF00" />
      <circle cx="12" cy="8" r="3.6" fill="#002776" />
      <path
        d="M8.6 7.4a4.2 4.2 0 0 1 6.8 1.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function UsaFlag() {
  return (
    <svg
      viewBox="0 0 24 16"
      className="w-6 h-4 rounded-[3px] shadow-sm shrink-0"
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#FFFFFF" />
      <rect y="0" width="24" height="1.23" fill="#B22234" />
      <rect y="2.46" width="24" height="1.23" fill="#B22234" />
      <rect y="4.92" width="24" height="1.23" fill="#B22234" />
      <rect y="7.38" width="24" height="1.23" fill="#B22234" />
      <rect y="9.84" width="24" height="1.23" fill="#B22234" />
      <rect y="12.3" width="24" height="1.23" fill="#B22234" />
      <rect y="14.77" width="24" height="1.23" fill="#B22234" />
      <rect width="10.5" height="8.61" fill="#3C3B6E" />
      <g fill="#FFFFFF">
        <circle cx="2" cy="1.8" r="0.55" />
        <circle cx="4.3" cy="1.8" r="0.55" />
        <circle cx="6.6" cy="1.8" r="0.55" />
        <circle cx="8.9" cy="1.8" r="0.55" />
        <circle cx="3.15" cy="3.4" r="0.55" />
        <circle cx="5.45" cy="3.4" r="0.55" />
        <circle cx="7.75" cy="3.4" r="0.55" />
        <circle cx="2" cy="5.0" r="0.55" />
        <circle cx="4.3" cy="5.0" r="0.55" />
        <circle cx="6.6" cy="5.0" r="0.55" />
        <circle cx="8.9" cy="5.0" r="0.55" />
        <circle cx="3.15" cy="6.6" r="0.55" />
        <circle cx="5.45" cy="6.6" r="0.55" />
        <circle cx="7.75" cy="6.6" r="0.55" />
      </g>
    </svg>
  );
}

export default function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.languageSwitcher.ariaLabel}
      className="inline-flex items-center gap-1.5 p-1 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-lg"
    >
      <button
        type="button"
        onClick={() => setLanguage("pt")}
        aria-label={t.languageSwitcher.ptLabel}
        aria-pressed={language === "pt"}
        title="Português (Brasil)"
        className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
          language === "pt"
            ? "bg-emerald-400/15 border border-emerald-400/70 shadow-[0_0_10px_rgba(216,204,178,0.25)] scale-105"
            : "border border-transparent opacity-60 hover:opacity-100 hover:bg-slate-800/70"
        }`}
      >
        <BrazilFlag />
      </button>

      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-label={t.languageSwitcher.enLabel}
        aria-pressed={language === "en"}
        title="English (US)"
        className={`p-1.5 rounded-full transition-all duration-200 cursor-pointer flex items-center justify-center ${
          language === "en"
            ? "bg-emerald-400/15 border border-emerald-400/70 shadow-[0_0_10px_rgba(216,204,178,0.25)] scale-105"
            : "border border-transparent opacity-60 hover:opacity-100 hover:bg-slate-800/70"
        }`}
      >
        <UsaFlag />
      </button>
    </div>
  );
}
