import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Document Chatbot - AI Assistant",
  description: "Upload documents and chat with AI about their content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
