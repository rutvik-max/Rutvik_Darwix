import React, { useState } from "react";

const API_URL = "http://localhost:8000";

export default function App() {
  const [text, setText] = useState("");
  const [emotion, setEmotion] = useState("Neutral");
  const [intensity, setIntensity] = useState(0);
  const [audioUrl, setAudioUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeEmotion = async (input) => {
    setText(input);
    if (!input.trim()) {
      setEmotion("Neutral");
      setIntensity(0);
      return;
    }
    const form = new FormData();
    form.append("text", input);
    const res = await fetch(`${API_URL}/analyze`, {
      method: "POST",
      body: form,
    });
    const data = await res.json();
    setEmotion(data.emotion);
    setIntensity(data.intensity);
  };

  const generateSpeech = async () => {
    setLoading(true);
    const form = new FormData();
    form.append("text", text);
    form.append("emotion", emotion);
    form.append("intensity", intensity);
    const res = await fetch(`${API_URL}/speak`, {
      method: "POST",
      body: form,
    });
    const blob = await res.blob();
    setAudioUrl(URL.createObjectURL(blob));
    setLoading(false);
  };

  const emotionColor = (emo) => {
    if (emo.toLowerCase().includes("positive")) return "#6CFF85";
    if (emo.toLowerCase().includes("negative")) return "#FF5C5C";
    return "#FFD84A";
  };

  return (
    <div
      style={{
        background:
          "radial-gradient(circle at top left, #0f0f0f, #0c0c0c 80%)",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Montserrat, Arial, sans-serif",
        paddingBottom: "40px",
        overflowX: "hidden",
      }}
    >
      <header
        style={{
          textAlign: "center",
          padding: "60px 0 40px",
          animation: "fadeIn 1s ease-in",
        }}
      >
        <h1
          style={{
            color: "#90FF6A",
            fontWeight: 800,
            fontSize: "3rem",
            textShadow: "0 0 25px #6CFF85aa",
          }}
        >
          🧠 The <span style={{ color: "#FFD84A" }}>Empathy Engine</span>
        </h1>
        <p
          style={{
            fontSize: "1.15rem",
            color: "#AAA",
            maxWidth: "700px",
            margin: "18px auto 0",
            lineHeight: 1.6,
          }}
        >
          Transform plain text into emotionally expressive speech using advanced
          AI-driven sentiment analysis and dynamic voice synthesis.
        </p>
      </header>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "40px",
          animation: "fadeInUp 1s ease-in-out",
        }}
      >
        {/* TEXT INPUT PANEL */}
        <Card glow="#6CFF85" width={440}>
          <h2 style={{ color: "#90FF6A" }}>Text Input</h2>
          <p style={{ color: "#BBB", marginBottom: "10px" }}>
            Type your message to analyze and hear it with emotion
          </p>
          <textarea
            value={text}
            onChange={(e) => analyzeEmotion(e.target.value)}
            placeholder="Try: 'I'm thrilled with these results!' or 'I'm disappointed in the outcome.'"
            style={{
              width: "100%",
              height: "110px",
              background: "#111",
              color: "#fff",
              border: "1.5px solid #333",
              borderRadius: "10px",
              fontSize: "1.05rem",
              padding: "12px",
              resize: "none",
              boxShadow: "inset 0 0 8px #0008",
            }}
            maxLength={280}
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "8px",
              fontSize: "0.9rem",
              color: "#888",
            }}
          >
            <span>{text.length} / 280</span>
            <button
              onClick={() => analyzeEmotion("")}
              style={{
                background: "transparent",
                color: "#FFD84A",
                border: "none",
                cursor: "pointer",
              }}
            >
              Clear
            </button>
          </div>
        </Card>

        {/* EMOTION ANALYSIS PANEL */}
        <Card glow="#FFD84A" width={440}>
          <h2 style={{ color: "#FFD84A" }}>Emotion Analysis</h2>
          <p style={{ color: "#BBB", marginBottom: "10px" }}>
            Real-time emotional context from your text
          </p>
          <div style={{ fontSize: "1.15rem", marginTop: "15px" }}>
            {text.trim() ? (
              <>
                <p>
                  <b>Emotion:</b>{" "}
                  <span
                    style={{
                      color: emotionColor(emotion),
                      fontWeight: 600,
                      textTransform: "capitalize",
                      background: `${emotionColor(emotion)}22`,
                      padding: "4px 10px",
                      borderRadius: "6px",
                    }}
                  >
                    {emotion}
                  </span>
                </p>
                <p>
                  <b>Confidence:</b>{" "}
                  <span style={{ color: "#FFD84A" }}>
                    {(intensity * 100).toFixed(1)}%
                  </span>
                </p>
              </>
            ) : (
              <span style={{ color: "#777" }}>
                Enter text to detect emotional tone...
              </span>
            )}
          </div>
        </Card>
      </div>

      {/* SPEECH GENERATION */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          width: "100%",
          marginTop: "50px",
        }}
      >
        <Card
          glow="#00FFB2"
          width="90%"
          style={{
            maxWidth: "960px",
            textAlign: "center",
            justifyContent: "center",
            margin: "0 auto",
          }}
        >
          <h2 style={{ color: "#00FFB2", marginBottom: "10px" }}>
            🎙️ Emotionally Expressive Speech
          </h2>
          <p style={{ color: "#BBB", marginBottom: "20px" }}>
            Generate speech that mirrors your detected emotional tone.
          </p>

          <button
            onClick={generateSpeech}
            disabled={!text || loading}
            style={{
              background: loading
                ? "linear-gradient(90deg, #555, #333)"
                : "linear-gradient(90deg, #00FFB2, #6CFF85)",
              color: "#000",
              border: "none",
              borderRadius: "12px",
              padding: "14px 36px",
              fontSize: "1.15rem",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.3s ease",
              boxShadow: loading
                ? "0 0 10px #0006"
                : "0 0 20px #00FFB255, inset 0 0 10px #fff2",
            }}
          >
            {loading ? "Synthesizing..." : "▶ Generate Speech"}
          </button>

          {loading && (
            <div
              style={{
                marginTop: "18px",
                fontSize: "1.05rem",
                color: "#FFD84A",
                animation: "pulse 1.2s infinite",
              }}
            >
              Generating expressive voice...
            </div>
          )}

          {audioUrl && (
            <div style={{ marginTop: "25px" }}>
              <audio
                src={audioUrl}
                controls
                style={{
                  width: "320px",
                  filter: "drop-shadow(0 0 10px #00FFB244)",
                }}
              />
            </div>
          )}
        </Card>
      </div>

      {/* FEATURES */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginTop: "45px",
          flexWrap: "wrap",
        }}
      >
        <FeatureCard
          icon="🧠"
          title="AI Emotion Detection"
          desc="Deep learning model extracts nuanced emotional cues from natural language."
          glow="#6CFF85"
        />
        <FeatureCard
          icon="🎧"
          title="Dynamic Voice Modulation"
          desc="Speech rate, emphasis, and tone adapt to detected emotional context."
          glow="#00FFB2"
        />
        <FeatureCard
          icon="✨"
          title="Natural Expressivity"
          desc="Human-like voice inflection creates engaging and empathetic speech output."
          glow="#FFD84A"
        />
      </div>

      {/* Small animation keyframes */}
      <style>
        {`
          @keyframes fadeIn { from {opacity:0;} to {opacity:1;} }
          @keyframes fadeInUp { from {opacity:0; transform: translateY(30px);} to {opacity:1; transform: translateY(0);} }
          @keyframes pulse { 0%{opacity:0.6;} 50%{opacity:1;} 100%{opacity:0.6;} }
        `}
      </style>
    </div>
  );
}

