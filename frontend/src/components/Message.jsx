import ReactMarkdown from "react-markdown";

function Message({ text, sender, products }) {
  return (
    <div className="space-y-2">
      
      {/* Text Bubble */}
      <div
        className={`max-w-xs px-4 py-2 rounded-2xl text-sm shadow ${
          sender === "user"
            ? "bg-pink-500 text-white ml-auto"
            : "bg-white text-gray-800"
        }`}
      >
        {sender === "bot" ? (
          <ReactMarkdown
            components={{
              strong: ({ children }) => (
                <span className="font-bold">{children}</span>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal ml-4 space-y-1">{children}</ol>
              ),
              ul: ({ children }) => (
                <ul className="list-disc ml-4 space-y-1">{children}</ul>
              ),
              p: ({ children }) => (
                <p className="mb-1">{children}</p>
              ),
            }}
          >
            {text}
          </ReactMarkdown>
        ) : (
          text
        )}
      </div>

      {/* Product Cards */}
      {products && (
        <div className="grid grid-cols-2 gap-3 mt-2">
          {products.map((item, index) => (
            <div
              key={index}
              className="bg-white p-2 rounded-lg shadow text-xs"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-full object-cover rounded"
              />
              <p className="mt-1 font-semibold">{item.name}</p>
              <p className="text-pink-500">₹{item.price}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

export default Message;



