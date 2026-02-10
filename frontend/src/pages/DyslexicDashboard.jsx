import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import Sidebar from "./Dyslexia_Sidebar";

export default function EnhancedDyslexicDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("learn");
  const [fontSize, setFontSize] = useState(18);
  const [spacing, setSpacing] = useState(1.6);
  const [assignments, setAssignments] = useState([]);

  // quiz
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);

  // voice
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");

  const quizQuestions = [
    { q: "Dyslexia mainly affects?", options: ["Reading", "Hearing", "Vision"], answer: 0 },
    { q: "Which helps readability?", options: ["Dense text", "Proper spacing", "Tiny fonts"], answer: 1 },
    { q: "Creativeners is built for?", options: ["Gamers", "Neurodivergent learners", "Banking"], answer: 1 },
  ];

  const answerQuiz = (i) => {
    if (i === quizQuestions[quizIndex].answer) setQuizScore((s) => s + 1);
    setQuizIndex((q) => q + 1);
    setTranscript("");
  };

  const sampleText = "Welcome to Creativeners. Learning is easier when words are clear and spoken aloud.";

  const speak = (t) => {
    speechSynthesis.cancel();
    speechSynthesis.speak(new SpeechSynthesisUtterance(t));
  };

  // 🎤 speech recognition
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  const toggleListening = () => {
    if (!recognition) return alert("Speech recognition not supported in this browser");

    if (listening) {
      recognition.stop();
      setListening(false);
      return;
    }

    recognition.lang = "en-US";
    recognition.start();
    setListening(true);

    recognition.onresult = (e) => {
      const spoken = e.results[0][0].transcript.toLowerCase();
      setTranscript(spoken);

      const current = quizQuestions[quizIndex];
      current.options.forEach((opt, idx) => {
        if (spoken.includes(opt.toLowerCase())) answerQuiz(idx);
      });
    };

    recognition.onend = () => setListening(false);
  };

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/students/lessons", {
        params: { email: localStorage.getItem("user") },
      })
      .then((r) => setAssignments(r.data))
      .catch(() => {});
  }, []);

  return (
    <>
      <style>{`
        body { margin:0; font-family: Lexend, Arial, sans-serif; background:#fff7cc; }
        .app { display:flex; min-height:100vh; }
        .main { flex:1; padding:30px; }
        .card { background:white; padding:20px; border-radius:16px; box-shadow:0 10px 20px rgba(0,0,0,.1); margin-bottom:20px; }
        .assignment { background:white; padding:15px; border-radius:12px; margin-top:10px; }
        .controls button { padding:8px 14px; margin-right:8px; border-radius:8px; border:none; cursor:pointer; }
        .micbox { background:#f3f4f6; padding:10px; border-radius:10px; margin:10px 0; font-style:italic; }
      `}</style>

      <div className="app">
        <Sidebar open={sidebarOpen} active={activeTab} onToggle={() => setSidebarOpen(!sidebarOpen)} onChange={setActiveTab} />

        <motion.div className="main" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          {activeTab === "learn" && (
            <>
              <h1>Dashboard</h1>
              <div className="card" style={{ fontSize, lineHeight: spacing }}>{sampleText}</div>
              <div className="controls">
                <button onClick={() => speak(sampleText)}>▶ Play</button>
                <button onClick={() => speechSynthesis.pause()}>⏸</button>
                <button onClick={() => speechSynthesis.resume()}>🔄</button>
                <button onClick={() => speechSynthesis.cancel()}>⏹</button>
              </div>

              <h2>Assignments</h2>
              {assignments.map((a, i) => (
                <div key={i} className="assignment" style={{ fontSize, lineHeight: spacing }}>
                  {a.text || a.content}
                  <br />
                  <button onClick={() => speak(a.text || a.content)}>🔊 Read</button>
                </div>
              ))}
            </>
          )}

          {activeTab === "settings" && (
            <div className="card">
              <h2>Reading Settings</h2>
              <p style={{ fontSize, lineHeight: spacing }}>Demo text: Adjust sliders to see me change in real time.</p>
              Font Size: {fontSize}
              <input type="range" min="14" max="32" value={fontSize} onChange={(e) => setFontSize(+e.target.value)} />
              <br />
              Line Spacing: {spacing}
              <input type="range" min="1" max="2.5" step="0.1" value={spacing} onChange={(e) => setSpacing(+e.target.value)} />
            </div>
          )}

          {activeTab === "quiz" && (
            <div className="card">
              {quizIndex >= quizQuestions.length ? (
                <>
                  <h2>Quiz Complete 🎉</h2>
                  <p>Your Score: {quizScore} / {quizQuestions.length}</p>
                  <button onClick={() => { setQuizIndex(0); setQuizScore(0); }}>Restart Quiz</button>
                </>
              ) : (
                <>
                  <h2>{quizQuestions[quizIndex].q}</h2>

                  <button onClick={toggleListening} style={{ padding:10, borderRadius:10, background: listening ? '#ef4444' : '#2563eb', color:'white', border:'none' }}>
                    {listening ? '🔇 Mute Mic' : '🎤 Speak Answer'}
                  </button>

                  <div className="micbox">You said: {transcript || "(listening...)"}</div>

                  {quizQuestions[quizIndex].options.map((o, i) => (
                    <button key={i} onClick={() => answerQuiz(i)} style={{ display:'block', width:'100%', padding:10, marginTop:10, borderRadius:10, border:'1px solid #ccc' }}>{o}</button>
                  ))}

                  <p>Question {quizIndex + 1} of {quizQuestions.length}</p>
                </>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </>
  );
}
