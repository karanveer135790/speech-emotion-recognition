import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Send, Heart, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import EmotionChart from './components/EmotionChart';
import MessageList from './components/MessageList';
import EmotionDisplay from './components/EmotionDisplay';
import './App.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  emotion?: string;
  confidence?: number;
}

interface EmotionData {
  emotion: string;
  confidence: number;
  timestamp: Date;
}

type Language = 'ml' | 'te' | 'hi' | 'pa' | 'bn';

// Language constants (keeping only essential ones for brevity)
const MESSAGES = {
  ml: {
    title: "സംസാര വികാര തിരിച്ചറിയൽ ചാറ്റ്ബോട്ട്",
    subtitle: "സ്വാഭാവികമായി സംസാരിക്കുക, ഞാൻ നിങ്ങളുടെ വികാരങ്ങൾ മനസ്സിലാക്കും",
    initialGreeting: "നമസ്കാരം! 👋 ഞാൻ നിങ്ങളുടെ വികാര-ബോധമുള്ള ചാറ്റ്ബോട്ടാണ്.",
    examples: "🎤 സംസാരിച്ച് നോക്കൂ!",
    placeholder: "അല്ലെങ്കിൽ ഇവിടെ നിങ്ങളുടെ സന്ദേശം ടൈപ്പ് ചെയ്യുക...",
    speechNotSupported: "സംസാര തിരിച്ചറിയൽ പിന്തുണയ്ക്കുന്നില്ല",
    speechNotSupportedDesc: "നിങ്ങളുടെ ബ്രൗസർ സംസാര തിരിച്ചറിയലിനെ പിന്തുണയ്ക്കുന്നില്ല",
    changeLanguage: "ഭാഷ മാറ്റുക"
  },
  te: {
    title: "వాక్ భావన గుర్తింపు చాట్‌బాట్",
    subtitle: "సహజంగా మాట్లాడండి, నేను మీ భావోద్వేగాలను అర్థం చేసుకుంటాను",
    initialGreeting: "నమస్కారం! 👋 నేను మీ భావోద్వేగ-అవగాహన కలిగిన చాట్‌బాట్‌ని.",
    examples: "🎤 మాట్లాడి చూడండి!",
    placeholder: "లేదా ఇక్కడ మీ సందేశం టైప్ చేయండి...",
    speechNotSupported: "వాక్ గుర్తింపుకు మద్దతు లేదు",
    speechNotSupportedDesc: "మీ ब్రౌజర్ వాక్ గుర్తింపుకు మద్దతు ఇవ్వదు",
    changeLanguage: "భాష మార్చు"
  },
  hi: {
    title: "वाक् भावना पहचान चैटबॉट",
    subtitle: "स्वाभाविक रूप से बोलें और मैं आपकी भावनाओं को समझूंगा",
    initialGreeting: "नमस्ते! 👋 मैं आपका भावना-जागरूक चैटबॉट हूं।",
    examples: "🎤 बोलकर देखें!",
    placeholder: "या यहाँ अपना संदेश टाइप करें...",
    speechNotSupported: "वाक् पहचान समर्थित नहीं",
    speechNotSupportedDesc: "आपका ब्राउज़र वाक् पहचान का समर्थन नहीं करता",
    changeLanguage: "भाषा बदलें"
  },
  pa: {
    title: "ਬੋਲੀ ਭਾਵਨਾ ਪਛਾਣ ਚੈਟਬੋਟ",
    subtitle: "ਕੁਦਰਤੀ ਤੌਰ 'ਤੇ ਬੋਲੋ ਅਤੇ ਮੈਂ ਤੁਹਾਡੀਆਂ ਭਾਵਨਾਵਾਂ ਸਮਝਾਂਗਾ",
    initialGreeting: "ਨਮਸਤੇ! 👋 ਮੈਂ ਤੁਹਾਡਾ ਭਾਵਨਾ-ਜਾਗਰੂਕ ਚੈਟਬੋਟ ਹਾਂ।",
    examples: "🎤 ਬੋਲ ਕੇ ਵੇਖੋ!",
    placeholder: "ਜਾਂ ਇੱਥੇ ਆਪਣਾ ਸੰਦੇਸ਼ ਟਾਈਪ ਕਰੋ...",
    speechNotSupported: "ਬੋਲੀ ਪਛਾਣ ਸਮਰਥਿਤ ਨਹੀਂ",
    speechNotSupportedDesc: "ਤੁਹਾਡਾ ਬ੍ਰਾਊਜ਼ਰ ਬੋਲੀ ਪਛਾਣ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦਾ",
    changeLanguage: "ਭਾਸ਼ਾ ਬਦਲੋ"
  },
  bn: {
    title: "বক্তৃতা আবেগ শনাক্তকরণ চ্যাটবট",
    subtitle: "স্বাভাবিকভাবে কথা বলুন এবং আমি আপনার আবেগ বুঝব",
    initialGreeting: "নমস্কার! 👋 আমি আপনার আবেগ-সচেতন চ্যাটবট।",
    examples: "🎤 কথা বলে দেখুন!",
    placeholder: "অথবা এখানে আপনার বার্তা টাইপ করুন...",
    speechNotSupported: "বক্তৃতা শনাক্তকরণ সমর্থিত নয়",
    speechNotSupportedDesc: "আপনার ব্রাউজার বক্তৃতা শনাক্তকরণ সমর্থন করে না",
    changeLanguage: "ভাষা পরিবর্তন করুন"
  }
};

