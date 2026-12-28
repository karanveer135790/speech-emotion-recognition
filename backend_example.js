// Example Node.js backend using Python subprocess
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const app = express();
const upload = multer({ dest: 'uploads/' });

app.use(cors());
app.use(express.json());

// Endpoint for speech emotion analysis
app.post('/api/speech-emotion', upload.single('audio'), async (req, res) => {
  try {
    const audioPath = req.file.path;
    const language = req.body.language;
    
    // Call your Python ML model script
    const pythonProcess = spawn('python', ['predict_emotion.py', audioPath, language]);
    
    let result = '';
    pythonProcess.stdout.on('data', (data) => {
      result += data.toString();
    });
    
    pythonProcess.on('close', (code) => {
      // Clean up uploaded file
      fs.unlinkSync(audioPath);
      
      if (code === 0) {
        try {
          const prediction = JSON.parse(result);
          res.json(prediction);
        } catch (e) {
          res.status(500).json({ error: 'Failed to parse prediction result' });
        }
      } else {
        res.status(500).json({ error: 'Model prediction failed' });
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoint for text emotion analysis
app.post('/api/text-emotion', (req, res) => {
  try {
    const { text, language } = req.body;
    
    // Simple text analysis or call your text emotion model
    const emotion = analyzeTextEmotion(text, language);
    res.json(emotion);
    
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function analyzeTextEmotion(text, language) {
  // Implement your text emotion analysis here
  // This is a simple fallback
  const positiveWords = {
    'hi': ['खुश', 'अच्छा', 'शानदार'],
    'te': ['సంతోషం', 'మంచి', 'అద్భుతం'],
    // Add more languages
  };
  
  const words = positiveWords[language] || [];
  const isPositive = words.some(word => text.includes(word));
  
  return {
    emotion: isPositive ? 'happy' : 'neutral',
    confidence: isPositive ? 0.8 : 0.6
  };
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
