@echo off
echo 🎭 Testing CatBoost Models for Speech Emotion Recognition
echo ============================================================

cd /d "%~dp0backend"
echo 📁 Changed to backend directory: %cd%

echo.
echo 🧪 Step 1: Testing CatBoost Installation
python -c "from catboost import CatBoostClassifier; print('✅ CatBoost imported successfully')" 2>nul
if errorlevel 1 (
    echo ❌ CatBoost not found. Installing...
    pip install catboost
)

echo.
echo 🧪 Step 2: Testing Model Files
echo 📋 Checking models directory...
if exist "models" (
    echo ✅ Models directory found
    dir /b models\*.cbm 2>nul
    if errorlevel 1 (
        echo ❌ No .cbm model files found in models directory
    ) else (
        echo ✅ Found CatBoost model files
    )
) else (
    echo ❌ Models directory not found
)

echo.
echo 🧪 Step 3: Testing Model Loading
python -c "
import os
from catboost import CatBoostClassifier

print('📁 Current directory:', os.getcwd())
print('📋 Models directory exists:', os.path.exists('models'))

if os.path.exists('models'):
    files = [f for f in os.listdir('models') if f.endswith('.cbm')]
    print('🎯 CatBoost model files:', files)
    
    for file in files:
        path = os.path.join('models', file)
        try:
            model = CatBoostClassifier()
            model.load_model(path)
            print(f'✅ {file}: Loaded successfully (expects {model.feature_count_} features)')
        except Exception as e:
            print(f'❌ {file}: Failed to load - {e}')
else:
    print('❌ No models directory found')
"

echo.
echo 🧪 Step 4: Starting Backend Server
echo 🚀 Starting Flask server on http://localhost:5000
echo 📊 You can check model status at: http://localhost:5000/api/models
echo.
echo Press Ctrl+C to stop the server
python app.py

pause
