"use client";

import { useState, useCallback, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import FileUpload from "@/components/FileUpload";
import JobDescriptionInput from "@/components/JobDescriptionInput";
import ResultsDisplay from "@/components/ResultsDisplay";
import LoginPrompt from "@/components/LoginPrompt";
import UpgradePrompt from "@/components/UpgradePrompt";

interface AnalysisResult {
  atsScore: number;
  missingKeywords: string[];
  suggestions: string[];
  improvedPoints: string[];
  coverLetter: string;
  cached?: boolean;
  tier?: string;
}

export default function Home() {
  const { isSignedIn, user } = useUser();
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState<string | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [results, setResults] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [showUpgradePrompt, setShowUpgradePrompt] = useState(false);

  useEffect(() => {
    if (isSignedIn && user) {
      fetch("/api/sync-user", { method: "POST" }).catch(console.error);
    }
  }, [isSignedIn, user]);

  const handleFileProcessed = useCallback((text: string, fileName: string) => {
    setResumeText(text);
    setResumeFileName(fileName);
    setError(null);
  }, []);

  const handleAnalyze = async () => {
    if (!resumeText) {
      setError("Please upload your resume first.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please paste the job description.");
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, jobDescription }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.requiresLogin) {
          setShowLoginPrompt(true);
          return;
        }
        if (data.requiresUpgrade) {
          setShowUpgradePrompt(true);
          return;
        }
        throw new Error(data.error || "Analysis failed");
      }

      setResults(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const isReady = resumeText.length > 0 && jobDescription.trim().length > 0;

  return (
    <div className="relative min-h-screen bg-grid">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/[0.07] rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] bg-fuchsia-600/[0.05] rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10">
        <header className="border-b border-white/[0.06] bg-black/20 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-white">
                  AI Job Copilot
                </h1>
                <p className="text-[11px] text-gray-500 tracking-wide uppercase">ATS Resume Analyzer</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                href="/pricing"
                className="text-xs font-medium text-gray-400 hover:text-violet-400 transition-colors"
              >
                Pricing
              </Link>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] text-emerald-400 font-medium">
                  {isSignedIn ? "Signed In" : "Online"}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-6 py-12">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">
              <span className="text-gradient">Optimize</span>{" "}
              <span className="text-white">your resume</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Upload your resume and paste the job description. Our AI analyzes ATS compatibility,
              identifies missing keywords, and generates tailored improvements.
            </p>
          </div>

          <div className="glass rounded-3xl p-6 sm:p-8 glow-violet space-y-6">
            <FileUpload
              onFileProcessed={handleFileProcessed}
              isLoading={loading}
            />

            {resumeFileName && (
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/8 border border-emerald-500/15">
                <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-xs text-emerald-400 font-medium">
                  {resumeFileName} — {resumeText.length.toLocaleString()} characters extracted
                </span>
              </div>
            )}

            <JobDescriptionInput
              value={jobDescription}
              onChange={setJobDescription}
              isLoading={loading}
            />

            {error && (
              <div className="flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                <svg className="w-5 h-5 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            <button
              id="analyze-button"
              onClick={handleAnalyze}
              disabled={!isReady || loading}
              className={`w-full relative py-4 px-6 rounded-2xl font-semibold text-sm tracking-wide transition-all duration-300 overflow-hidden
                ${isReady && !loading
                  ? "bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.01] active:scale-[0.99]"
                  : "bg-gray-800/50 text-gray-500 cursor-not-allowed"
                }
              `}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Analyzing your resume...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                  Analyze with AI
                </div>
              )}
            </button>
          </div>

          {results && (
            <div className="mt-8">
              <ResultsDisplay results={results} />
            </div>
          )}

          <footer className="mt-16 pb-8 text-center">
            <p className="text-xs text-gray-600">
              Built with GPT-4o-mini · {isSignedIn ? "Signed in" : "1 free analysis"} · Results cached for 24h
            </p>
          </footer>
        </main>
      </div>

      {showLoginPrompt && (
        <LoginPrompt onClose={() => setShowLoginPrompt(false)} />
      )}
      {showUpgradePrompt && (
        <UpgradePrompt onClose={() => setShowUpgradePrompt(false)} />
      )}
    </div>
  );
}
