import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export async function POST(request: NextRequest) {
  try {
    const { message, documents, history } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'Gemini API key is not configured' }, { status: 500 });
    }

    if (!message || !documents || documents.length === 0) {
      return NextResponse.json({ error: 'Message and documents are required' }, { status: 400 });
    }

    // Get the generative model
    // Use gemini-pro for stable API compatibility
    const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

    // Prepare context from documents
    const documentContext = documents
      .map((doc: { name: string; content: string }) => {
        return `Document: ${doc.name}\n\nContent:\n${doc.content}\n\n---\n`;
      })
      .join('\n');

    // Prepare chat history
    const chatHistory = history
      .map((msg: { role: string; content: string }) => {
        return `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`;
      })
      .join('\n');

    // Create the prompt
    const prompt = `You are a helpful AI assistant that answers questions based on the provided documents. 
Always base your answers on the document content provided below. If the answer is not in the documents, say so.

${documentContext}

Previous conversation:
${chatHistory}

User's question: ${message}

Please provide a helpful and accurate answer based on the documents above:`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    return NextResponse.json({
      success: true,
      response: text,
    });
  } catch (error: unknown) {
    console.error('Chat error:', error);

    // Type guard for error object
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate response';

    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}
