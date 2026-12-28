# 🎤 Speech Emotion Recognition Chatbot - Model Integration Guide

## Step-by-Step Setup for Your Bangla and Punjabi Models

### 📁 Step 1: Place Your Models

1. **Copy your trained models** to the backend/models directory:
   ```
   backend/models/
   ├── bangla_emotion_model.pkl      # Your Bangla model
   ├── bangla_scaler.pkl            # Bangla scaler (if you have one)
   ├── punjabi_emotion_model.pkl     # Your Punjabi model  
   ├── punjabi_scaler.pkl           # Punjabi scaler (if you have one)
   └── README.md
   ```

2. **Model Format Support:**
   - `.pkl` files (pickle)
   - `.joblib` files 
   - scikit-learn models
   - Any model with `.predict()` or `.predict_proba()` methods

### 🐍 Step 2: Install Python Dependencies

Open PowerShell and run:
```powershell
cd backend
pip install -r requirements.txt
```

If you get errors, install individually:
```powershell
pip install flask flask-cors librosa numpy scikit-learn joblib werkzeug
```

### ⚙️ Step 3: Configure Your Models

Edit `backend/app.py` and modify the `extract_features()` function based on how your models were trained:

**Common feature types:**
- **MFCC features**: Most common for speech emotion recognition
- **Spectral features**: Centroid, rolloff, bandwidth, etc.
- **Mel-spectrograms**: For deep learning models
- **Raw audio**: For some neural networks

**Example modifications:**
```python
def extract_features(self, audio_path, language='bn'):
    y, sr = librosa.load(audio_path, sr=22050, duration=30)
    
    # If your model uses only MFCC:
    mfccs = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
    features = np.mean(mfccs.T, axis=0)
    
    # If your model uses mel-spectrograms:
    # mel_spec = librosa.feature.melspectrogram(y=y, sr=sr)
    # features = np.mean(mel_spec.T, axis=0)
    
    return features
```

### 🚀 Step 4: Start the Backend Server

```powershell
cd backend
python app.py
```

You should see:
```
🚀 Starting Speech Emotion Recognition Server...
📁 Upload folder: temp_audio
🎭 Available models: ['bn', 'pa']
 * Running on all addresses (0.0.0.0)
 * Running on http://127.0.0.1:5000
 * Running on http://[::1]:5000
```

### 🌐 Step 5: Start the Frontend

Open a new PowerShell window:
```powershell
npm run dev
```

### 🧪 Step 6: Test Your Models

1. **Check Model Status:**
   - Open browser to: http://localhost:5000/api/models
   - Should show which models are loaded successfully

2. **Test in Chatbot:**
   - Open your React app (usually http://localhost:5173)
   - Select **Bangla** or **Punjabi** language
   - Click the microphone and speak in that language
   - Check browser console for any errors

### 🔍 Step 7: Debugging

#### Backend Logs
Check the terminal running `python app.py` for:
- ✅ Model loading success messages
- ❌ Error messages about model format
- 📊 Feature extraction logs

#### Frontend Logs  
Check browser Developer Tools Console for:
- API call success/failure
- Emotion prediction results
- Network errors

#### Common Issues:

**1. Model Not Loading:**
```
❌ Model file not found: models/bangla_emotion_model.pkl
```
**Solution:** Make sure your model files are in the correct directory with exact names.

**2. Feature Mismatch:**
```
ValueError: X has 150 features but model expects 128
```
**Solution:** Modify `extract_features()` to match your model's training features.

**3. CORS Errors:**
```
Access to fetch blocked by CORS policy
```
**Solution:** Backend should have CORS enabled (already included in app.py).

### 📊 Step 8: Model Performance Testing

Test with different phrases in your languages:

**Bangla Test Phrases:**
- "আমি আজ খুব খুশি!" (I'm very happy today!)
- "আমার মন খারাপ।" (I'm feeling sad.)
- "এটা খুবই বিরক্তিকর!" (This is very annoying!)

**Punjabi Test Phrases:**
- "ਮੈਂ ਅੱਜ ਬਹੁਤ ਖੁਸ਼ ਹਾਂ!" (I'm very happy today!)
- "ਮੈਨੂੰ ਉਦਾਸ ਲੱਗ ਰਿਹਾ ਹੈ।" (I'm feeling sad.)
- "ਇਹ ਬਹੁਤ ਪਰੇਸ਼ਾਨ ਕਰਨ ਵਾਲਾ ਹੈ!" (This is very annoying!)

### 🎯 Expected Results

When working correctly, you should see:
1. **Real-time emotion detection** from your speech
2. **Confidence scores** from your models
3. **Appropriate bot responses** in the selected language
4. **Emotion history charts** showing trends

### 🔧 Advanced Configuration

#### Custom Emotions
If your models predict different emotions, update the emotion mapping in `app.py`:
```python
emotion_mapping = {
    0: 'neutral', 1: 'happy', 2: 'sad', 3: 'angry', 
    4: 'fear', 5: 'surprise'  # Adjust based on your model
}
```

#### Audio Recording
The frontend automatically records audio when you click the microphone. If you want to adjust recording parameters, modify the speech recognition settings in `App.tsx`.

### 📞 Need Help?

If you encounter issues:
1. Check both terminal outputs (backend and frontend)
2. Verify model file formats and paths
3. Test with the `/api/models` endpoint first
4. Try with simple text input before speech input

### 🎉 Success Indicators

✅ Backend starts without errors  
✅ Models show as "loaded: true" in `/api/models`  
✅ Frontend connects to backend  
✅ Speech input generates predictions  
✅ Emotions display with confidence scores  
✅ Bot responds in correct language  

Ready to test your models! 🚀
