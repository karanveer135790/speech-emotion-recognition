# 🚀 Quick Start Guide - Testing Your Models

## What You Have Now:
✅ Complete chatbot frontend (5 languages: Malayalam, Telugu, Hindi, Punjabi, Bangla)  
✅ Backend server ready to integrate your models  
✅ Clean, working code with no errors  

## 📋 Next Steps to Test Your Models:

### Step 1: Place Your Models
```
📁 Copy your trained models to:
backend/models/bangla_emotion_model.pkl
backend/models/punjabi_emotion_model.pkl
```

### Step 2: Install Python Dependencies
```powershell
cd backend
pip install flask flask-cors librosa numpy scikit-learn joblib werkzeug
```

### Step 3: Start Backend Server
```powershell
# From the frontend folder:
python backend/app.py
```
Expected output:
```
🚀 Starting Speech Emotion Recognition Server...
📁 Upload folder: temp_audio
🎭 Available models: ['bn', 'pa']
 * Running on http://127.0.0.1:5000
```

### Step 4: Start Frontend (New Terminal)
```powershell
npm run dev
```

### Step 5: Test Your Models!

1. **Open your browser** to the React app (usually http://localhost:5173)

2. **Select Bangla or Punjabi** from the language selection screen

3. **Test with speech:**
   - Click the microphone button
   - Speak in Bangla or Punjabi
   - Watch for emotion detection results

4. **Test with text:**
   - Type in the text input box
   - Press Enter or click Send

## 🧪 Quick Model Test

Before starting the full app, test your models:
```powershell
python test_models.py
```

This will tell you if your models load correctly and what format they expect.

## 🔍 What to Look For:

### ✅ Success Indicators:
- Backend starts without errors
- Models show as "loaded: true" at http://localhost:5000/api/models
- Speech input generates emotion predictions
- Confidence scores appear
- Bot responds in correct language

### ❌ Common Issues:

**1. Model File Not Found:**
```
❌ Model file not found: models/bangla_emotion_model.pkl
```
**Fix:** Place your `.pkl` model files in `backend/models/`

**2. Feature Size Mismatch:**
```
ValueError: X has 150 features but model expects 128
```
**Fix:** Edit `extract_features()` function in `backend/app.py`

**3. CORS Error:**
```
Access blocked by CORS policy
```
**Fix:** Make sure backend is running on port 5000

## 🎯 Testing Phrases

Try these phrases to test emotion detection:

**Bangla:**
- "আমি আজ খুব খুশি!" (Happy)
- "আমার মন খারাপ।" (Sad)  
- "এটা খুবই বিরক্তিকর!" (Angry)

**Punjabi:**
- "ਮੈਂ ਅੱਜ ਬਹੁਤ ਖੁਸ਼ ਹਾਂ!" (Happy)
- "ਮੈਨੂੰ ਉਦਾਸ ਲੱਗ ਰਿਹਾ ਹੈ।" (Sad)
- "ਇਹ ਬਹੁਤ ਪਰੇਸ਼ਾਨ ਕਰਨ ਵਾਲਾ ਹੈ!" (Angry)

## 📞 Need Help?

1. **Check backend logs** for model loading messages
2. **Check browser console** for API errors  
3. **Test models individually** with `python test_models.py`
4. **Verify file paths** and model formats

Your chatbot is ready - just add your models and start testing! 🎉
