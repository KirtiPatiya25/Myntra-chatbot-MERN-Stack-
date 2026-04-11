import { useState, useRef, useEffect } from "react";
import axios from "axios";
import Message from "./Message";

function ChatBox() {
  const [messages, setMessages] = useState([
    { text: "Hi 👋 I'm your Myntra assistant. Ask me about fashion!", sender: "bot", time: new Date() },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user", time: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await axios.post("http://localhost:8000/chat", {
        message: input,
      });
      const botMsg = { text: res.data.reply, sender: "bot", time: new Date() };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-screen flex flex-col" style={{ background: "#f5f5f5" }}>

      {/* ✅ Myntra-style Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
        <div className="flex items-center gap-3">
          {/* Myntra Logo */}
          <div className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #ff3f6c, #ff7b9c)" }}>
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <div>
            <h1 className="font-bold text-gray-800 text-lg leading-none">Myntra Assistant</h1>
            <p className="text-xs text-green-500 font-medium">● Online</p>
          </div>
        </div>
        <div className="text-2xl">🛍️</div>
      </div>

      {/* ✅ Quick Suggestion Chips */}
      <div className="flex gap-2 px-4 py-3 overflow-x-auto bg-white border-b">
        {["👗 Dresses", "👟 Shoes", "👜 Bags", "🧥 Jackets", "💄 Beauty"].map((chip) => (
          <button
            key={chip}
            onClick={() => {
              setInput(chip.split(" ").slice(1).join(" "));
            }}
            className="whitespace-nowrap px-3 py-1 rounded-full text-sm font-medium border"
            style={{ borderColor: "#ff3f6c", color: "#ff3f6c" }}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* ✅ Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, index) => (
          <Message
            key={index}
            text={msg.text}
            sender={msg.sender}
            products={msg.products}
            time={msg.time}
          />
        ))}

        {/* ✅ Typing Indicator */}
        {isTyping && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ background: "linear-gradient(135deg, #ff3f6c, #ff7b9c)" }}>
              M
            </div>
            <div className="flex items-center gap-1 bg-white px-4 py-3 rounded-2xl shadow">
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:0ms]"></span>
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
              <span className="w-2 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:300ms]"></span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ✅ Input Bar */}
      <div className="px-4 py-3 bg-white border-t flex gap-2 items-center shadow-lg">
        <input
          type="text"
          placeholder="Ask about fashion..."
          className="flex-1 border rounded-full px-5 py-3 outline-none text-sm"
          style={{ borderColor: "#ff3f6c" }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          className="w-12 h-12 rounded-full flex items-center justify-center text-white shadow-md"
          style={{ background: "linear-gradient(135deg, #ff3f6c, #ff7b9c)" }}
        >
          ➤
        </button>
      </div>

    </div>
  );
}

export default ChatBox;





