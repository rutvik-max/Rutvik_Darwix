import pyttsx3

def modulate_voice_params(engine, emotion: str, intensity: float):
    """
    Adjusts voice parameters (rate and volume) based on emotion and intensity.
    
    emotion: One of ["Very Positive", "Positive", "Neutral", "Negative", "Very Negative"]
    intensity: 0.0 to 1.0 — how strong the emotion is
    """
    base_rate = 175
    base_volume = 0.8
    
    if emotion == "Very Positive":
        engine.setProperty('rate', int(base_rate + 60 * intensity))
        engine.setProperty('volume', min(1.0, base_volume + 0.3 * intensity))
        
    elif emotion == "Positive":
        engine.setProperty('rate', int(base_rate + 30 * intensity))
        engine.setProperty('volume', min(1.0, base_volume + 0.15 * intensity))
        
    elif emotion == "Neutral":
        engine.setProperty('rate', base_rate)
        engine.setProperty('volume', base_volume)
        
    elif emotion == "Negative":
        engine.setProperty('rate', int(base_rate - 30 * intensity))
        engine.setProperty('volume', max(0.5, base_volume - 0.15 * intensity))
        
    elif emotion == "Very Negative":
        engine.setProperty('rate', int(base_rate - 60 * intensity))
        engine.setProperty('volume', max(0.4, base_volume - 0.3 * intensity))
        
    else:
        raise ValueError(f"Unknown emotion: {emotion}")

def synthesize_speech(text: str, emotion: str, intensity: float, filename: str = "output.wav"):
    """
    Synthesizes speech with emotional modulation and saves to a WAV file.
    """
    engine = pyttsx3.init()
    modulate_voice_params(engine, emotion, intensity)
    engine.save_to_file(text, filename)
    engine.runAndWait()
    engine.stop()
    return filename