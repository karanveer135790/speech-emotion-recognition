# Speech Emotion Recognition Backend
# This Flask server will serve your Bangla and Punjabi emotion recognition models

from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import numpy as np
import pickle
import joblib
import librosa
import logging
import time
from werkzeug.utils import secure_filename
from catboost import CatBoostClassifier

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

# Configuration
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size
UPLOAD_FOLDER = 'temp_audio'
ALLOWED_EXTENSIONS = {'wav', 'mp3', 'webm', 'ogg', 'm4a'}

# Create upload folder if it doesn't exist
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

class EmotionModelManager:
    def __init__(self):
        self.models = {}
        self.model_info = {}
        self.load_models()
    
    def load_models(self):
        """Load your trained emotion recognition models"""
        logger.info(f"🔍 Current working directory: {os.getcwd()}")
        logger.info(f"📁 Directory contents: {os.listdir('.')}")
        
        model_paths = {
            'bn': {
                'path': 'models/bangla_emotion_model.cbm',
                'scaler_path': 'models/bangla_scaler.pkl',
                'info': 'Bangla Speech Emotion Recognition Model'
            },
            'pa': {
                'path': 'models/punjabi_emotion_model.cbm',
                'scaler_path': 'models/punjabi_scaler.pkl',
                'info': 'Punjabi Speech Emotion Recognition Model'
            }
        }

        # Check if models directory exists
        if os.path.exists('models'):
            logger.info(f"✅ Models directory found: {os.path.abspath('models')}")
            model_files = os.listdir('models')
            logger.info(f"📋 Files in models directory: {model_files}")
        else:
            logger.error(f"❌ Models directory not found at: {os.path.abspath('models')}")

        for lang, config in model_paths.items():
            try:
                model = None
                if os.path.exists(config['path']):
                    try:
                        model = CatBoostClassifier()
                        model.load_model(config['path'])
                        logger.info(f"✅ Loaded {lang} model from {config['path']}")
                    except Exception as e:
                        logger.warning(f"❌ Could not load {lang} model using CatBoost: {e}")
                        model = None
                else:
                    logger.warning(f"❌ Model file not found: {config['path']}")

                # Load scaler if available
                scaler = None
                if os.path.exists(config.get('scaler_path', '')):
                    try:
                        with open(config['scaler_path'], 'rb') as f:
                            scaler = pickle.load(f)
                    except Exception:
                        try:
                            scaler = joblib.load(config['scaler_path'])
                        except Exception as e:
                            logger.warning(f"⚠️ Could not load scaler for {lang}: {e}")
                else:
                    logger.info(f"ℹ️ No scaler found for {lang}")

                self.models[lang] = {
                    'model': model,
                    'scaler': scaler,
                    'info': config['info']
                }

            except Exception as e:
                logger.error(f"❌ Error loading {lang} model: {e}")

    def extract_features(self, audio_path, language='bn'):
        """Extract features from audio file"""
        try:
            y, sr = librosa.load(audio_path, sr=22050)

            mfccs = np.mean(librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13), axis=1)
            chroma = np.mean(librosa.feature.chroma_stft(y=y, sr=sr), axis=1)
            zcr = np.mean(librosa.feature.zero_crossing_rate(y))
            rms = np.mean(librosa.feature.rms(y=y))
            rolloff = np.mean(librosa.feature.spectral_rolloff(y=y, sr=sr))
            centroid = np.mean(librosa.feature.spectral_centroid(y=y, sr=sr))

            features = np.concatenate((mfccs, chroma, [zcr, rms, rolloff, centroid]))

            logger.info(f"Extracted {len(features)} features from audio")
            return features
            
        except Exception as e:
            logger.error(f"Error extracting features: {e}")
            # Return dummy features for testing
            return np.random.rand(29)  # 13 MFCC + 12 chroma + 4 spectral features
    
    def predict_emotion(self, features, language):
        """Predict emotion using the loaded model"""
        try:
            model_data = self.models.get(language)
            if not model_data or not model_data['model']:
                # Return mock prediction for testing
                emotions = ['happy', 'sad', 'angry', 'fear', 'anxious', 'neutral']
                return {
                    'emotion': np.random.choice(emotions),
                    'confidence': np.random.uniform(0.6, 0.9),
                    'model_status': 'mock'
                }
            
            model = model_data['model']
            scaler = model_data['scaler']
            
            # Reshape features for prediction
            features = features.reshape(1, -1)
            
            # Apply scaling if scaler exists
            if scaler:
                features = scaler.transform(features)
            
            # Make prediction
            if hasattr(model, 'predict_proba'):
                # If model has probability prediction
                probabilities = model.predict_proba(features)[0]
                predicted_class = model.classes_[np.argmax(probabilities)]
                confidence = float(np.max(probabilities))
            else:
                # If model only has class prediction
                predicted_class = model.predict(features)[0]
                confidence = 0.8  # Default confidence
            
            # Map model output to emotion labels
            emotion_mapping = {
                0: 'neutral', 1: 'happy', 2: 'sad', 3: 'angry', 
                4: 'fear', 5: 'anxious'
            }
            
            if isinstance(predicted_class, (int, np.integer)):
                emotion = emotion_mapping.get(predicted_class, 'neutral')
            else:
                emotion = str(predicted_class).lower()
            
            return {
                'emotion': emotion,
                'confidence': confidence,
                'model_status': 'real'
            }
            
        except Exception as e:
            logger.error(f"Error in prediction: {e}")
            # Return fallback prediction
            return {
                'emotion': 'neutral',
                'confidence': 0.5,
                'model_status': 'error',
                'error': str(e)
            }

