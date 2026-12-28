import React from 'react';
import { motion } from 'framer-motion';
import { Frown, Smile, Meh, Zap, AlertTriangle, Brain } from 'lucide-react';
import './EmotionDisplay.css';

interface EmotionData {
  emotion: string;
  confidence: number;
  timestamp: Date;
}

interface EmotionDisplayProps {
  emotion: EmotionData | null;
  language: 'ml' | 'te' | 'hi' | 'pa' | 'bn' | 'en';
}

const getEmotionIcon = (emotion: string) => {
  switch (emotion) {
    case 'happy': return Smile;
    case 'sad': return Frown;
    case 'angry': return AlertTriangle;
    case 'excited': return Zap;
    case 'anxious': return AlertTriangle;
    default: return Meh;
  }
};

const getEmotionGradient = (emotion: string) => {
  switch (emotion) {
    case 'happy': return 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
    case 'sad': return 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)';
    case 'angry': return 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
    case 'excited': return 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)';
    case 'anxious': return 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)';
    default: return 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)';
  }
};

const DISPLAY_MESSAGES = {
  ml: {
    waiting: "ഇൻപുട്ടിനായി കാത്തിരിക്കുന്നു...",
    waitingDesc: "നിങ്ങളുടെ വികാരങ്ങൾ വിശകലനം ചെയ്യാൻ സംസാരിക്കുക അല്ലെങ്കിൽ ടൈപ്പ് ചെയ്യുക",
    confidence: "വിശ്വാസം",
    emotionAnalysis: "വികാര വിശകലനം"
  },
  te: {
    waiting: "ఇన్‌పుట్ కోసం వేచి ఉంది...",
    waitingDesc: "మీ భావోద్వేగాలను విశ్లేషించడానికి మాట్లాడండి లేదా టైప్ చేయండి",
    confidence: "విశ్వాసం",
    emotionAnalysis: "భావోద్వేగ విశ్లేషణ"
  },
  hi: {
    waiting: "इनपुट का इंतज़ार...",
    waitingDesc: "अपनी भावनाओं का विश्लेषण करने के लिए बोलें या टाइप करें",
    confidence: "विश्वास",
    emotionAnalysis: "भावना विश्लेषण"
  },
  pa: {
    waiting: "ਇਨਪੁੱਟ ਦੀ ਉਡੀਕ...",
    waitingDesc: "ਆਪਣੀਆਂ ਭਾਵਨਾਵਾਂ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਨ ਲਈ ਬੋਲੋ ਜਾਂ ਟਾਈਪ ਕਰੋ",
    confidence: "ਭਰੋਸਾ",
    emotionAnalysis: "ਭਾਵਨਾ ਵਿਸ਼ਲੇਸ਼ਣ"
  },
  bn: {
    waiting: "ইনপুটের জন্য অপেক্ষা করছি...",
    waitingDesc: "আপনার আবেগ বিশ্লেষণ করতে কথা বলুন বা টাইপ করুন",
    confidence: "আস্থা",
    emotionAnalysis: "আবেগ বিশ্লেষণ"
  },
  en: {
    waiting: "Waiting for input...",
    waitingDesc: "Speak or type to analyze your emotions",
    confidence: "Confidence",
    emotionAnalysis: "Emotion Analysis"
  }
};

