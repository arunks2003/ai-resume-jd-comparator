import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@clerk/nextjs/server";
import { generateCacheKey, getCachedResult, setCachedResult } from "@/lib/redis";
import { extractStructuredResume, analyzeResume } from "@/lib/langchain";
import { checkAccess } from "@/lib/access";
import { logUsage } from "@/lib/supabase";

export async function POST(request: NextRequest) {
  try {
    const headersList = await headers();
    const forwarded = headersList.get("x-forwarded-for");
    const ip = forwarded?.split(",")[0]?.trim() || "127.0.0.1";

    const { userId } = await auth();

    const access = await checkAccess(userId, ip);

    if (!access.allowed) {
      return NextResponse.json(
        {
          error: access.message,
          requiresLogin: access.requiresLogin,
          requiresUpgrade: access.requiresUpgrade,
          tier: access.tier,
        },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { resumeText, jobDescription } = body;

    if (!resumeText || typeof resumeText !== "string") {
      return NextResponse.json(
        { error: "Resume text is required." },
        { status: 400 }
      );
    }

    if (!jobDescription || typeof jobDescription !== "string") {
      return NextResponse.json(
        { error: "Job description is required." },
        { status: 400 }
      );
    }

    const truncatedResume = resumeText.slice(0, 5000);
    const truncatedJd = jobDescription.slice(0, 3000);

    const cacheKey = generateCacheKey(truncatedResume, truncatedJd);

    const cached = await getCachedResult(cacheKey);
    if (cached) {
      const parsed = typeof cached === "string" ? JSON.parse(cached) : cached;

      if (userId) {
        await logUsage(userId, parsed.atsScore ?? null);
      }

      return NextResponse.json({
        ...parsed,
        cached: true,
        tier: access.tier,
      });
    }

    const structuredResume = await extractStructuredResume(truncatedResume);
    const analysis = await analyzeResume(structuredResume, truncatedJd);

    await setCachedResult(cacheKey, JSON.stringify(analysis));

    if (userId) {
      await logUsage(userId, analysis.atsScore);
    }

    return NextResponse.json({
      ...analysis,
      cached: false,
      tier: access.tier,
    });
  } catch (error) {
    console.error("Analysis error:", error);
    return NextResponse.json(
      { error: "Analysis failed. Please check your inputs and try again." },
      { status: 500 }
    );
  }
}
