#!/usr/bin/env python3
"""
Debug script to check model loading
"""
import os
import sys
from catboost import CatBoostClassifier

print("🔍 Debug: Model Loading Check")
print("=" * 40)

print(f"📁 Current working directory: {os.getcwd()}")
print(f"🐍 Python executable: {sys.executable}")

# Check if models directory exists
models_dir = "models"
if os.path.exists(models_dir):
    print(f"✅ Models directory found: {os.path.abspath(models_dir)}")
    files = os.listdir(models_dir)
    print(f"📋 Files in models directory:")
    for file in files:
        full_path = os.path.join(models_dir, file)
        size = os.path.getsize(full_path)
        print(f"   📄 {file} ({size} bytes)")
else:
    print(f"❌ Models directory not found: {os.path.abspath(models_dir)}")

# Test loading each model
model_files = {
    'bangla': 'models/bangla_emotion_model.cbm',
    'punjabi': 'models/punjabi_emotion_model.cbm'
}

for lang, path in model_files.items():
    print(f"\n🧪 Testing {lang} model:")
    print(f"   📍 Path: {os.path.abspath(path)}")
    print(f"   🔍 Exists: {os.path.exists(path)}")
    
    if os.path.exists(path):
        try:
            model = CatBoostClassifier()
            model.load_model(path)
            print(f"   ✅ Model loaded successfully!")
            print(f"   📊 Feature count: {model.feature_count_}")
            if hasattr(model, 'classes_'):
                print(f"   🏷️  Classes: {model.classes_}")
        except Exception as e:
            print(f"   ❌ Failed to load: {e}")
    else:
        print(f"   ❌ File not found")

print("\n" + "=" * 40)
print("🎯 Troubleshooting Tips:")
print("1. Make sure you're running this from the backend/ directory")
print("2. Verify model files are not corrupted")
print("3. Check that CatBoost is installed: pip install catboost")
