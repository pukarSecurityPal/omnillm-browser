# OmniLLM

A multi-LLM orchestration browser that enables unified interactions with multiple Large Language Models through a visual canvas interface.

## Features

- **Multi-Provider Authentication** - Connect to ChatGPT, Claude, Gemini, Grok, and local LLMs
- **Persistent Memory System** - Store and reuse context across conversations
- **Custom Instructions** - Define global, project, or prompt-scoped instructions
- **Token Budgeting** - Real-time token counting and budget management
- **Visual Canvas** - Drag-and-drop prompt composition with node-based editing
- **Multi-Model Execution** - Run prompts across multiple providers simultaneously
- **Project-Scoped Context** - Organize contexts and instructions by project

## Tech Stack

- **Framework**: Electron 28+
- **Frontend**: React 18 + TypeScript 5.3
- **State Management**: Zustand 4
- **Canvas**: xyflow (React Flow) 12
- **Styling**: Tailwind CSS 3.4
- **Database**: better-sqlite3
- **Build Tool**: electron-vite

## Getting Started

See [SETUP.md](./SETUP.md) for detailed setup instructions.

### Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
omnillm-browser/
├── electron/
│   ├── main/         # Electron main process
│   │   ├── providers/  # LLM provider implementations
│   │   └── ...
│   └── preload/      # Preload scripts
├── src/
│   ├── components/   # React components
│   ├── pages/        # Page components
│   ├── stores/       # Zustand stores
│   ├── hooks/        # Custom React hooks
│   ├── lib/          # Utility functions
│   ├── types/        # TypeScript types
│   └── constants/    # Application constants
├── resources/        # Static resources
└── tests/            # Test files
```

## Development

```bash
# Run tests
npm run test

# Run tests in watch mode
npm run test:watch

# Lint code
npm run lint

# Type check
npm run typecheck
```

## License

MIT
