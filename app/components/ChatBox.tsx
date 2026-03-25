"use client";

import { useState } from "react";
import MessageBubble from "./MessageBubble";
import InputBox from "./InputBox";
import { BotIcon } from "lucide-react";

export default function ChatBox() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (customInput?: string) => {
    const query = customInput || input;
    if (!query) return;

    const userMsg = { role: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);

    setLoading(true);

    let data;

    try {
      const res = await fetch(`/api/news?q=${query}`);
      data = await res.json();
    } catch {
      data = { answer: "⚠️ Error fetching response." };
    }

    const botMsg = {
      role: "bot",
      text: data.answer,
      originalQuery: query,
    };

    setMessages((prev) => [...prev, botMsg]);

    setInput("");
    setLoading(false);
  };

  return (
    <div className="w-full max-h-220 overflow-y-auto max-w-3xl bg-linear-to-b from-gray-900 to-gray-800 p-6 rounded-2xl shadow-2xl border border-gray-700 ">
      
      {/* 🔥 HEADER */}
      <div className="mb-6 text-center">
  
  {/* Icon + Heading in one row */}
  <div className="flex items-center justify-center gap-2">
    <BotIcon size={28} className="text-red-600" />
    <h1 className="text-3xl font-bold tracking-tight">
      AI News Assistant
    </h1>
  </div>

  {/* Paragraph on new line */}
  <p className="text-gray-400 text-sm mt-2">
    Ask about global events, conflicts, politics & tech
  </p>

</div>

      {/* 🔥 SUGGESTED PROMPTS */}
      {messages.length === 0 && (
      <div className="grid grid-cols-2 gap-3 mb-6">
        {[
          { title: "🌍 Global Conflicts", desc: "Latest war updates" },
          { title: "🤖 AI Trends", desc: "What's new in AI" },
          { title: "🇺🇸 US Politics", desc: "Recent developments" },
          { title: "🇵🇰 Pakistan", desc: "Local news insights" },
        ].map((item, i) => (
          <button
            key={i}
            onClick={() => sendMessage(item.title)}
            className="p-4 rounded-xl bg-linear-to-br from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 transition text-left border border-gray-700 shadow-md"
          >
            <p className="font-medium text-sm">{item.title}</p>
            <p className="text-xs text-gray-400 mt-1">{item.desc}</p>
          </button>
        ))}
      </div>
    )}

      {/* 🔥 CHAT AREA */}
      <div className="h-112.5 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg, idx) => (
  <div key={idx} className="space-y-1">
    
    <MessageBubble role={msg.role} text={msg.text} />

    {/* ✅ ACTIONS ONLY UNDER USER MESSAGE */}
          {msg.role === "user" && (
            <div className="flex justify-end gap-4 text-xs text-gray-400 pr-2">
              <button
                onClick={() => setInput(msg.text)}
                className="hover:text-white flex items-center gap-1"
              >
                ✏️ Edit
              </button>

              <button
                onClick={() => sendMessage(msg.text)}
                className="hover:text-white flex items-center gap-1"
              >
                🔁 Retry
              </button>
            </div>
          )}
        </div>
      ))}

        {loading && (
          <div className="text-gray-400 animate-pulse">
            🤖 Thinking...
          </div>
        )}
      </div>

      {/* 🔥 INPUT */}
      <InputBox input={input} setInput={setInput} sendMessage={sendMessage} />
    </div>
  );
}