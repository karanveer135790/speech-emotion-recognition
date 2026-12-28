# Speech Emotion Recognition Chatbot

A modern, interactive frontend application for speech emotion recognition built with React, TypeScript, and cutting-edge web technologies.

## 🚀 Features

- **Real-time Speech Recognition**: Convert speech to text using the Web Speech API
- **Emotion Analysis**: Analyze emotions from speech input with confidence scores
- **Interactive Chat Interface**: Beautiful, modern chat UI with emotion indicators
- **Data Visualization**: Charts and analytics for emotion trends over time
- **Text-to-Speech**: Bot responses with natural voice synthesis
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: Built with accessibility best practices

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Framer Motion** - Smooth animations and transitions
- **Recharts** - Beautiful data visualization
- **Lucide React** - Modern icon library
- **Web Speech API** - Browser-native speech recognition and synthesis

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager
- Modern web browser with Speech API support (Chrome, Edge recommended)

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

## 🎯 Usage

1. **Click the microphone button** to start speech recognition
2. **Speak naturally** - your speech will be transcribed in real-time
3. **View emotion analysis** - see detected emotions with confidence scores
4. **Interact with the chatbot** - receive emotion-aware responses
5. **Monitor trends** - view your emotion patterns in the analytics panel

## 🏗️ Project Structure

```
src/
├── components/
│   ├── MessageList.tsx      # Chat message display
│   ├── EmotionDisplay.tsx   # Current emotion visualization
│   ├── EmotionChart.tsx     # Analytics and trends
│   └── *.css               # Component styles
├── App.tsx                 # Main application
├── main.tsx               # Application entry point
└── index.css              # Global styles
```

## 🔧 Configuration

### Speech Recognition
- Language: English (en-US) by default
- Continuous: Yes
- Interim results: Yes

### Emotion Categories
- Happy, Sad, Angry, Excited, Anxious, Neutral
- Confidence scoring from 0-100%
- Configurable thresholds and responses

## 🎨 Customization

### Adding New Emotions
1. Update the emotion mapping in `App.tsx`
2. Add corresponding colors in the component CSS files
3. Update the bot response logic

### Styling
- Modify CSS files for custom themes
- Update color schemes in individual component files
- Customize animations in Framer Motion components

## 🌐 Browser Support

- ✅ Chrome (recommended)
- ✅ Edge
- ✅ Safari (limited speech API support)
- ❌ Firefox (no speech recognition support)

## 🔮 Future Enhancements

- [ ] Integration with real emotion recognition APIs
- [ ] Multi-language support
- [ ] Voice activity detection
- [ ] Emotion history export
- [ ] Custom emotion training
- [ ] Real-time emotion streaming

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Speech Recognition Not Working
- Ensure you're using Chrome or Edge
- Check microphone permissions
- Verify HTTPS connection (required for speech API)

### No Audio Output
- Check browser audio permissions
- Verify speakers/headphones are connected
- Try refreshing the page

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check browser console for error messages
- Ensure all dependencies are properly installed

---

Built with ❤️ using React and modern web technologies
