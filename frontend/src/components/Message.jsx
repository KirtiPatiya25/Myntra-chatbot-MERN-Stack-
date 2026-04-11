import ReactMarkdown from "react-markdown";

function Message({ text, sender, products, time }) {
  const formattedTime = time
    ? new Date(time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <div className={`flex gap-2 ${sender === "user" ? "flex-row-reverse" : "flex-row"}`}>

      {/* ✅ Avatar */}
      {sender === "bot" && (
        <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs font-bold mt-1"
          style={{ background: "linear-gradient(135deg, #ff3f6c, #ff7b9c)" }}>
          M
        </div>
      )}

      <div className={`flex flex-col ${sender === "user" ? "items-end" : "items-start"} max-w-xs`}>

        {/* ✅ Message Bubble */}
        <div
          className="px-4 py-3 rounded-2xl text-sm shadow-sm"
          style={
            sender === "user"
              ? { background: "linear-gradient(135deg, #ff3f6c, #ff7b9c)", color: "white", borderBottomRightRadius: "4px" }
              : { background: "white", color: "#333", borderBottomLeftRadius: "4px" }
          }
        >
          {sender === "bot" ? (
            <ReactMarkdown
              components={{
                strong: ({ children }) => <span className="font-bold">{children}</span>,
                ol: ({ children }) => <ol className="list-decimal ml-4 space-y-1">{children}</ol>,
                ul: ({ children }) => <ul className="list-disc ml-4 space-y-1">{children}</ul>,
                p: ({ children }) => <p className="mb-1">{children}</p>,
              }}
            >
              {text}
            </ReactMarkdown>
          ) : (
            text
          )}
        </div>

        {/* ✅ Timestamp */}
        <span className="text-xs text-gray-400 mt-1 px-1">{formattedTime}</span>

        {/* ✅ Product Cards */}
        {products && (
          <div className="grid grid-cols-2 gap-3 mt-2">
            {products.map((item, index) => (
              <div key={index} className="bg-white p-2 rounded-xl shadow text-xs">
                <img src={item.image} alt={item.name} className="h-24 w-full object-cover rounded-lg" />
                <p className="mt-1 font-semibold">{item.name}</p>
                <p style={{ color: "#ff3f6c" }}>₹{item.price}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default Message;







