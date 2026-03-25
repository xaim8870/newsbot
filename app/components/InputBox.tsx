export default function InputBox({ input = "", setInput, sendMessage }: any) {
  return (
    <div className="flex items-center mt-2 bg-gray-700 rounded-xl overflow-hidden border border-gray-600 focus-within:border-blue-500 transition">
      
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Ask about world events..."
        className="flex-1 px-4 py-3 bg-transparent outline-none text-sm"
      />

      <button
        onClick={sendMessage}
        className="bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm font-medium transition"
      >
        Send
      </button>
    </div>
  );
}