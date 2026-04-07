import { useState } from "react";
import axios from "axios";
import Message from "./Message";

function ChatBox() {
  const [messages, setMessages] = useState([
  { text: "Hi 👋 I'm your Myntra assistant. Ask me about fashion!", sender: "bot" },
]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await axios.post("http://localhost:8000/chat", {
        message: input,
      });

      const botMsg = { text: res.data.reply, sender: "bot" };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error(err);
    }

    setInput("");
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      
      {/* Header */}
      <div className="bg-white shadow-md p-4 text-center font-bold text-pink-500 text-xl">
        Myntra Assistant 🛍️
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, index) => (
  <Message
    key={index}
    text={msg.text}
    sender={msg.sender}
    products={msg.products}
  />
))}
      </div>

      {/* Input */}
      <div className="p-4 bg-white flex gap-2 border-t">
        <input
  type="text"
  placeholder="Ask about fashion..."
  className="flex-1 border rounded-full px-4 py-2 outline-none"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
/>

        <button
          onClick={sendMessage}
          className="bg-pink-500 text-white px-5 py-2 rounded-full"
        >
          Send
        </button>
      </div>

    </div>
  );
}

export default ChatBox;






