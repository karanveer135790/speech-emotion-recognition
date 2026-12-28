<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Speech Emotion Recognition Chatbot - Copilot Instructions

This is a React TypeScript application for a speech emotion recognition chatbot with the following key characteristics:

## Project Structure
- Built with Vite + React + TypeScript
- Uses Framer Motion for animations
- Recharts for data visualization
- Lucide React for icons
- Web Speech API for speech recognition and synthesis

## Key Features
- Real-time speech-to-text transcription
- Mock emotion analysis (ready for integration with real AI services)
- Interactive chat interface with emotion indicators
- Emotion visualization charts and analytics
- Text-to-speech responses from the chatbot
- Modern, responsive UI with glassmorphism design

## Code Style Preferences
- Use functional components with React hooks
- Implement TypeScript interfaces for all props and data structures
- Follow CSS-in-CSS approach with separate CSS files for each component
- Use Framer Motion for smooth animations and transitions
- Implement proper error handling for browser compatibility
- Use semantic HTML and accessible design patterns

## Component Architecture
- `App.tsx` - Main application component with speech recognition logic
- `MessageList` - Chat message display with emotion indicators
- `EmotionDisplay` - Current emotion visualization with confidence meters
- `EmotionChart` - Analytics and trends visualization

## Integration Points
- Ready for integration with real emotion recognition APIs
- Configurable for different speech recognition languages
- Extensible emotion categories and confidence thresholds
- Mock emotion analysis can be replaced with actual ML models

When generating code for this project, prioritize accessibility, performance, and modern React patterns.
