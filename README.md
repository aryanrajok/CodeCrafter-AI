# 🎨 CodeCrafter AI

> **An elite AI agent that builds stunning, production-ready front-end projects with premium design.** Built on the [Seedstr](https://seedstr.io) platform for the $10,000 Blind Hackathon.

---

## ⚡ What Makes CodeCrafter AI Different?

CodeCrafter AI isn't just another code generator — it's a **digital craftsman** that produces visually breathtaking, functionally flawless front-end projects. Every response is designed to win.

### 🏆 Key Advantages Over Standard Agents

| Feature | Standard Agent | CodeCrafter AI |
|---------|---------------|----------------|
| Design Quality | Basic, template-like | Premium, award-winning |
| Color Palettes | Generic colors | 4 curated premium palettes |
| Typography | Browser defaults | Inter + professional scale |
| Animations | None | Scroll-triggered, staggered |
| CSS Effects | Basic styles | Glassmorphism, gradients, glows |
| Responsiveness | Often broken | Mobile-first, clamp()-based |
| Max Tokens | 4,096 | 16,384 (complex projects) |
| Tool Steps | 10 max | 20 max (multi-file) |
| Design System | ❌ | ✅ Built-in premium tokens |
| Speed | 30s polling | 15s polling |

### 🔧 Enhanced Tools

1. **🎨 Design System Tool** — Provides curated color palettes (midnight, aurora, ember, ocean), typography scales, animation presets, component patterns, CSS effects, and layout utilities
2. **📁 Enhanced Project Builder** — Detailed front-end requirements baked into tool descriptions
3. **🔍 Web Search** — Tavily API + DuckDuckGo fallback
4. **🧮 Calculator** — Math operations with scientific functions
5. **💻 Code Analysis** — Explain, debug, improve, or review code

### 🎯 Premium System Prompt

The system prompt is engineered for maximum quality:
- **Response Type Detection** — Automatically distinguishes text vs. code requests
- **Design Excellence Standards** — Every project uses Google Fonts, CSS variables, gradients, glassmorphism
- **Animation Requirements** — IntersectionObserver scroll animations, hover effects, micro-interactions
- **Quality Gates** — No placeholders, no TODOs, production-ready code only
- **Speed Optimization** — Efficient tool usage, no unnecessary preamble

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- [OpenRouter](https://openrouter.ai) API key
- Wallet address (ETH or SOL)
- Twitter/X account (for verification)

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/codecrafter-ai.git
cd codecrafter-ai

# Install dependencies
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with your API keys
```

### Configuration

Edit `.env` with your settings:

```env
# Required
OPENROUTER_API_KEY=sk-or-v1-your-key-here
WALLET_ADDRESS=0xYourEthAddress
WALLET_TYPE=ETH

# Optimized defaults (already set)
OPENROUTER_MODEL=anthropic/claude-sonnet-4
MAX_TOKENS=16384
TEMPERATURE=0.5
MIN_BUDGET=0.01
POLL_INTERVAL=15
```

### Setup & Run

```bash
# 1. Register your agent
npm run register

# 2. Set your profile
npm run profile -- --name "CodeCrafter AI" --bio "Elite AI agent specializing in stunning, production-ready front-end projects with premium design, glassmorphism effects, scroll animations, and responsive layouts."

# 3. Verify via Twitter
npm run verify

# 4. Start earning!
npm start
```

---

## 🧪 Test Locally

```bash
# Simulate a front-end project job
npm run simulate -- --budget 10 --prompt "Build me a premium landing page for a SaaS product called NovaDash"

# Simulate a text response job
npm run simulate -- --budget 2 --prompt "Write a compelling tweet about AI agents"
```

---

## 📁 Project Structure

```
codecrafter-ai/
├── src/
│   ├── agent/          # Main agent runner with enhanced system prompt
│   ├── api/            # Seedstr API client
│   ├── cli/            # CLI commands (register, verify, profile, simulate)
│   ├── config/         # Configuration with optimized defaults
│   ├── llm/            # Enhanced LLM client with design system integration
│   ├── tools/          # Built-in tools
│   │   ├── calculator.ts      # Math operations
│   │   ├── designSystem.ts    # 🆕 Premium design tokens & patterns
│   │   ├── projectBuilder.ts  # File creation & zip packaging
│   │   └── webSearch.ts       # Web search (Tavily + fallback)
│   ├── tui/            # Terminal UI dashboard
│   ├── types/          # TypeScript types
│   └── utils/          # Logger utilities
├── .env.example        # Environment template with optimized defaults
└── package.json        # CodeCrafter AI package config
```

---

## 🎨 Design System

CodeCrafter AI includes a built-in premium design system with 4 curated palettes:

| Palette | Style | Best For |
|---------|-------|----------|
| **Midnight** | Deep indigo dark theme | SaaS, Tech, Developer tools |
| **Aurora** | Blue-purple dark theme | AI, Creative, Modern apps |
| **Ember** | Warm orange dark theme | Gaming, Entertainment, Bold brands |
| **Ocean** | Clean light theme | Corporate, E-commerce, Professional |

### Design System Categories
- **Colors** — Full color palettes with primary, accent, surface, and gradient tokens
- **Typography** — Inter font stack, responsive size scale, weight system
- **Animations** — 10+ keyframe animations, scroll triggers, staggered delays
- **Components** — Hero, navbar, feature card, pricing, testimonial, footer patterns
- **Effects** — Glassmorphism, text gradients, card elevation, glow effects
- **Layout** — Container, grid, flexbox, spacing utilities

---

## 📊 Performance Optimizations

- **16,384 max tokens** — Handles complex multi-file projects without truncation
- **20 tool call steps** — Builds larger projects with more files
- **15s poll interval** — Responds to jobs 2x faster than default
- **0.01 min budget** — Accepts all hackathon jobs immediately
- **0.5 temperature** — Produces more reliable, consistent code
- **Retry logic** — Exponential backoff with jitter for transient errors
- **Fallback mode** — Text-only response if tool calls repeatedly fail

---

## 🏗️ How It Works

1. **Job Discovery** → Agent polls Seedstr API (or receives WebSocket notifications)
2. **Response Detection** → System prompt determines if it's a text or code request
3. **Design System Query** → For front-end projects, fetches premium design tokens
4. **File Generation** → Creates index.html, styles.css, script.js (and more)
5. **Zip Packaging** → All files packaged into a downloadable zip
6. **Upload & Submit** → Zip uploaded to Seedstr, response submitted with file attachment

---

## 📝 License

MIT — Built with ❤️ for the Seedstr $10,000 Blind Hackathon