function Card({ children, glow, width, style }) {
  return (
    <div
      style={{
        background: "rgba(30,30,30,0.9)",
        backdropFilter: "blur(6px)",
        borderRadius: "16px",
        padding: "26px 28px",
        width: width,
        boxShadow: `0 0 22px ${glow}33, inset 0 0 12px #0008`,
        border: `1px solid ${glow}22`,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        ...style,
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = `0 0 25px ${glow}77, inset 0 0 12px #0008`)
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.boxShadow = `0 0 22px ${glow}33, inset 0 0 12px #0008`)
      }
    >
      {children}
    </div>
  );
}

function FeatureCard({ icon, title, desc, glow }) {
  return (
    <div
      style={{
        background: "rgba(35,35,35,0.9)",
        borderRadius: "14px",
        padding: "26px 20px",
        minWidth: "260px",
        maxWidth: "300px",
        textAlign: "center",
        boxShadow: `0 0 18px ${glow}33`,
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.boxShadow = `0 0 22px ${glow}77`)
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.boxShadow = `0 0 18px ${glow}33`)
      }
    >
      <div
        style={{
          fontSize: "2.5rem",
          marginBottom: "10px",
          filter: `drop-shadow(0 0 8px ${glow})`,
        }}
      >
        {icon}
      </div>
      <h3
        style={{
          color: glow,
          fontWeight: 700,
          fontSize: "1.25rem",
          marginBottom: "8px",
        }}
      >
        {title}
      </h3>
      <p style={{ color: "#DDD", fontSize: "0.98rem", lineHeight: 1.45 }}>
        {desc}
      </p>
    </div>
  );
}