# Initialize model manager
model_manager = EmotionModelManager()

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def home():
    return jsonify({
        'message': 'Speech Emotion Recognition API',
        'available_languages': list(model_manager.models.keys()),
        'endpoints': ['/api/speech-emotion', '/api/text-emotion', '/api/models']
    })

@app.route('/api/models')
def get_models():
    """Get information about loaded models"""
    model_info = {}
    for lang, data in model_manager.models.items():
        model_info[lang] = {
            'info': data['info'],
            'model_loaded': data['model'] is not None,
            'scaler_loaded': data['scaler'] is not None
        }
    return jsonify(model_info)

@app.route('/api/speech-emotion', methods=['POST'])
def analyze_speech_emotion():
    """Analyze emotion from speech audio"""
    try:
        logger.info("🎤 Received speech emotion analysis request")
        logger.info(f"📊 Request files: {list(request.files.keys())}")
        logger.info(f"📊 Request form: {dict(request.form)}")
        
        # Check if audio file is present
        if 'audio' not in request.files:
            logger.error("❌ No audio file in request")
            return jsonify({'error': 'No audio file provided'}), 400
        
        audio_file = request.files['audio']
        language = request.form.get('language', 'bn')
        
        logger.info(f"🌐 Language: {language}")
        logger.info(f"📁 Audio file: {audio_file.filename}")
        logger.info(f"📏 Audio file size: {audio_file.content_length if hasattr(audio_file, 'content_length') else 'unknown'}")
        
        if audio_file.filename == '':
            logger.error("❌ Empty filename")
            return jsonify({'error': 'No file selected'}), 400
        
        # Read the audio content to check size
        audio_content = audio_file.read()
        audio_file.seek(0)  # Reset file pointer
        logger.info(f"📊 Actual audio content size: {len(audio_content)} bytes")
        
        if len(audio_content) == 0:
            logger.error("❌ Empty audio file")
            return jsonify({'error': 'Empty audio file'}), 400
        
        # For now, let's be more lenient with file types for webm
        allowed_extensions = {'wav', 'mp3', 'webm', 'ogg', 'm4a'}
        file_ext = audio_file.filename.lower().split('.')[-1] if '.' in audio_file.filename else 'webm'
        
        if file_ext not in allowed_extensions:
            logger.warning(f"⚠️ File extension {file_ext} not in allowed list, but proceeding...")
        
        # Check if language is supported
        if language not in model_manager.models:
            logger.error(f"❌ Language {language} not supported")
            return jsonify({'error': f'Language {language} not supported'}), 400
        
        # Save uploaded file temporarily with webm extension
        filename = f"audio_{int(time.time())}.webm"
        temp_path = os.path.join(UPLOAD_FOLDER, filename)
        
        logger.info(f"💾 Saving audio to: {temp_path}")
        audio_file.save(temp_path)
        
        # Verify file was saved
        if os.path.exists(temp_path):
            file_size = os.path.getsize(temp_path)
            logger.info(f"✅ File saved successfully: {file_size} bytes")
        else:
            logger.error("❌ File was not saved")
            return jsonify({'error': 'Failed to save audio file'}), 500
        
        try:
            # Extract features
            logger.info("🔬 Extracting features...")
            features = model_manager.extract_features(temp_path, language)
            logger.info(f"✅ Features extracted: {len(features)} features")
            
            # Predict emotion
            logger.info("🤖 Predicting emotion...")
            result = model_manager.predict_emotion(features, language)
            logger.info(f"✅ Prediction complete: {result}")
            
            # Clean up temp file
            os.remove(temp_path)
            
            logger.info(f"🎯 Final result for {language}: {result}")
            return jsonify(result)
            
        except Exception as e:
            logger.error(f"❌ Error in processing: {e}")
            # Clean up temp file on error
            if os.path.exists(temp_path):
                os.remove(temp_path)
            raise e
            
    except Exception as e:
        logger.error(f"Error in speech emotion analysis: {e}")
        return jsonify({'error': str(e)}), 500

