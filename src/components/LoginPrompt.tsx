"use client";

import { SignInButton, SignUpButton } from "@clerk/nextjs";

interface LoginPromptProps {
  onClose: () => void;
}

export default function LoginPrompt({ onClose }: LoginPromptProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl bg-[#12121a] border border-white/[0.08] p-8 shadow-2xl shadow-violet-500/10 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/[0.05] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.1] transition-all"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500/20 to-fuchsia-500/20 flex items-center justify-center">
            <svg className="w-8 h-8 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
            </svg>
          </div>

          <div>
            <h3 className="text-xl font-bold text-white">Sign in to continue</h3>
            <p className="text-sm text-gray-400 mt-2 leading-relaxed">
              You&apos;ve used your free analysis. Create an account to unlock more features.
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <SignInButton mode="modal" fallbackRedirectUrl="/">
              <button className="w-full py-3 px-6 rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm shadow-lg shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-[1.02] transition-all duration-300">Sign In</button>
            </SignInButton>
            <SignUpButton mode="modal" fallbackRedirectUrl="/">
              <button className="w-full py-3 px-6 rounded-2xl bg-white/[0.05] border border-white/[0.1] text-gray-300 font-medium text-sm hover:bg-white/[0.08] hover:border-white/[0.15] transition-all duration-300">Create Account</button>
            </SignUpButton>
          </div>

          <p className="text-[11px] text-gray-600">Free account includes 1 resume analysis</p>
        </div>
      </div>
    </div>
  );
}
