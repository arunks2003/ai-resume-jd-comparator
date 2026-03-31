import { HumanMessage, SystemMessage } from "@langchain/core/messages";
import llm from "./openai";

export interface StructuredResume {
  name: string;
  skills: string[];
  experience: {
    company: string;
    role: string;
    duration: string;
    points: string[];
  }[];
  projects: string[];
  education: string[];
}

export interface AnalysisResult {
  atsScore: number;
  missingKeywords: string[];
  suggestions: string[];
  improvedPoints: string[];
  coverLetter: string;
}

function safeJsonParse<T>(text: string): T {
  let cleaned = text.trim();

  const jsonMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    cleaned = jsonMatch[1].trim();
  }

  const braceStart = cleaned.indexOf("{");
  const braceEnd = cleaned.lastIndexOf("}");
  if (braceStart !== -1 && braceEnd !== -1) {
    cleaned = cleaned.slice(braceStart, braceEnd + 1);
  }

  return JSON.parse(cleaned) as T;
}

export async function extractStructuredResume(
  resumeText: string
): Promise<StructuredResume> {
  const truncated = resumeText.slice(0, 5000);

  const response = await llm.invoke([
    new SystemMessage(
      `You are a resume parser. Extract structured data from the resume text.
Return ONLY valid JSON with this exact schema, no extra text:
{
  "name": "string",
  "skills": ["string"],
  "experience": [{"company":"string","role":"string","duration":"string","points":["string"]}],
  "projects": ["string"],
  "education": ["string"]
}
Keep values concise. If a field is not found, use empty string or empty array.`
    ),
    new HumanMessage(truncated),
  ]);

  const content =
    typeof response.content === "string"
      ? response.content
      : JSON.stringify(response.content);

  return safeJsonParse<StructuredResume>(content);
}

export async function analyzeResume(
  structuredResume: StructuredResume,
  jobDescription: string
): Promise<AnalysisResult> {
  const truncatedJd = jobDescription.slice(0, 3000);

  const response = await llm.invoke([
    new SystemMessage(
      `You are an expert ATS (Applicant Tracking System) analyzer and career coach.
Analyze the candidate's resume against the job description.
Return ONLY valid JSON with this exact schema, no extra text:
{
  "atsScore": number (0-100),
  "missingKeywords": ["string"] (important keywords from JD missing in resume, max 10),
  "suggestions": ["string"] (actionable improvement tips, max 5),
  "improvedPoints": ["string"] (rewritten bullet points tailored to JD, max 5),
  "coverLetter": "string" (professional tailored cover letter, 200 words max)
}
Be specific and actionable. Score fairly based on real keyword and skill matching.`
    ),
    new HumanMessage(
      `RESUME DATA:\n${JSON.stringify(structuredResume)}\n\nJOB DESCRIPTION:\n${truncatedJd}`
    ),
  ]);

  const content =
    typeof response.content === "string"
      ? response.content
      : JSON.stringify(response.content);

  return safeJsonParse<AnalysisResult>(content);
}