@app.route('/api/text-emotion', methods=['POST'])
def analyze_text_emotion():
    """Analyze emotion from text (fallback method)"""
    try:
        data = request.json
        text = data.get('text', '')
        language = data.get('language', 'bn')
        
        # Simple keyword-based emotion analysis for text
        emotion, confidence = analyze_text_keywords(text, language)
        
        return jsonify({
            'emotion': emotion,
            'confidence': confidence,
            'method': 'text_keywords'
        })
        
    except Exception as e:
        logger.error(f"Error in text emotion analysis: {e}")
        return jsonify({'error': str(e)}), 500

def analyze_text_keywords(text, language):
    """Simple keyword-based emotion analysis"""
    text_lower = text.lower()
    
    keywords = {
        'bn': {
            'happy': ['খুশি', 'আনন্দ', 'ভালো', 'চমৎকার'],
            'sad': ['দুঃখ', 'কষ্ট', 'বিষাদ', 'খারাপ'],
            'angry': ['রাগ', 'ক্রোধ', 'বিরক্ত'],
            'excited': ['উত্তেজিত', 'আগ্রহী'],
            'anxious': ['চিন্তা', 'উদ্বেগ', 'ভয়']
        },
        'pa': {
            'happy': ['ਖੁਸ਼', 'ਆਨੰਦ', 'ਚੰਗਾ', 'ਸ਼ਾਨਦਾਰ'],
            'sad': ['ਉਦਾਸ', 'ਦੁਖ', 'ਗਮੀ', 'ਮੰਦਾ'],
            'angry': ['ਗੁੱਸਾ', 'ਕ੍ਰੋਧ', 'ਨਾਰਾਜ਼'],
            'excited': ['ਉਤਸਾਹਿਤ', 'ਜੋਸ਼'],
            'anxious': ['ਚਿੰਤਾ', 'ਫਿਕਰ', 'ਡਰ']
        }
    }
    
    lang_keywords = keywords.get(language, keywords['bn'])
    
    for emotion, words in lang_keywords.items():
        if any(word in text_lower for word in words):
            return emotion, 0.8
    
    return 'neutral', 0.6

if __name__ == '__main__':
    print("🚀 Starting Speech Emotion Recognition Server...")
    print(f"📁 Current working directory: {os.getcwd()}")
    print(f"📁 Upload folder: {UPLOAD_FOLDER}")
    print(f"🎭 Available models: {list(model_manager.models.keys())}")
    
    # Print model loading status
    for lang, model_info in model_manager.models.items():
        status = "✅ Loaded" if model_info['model'] else "❌ Failed"
        print(f"🤖 {lang.upper()}: {status}")
    
    print(f"🌐 Server will be available at: http://localhost:5000")
    print(f"📊 Check model status at: http://localhost:5000/api/models")
    print(f"🧪 Test page available at: model_test.html")
    app.run(debug=True, host='0.0.0.0', port=5000)
