# 🎯 Manual Testing Steps for Your CatBoost Models

## Your models are uploaded correctly! Here's how to test them:

### 📁 Files Confirmed:
✅ `backend/models/bangla_emotion_model.cbm` - Your Bangla model  
✅ `backend/models/bangla_scaler.pkl` - Bangla scaler  
✅ `backend/models/punjabi_emotion_model.cbm` - Your Punjabi model  
✅ `backend/models/punjabi_scaler.pkl` - Punjabi scaler  

---

## 🚀 Quick Test (2 minutes):

### Step 1: Test Backend Server
1. **Open PowerShell** in the frontend directory
2. **Run the test script**:
   ```powershell
   .\test_and_start_backend.bat
   ```
   
   This will:
   - ✅ Check if CatBoost is installed
   - ✅ Verify your model files
   - ✅ Test loading your models
   - ✅ Start the backend server

### Step 2: Check Model Status
1. **Open your browser** to: http://localhost:5000/api/models
2. **You should see**:
   ```json
   {
     "bn": {
       "info": "Bangla Speech Emotion Recognition Model",
       "model_loaded": true,
       "scaler_loaded": true
     },
     "pa": {
       "info": "Punjabi Speech Emotion Recognition Model", 
       "model_loaded": true,
       "scaler_loaded": true
     }
   }
   ```

### Step 3: Test Your Models
1. **Open the test page**: `model_test.html` in your browser
2. **Test with sample text**:
   - **Bangla**: "আমি আজ খুব খুশি!" (I'm very happy today!)
   - **Punjabi**: "ਮੈਂ ਅੱਜ ਬਹੁਤ ਖੁਸ਼ ਹਾਂ!" (I'm very happy today!)

### Step 4: Test Full Chatbot
1. **Open new PowerShell window**
2. **Start frontend**: `npm run dev`
3. **Open chatbot**: http://localhost:5173
4. **Select Bangla or Punjabi** language
5. **Speak or type** to test emotion recognition!

---

## 🔧 If Models Don't Load:

### Check 1: Working Directory
The backend must run from the correct directory. In PowerShell:
```powershell
cd backend
python app.py
```

### Check 2: CatBoost Installation
```powershell
pip install catboost
```

### Check 3: Model File Corruption
Your models should be about 1-50MB each. If they're tiny (few KB), they might be corrupted.

### Check 4: Feature Compatibility
If models load but predictions fail, the feature extraction might need adjustment. Check the console output for feature count mismatches.

---

## 🧪 Expected Output:

### When Backend Starts Successfully:
```
🚀 Starting Speech Emotion Recognition Server...
📁 Current working directory: C:\Users\Karan\...\frontend\backend
✅ Models directory found: C:\Users\Karan\...\frontend\backend\models
📋 Files in models directory: ['bangla_emotion_model.cbm', 'bangla_scaler.pkl', ...]
✅ Loaded bn model from models/bangla_emotion_model.cbm
✅ Loaded pa model from models/punjabi_emotion_model.cbm
🤖 BN: ✅ Loaded
🤖 PA: ✅ Loaded
🌐 Server will be available at: http://localhost:5000
```

### When Chatbot Works:
- 🎙️ Click microphone → speak in Bangla/Punjabi
- 📊 See real-time emotion detection
- 🎭 Get confidence scores from your models
- 💬 Receive contextual responses in your language

---

## 🎉 Success Checklist:

- [ ] ✅ Backend starts without errors
- [ ] ✅ Models show "loaded: true" at `/api/models`
- [ ] ✅ Test page shows model status
- [ ] ✅ Text emotion analysis works
- [ ] ✅ Frontend connects to backend
- [ ] ✅ Speech recognition works
- [ ] ✅ Real emotion predictions appear
- [ ] ✅ Bot responds in correct language

---

## 📞 Common Issues & Fixes:

| Issue | Fix |
|-------|-----|
| "Model file not found" | Run from `backend/` directory |
| "CatBoost import error" | `pip install catboost` |
| "Feature count mismatch" | Check `extract_features()` in `app.py` |
| "Connection refused" | Start backend server first |
| "CORS error" | Backend includes CORS headers |

**Your models are ready to test! 🚀**
