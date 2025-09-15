import React from "react";

const content = {
  en: {
    title: "Know About Diseases",
    p: "This demo provides short advice. For serious symptoms always consult a doctor."
  },
  hi: {
    title: "रोग के बारे में जानें",
    p: "यह डेमो संक्षेप में सलाह देता है। गंभीर लक्षण होने पर डॉक्टर से संपर्क करें।"
  }
};

export default function Disease({ lang = "en" }) {
  const t = content[lang] || content.en;
  return (
    <div className="page simple">
      <div className="container">
        <h2>{t.title}</h2>
        <p>{t.p}</p>

        <div className="faq-grid">
          <div className="card"><h4>Prevention</h4><p>Wash hands, vaccinate on time, use mosquito nets.</p></div>
          <div className="card"><h4>Symptoms</h4><p>Fever, cough, body pain — see doctor if serious.</p></div>
          <div className="card"><h4>When to visit</h4><p>High fever, breathing trouble, dehydration.</p></div>
        </div>
      </div>
    </div>
  );
}
