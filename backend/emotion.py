from transformers import pipeline

# Load the classification pipeline
pipe = pipeline("text-classification", model="tabularisai/multilingual-sentiment-analysis")

def detect_emotion(text: str) -> dict:
    """
    Detect the sentiment (emotion) of a given text using
    a multilingual sentiment analysis model.
    """
    result = pipe(text)[0]
    emotion = result['label']
    intensity = result['score']
    return {"emotion": emotion, "intensity": intensity}