const RESPONSES = {
  ml: {
    happy: ["നിങ്ങളുടെ ശബ്ദത്തിൽ സന്തോഷം കേൾക്കാനാകുന്നു! അത് കേൾക്കാൻ വളരെ സന്തോഷം।"],
    sad: ["നിങ്ങളുടെ ശബ്ദത്തിൽ കുറച്ച് സങ്കടം തോന്നുന്നു. അതിനെക്കുറിച്ച് സംസാരിക്കാൻ ആഗ്രഹിക്കുന്നുണ്ടോ?"],
    angry: ["നിങ്ങളുടെ ശബ്ദത്തിൽ കുറച്ച് കോപം കേൾക്കാനാകുന്നു। എന്നോടൊപ്പം ഒരു ആഴത്തിലുള്ള ശ്വാസം എടുക്കുക।"],
    excited: ["വാവ്, നിങ്ങളുടെ ആവേശം എനിക്ക് അനുഭവപ്പെടുന്നു! അത് അത്ഭുതകരമായ ഊർജ്ജമാണ്!"],
    anxious: ["നിങ്ങളുടെ ശബ്ദത്തിൽ കുറച്ച് ഉത്കണ്ഠ തോന്നുന്നു। ആഴത്തിൽ ശ്വസിക്കാൻ ഓർക്കുക।"],
    neutral: ["അത് എന്നോട് പങ്കിട്ടതിന് നന്ദി। ഇന്ന് നിങ്ങൾക്ക് എങ്ങനെ തോന്നുന്നു?"]
  },
  te: {
    happy: ["మీ స్వరంలో ఆనందం వినిపిస్తోంది! అది వినడం చాలా అద్భుతం।"],
    sad: ["మీ స్వరంలో కొంత దుఃఖం అనిపిస్తోంది। దాని గురించి మాట్లాడాలని అనిపిస్తోందా?"],
    angry: ["మీ స్వరంలో కొంత కోపం వినిపిస్తోంది। నాతో కలిసి లోతైన శ్వాస తీసుకోండి।"],
    excited: ["వావ్, మీ ఉత్సాహం నాకు అనిపిస్తోంది! అది అద్భుతమైన శక్తి!"],
    anxious: ["మీ స్వరంలో కొంత ఆందోళన అనిపిస్తోంది। లోతుగా శ్వసించాలని గుర్తుంచుకోండి।"],
    neutral: ["దాన్ని నాతో పంచుకున్నందుకు ధన్యవాదాలు। ఈరోజు మీకు ఎలా అనిపిస్తోంది?"]
  },
  hi: {
    happy: ["मैं आपकी आवाज में खुशी सुन सकता हूं! यह सुनना बहुत अच्छा लगा।"],
    sad: ["मैं आपकी आवाज में कुछ उदासी महसूस कर सकता हूं। क्या आप इसके बारे में बात करना चाहेंगे?"],
    angry: ["मैं आपकी आवाज में कुछ गुस्सा सुन सकता हूं। मेरे साथ एक गहरी सांस लें।"],
    excited: ["वाह, मैं आपका उत्साह महसूस कर सकता हूं! यह अद्भुत ऊर्जा है!"],
    anxious: ["मैं आपकी आवाज में कुछ चिंता महसूस कर सकता हूं। गहरी सांस लेना याद रखें।"],
    neutral: ["मुझे बताने के लिए धन्यवाद। आज आप कैसा महसूस कर रहे हैं?"]
  },
  pa: {
    happy: ["ਮੈਂ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਵਿੱਚ ਖੁਸ਼ੀ ਸੁਣ ਸਕਦਾ ਹਾਂ! ਇਹ ਸੁਣਨਾ ਬਹੁਤ ਵਧੀਆ ਲੱਗਿਆ।"],
    sad: ["ਮੈਂ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਵਿੱਚ ਕੁਝ ਉਦਾਸੀ ਮਹਿਸੂਸ ਕਰ ਸਕਦਾ ਹਾਂ। ਕੀ ਤੁਸੀਂ ਇਸ ਬਾਰੇ ਗੱਲ ਕਰਨਾ ਚਾਹੋਗੇ?"],
    angry: ["ਮੈਂ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਵਿੱਚ ਕੁਝ ਗੁੱਸਾ ਸੁਣ ਸਕਦਾ ਹਾਂ। ਮੇਰੇ ਨਾਲ ਇੱਕ ਡੂੰਘਾ ਸਾਹ ਲਓ।"],
    excited: ["ਵਾਹ, ਮੈਂ ਤੁਹਾਡਾ ਉਤਸਾਹ ਮਹਿਸੂਸ ਕਰ ਸਕਦਾ ਹਾਂ! ਇਹ ਸ਼ਾਨਦਾਰ ਊਰਜਾ ਹੈ!"],
    anxious: ["ਮੈਂ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਵਿੱਚ ਕੁਝ ਚਿੰਤਾ ਮਹਿਸੂਸ ਕਰ ਸਕਦਾ ਹਾਂ। ਡੂੰਘਾ ਸਾਹ ਲੈਣਾ ਯਾਦ ਰੱਖੋ।"],
    neutral: ["ਮੈਨੂੰ ਦੱਸਣ ਲਈ ਧੰਨਵਾਦ। ਅੱਜ ਤੁਸੀਂ ਕਿਵੇਂ ਮਹਿਸੂਸ ਕਰ ਰਹੇ ਹੋ?"]
  },
  bn: {
    happy: ["আমি আপনার কণ্ঠে আনন্দ শুনতে পাচ্ছি! এটা শোনা খুবই চমৎকার।"],
    sad: ["আমি আপনার কণ্ঠে কিছু দুঃখ অনুভব করতে পারছি। এটা নিয়ে কথা বলতে চান?"],
    angry: ["আমি আপনার কণ্ঠে কিছু রাগ শুনতে পাচ্ছি। আমার সাথে একটি গভীর শ্বাস নিন।"],
    excited: ["বাহ, আমি আপনার উত্তেজনা অনুভব করতে পারছি! এটা অসাধারণ শক্তি!"],
    anxious: ["আমি আপনার কণ্ঠে কিছু উদ্বেগ অনুভব করতে পারছি। গভীরভাবে শ্বাস নিতে মনে রাখবেন।"],
    neutral: ["আমার সাথে এটা ভাগ করে নেওয়ার জন্য ধন্যবাদ। আজ আপনার কেমন লাগছে?"]
  }
};

