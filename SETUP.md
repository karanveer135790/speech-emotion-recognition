# 🚀 Quick Setup Guide

## Prerequisites Installation

Since Node.js is required but not currently installed, please follow these steps:

### Option 1: Install Node.js from Official Website
1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS version (recommended)
3. Run the installer and follow the setup wizard
4. Restart your terminal/VS Code after installation

### Option 2: Install via Windows Package Manager (winget)
Open PowerShell as Administrator and run:
```powershell
winget install OpenJS.NodeJS
```

### Option 3: Install via Chocolatey
If you have Chocolatey installed:
```powershell
choco install nodejs
```

## After Node.js Installation

1. **Verify Installation**
   ```bash
   node --version
   npm --version
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:3000`

## Browser Requirements

For full functionality, use:
- ✅ **Chrome** (recommended) - Full speech recognition support
- ✅ **Edge** - Full speech recognition support
- ⚠️ **Safari** - Limited speech recognition
- ❌ **Firefox** - No speech recognition support

## Project Features

✨ **Real-time Speech Recognition** - Convert speech to text using Web Speech API
✨ **Emotion Analysis** - AI-powered emotion detection from speech patterns
✨ **Interactive Chat** - Beautiful chat interface with emotion indicators
✨ **Data Visualization** - Charts showing emotion trends over time
✨ **Text-to-Speech** - Bot responses with natural voice synthesis
✨ **Responsive Design** - Works on desktop and mobile devices

## Troubleshooting

### Speech Recognition Not Working
- Ensure you're using Chrome or Edge
- Check microphone permissions in browser settings
- Make sure you're on HTTPS (required for speech API)

### Dependencies Not Installing
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again
- Try using `npm install --force` if conflicts occur

### Port Already in Use
- Kill the process using port 3000: `npx kill-port 3000`
- Or change port in `vite.config.ts`

## Development Commands

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Next Steps

1. Install Node.js using one of the methods above
2. Run `npm install` to install all dependencies
3. Start the development server with `npm run dev`
4. Begin developing your speech emotion recognition features!

---

Need help? Check the main README.md for detailed documentation.
