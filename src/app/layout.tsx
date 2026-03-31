import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ClerkProvider, SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI Job Application Copilot — ATS Resume Analyzer",
  description:
    "Optimize your resume with AI-powered ATS scoring, keyword analysis, tailored suggestions, and auto-generated cover letters. Land more interviews.",
  keywords: ["ATS", "resume", "job application", "AI", "cover letter", "career"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <ClerkProvider>
          <header className="absolute top-0 right-0 p-4 z-50 flex items-center gap-4 text-sm font-medium">
            <Show when="signed-out">
              <SignInButton mode="modal" fallbackRedirectUrl="/">
                <button className="px-4 py-2 text-white hover:text-violet-400 transition-colors">Sign In</button>
              </SignInButton>
              <SignUpButton mode="modal" fallbackRedirectUrl="/">
                <button className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-lg shadow-violet-500/25">Sign Up</button>
              </SignUpButton>
            </Show>
            <Show when="signed-in">
              <UserButton />
            </Show>
          </header>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
