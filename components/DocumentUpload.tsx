"use client";

import { useState } from "react";
import { Upload, FileText, Loader2 } from "lucide-react";
import type { Document } from "@/app/page";

interface DocumentUploadProps {
  onUpload: (doc: Document) => void;
}

export default function DocumentUpload({ onUpload }: DocumentUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = [
      "text/plain",
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/markdown",
    ];
    
    if (!validTypes.includes(file.type) && !file.name.endsWith(".md")) {
      setError("Please upload a valid document file (TXT, PDF, DOCX, MD)");
      return;
    }

    // Validate file size (10MB max)
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB");
      return;
    }

    setIsUploading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Upload failed");
      }

      const data = await response.json();
      
      const newDoc: Document = {
        id: Date.now().toString(),
        name: file.name,
        content: data.content,
        uploadedAt: new Date(),
      };

      onUpload(newDoc);
      
      // Reset input
      e.target.value = "";
    } catch (err) {
      setError("Failed to upload document. Please try again.");
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
          <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
        </div>
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
          Upload Document
        </h2>
      </div>

      <div className="space-y-4">
        <label
          htmlFor="file-upload"
          className={`
            flex flex-col items-center justify-center w-full h-32 
            border-2 border-dashed rounded-xl cursor-pointer
            transition-all duration-200
            ${
              isUploading
                ? "border-gray-300 bg-gray-50 cursor-not-allowed"
                : "border-blue-300 bg-blue-50 hover:bg-blue-100 dark:border-blue-700 dark:bg-blue-900/20 dark:hover:bg-blue-900/30"
            }
          `}
        >
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {isUploading ? (
              <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-2" />
            ) : (
              <Upload className="w-10 h-10 text-blue-500 mb-2" />
            )}
            <p className="mb-1 text-sm text-gray-600 dark:text-gray-400">
              <span className="font-semibold">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500">
              TXT, PDF, DOCX, MD (Max 10MB)
            </p>
          </div>
          <input
            id="file-upload"
            type="file"
            className="hidden"
            onChange={handleFileUpload}
            disabled={isUploading}
            accept=".txt,.pdf,.docx,.md"
          />
        </label>

        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        )}

        <div className="text-xs text-gray-500 dark:text-gray-400 space-y-1">
          <p>• Supported formats: Text, PDF, Word, Markdown</p>
          <p>• Maximum file size: 10MB</p>
          <p>• PDF files must contain text (not scanned images)</p>
          <p>• If PDF fails, try converting to .txt format</p>
        </div>
      </div>
    </div>
  );
}
