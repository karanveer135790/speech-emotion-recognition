#!/usr/bin/env python3
"""
Quick setup script for Speech Emotion Recognition Chatbot
This script helps you set up the environment and check dependencies
"""

import subprocess
import sys
import os
import platform

def check_python():
    """Check Python version"""
    print("🐍 Checking Python...")
    version = sys.version_info
    if version.major >= 3 and version.minor >= 8:
        print(f"✅ Python {version.major}.{version.minor}.{version.micro}")
        return True
    else:
        print(f"❌ Python {version.major}.{version.minor}.{version.micro} - Need Python 3.8+")
        return False

def check_node():
    """Check Node.js"""
    print("\n📦 Checking Node.js...")
    try:
        result = subprocess.run(['node', '--version'], capture_output=True, text=True, shell=True)
        if result.returncode == 0:
            print(f"✅ Node.js {result.stdout.strip()}")
            return True
        else:
            print("❌ Node.js not found")
            return False
    except:
        print("❌ Node.js not found")
        return False

def install_python_deps():
    """Install Python dependencies"""
    print("\n🔧 Installing Python dependencies...")
    
    backend_dir = "backend"
    if not os.path.exists(backend_dir):
        print(f"❌ Backend directory not found: {backend_dir}")
        return False
    
    requirements_file = os.path.join(backend_dir, "requirements.txt")
    if not os.path.exists(requirements_file):
        print(f"❌ Requirements file not found: {requirements_file}")
        return False
    
    try:
        subprocess.run([sys.executable, '-m', 'pip', 'install', '-r', requirements_file], 
                      check=True, shell=True)
        print("✅ Python dependencies installed")
        return True
    except subprocess.CalledProcessError:
        print("❌ Failed to install Python dependencies")
        return False

def install_node_deps():
    """Install Node.js dependencies"""
    print("\n📦 Installing Node.js dependencies...")
    
    if not os.path.exists("package.json"):
        print("❌ package.json not found")
        return False
    
    try:
        subprocess.run(['npm', 'install'], check=True, shell=True)
        print("✅ Node.js dependencies installed")
        return True
    except subprocess.CalledProcessError:
        print("❌ Failed to install Node.js dependencies")
        return False

def check_model_files():
    """Check if model files exist"""
    print("\n🎭 Checking model files...")
    
    model_dir = os.path.join("backend", "models")
    if not os.path.exists(model_dir):
        print(f"❌ Models directory not found: {model_dir}")
        return False
    
    expected_models = [
        "bangla_emotion_model.pkl",
        "punjabi_emotion_model.pkl"
    ]
    
    found_models = []
    for model_file in expected_models:
        model_path = os.path.join(model_dir, model_file)
        if os.path.exists(model_path):
            print(f"✅ Found: {model_file}")
            found_models.append(model_file)
        else:
            print(f"⚠️  Missing: {model_file}")
    
    if found_models:
        print(f"📊 Found {len(found_models)} model(s)")
        return True
    else:
        print("❌ No model files found")
        print("\n📝 To add your models:")
        print("1. Copy your trained models to backend/models/")
        print("2. Name them: bangla_emotion_model.pkl and punjabi_emotion_model.pkl")
        print("3. Run this setup script again")
        return False

def create_start_scripts():
    """Create convenient start scripts"""
    print("\n📝 Creating start scripts...")
    
    # Windows batch file for backend
    backend_script = """@echo off
echo Starting Speech Emotion Recognition Backend...
cd backend
python app.py
pause
"""
    
    with open("start_backend.bat", "w") as f:
        f.write(backend_script)
    print("✅ Created: start_backend.bat")
    
    # Windows batch file for frontend
    frontend_script = """@echo off
echo Starting React Frontend...
npm run dev
pause
"""
    
    with open("start_frontend.bat", "w") as f:
        f.write(frontend_script)
    print("✅ Created: start_frontend.bat")
    
    # Cross-platform Python script for testing
    test_script = """@echo off
echo Testing Models...
python test_models.py
pause
"""
    
    with open("test_models.bat", "w") as f:
        f.write(test_script)
    print("✅ Created: test_models.bat")

def main():
    print("🎤 Speech Emotion Recognition Chatbot Setup")
    print("=" * 50)
    
    # Check prerequisites
    python_ok = check_python()
    node_ok = check_node()
    
    if not python_ok or not node_ok:
        print("\n❌ Missing prerequisites. Please install:")
        if not python_ok:
            print("   - Python 3.8+ from https://python.org")
        if not node_ok:
            print("   - Node.js from https://nodejs.org")
        return
    
    # Install dependencies
    python_deps_ok = install_python_deps()
    node_deps_ok = install_node_deps()
    
    # Check models
    models_ok = check_model_files()
    
    # Create convenience scripts
    create_start_scripts()
    
    # Summary
    print("\n" + "=" * 50)
    print("🎯 Setup Summary:")
    print(f"✅ Python: {python_ok}")
    print(f"✅ Node.js: {node_ok}")
    print(f"✅ Python deps: {python_deps_ok}")
    print(f"✅ Node.js deps: {node_deps_ok}")
    print(f"{'✅' if models_ok else '⚠️ '} Models: {models_ok}")
    
    if all([python_ok, node_ok, python_deps_ok, node_deps_ok]):
        print("\n🚀 Ready to start!")
        print("\nNext steps:")
        if models_ok:
            print("1. Double-click 'start_backend.bat' to start the backend")
            print("2. Double-click 'start_frontend.bat' to start the frontend")
            print("3. Or run 'test_models.bat' to test your models first")
        else:
            print("1. Place your model files in backend/models/")
            print("2. Run this setup script again")
            print("3. Then start the backend and frontend")
        
        print("\n📚 See MODEL_INTEGRATION_GUIDE.md for detailed instructions")
    else:
        print("\n❌ Setup incomplete. Please fix the issues above and run again.")

if __name__ == "__main__":
    main()
