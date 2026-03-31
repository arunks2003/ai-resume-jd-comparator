import { NextRequest, NextResponse } from "next/server";
import { detectFileType, extractText } from "@/lib/parser";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    const fileType = detectFileType(file.name, file.type);

    if (fileType === "unknown") {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload a PDF or DOCX file." },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const text = await extractText(buffer, fileType);

    if (!text || text.length < 50) {
      return NextResponse.json(
        { error: "Could not extract sufficient text from the file. Please try a different file." },
        { status: 422 }
      );
    }

    const truncatedText = text.slice(0, 5000);

    return NextResponse.json({
      text: truncatedText,
      fileName: file.name,
      fileType,
      characterCount: truncatedText.length,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process the file. Please try again." },
      { status: 500 }
    );
  }
}
