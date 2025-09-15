// simple API helper for sending answer to your local chatbot
export async function callBackend(sessionId, answer) {
  try {
    const res = await fetch("http://localhost:8501/message", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sessionId, answer })
    });
    if (!res.ok) throw new Error("bad response");
    const data = await res.json();
    // expected shapes: {question: "..."} or {reply: "..."}
    return data;
  } catch (e) {
    // return null to indicate backend unreachable
    return null;
  }
}
