import { GitBranch, Mail, MapPin, Globe, NewspaperIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full mt-10 border-t border-gray-800 pt-6 pb-4 text-gray-400 text-sm">
      
      <div className="max-w-4xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-6">
        
        {/* LEFT */}
        <div>
  <div className="flex items-center gap-2 mb-2">
    <NewspaperIcon size={20} className="text-blue-600" />
    <h2 className="text-white font-semibold">NewsBot</h2>
  </div>

  <p className="text-xs">
    AI-powered news assistant for real-time global insights.
  </p>
</div>

        {/* LINKS */}
        <div className="flex flex-col gap-2">
          <p className="text-white font-medium">Developer</p>

          <a
            href="https://github.com/yourusername"
            target="_blank"
            className="flex items-center gap-2 hover:text-white"
          >
            <GitBranch size={14} /> GitHub
          </a>

          <a
            href="https://huggingface.co/yourusername"
            target="_blank"
            className="flex items-center gap-2 hover:text-white"
          >
            <Globe size={14} /> Hugging Face
          </a>

          <a
            href="https://leetcode.com/yourusername"
            target="_blank"
            className="flex items-center gap-2 hover:text-white"
          >
            💻 LeetCode
          </a>
        </div>

        {/* CONTACT */}
        <div className="flex flex-col gap-2">
          <p className="text-white font-medium">Contact</p>

          <div className="flex items-center gap-2">
            <Mail size={14} /> your@email.com
          </div>

          <div className="flex items-center gap-2">
            <MapPin size={14} /> Pakistan
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="text-center text-xs mt-6 text-gray-500">
        © {new Date().getFullYear()} NewsBot. All rights reserved.
      </div>
    </footer>
  );
}