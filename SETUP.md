# OmniLLM Setup Guide

This guide will help you set up the OmniLLM development environment.

## Prerequisites

- **Node.js**: 18.x or higher
- **npm**: 9.x or higher (comes with Node.js)
- **Git**: Latest version

### Platform-Specific Requirements

#### macOS
- Xcode Command Line Tools: `xcode-select --install`

#### Windows
- Windows Build Tools: `npm install --global windows-build-tools`

#### Linux
- Build essentials: `sudo apt-get install build-essential`

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/omnillm-browser.git
   cd omnillm-browser
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

   This will start:
   - Electron main process
   - React development server with hot reload

## Configuration

### Environment Variables

Create a `.env` file in the root directory for local configuration:

```env
# Optional: Local LLM endpoint
LOCAL_LLM_ENDPOINT=http://localhost:11434

# Optional: Enable debug logging
DEBUG=true
```

### Database

The application uses SQLite for local storage. The database is automatically created at:

- **macOS**: `~/Library/Application Support/omnillm-browser/omnillm.db`
- **Windows**: `%APPDATA%/omnillm-browser/omnillm.db`
- **Linux**: `~/.config/omnillm-browser/omnillm.db`

## Provider Setup

### ChatGPT (OpenAI)
1. Navigate to Providers in the app
2. Click "Connect" next to ChatGPT
3. Log in with your OpenAI account in the popup

### Claude (Anthropic)
1. Navigate to Providers in the app
2. Click "Connect" next to Claude
3. Log in with your Anthropic account in the popup

### Gemini (Google)
1. Navigate to Providers in the app
2. Click "Connect" next to Gemini
3. Log in with your Google account in the popup

### Grok (xAI)
1. Navigate to Providers in the app
2. Click "Connect" next to Grok
3. Log in with your X account in the popup

### Local LLM
1. Install Ollama or similar: https://ollama.ai
2. Start the local server
3. Configure the endpoint in Settings

## Building for Production

```bash
# Build for current platform
npm run build

# Build for specific platform
npm run build:mac
npm run build:win
npm run build:linux
```

## Troubleshooting

### Common Issues

**"Module not found" errors**
```bash
rm -rf node_modules
npm install
```

**SQLite build errors**
```bash
npm rebuild better-sqlite3
```

**Electron not starting**
```bash
npm run clean
npm install
npm run dev
```

### Debug Mode

Enable verbose logging:
```bash
DEBUG=* npm run dev
```

## Getting Help

- Check [Issues](https://github.com/yourusername/omnillm-browser/issues)
- See [PRD.md](./PRD.md) for detailed specifications
