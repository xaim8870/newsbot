import ChatBox from "./components/ChatBox";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-gray-950 via-gray-900 to-black text-white flex flex-col">
      <Navbar />

      <div className="flex flex-1 items-center justify-center p-6 relative">
        
        {/* 🔥 Glow background */}
        <div className="absolute w-125 h-125 bg-blue-600 opacity-20 blur-3xl rounded-full top-10 left-10"></div>
        <div className="absolute w-100 h-100 bg-purple-600 opacity-20 blur-3xl rounded-full bottom-10 right-10"></div>

        <ChatBox />
      </div>
      <Footer />
    </div>
  );
}