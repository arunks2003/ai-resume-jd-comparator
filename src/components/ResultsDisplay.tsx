"use client";

interface AnalysisResult {
  atsScore: number;
  missingKeywords: string[];
  suggestions: string[];
  improvedPoints: string[];
  coverLetter: string;
  cached?: boolean;
  remaining?: number;
}

interface ResultsDisplayProps {
  results: AnalysisResult;
}

function ScoreRing({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 80) return { stroke: "#10b981", bg: "from-emerald-500/20 to-emerald-600/5", text: "text-emerald-400", label: "Excellent" };
    if (score >= 60) return { stroke: "#f59e0b", bg: "from-amber-500/20 to-amber-600/5", text: "text-amber-400", label: "Good" };
    if (score >= 40) return { stroke: "#f97316", bg: "from-orange-500/20 to-orange-600/5", text: "text-orange-400", label: "Fair" };
    return { stroke: "#ef4444", bg: "from-red-500/20 to-red-600/5", text: "text-red-400", label: "Needs Work" };
  };

  const color = getColor();

  return (
    <div className={`relative flex flex-col items-center justify-center p-8 rounded-3xl bg-gradient-to-br ${color.bg} border border-white/[0.06]`}>
      <svg className="w-36 h-36 -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" strokeWidth="6" className="text-white/[0.06]" />
        <circle
          cx="60" cy="60" r={radius} fill="none"
          stroke={color.stroke} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-5xl font-bold tabular-nums ${color.text}`}>{score}</span>
        <span className="text-xs text-gray-500 mt-1 uppercase tracking-wider">ATS Score</span>
      </div>
      <span className={`mt-4 text-sm font-medium ${color.text}`}>{color.label}</span>
    </div>
  );
}

function SectionCard({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-white/[0.03] border border-white/[0.06] p-6 space-y-4 hover:bg-white/[0.05] transition-colors duration-300">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider">{title}</h3>
      </div>
      {children}
    </div>
  );
}

export default function ResultsDisplay({ results }: ResultsDisplayProps) {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-3 mb-2">
        <div className="h-px flex-1 bg-gradient-to-r from-violet-500/50 to-transparent" />
        <h2 className="text-lg font-bold text-gray-200 tracking-tight">Analysis Results</h2>
        <div className="h-px flex-1 bg-gradient-to-l from-violet-500/50 to-transparent" />
      </div>

      {results.cached && (
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-xs text-violet-300">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Cached result — instant delivery, no API cost
        </div>
      )}

      <ScoreRing score={results.atsScore} />

      {results.missingKeywords.length > 0 && (
        <SectionCard
          title="Missing Keywords"
          icon={
            <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          }
        >
          <div className="flex flex-wrap gap-2">
            {results.missingKeywords.map((keyword, i) => (
              <span
                key={i}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-red-500/10 text-red-300 border border-red-500/20 hover:bg-red-500/20 transition-colors"
              >
                {keyword}
              </span>
            ))}
          </div>
        </SectionCard>
      )}

      {results.suggestions.length > 0 && (
        <SectionCard
          title="Suggestions"
          icon={
            <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
            </svg>
          }
        >
          <ul className="space-y-3">
            {results.suggestions.map((suggestion, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="mt-1 w-5 h-5 rounded-full bg-amber-500/15 text-amber-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{suggestion}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      {results.improvedPoints.length > 0 && (
        <SectionCard
          title="Improved Bullet Points"
          icon={
            <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
            </svg>
          }
        >
          <ul className="space-y-3">
            {results.improvedPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                <span className="leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      )}

      {results.coverLetter && (
        <SectionCard
          title="Tailored Cover Letter"
          icon={
            <svg className="w-4 h-4 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          }
        >
          <div className="relative">
            <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-line">
              {results.coverLetter}
            </p>
            <button
              onClick={() => navigator.clipboard.writeText(results.coverLetter)}
              className="mt-4 flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 text-violet-300 text-xs font-medium
                hover:bg-violet-500/20 transition-all duration-200 border border-violet-500/20"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9.75a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
              </svg>
              Copy to Clipboard
            </button>
          </div>
        </SectionCard>
      )}

      {results.remaining !== undefined && (
        <p className="text-center text-xs text-gray-600">
          {results.remaining} analysis{results.remaining !== 1 ? "es" : ""} remaining today
        </p>
      )}
    </div>
  );
}
