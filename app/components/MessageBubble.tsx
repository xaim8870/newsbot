import { Copy } from "lucide-react";

export default function MessageBubble({ role, text }: any) {
  const copyText = () => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={`flex ${role === "user" ? "justify-end" : "justify-start"}`}>
      
      <div
        className={`max-w-[75%] px-5 py-4 rounded-2xl text-sm leading-relaxed shadow-lg backdrop-blur-md border ${
          role === "user"
            ? "bg-blue-600/90 border-blue-500 text-white rounded-br-none"
            : "bg-gray-800/80 border-gray-700 text-gray-100 rounded-bl-none"
        }`}
      >
        {/* ✅ Proper line breaks */}
        <div className="whitespace-pre-line">{text}</div>

        {/* ✅ Copy button (only for bot) */}
        {role === "bot" && (
          <div className="flex justify-end mt-3">
            <button
              onClick={copyText}
              className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition"
            >
              <Copy size={14} />
              Copy
            </button>
          </div>
        )}
      </div>
    </div>
  );
}