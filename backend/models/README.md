# Model Setup Instructions

## Place Your Models Here

### Bangla Model
- Put your Bangla emotion recognition model as: `bangla_emotion_model.pkl`
- If you have a scaler/preprocessor, put it as: `bangla_scaler.pkl`

### Punjabi Model  
- Put your Punjabi emotion recognition model as: `punjabi_emotion_model.pkl`
- If you have a scaler/preprocessor, put it as: `punjabi_scaler.pkl`

## Supported Model Formats
- Pickle files (.pkl)
- Joblib files (.joblib)
- scikit-learn models
- TensorFlow/Keras models (with modification)

## Model Requirements
Your models should:
1. Accept audio features (MFCC, spectral features, etc.)
2. Output emotion predictions
3. Have one of these methods:
   - `predict()` for class prediction
   - `predict_proba()` for probability prediction

## Example Model Structure
```python
# If your model expects different features, modify the 
# extract_features() function in app.py accordingly

# Expected input shape: (1, n_features) where n_features 
# depends on your feature extraction method
```

## Testing Your Models
1. Place your model files in this directory
2. Run the backend server: `python app.py`
3. Check the `/api/models` endpoint to see if models loaded correctly
4. Test with the frontend chatbot
