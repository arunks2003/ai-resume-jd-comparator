import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="relative min-h-screen bg-grid">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-violet-600/[0.07] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10">
        <header className="border-b border-white/[0.06] bg-black/20 backdrop-blur-xl">
          <div className="max-w-4xl mx-auto px-6 py-5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-violet-300 transition-colors">AI Job Copilot</span>
            </Link>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
              <span className="text-gradient">Simple</span>{" "}
              <span className="text-white">pricing</span>
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
              Start free and upgrade when you need more power.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Free Plan */}
            <div className="rounded-3xl bg-white/[0.03] border border-white/[0.06] p-8 space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">Free</h3>
                <p className="text-sm text-gray-500 mt-1">Try it out</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$0</span>
                <span className="text-sm text-gray-500">forever</span>
              </div>
              <ul className="space-y-3">
                {[
                  "1 resume analysis",
                  "ATS score & keywords",
                  "AI suggestions",
                  "Cover letter generation",
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/">
                <button className="w-full py-3 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-gray-300 font-medium text-sm hover:bg-white/[0.08] transition-all mt-2">
                  Get Started
                </button>
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="relative rounded-3xl bg-gradient-to-br from-violet-500/10 to-fuchsia-500/5 border border-violet-500/30 p-8 space-y-6 glow-violet">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-[11px] font-bold text-white uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Pro</h3>
                <p className="text-sm text-gray-400 mt-1">For serious job seekers</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-white">$9</span>
                <span className="text-sm text-gray-500">/month</span>
              </div>
              <ul className="space-y-3">
                {[
                  "Unlimited resume analyses",
                  "Priority AI processing",
                  "Advanced keyword matching",
                  "Tailored cover letters",
                  "Resume history & tracking",
                  "Priority support",
                ].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <svg className="w-4 h-4 text-violet-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <button className="w-full py-3 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] transition-all mt-2">
                Coming Soon
              </button>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-xs text-gray-600">
              Contact us for custom enterprise plans
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
