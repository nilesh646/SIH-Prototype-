import React, { useEffect, useRef, useState } from "react";
import { Mic } from "lucide-react";
import treeData from "../data/decisionTree.json";
import { callBackend } from "../utils/api";

export default function Akinator({ theme, lang = "en" }) {
  const sessionIdRef = useRef(`sess_${Date.now()}`);
  const [currentKey, setCurrentKey] = useState("q1");
  const [messages, setMessages] = useState([]); // conversation bubbles
  const [listening, setListening] = useState(false);
  const [inputText, setInputText] = useState(""); // text input

  useEffect(() => {
    // start with first question from tree (localized)
    const start = treeData["q1"].text[lang] || treeData["q1"].text["en"];
    pushBot(start);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  function pushBot(text) {
    setMessages((m) => [...m, { role: "bot", text }]);
    speakText(text);
  }

  function pushUser(text) {
    setMessages((m) => [...m, { role: "user", text }]);
  }

  // speak
  function speakText(text) {
    if (!window.speechSynthesis) return;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "hi" ? "hi-IN" : "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }

  // speech recognition
  async function startListening() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Speech recognition not supported in this browser.");
      return;
    }
    const rec = new SR();
    rec.lang = lang === "hi" ? "hi-IN" : "en-IN";
    rec.interimResults = false;
    setListening(true);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setListening(false);
      rec.stop();
      handleAnswer(text);
    };
    rec.onerror = () => {
      setListening(false);
      rec.stop();
    };
    rec.onend = () => setListening(false);
    rec.start();
  }

  // handle answer: backend first, then local tree fallback
  async function handleAnswer(raw) {
    const answer = ("" + raw).trim();
    if (!answer) return;
    pushUser(answer);

    // try remote backend
    const backend = await callBackend(sessionIdRef.current, answer);
    if (backend) {
      if (backend.question) {
        pushBot(backend.question);
      } else if (backend.reply) {
        pushBot(backend.reply);
        setTimeout(() => resetFlow(), 1500);
      } else {
        pushBot("No reply from server.");
      }
      return;
    }

    // fallback: local decision tree
    const node = treeData[currentKey];
    const normalized = answer.toLowerCase();
    const possible = Object.keys(node.answers || {});
    let nextKey = null;

    if (possible.includes(normalized)) nextKey = node.answers[normalized];

    if (!nextKey) {
      if (/yes|yeah|yep|हाँ|ha|हां/i.test(normalized)) nextKey = node.answers["yes"];
      else if (/no|nah|नहीं|nahi/i.test(normalized)) nextKey = node.answers["no"];
      else if (/maybe|शायद|sometimes/i.test(normalized)) nextKey = node.answers["maybe"];
    }

    if (!nextKey) {
      pushBot(lang === "hi" ? "माफ़ कीजिए, मुझे समझ नहीं आया — हाँ/नहीं में जवाब दें।" : "Sorry, I didn't understand — please answer yes/no.");
      return;
    }

    const nextNode = treeData[nextKey];
    if (!nextNode) {
      pushBot("Flow error.");
      return;
    }

    if (nextNode.isFinal) {
      const text = nextNode.text[lang] || nextNode.text["en"];
      pushBot(text);
      setTimeout(() => resetFlow(), 1500);
    } else {
      const q = nextNode.text[lang] || nextNode.text["en"];
      setCurrentKey(nextKey);
      pushBot(q);
    }
  }

  function resetFlow() {
    setCurrentKey("q1");
    const start = treeData["q1"].text[lang] || treeData["q1"].text["en"];
    pushBot(start);
  }

  const suggestions = Object.keys(treeData[currentKey]?.answers || {});

  return (
    <div className={`page akinator ${theme === "dark" ? "dark" : ""}`}>
      <div className="akinator-wrapper">
        <div className="magician-card">
          <div className="inner">
            <h2 className="logostyle">🧞 Health Akinator</h2>
            <div className="line topl" />
            <div className="line bottoml" />
            <div className="line leftl" />
            <div className="line rightl" />

            {/* Top Section */}
            <div className="magician-top">
              <img
                src="https://cdn-icons-png.flaticon.com/512/4712/4712109.png"
                alt="magician"
                className="magician-avatar"
              />
              <p className="muted">Step-by-step questions to find likely causes & advice</p>
            </div>

            {/* Chat Messages */}
            <div className="chat-area">
              {messages.map((m, i) => (
                <div key={i} className={`bubble ${m.role}`}>
                  {m.text}
                </div>
              ))}
            </div>

            {/* Suggestions */}
            <div className="suggestions">
              {suggestions.map((s) => (
                <button key={s} onClick={() => handleAnswer(s)} className="chip">
                  {s}
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="controls">
  <div className="input-group">
    <input
      className="input"
      type="text"
      value={inputText}
      onChange={(e) => setInputText(e.target.value)}
      placeholder={lang === "hi" ? "अपना जवाब लिखें..." : "Type your answer..."}
    />
    <button
      className="submitbutton"
      onClick={() => {
        handleAnswer(inputText);
        setInputText("");
      }}
    >
      {lang === "hi" ? "भेजें" : "Submit"}
    </button>
  </div>

  <button
    className={`mic-btn ${listening ? "listening" : ""}`}
    onClick={startListening}
  >
    <Mic size={18} />
    {listening
      ? lang === "hi"
        ? "सुन रहा हूँ..."
        : "Listening..."
      : lang === "hi"
      ? "बोलें"
      : "Speak"}
  </button>

  <button className="reset-btn" onClick={resetFlow}>
    {lang === "hi" ? "रीसेट" : "Reset"}
  </button>
</div>

          </div>
        </div>

        <aside className="right-panel">
          <div className="card">
            <h4>{lang === "hi" ? "आपातकालीन क्रिया" : "Emergency Actions"}</h4>
            <p className="muted">
              {lang === "hi" ? "जरूरी होने पर तुरंत कॉल करें या निकटतम अस्पताल देखें।" : "Call or find nearest hospital when required."}
            </p>
            <div className="col">
              <a className="btn danger" href="tel:102">
                {lang === "hi" ? "एंबुलेंस कॉल (102)" : "Call Ambulance (102)"}
              </a>
              <a className="btn" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/hospital+near+me">
                {lang === "hi" ? "निकटतम अस्पताल" : "Nearest Hospital"}
              </a>
            </div>
          </div>

          <div className="card">
            <h4>{lang === "hi" ? "रोग के बारे में" : "About Diseases"}</h4>
            <p className="muted">{lang === "hi" ? "सामान्य जानकारी और बचाव के उपाय" : "Short info & prevention tips."}</p>
            <a className="btn btn-outline" href="/disease">
              {lang === "hi" ? "जानें" : "Learn"}
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