const EmotionDisplay: React.FC<EmotionDisplayProps> = ({ emotion, language }) => {
  const messages = DISPLAY_MESSAGES[language];

  if (!emotion) {
    return (
      <div className="emotion-display">
        <div className="emotion-card waiting">
          <Brain className="brain-icon" size={48} />
          <h3>{messages.waiting}</h3>
          <p>{messages.waitingDesc}</p>
        </div>
      </div>
    );
  }

  const EmotionIcon = getEmotionIcon(emotion.emotion);
  const confidencePercentage = Math.round(emotion.confidence * 100);

  return (
    <div className="emotion-display">
      <motion.div
        className="emotion-card"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        style={{
          background: getEmotionGradient(emotion.emotion)
        }}
      >
        <motion.div
          className="emotion-icon-container"
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        >
          <EmotionIcon size={48} />
        </motion.div>

        <div className="emotion-info">
          <h3 className="emotion-name">{emotion.emotion}</h3>
          <div className="confidence-info">
            <span className="confidence-label">{messages.confidence}</span>
            <div className="confidence-visual">
              <div className="confidence-bar-container">
                <motion.div
                  className="confidence-bar-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${confidencePercentage}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
              <span className="confidence-percentage">{confidencePercentage}%</span>
            </div>
          </div>
        </div>

        <div className="emotion-timestamp">
          {emotion.timestamp.toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
          })}
        </div>
      </motion.div>      <div className="emotion-description">
        <h4>{messages.emotionAnalysis}</h4>
        <p>{getEmotionDescription(emotion.emotion, confidencePercentage, language)}</p>
      </div>
    </div>
  );
};

