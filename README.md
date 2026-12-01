# Portfolio Business Analyzer 🎨

A modern Next.js application that leverages Local LLMs (Qwen 3 VL) to analyze design portfolios and provide actionable business insights with AI-powered vision capabilities.

![Portfolio Business Analyzer](https://img.shields.io/badge/Next.js-16-black?style=flat&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat&logo=tailwindcss)

## ✨ Features

- **🤖 AI-Powered Analysis** - Leverages Qwen 3 VL vision-language model for deep portfolio analysis
- **🔒 100% Private** - Runs entirely on your local LLM server (LM Studio compatible)
- **🧠 Enhanced Learning** - Features designed to educate:
  - **"Why this matters" Tooltips** - Contextual explanations for business concepts
  - **"Fix It" Mode** - Generates actionable solutions for missing components
- **🎯 Structured Insights** - Generates comprehensive business breakdowns:
  - Core Value Proposition
  - Revenue Mechanics
  - Target Audience Analysis
  - Missing Business Components
- **🎨 Modern UI** - Professional design with:
  - Purple/pink gradient theme
  - Glass morphism effects
  - Smooth animations and transitions
  - Fully responsive layout
- **✅ Smart UX** - Confirmation modals prevent accidental data loss

## 📋 Prerequisites

- **Node.js** v18 or higher
- **Local LLM Server** (e.g., [LM Studio](https://lmstudio.ai/))
  - Model: `qwen/qwen3-vl-8b` (Vision-capable)
  - Server: OpenAI-compatible API endpoint
  - Default URL: `http://localhost:1234` (or your configured server address)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dhruvpuri/portfolio-analyser.git
   cd portfolio-analyser
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your Local LLM**
   - Start your LM Studio server
   - Load the `qwen/qwen3-vl-8b` model
   - Verify it's running at `http://localhost:1234` (or your configured server address)
   - To change the URL, model or API key, set the `LOCAL_LLM_*` variables (see [Configuration](#-configuration))

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

1. **Upload** a design portfolio image (JPG, PNG, or WebP)
2. **Click** "Analyze Portfolio" to start AI processing
3. **Review** the generated business insights across 4 categories
4. **Reset** to analyze another project (with confirmation)

## 🏗️ Project Structure

```
portfolio-analyser/
├── app/
│   ├── api/
│   │   ├── analyze-portfolio/route.ts  # Portfolio analysis endpoint
│   │   └── fix-portfolio/route.ts      # "Fix It" suggestions endpoint
│   ├── globals.css                     # Design system & animations
│   ├── layout.tsx                      # Root layout
│   └── page.tsx                        # Main page
├── components/
│   ├── Upload.tsx                      # File upload with preview
│   └── Results.tsx                     # Results display
├── lib/
│   └── local-llm.ts                    # Qwen 3 VL integration
└── public/                             # Static assets
```

## 🎨 Design System

- **Color Palette**: Purple (#6366f1) → Pink (#ec4899) gradients
- **Typography**: `app/globals.css` sets Inter with system fallbacks and optical sizing; `app/layout.tsx` loads Geist and Geist Mono but the body font does not use them
- **Effects**: Glass morphism, gradient meshes, glow shadows
- **Animations**: Fade-in, scale-up, smooth transitions

## 🔧 Configuration

### Environment variables
Copy `.env.example` to `.env.local` and edit it. Both API routes (`lib/local-llm.ts` and `app/api/fix-portfolio/route.ts`) read these variables, and each one is optional:

| Variable | Default |
|----------|---------|
| `LOCAL_LLM_BASE_URL` | `http://localhost:1234/v1` |
| `LOCAL_LLM_API_KEY` | `lm-studio` |
| `LOCAL_LLM_MODEL` | `qwen/qwen3-vl-8b` |

Restart `npm run dev` after changing them.

### Customize Prompts
The analysis prompts are in `lib/local-llm.ts` (system message and the user prompt). The "Fix It" prompt is in `app/api/fix-portfolio/route.ts`.

## 🧪 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **AI SDK**: [OpenAI SDK](https://github.com/openai/openai-node) (Local LLM compatible)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🐛 Troubleshooting

**Preview not appearing?**
- Ensure file is JPG, PNG, or WebP
- Check browser console for errors

**Analysis fails?**
- Verify local LLM server is running
- Confirm model supports vision (Qwen 3 VL)
- Check server logs for API errors

**Slow performance?**
- Normal for local LLMs on CPU
- Consider GPU acceleration for faster inference
- Both API routes give up after 30 seconds (`timeout: 30000` in `lib/local-llm.ts` and `app/api/fix-portfolio/route.ts`). If your CPU is slower than that, raise the value in both files

## 📝 License

MIT License - feel free to use this project for your own purposes!

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Qwen 3 VL](https://qwen.ai/)
- UI inspired by modern design trends

---

Made with ❤️ for designers and entrepreneurs