const App: React.FC = () => {
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentTranscript, setCurrentTranscript] = useState('');
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData | null>(null);
  const [emotionHistory, setEmotionHistory] = useState<EmotionData[]>([]);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesis | null>(null);

  // Initialize messages when language is selected
  const initializeMessages = (lang: Language) => {
    const msgs = MESSAGES[lang];
    setMessages([
      {
        id: '1',
        text: msgs.initialGreeting,
        sender: 'bot',
        timestamp: new Date(),
      },
      {
        id: '2',
        text: msgs.examples,
        sender: 'bot',
        timestamp: new Date(Date.now() + 1000),
      }
    ]);
  };

  useEffect(() => {
    // Check if speech recognition is supported
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setIsSupported(!!SpeechRecognition);
    
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('');
        
        setCurrentTranscript(transcript);
        
        if (event.results[event.results.length - 1].isFinal) {
          handleSpeechInput(transcript);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    synthesisRef.current = window.speechSynthesis;
  }, []);

  // Real emotion analysis using your backend models
  const analyzeEmotion = async (text: string, audioBlob?: Blob): Promise<EmotionData> => {
    try {
      // For speech input, use audio blob; for text input, use text
      if (audioBlob && selectedLanguage) {
        // Call your speech emotion recognition API
        return await callSpeechEmotionAPI(audioBlob, selectedLanguage);
      } else {
        // Fall back to text-based emotion analysis
        return await callTextEmotionAPI(text, selectedLanguage || 'hi');
      }
    } catch (error) {
      console.error('Emotion analysis failed:', error);
      // Fallback to mock analysis
      return mockEmotionAnalysis(text);
    }
  };

  const callSpeechEmotionAPI = async (audioBlob: Blob, language: Language): Promise<EmotionData> => {
    const formData = new FormData();
    formData.append('audio', audioBlob);
    formData.append('language', language);

    const response = await fetch('http://localhost:5000/api/speech-emotion', {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Speech emotion analysis failed');
    }

    const result = await response.json();
    return {
      emotion: result.emotion,
      confidence: result.confidence,
      timestamp: new Date()
    };
  };

  const callTextEmotionAPI = async (text: string, language: Language): Promise<EmotionData> => {
    const response = await fetch('http://localhost:5000/api/text-emotion', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text, language }),
    });

    if (!response.ok) {
      throw new Error('Text emotion analysis failed');
    }

    const result = await response.json();
    return {
      emotion: result.emotion,
      confidence: result.confidence,
      timestamp: new Date()
    };
  };

  const mockEmotionAnalysis = (text: string): EmotionData => {
    // Simple mock analysis as fallback
    const positiveWords = ['खुश', 'ভালো', 'ਖੁਸ਼', 'సంతోషం', 'സന്തോഷം', 'good', 'happy', 'great'];
    const negativeWords = ['दुख', 'দুঃখ', 'ਉਦਾਸ', 'దుఃఖం', 'ദുഃഖം', 'sad', 'bad', 'angry'];
    
    let emotion = 'neutral';
    let confidence = Math.random() * 0.3 + 0.5;
    
    const lowerText = text.toLowerCase();
    
    if (positiveWords.some(word => lowerText.includes(word))) {
      emotion = 'happy';
      confidence += 0.2;
    } else if (negativeWords.some(word => lowerText.includes(word))) {
      emotion = 'sad';
      confidence += 0.2;
    }
    
    return {
      emotion,
      confidence: Math.min(confidence, 0.95),
      timestamp: new Date()
    };
  };

  const handleSpeechInput = async (transcript: string) => {
    if (!transcript.trim()) return;

    try {
      // Try to use real emotion analysis first
      const emotion = await analyzeEmotion(transcript);
      setCurrentEmotion(emotion);
      setEmotionHistory((prev: EmotionData[]) => [...prev.slice(-9), emotion]);

      const userMessage: Message = {
        id: Date.now().toString(),
        text: transcript,
        sender: 'user',
        timestamp: new Date(),
        emotion: emotion.emotion,
        confidence: emotion.confidence,
      };

      setMessages((prev: Message[]) => [...prev, userMessage]);

      // Generate bot response based on emotion
      setTimeout(() => {
        const botResponse = generateBotResponse(emotion);
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          text: botResponse,
          sender: 'bot',
          timestamp: new Date(),
        };
        setMessages((prev: Message[]) => [...prev, botMessage]);
        
        // Speak the response
        if (synthesisRef.current) {
          const utterance = new SpeechSynthesisUtterance(botResponse);
          utterance.rate = 0.8;
          utterance.pitch = 1;
          synthesisRef.current.speak(utterance);
        }
      }, 1000);

      setCurrentTranscript('');
    } catch (error) {
      console.error('Error in speech processing:', error);
    }
  };

  const generateBotResponse = (emotion: EmotionData): string => {
    if (!selectedLanguage) return "Please select a language first.";
    
    const responses = RESPONSES[selectedLanguage];
    const emotionResponses = responses[emotion.emotion as keyof typeof responses] || responses.neutral;
    return emotionResponses[Math.floor(Math.random() * emotionResponses.length)];
  };

  const toggleListening = () => {
    if (!recognitionRef.current) return;

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const sendTextMessage = () => {
    if (!currentTranscript.trim()) return;
    handleSpeechInput(currentTranscript);
  };

  const handleLanguageSelect = (lang: Language) => {
    setSelectedLanguage(lang);
    initializeMessages(lang);
  };

  if (!isSupported) {
    const currentMsgs = selectedLanguage ? MESSAGES[selectedLanguage] : MESSAGES.hi;
    return (
      <div className="app">
        <div className="error-container">
          <AlertCircle size={48} />
          <h2>{currentMsgs.speechNotSupported}</h2>
          <p>{currentMsgs.speechNotSupportedDesc}</p>
        </div>
      </div>
    );
  }

  // Language selection screen
  if (!selectedLanguage) {
    return (
      <div className="app">
        <div className="language-selection">
          <div className="language-card">
            <h2>Choose your preferred language</h2>
            <div className="language-buttons">
              <motion.button
                className="language-button"
                onClick={() => handleLanguageSelect('ml')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flag">🇮🇳</span>
                മലയാളം (Malayalam)
              </motion.button>
              <motion.button
                className="language-button"
                onClick={() => handleLanguageSelect('te')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flag">🇮🇳</span>
                తెలుగు (Telugu)
              </motion.button>
              <motion.button
                className="language-button"
                onClick={() => handleLanguageSelect('hi')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flag">🇮🇳</span>
                हिंदी (Hindi)
              </motion.button>
              <motion.button
                className="language-button"
                onClick={() => handleLanguageSelect('pa')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flag">🇮🇳</span>
                ਪੰਜਾਬੀ (Punjabi)
              </motion.button>
              <motion.button
                className="language-button"
                onClick={() => handleLanguageSelect('bn')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flag">🇮🇳</span>
                বাংলা (Bangla)
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentMsgs = MESSAGES[selectedLanguage];

  return (
    <div className="app">
      <header className="app-header">
        <h1>
          <Heart className="heart-icon" />
          {currentMsgs.title}
        </h1>
        <p>{currentMsgs.subtitle}</p>
        <button 
          className="language-toggle"
          onClick={() => setSelectedLanguage(null)}
        >
          🌐 {currentMsgs.changeLanguage}
        </button>
      </header>

      <div className="main-container">
        <div className="chat-section">
          <MessageList messages={messages} />
          
          <div className="input-section">
            <div className="transcript-display">
              {currentTranscript && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="transcript"
                >
                  {currentTranscript}
                </motion.div>
              )}
            </div>
            
            <div className="input-controls">
              <motion.button
                className={`mic-button ${isListening ? 'listening' : ''}`}
                onClick={toggleListening}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isListening ? <MicOff size={24} /> : <Mic size={24} />}
              </motion.button>

              <input
                type="text"
                value={currentTranscript}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCurrentTranscript(e.target.value)}
                placeholder={currentMsgs.placeholder}
                className="text-input"
                onKeyPress={(e: React.KeyboardEvent<HTMLInputElement>) => e.key === 'Enter' && sendTextMessage()}
              />
              
              <motion.button
                className="send-button"
                onClick={sendTextMessage}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={20} />
              </motion.button>
            </div>
          </div>
        </div>

        <div className="emotion-section">
          <EmotionDisplay emotion={currentEmotion} language={selectedLanguage} />
          <EmotionChart emotionHistory={emotionHistory} language={selectedLanguage} />
        </div>
      </div>
    </div>
  );
};

export default App;
