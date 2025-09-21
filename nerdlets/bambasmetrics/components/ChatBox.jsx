import React, { useEffect, useRef, useState } from "react";
import Button from "./Button";

const CHAT_API_URL = "https://your-server.com/chat";

const ChatBox = ({ context }) => {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  // clear chat when context changes (fresh conversation per item)
  useEffect(() => {
    setMessages([]);
    setDraft("");
  }, [context]);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const postQuestion = async (question) => {
    if (!question || !question.trim()) return;
    if (!context) {
      setMessages((m) => [...m, { role: "assistant", text: "No context available." }]);
      return;
    }

    // append user message immediately
    const userMsg = { role: "user", text: question, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setDraft("");
    setLoading(true);

    try {
      const payload = { context, question };
      const res = await fetch(CHAT_API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || res.statusText);
      }

      const data = await res.json();
      const answer = data?.answer ?? data?.reply ?? JSON.stringify(data);
      setMessages((m) => [...m, { role: "assistant", text: answer, ts: Date.now() }]);
    } catch (err) {
      setMessages((m) => [...m, { role: "assistant", text: `Error: ${err.message}` }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    postQuestion(draft);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      postQuestion(draft);
    }
  };

  return (
    <div className="chatbox-root">
      <div className="chatbox-messages" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-hint">
            Ask a question about the selected data (press Enter to send).
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`chat-message ${m.role}`}>
            <div className="bubble">
              <pre className="bubble-text">{m.text}</pre>
            </div>
          </div>
        ))}

        <div ref={scrollRef} />
      </div>

      <form className="chatbox-composer" onSubmit={handleSubmit}>
        <textarea
          className="composer-input"
          placeholder={
            loading
              ? "Waiting for response..."
              : "Type your question... (Enter = send, Shift+Enter = newline)"
          }
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          disabled={loading}
          rows={2}
        />
        <div className="composer-actions">
          <Button
            type="primary"
            onClick={() => postQuestion(draft)}
            disabled={loading || !draft.trim()}
          >
            {loading ? "Sending..." : "Send"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ChatBox;
