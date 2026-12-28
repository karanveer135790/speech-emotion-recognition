#!/usr/bin/env python3
"""
Test script for your Bangla and Punjabi emotion recognition models
Run this script to verify your models load and work correctly before integrating with the chatbot
"""

import os
import pickle
import joblib
import numpy as np
import librosa
import sys

def test_model_loading():
    """Test if your models can be loaded"""
    print("🧪 Testing Model Loading...")
    
    models = {
        'bangla': 'models/bangla_emotion_model.pkl',
        'punjabi': 'models/punjabi_emotion_model.pkl'
    }
    
    for lang, path in models.items():
        print(f"\n📋 Testing {lang.capitalize()} model...")
        
        if not os.path.exists(path):
            print(f"❌ Model file not found: {path}")
            print(f"   Please place your {lang} model at: {path}")
            continue
            
        try:
            # Try different loading methods
            model = None
            try:
                model = pickle.load(open(path, 'rb'))
                print(f"✅ Loaded with pickle")
            except:
                try:
                    model = joblib.load(path)
                    print(f"✅ Loaded with joblib")
                except Exception as e:
                    print(f"❌ Failed to load: {e}")
                    continue
            
            # Test model methods
            if hasattr(model, 'predict'):
                print(f"✅ Has predict() method")
            if hasattr(model, 'predict_proba'):
                print(f"✅ Has predict_proba() method")
            if hasattr(model, 'classes_'):
                print(f"✅ Classes: {model.classes_}")
            
            # Test with dummy features
            try:
                # Create dummy features (adjust size based on your model)
                dummy_features = np.random.rand(1, 128)  # Adjust the size as needed
                
                if hasattr(model, 'predict_proba'):
                    probs = model.predict_proba(dummy_features)
                    print(f"✅ Prediction test successful: {probs.shape}")
                elif hasattr(model, 'predict'):
                    pred = model.predict(dummy_features)
                    print(f"✅ Prediction test successful: {pred}")
                else:
                    print(f"⚠️  No predict method found")
                    
            except Exception as e:
                print(f"⚠️  Prediction test failed: {e}")
                print(f"   This might be due to feature size mismatch")
                
        except Exception as e:
            print(f"❌ Error loading model: {e}")

def test_audio_processing():
    """Test audio feature extraction"""
    print("\n🎵 Testing Audio Processing...")
    
    # Create a dummy audio file for testing
    try:
        # Generate 3 seconds of dummy audio
        duration = 3
        sr = 22050
        t = np.linspace(0, duration, duration * sr)
        dummy_audio = 0.3 * np.sin(2 * np.pi * 440 * t)  # 440Hz sine wave
        
        # Test feature extraction
        print("✅ Generating dummy audio...")
        
        # MFCC features
        mfccs = librosa.feature.mfcc(y=dummy_audio, sr=sr, n_mfcc=13)
        mfcc_features = np.mean(mfccs.T, axis=0)
        print(f"✅ MFCC features: {mfcc_features.shape}")
        
        # Spectral features
        spectral_centroids = librosa.feature.spectral_centroid(y=dummy_audio, sr=sr)
        print(f"✅ Spectral centroids: {spectral_centroids.shape}")
        
        # Combined features
        combined_features = np.concatenate([
            mfcc_features,
            [np.mean(spectral_centroids)],
        ])
        print(f"✅ Combined features: {combined_features.shape}")
        
        return combined_features
        
    except Exception as e:
        print(f"❌ Audio processing failed: {e}")
        return None

def test_full_pipeline():
    """Test the complete pipeline"""
    print("\n🔄 Testing Full Pipeline...")
    
    # Test audio processing
    features = test_audio_processing()
    if features is None:
        print("❌ Cannot proceed without audio features")
        return
    
    # Test with models
    models = {
        'bangla': 'models/bangla_emotion_model.pkl',
        'punjabi': 'models/punjabi_emotion_model.pkl'
    }
    
    for lang, path in models.items():
        if not os.path.exists(path):
            print(f"⚠️  Skipping {lang} - model not found")
            continue
            
        try:
            # Load model
            model = None
            try:
                model = pickle.load(open(path, 'rb'))
            except:
                model = joblib.load(path)
            
            # Test prediction
            features_reshaped = features.reshape(1, -1)
            
            if hasattr(model, 'predict_proba'):
                probs = model.predict_proba(features_reshaped)
                emotion_idx = np.argmax(probs[0])
                confidence = np.max(probs[0])
                print(f"✅ {lang.capitalize()}: Emotion index {emotion_idx}, Confidence {confidence:.3f}")
            elif hasattr(model, 'predict'):
                pred = model.predict(features_reshaped)
                print(f"✅ {lang.capitalize()}: Prediction {pred[0]}")
                
        except Exception as e:
            print(f"❌ {lang.capitalize()} pipeline failed: {e}")

def main():
    print("🎭 Speech Emotion Recognition Model Test")
    print("=" * 50)
    
    # Change to backend directory
    if os.path.exists('backend'):
        os.chdir('backend')
        print("📁 Changed to backend directory")
    elif not os.path.exists('models'):
        print("❌ Please run this script from the frontend directory or ensure models/ folder exists")
        return
    
    # Run tests
    test_model_loading()
    test_full_pipeline()
    
    print("\n" + "=" * 50)
    print("🎯 Test Summary:")
    print("1. If models loaded successfully (✅), you're ready to go!")
    print("2. If there are ⚠️  warnings about feature size, adjust extract_features() in app.py")
    print("3. If models failed to load (❌), check file paths and formats")
    print("\nNext steps:")
    print("1. Start backend: python backend/app.py")
    print("2. Start frontend: npm run dev")
    print("3. Test with real speech in the chatbot!")

if __name__ == "__main__":
    main()
