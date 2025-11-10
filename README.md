# Document Chatbot with Gemini AI

A modern, beautiful chatbot application that allows you to upload company documents and ask questions about them using Google's Gemini AI. Built with Next.js 15, React 19, and Tailwind CSS v4.

## Features

- 📄 **Document Upload**: Upload text files, PDFs, Word documents (.docx), and Markdown files
- 💬 **AI-Powered Chat**: Ask questions about your uploaded documents using Gemini AI
- 🎨 **Modern UI**: Beautiful, responsive interface with dark mode support
- 📱 **Mobile Friendly**: Works seamlessly on all devices
- 🚀 **Fast & Efficient**: Built with Next.js 15 and React 19
- 🎯 **Context-Aware**: AI understands and references your documents accurately
- 📝 **Smart Parsing**: Automatic text extraction from PDF and DOCX files

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **AI**: Google Gemini API (gemini-pro model)
- **Icons**: Lucide React
- **Language**: TypeScript

## Prerequisites

- Node.js 18+ installed
- A Google Gemini API key (get it from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Installation

1. **Clone or navigate to the project directory**:
   ```bash
   cd /Users/kcube/Desktop/Ai\ Intern/chatbot
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the root directory:
   ```bash
   cp .env.local.example .env.local
   ```
   
   Then edit `.env.local` and add your Gemini API key:
   ```
   GEMINI_API_KEY=AIzaSyD...your_actual_key_here
   ```
   
   **Important:** 
   - Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Replace the entire placeholder with your actual key (starts with `AIza`)
   - No quotes needed
   - See [SETUP_GUIDE.md](./SETUP_GUIDE.md) for detailed setup instructions

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

1. **Upload Documents**:
   - Click the upload area or drag and drop files
   - Supported formats: TXT, PDF, DOCX, MD
   - Maximum file size: 10MB
   - **PDF**: Text-based PDFs are automatically parsed
   - **DOCX**: Word documents are converted to text automatically
   - **TXT/MD**: Plain text files (most reliable)

2. **Ask Questions**:
   - Type your question in the chat input
   - The AI will answer based on your uploaded documents
   - Chat history is maintained during your session

3. **Manage Documents**:
   - View all uploaded documents in the sidebar
   - Delete documents you no longer need
   - Upload multiple documents for comprehensive answers

## Project Structure

```
chatbot/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts       # Gemini AI chat endpoint
│   │   └── upload/
│   │       └── route.ts       # File upload endpoint
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page
├── components/
│   ├── ChatInterface.tsx      # Chat UI component
│   ├── DocumentList.tsx       # Document list component
│   └── DocumentUpload.tsx     # Upload component
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `GEMINI_API_KEY` | Your Google Gemini API key | Yes |

## Features in Detail

### Document Upload
- Drag and drop or click to upload
- Real-time validation
- File type and size checking
- Visual feedback during upload

### Chat Interface
- Clean, modern design
- Message history
- Loading indicators
- Error handling
- Auto-scroll to latest message

### Document Management
- List all uploaded documents
- Show file size and upload time
- Delete individual documents
- Visual file type indicators

## Troubleshooting

### API Key Issues
- Make sure your `.env.local` file exists and contains the correct API key
- Restart the development server after adding the API key

### File Upload Issues
- Check that file size is under 10MB
- Ensure file format is supported (TXT, PDF, DOCX, MD)
- **PDF Support**: PDFs are supported, but some may fail due to:
  - Corrupted or non-standard PDF structure (XRef errors)
  - Password-protected files
  - Image-only/scanned PDFs (no text layer)
  - Very old or complex PDF formats
- **For problematic PDFs**: See [PDF_TROUBLESHOOTING.md](./PDF_TROUBLESHOOTING.md) for detailed solutions
- **Best practice**: Convert PDFs to .txt format for guaranteed compatibility

### Build Issues
- Delete `node_modules` and `.next` folders
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Adding New Features

1. **New Components**: Add to `components/` directory
2. **New API Routes**: Add to `app/api/` directory
3. **Styling**: Use Tailwind CSS classes

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Add `GEMINI_API_KEY` environment variable
4. Deploy

### Other Platforms

Build the project:
```bash
npm run build
```

Then deploy the `.next` folder according to your platform's instructions.

## Security Notes

- Never commit your `.env.local` file
- Keep your Gemini API key secret
- Use environment variables for sensitive data
- Implement rate limiting for production use

## Future Enhancements

- [x] PDF parsing support ✅
- [ ] Multiple file upload at once
- [ ] Document search functionality
- [ ] Export chat history
- [ ] User authentication
- [ ] Document categorization
- [ ] Advanced AI settings
- [ ] OCR for image-based PDFs

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review the [Next.js documentation](https://nextjs.org/docs)
3. Check [Gemini API documentation](https://ai.google.dev/docs)

## Credits

Built with ❤️ using:
- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Google Gemini AI](https://ai.google.dev/)
- [Lucide Icons](https://lucide.dev/)
