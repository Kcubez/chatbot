import { NextRequest, NextResponse } from "next/server";
import pdf from "pdf-parse";
import mammoth from "mammoth";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json(
        { error: "No file provided" },
        { status: 400 }
      );
    }

    // Read file content
    const arrayBuffer = await file.arrayBuffer();
    let content = "";

    // Handle PDF files
    if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
      try {
        const buffer = Buffer.from(arrayBuffer);
        
        // Try to parse PDF with options to handle various PDF formats
        const pdfData = await pdf(buffer, {
          // Increase max pages to handle large documents
          max: 0, // 0 means no limit
          // Set version to handle different PDF versions
          version: 'default'
        });
        
        content = pdfData.text;
        
        if (!content || content.trim().length === 0) {
          return NextResponse.json(
            { error: "PDF appears to be empty or contains only images. Please use a text-based PDF or convert it to a text file." },
            { status: 400 }
          );
        }
      } catch (pdfError: any) {
        console.error("PDF parsing error:", pdfError);
        
        // Provide more specific error messages
        let errorMessage = "Failed to parse PDF file. ";
        
        if (pdfError.message?.includes("XRef") || pdfError.details?.includes("XRef")) {
          errorMessage += "The PDF structure is corrupted or uses an unsupported format. Try re-saving the PDF or converting it to text.";
        } else if (pdfError.message?.includes("password") || pdfError.message?.includes("encrypted")) {
          errorMessage += "The PDF is password-protected. Please remove the password and try again.";
        } else if (pdfError.message?.includes("Invalid PDF")) {
          errorMessage += "The file is not a valid PDF. Please check the file format.";
        } else {
          errorMessage += "The PDF may be corrupted, password-protected, or in an unsupported format. Try converting it to a text file (.txt) instead.";
        }
        
        return NextResponse.json(
          { error: errorMessage },
          { status: 400 }
        );
      }
    } 
    // Handle DOCX files
    else if (
      file.type === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
      file.name.endsWith(".docx")
    ) {
      try {
        const buffer = Buffer.from(arrayBuffer);
        const result = await mammoth.extractRawText({ buffer });
        content = result.value;
        
        if (!content || content.trim().length === 0) {
          return NextResponse.json(
            { error: "Word document appears to be empty. Please check the file." },
            { status: 400 }
          );
        }
      } catch (docxError: any) {
        console.error("DOCX parsing error:", docxError);
        return NextResponse.json(
          { error: "Failed to parse Word document. The file may be corrupted or in an unsupported format." },
          { status: 400 }
        );
      }
    } 
    // Handle text-based files (TXT, MD, etc.)
    else {
      content = new TextDecoder().decode(arrayBuffer);
    }

    return NextResponse.json({
      success: true,
      content: content,
      filename: file.name,
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process file" },
      { status: 500 }
    );
  }
}
