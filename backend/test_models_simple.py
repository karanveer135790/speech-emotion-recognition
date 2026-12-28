#!/usr/bin/env python3
"""
Simple test script for your models
"""

import os
import sys

# Add the current directory to Python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

try:
    from catboost import CatBoostClassifier
    print("✅ CatBoost imported successfully")
except ImportError as e:
    print(f"❌ CatBoost import failed: {e}")
    sys.exit(1)

print(f"📁 Current directory: {os.getcwd()}")
print(f"📋 Files in current directory: {os.listdir('.')}")

# Check models directory
if os.path.exists('models'):
    print(f"✅ Models directory exists")
    models = os.listdir('models')
    print(f"📋 Models found: {models}")
    
    # Test loading Bangla model
    bangla_model_path = 'models/bangla_emotion_model.cbm'
    if os.path.exists(bangla_model_path):
        print(f"\n🧪 Testing Bangla model ({bangla_model_path}):")
        try:
            model = CatBoostClassifier()
            model.load_model(bangla_model_path)
            print(f"   ✅ Loaded successfully!")
            print(f"   📊 Features expected: {model.feature_count_}")
            
            # Test prediction with dummy data
            import numpy as np
            dummy_features = np.random.rand(1, model.feature_count_)
            prediction = model.predict(dummy_features)
            print(f"   🔮 Test prediction: {prediction}")
            
            if hasattr(model, 'predict_proba'):
                probs = model.predict_proba(dummy_features)
                print(f"   📈 Test probabilities shape: {probs.shape}")
                
        except Exception as e:
            print(f"   ❌ Failed: {e}")
    else:
        print(f"❌ Bangla model not found at {bangla_model_path}")
    
    # Test loading Punjabi model
    punjabi_model_path = 'models/punjabi_emotion_model.cbm'
    if os.path.exists(punjabi_model_path):
        print(f"\n🧪 Testing Punjabi model ({punjabi_model_path}):")
        try:
            model = CatBoostClassifier()
            model.load_model(punjabi_model_path)
            print(f"   ✅ Loaded successfully!")
            print(f"   📊 Features expected: {model.feature_count_}")
            
            # Test prediction with dummy data
            import numpy as np
            dummy_features = np.random.rand(1, model.feature_count_)
            prediction = model.predict(dummy_features)
            print(f"   🔮 Test prediction: {prediction}")
            
        except Exception as e:
            print(f"   ❌ Failed: {e}")
    else:
        print(f"❌ Punjabi model not found at {punjabi_model_path}")
        
else:
    print(f"❌ Models directory not found!")

print("\n🎯 Summary:")
print("If models loaded successfully, they should work in the chatbot!")
print("If not, check the error messages above.")