const getEmotionDescription = (emotion: string, confidence: number, language: 'ml' | 'te' | 'hi' | 'pa' | 'bn' | 'en'): string => {
  const descriptions = {
    ml: {
      happy: `നിങ്ങൾ സന്തോഷവും പോസിറ്റിവിറ്റിയും പ്രകടിപ്പിക്കുന്നു. ഇത് നല്ല മൂഡും പോസിറ്റീവ് മാനസികാവസ്ഥയും സൂചിപ്പിക്കുന്നു.`,
      sad: `നിങ്ങളുടെ ശബ്ദത്തിൽ കുറച്ച് സങ്കടം കണ്ടെത്തുന്നു. നിങ്ങൾ ബുദ്ധിമുട്ടുള്ള സമയത്തിലൂടെ കടന്നുപോകുന്നുവെന്ന് ഇത് സൂചിപ്പിക്കാം.`,
      angry: `നിങ്ങളുടെ സംസാരത്തിൽ നിരാശയോ കോപമോ ഉണ്ട്. ഒരു നിമിഷം നിർത്തി ശ്വസിച്ച് വിശ്രമിക്കുക.`,
      excited: `ഉയർന്ന ഊർജ്ജവും ഉത്സാഹവും കണ്ടെത്തി! നിങ്ങൾ എന്തിനെക്കുറിച്ചോ വളരെ ആവേശഭരിതനായി തോന്നുന്നു.`,
      anxious: `കുറച്ച് ആശങ്കയോ ഉത്കണ്ഠയോ ഉണ്ട്. ചിലപ്പോൾ ഇങ്ങനെ തോന്നുന്നത് സാധാരണമാണെന്ന് ഓർക്കുക.`,
      neutral: `നിങ്ങളുടെ വൈകാരികാവസ്ഥ ഇപ്പോൾ സമതുലിതവും ശാന്തവുമായി തോന്നുന്നു.`
    },
    te: {
      happy: `మీరు ఆనందం మరియు సానుకూలతను వ్యక్తపరుస్తున్నారు. ఇది మంచి మూడ్ మరియు సానుకూల మానసిక స్థితిని సూచిస్తుంది.`,
      sad: `మీ స్వరంలో కొంత దుఃఖం గుర్తించబడింది. మీరు కష్టమైన సమయం గడుపుతున్నారని ఇది సూచించవచ్చు.`,
      angry: `మీ మాట్లాడటంలో నిరాశ లేదా కోపం ఉంది. ఒక క్షణం ఆగి శ్వాస తీసుకుని విశ్రాంతి తీసుకోండి.`,
      excited: `అధిక శక్తి మరియు ఉత్సాహం గుర్తించబడింది! మీరు ఏదైనా గురించి చాలా ఉత్సాహంగా ఉన్నట్లు అనిపిస్తోంది.`,
      anxious: `కొంత ఆందోళన లేదా ఆత్రుత ఉంది. కొన్నిసార్లు ఇలా అనిపించడం సాధారణమని గుర్తుంచుకోండి.`,
      neutral: `మీ భావోద్వేగ స్థితి ప్రస్తుతం సమతుల్యంగా మరియు ప్రశాంతంగా కనిపిస్తోంది.`
    },
    hi: {
      happy: `आप खुशी और सकारात्मकता व्यक्त कर रहे हैं। यह अच्छे मूड और सकारात्मक मानसिक स्थिति को दर्शाता है।`,
      sad: `आपकी आवाज में कुछ उदासी का पता चलता है। यह संकेत दे सकता है कि आप कठिन समय से गुजर रहे हैं।`,
      angry: `आपकी बोली में निराशा या गुस्सा मौजूद है। एक पल रुकें और गहरी सांस लें।`,
      excited: `उच्च ऊर्जा और उत्साह का पता चला! आप किसी चीज़ के बारे में बहुत भावुक लगते हैं।`,
      anxious: `कुछ चिंता या घबराहट मौजूद है। याद रखें कि कभी-कभी ऐसा महसूस करना सामान्य है।`,
      neutral: `आपकी भावनात्मक स्थिति अभी संतुलित और शांत दिखाई दे रही है।`
    },
    pa: {
      happy: `ਤੁਸੀਂ ਖੁਸ਼ੀ ਅਤੇ ਸਕਾਰਾਤਮਕਤਾ ਪ੍ਰਗਟ ਕਰ ਰਹੇ ਹੋ। ਇਹ ਚੰਗਾ ਮੂਡ ਅਤੇ ਸਕਾਰਾਤਮਕ ਮਾਨਸਿਕ ਸਥਿਤੀ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।`,
      sad: `ਤੁਹਾਡੀ ਆਵਾਜ਼ ਵਿੱਚ ਕੁਝ ਉਦਾਸੀ ਦਾ ਪਤਾ ਲੱਗਦਾ ਹੈ। ਇਹ ਸੰਕੇਤ ਦੇ ਸਕਦਾ ਹੈ ਕਿ ਤੁਸੀਂ ਮੁਸ਼ਕਿਲ ਸਮੇਂ ਵਿੱਚੋਂ ਲੰਘ ਰਹੇ ਹੋ।`,
      angry: `ਤੁਹਾਡੀ ਬੋਲੀ ਵਿੱਚ ਨਿਰਾਸ਼ਾ ਜਾਂ ਗੁੱਸਾ ਮੌਜੂਦ ਹੈ। ਇੱਕ ਪਲ ਰੁਕੋ ਅਤੇ ਡੂੰਘਾ ਸਾਹ ਲਓ।`,
      excited: `ਉੱਚ ਊਰਜਾ ਅਤੇ ਉਤਸਾਹ ਦਾ ਪਤਾ ਲੱਗਿਆ! ਤੁਸੀਂ ਕਿਸੇ ਚੀਜ਼ ਬਾਰੇ ਬਹੁਤ ਭਾਵੁਕ ਲੱਗ ਰਹੇ ਹੋ।`,
      anxious: `ਕੁਝ ਚਿੰਤਾ ਜਾਂ ਘਬਰਾਹਟ ਮੌਜੂਦ ਹੈ। ਯਾਦ ਰੱਖੋ ਕਿ ਕਦੇ-ਕਦੇ ਇਸ ਤਰ੍ਹਾਂ ਮਹਿਸੂਸ ਕਰਨਾ ਆਮ ਹੈ।`,
      neutral: `ਤੁਹਾਡੀ ਭਾਵਨਾਤਮਕ ਸਥਿਤੀ ਹੁਣ ਸੰਤੁਲਿਤ ਅਤੇ ਸ਼ਾਂਤ ਦਿਖਾਈ ਦਿੰਦੀ ਹੈ।`
    },
    bn: {
      happy: `আপনি আনন্দ এবং ইতিবাচকতা প্রকাশ করছেন। এটি ভালো মেজাজ এবং ইতিবাচক মানসিক অবস্থা নির্দেশ করে।`,
      sad: `আপনার কণ্ঠে কিছু দুঃখ শনাক্ত করা হয়েছে। এটি নির্দেশ করতে পারে যে আপনি কঠিন সময় পার করছেন।`,
      angry: `আপনার কথায় হতাশা বা রাগ রয়েছে। একটু থামুন এবং গভীর শ্বাস নিয়ে শিথিল হন।`,
      excited: `উচ্চ শক্তি এবং উৎসাহ শনাক্ত হয়েছে! আপনি কিছু সম্পর্কে খুব আবেগপ্রবণ মনে হচ্ছে।`,
      anxious: `কিছু উদ্বেগ বা উৎকণ্ঠা রয়েছে। মনে রাখবেন মাঝে মাঝে এরকম অনুভব করা স্বাভাবিক।`,
      neutral: `আপনার আবেগময় অবস্থা এখন সুষম এবং শান্ত মনে হচ্ছে।`
    },
    en: {
      happy: `You're expressing joy and positivity. This indicates a good mood and positive mental state.`,
      sad: `Some sadness detected in your voice. This may indicate you're going through a difficult time.`,
      angry: `There's frustration or anger in your speech. Take a moment to pause and breathe deeply.`,
      excited: `High energy and enthusiasm detected! You seem very passionate about something.`,
      anxious: `Some worry or anxiety is present. Remember that feeling this way sometimes is normal.`,
      neutral: `Your emotional state appears balanced and calm right now.`
    }
  };

  const confidenceTexts = {
    ml: {
      high: "വളരെ ആത്മവിശ്വാസം",
      medium: "ആത്മവിശ്വാസം", 
      low: "കുറച്ച് ആത്മവിശ്വാസം"
    },
    te: {
      high: "చాలా నమ్మకంగా",
      medium: "నమ్మకంగా",
      low: "కొంతవరకు నమ్మకంగా"
    },
    hi: {
      high: "बहुत आश्वस्त",
      medium: "आश्वस्त",
      low: "कुछ हद तक आश्वस्त"
    },
    pa: {
      high: "ਬਹੁਤ ਭਰੋਸੇਮੰਦ",
      medium: "ਭਰੋਸੇਮੰਦ",
      low: "ਕੁਝ ਹੱਦ ਤੱਕ ਭਰੋਸੇਮੰਦ"
    },
    bn: {
      high: "খুব আত্মবিশ্বাসী",
      medium: "আত্মবিশ্বাসী",
      low: "কিছুটা আত্মবিশ্বাসী"
    },
    en: {
      high: "very confident",
      medium: "confident", 
      low: "somewhat confident"
    }
  };

  const langDescriptions = descriptions[language];
  const langConfidence = confidenceTexts[language];
  const confidenceText = confidence > 80 ? langConfidence.high : confidence > 60 ? langConfidence.medium : langConfidence.low;
  
  const emotionDesc = langDescriptions[emotion as keyof typeof langDescriptions] || langDescriptions.neutral;
  
  const analysisTexts = {
    ml: `ഈ വിശകലനത്തിൽ ഞാൻ ${confidenceText} ആണ്.`,
    te: `ఈ విశ్లేషణలో నేను ${confidenceText}`,
    hi: `मैं इस विश्लेषण में ${confidenceText} हूं।`,
    pa: `ਮੈਂ ਇਸ ਵਿਸ਼ਲੇਸ਼ਣ ਵਿੱਚ ${confidenceText} ਹਾਂ।`,
    bn: `আমি এই বিশ্লেষণে ${confidenceText}।`,
    en: `I am ${confidenceText} in this analysis.`
  };
  
  return `${emotionDesc} ${analysisTexts[language]}`;
};

export default EmotionDisplay;
