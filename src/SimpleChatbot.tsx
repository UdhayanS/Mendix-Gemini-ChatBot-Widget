import { createElement } from "react";
import "./ui/SimpleChatbot.css";
import { useState, useEffect, useRef } from "react";

export interface SimpleChatbotProps {
  apiKey?: string;       // Gemini API key
  botName?: string;
  fallback?: string;
  primaryColor?: string;
  showFloatingButton?: boolean;
  quickQuestions?: string[];
}

export default function SimpleChatbot(props: SimpleChatbotProps) {
  const {
    apiKey = "",
    fallback = "Sorry, I didn't understand.",
    botName = "Helper Bot",
    primaryColor = "#1976d2",
    showFloatingButton = true,
    quickQuestions = ["Hi", "What is Mendix?", "Bye"]
  } = props;

  const [open, setOpen] = useState(!showFloatingButton);
  const [messages, setMessages] = useState([
    { from: "bot", text: `Hi! I'm ${botName}. Ask me anything.` }
  ]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  // Send user input to Gemini API
  const send = async (text: string) => {
    if (!text.trim()) return;
    setMessages(prev => [...prev, { from: "user", text }]);
    setInput("");

    try {
      let answer = fallback;

      if (apiKey) {
        const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

        const response = await fetch(API_URL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text }]
              }
            ]
          })
        });

        if (response.ok) {
          const data = await response.json();
          // Gemini responses are inside candidates[0].content.parts[0].text
          answer = data?.candidates?.[0]?.content?.parts?.[0]?.text || fallback;
        } else {
          console.error("Gemini API error:", response.status, await response.text());
        }
      }

      setTimeout(() => setMessages(prev => [...prev, { from: "bot", text: answer }]), 350);
    } catch (err) {
      console.error("Chatbot error:", err);
      setTimeout(() => setMessages(prev => [...prev, { from: "bot", text: fallback }]), 350);
    }
  };

  const handleQuickQuestion = (question: string) => send(question);

  return (
    <div className="sc-widget-root" data-open={open ? "1" : "0"}>
      {showFloatingButton && (
        <button
          className="sc-floating-btn"
          style={{ background: primaryColor }}
          onClick={() => setOpen(o => !o)}
        >
          💬
        </button>
      )}
      {open && (
        <div className="sc-chat-window">
          <div className="sc-header" style={{ background: primaryColor }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/4712/4712078.png"
              alt="bot"
              className="sc-bot-icon"
            />
            {botName}
          </div>

          <div className="sc-messages" ref={listRef}>
            {messages.map((m, i) => (
              <div key={i} className={m.from === "bot" ? "bot-msg" : "user-msg"}>
                {m.text}
              </div>
            ))}
          </div>

          <div className="sc-quick-questions">
            {quickQuestions.map((q, i) => (
              <button
                key={i}
                className="sc-quick-btn"
                style={{ background: primaryColor }}
                onClick={() => handleQuickQuestion(q)}
              >
                {q}
              </button>
            ))}
          </div>

          <div className="sc-input-area">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send(input)}
              placeholder="Type a message..."
            />
            <button style={{ background: primaryColor }} onClick={() => send(input)}>
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
// For more information about how to use this template refer to the Mendix documentation: 