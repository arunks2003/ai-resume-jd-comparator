import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";

export type FileType = "pdf" | "docx" | "unknown";

export function detectFileType(
  fileName: string,
  mimeType: string
): FileType {
  if (
    mimeType === "application/pdf" ||
    fileName.toLowerCase().endsWith(".pdf")
  ) {
    return "pdf";
  }

  if (
    mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    fileName.toLowerCase().endsWith(".docx")
  ) {
    return "docx";
  }

  return "unknown";
}

async function parsePdf(buffer: Buffer): Promise<string> {
  const parser = new PDFParse({ data: buffer });
  const result = await parser.getText();
  await parser.destroy();
  return result.text;
}

async function parseDocx(buffer: Buffer): Promise<string> {
  const result = await mammoth.extractRawText({ buffer });
  return result.value;
}

export function cleanText(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]+/g, " ")
    .replace(/^ +| +$/gm, "")
    .trim();
}

export async function extractText(
  buffer: Buffer,
  fileType: FileType
): Promise<string> {
  let rawText: string;

  switch (fileType) {
    case "pdf":
      rawText = await parsePdf(buffer);
      break;
    case "docx":
      rawText = await parseDocx(buffer);
      break;
    default:
      throw new Error("Unsupported file type. Only PDF and DOCX are accepted.");
  }

  return cleanText(rawText);
}
