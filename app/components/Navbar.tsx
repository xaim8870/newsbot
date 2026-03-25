"use client";

import { useEffect, useState } from "react";
import { Newspaper } from "lucide-react";

export default function Navbar() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })
      );

      setDate(
        now.toLocaleDateString([], {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full backdrop-blur-xl bg-gray-900/70 border-b border-gray-800 px-6 py-3 flex items-center justify-between shadow-lg">
      
      {/* 🔥 LEFT (LOGO) */}
      <div className="flex items-center gap-3">
        
        <div className="p-2 rounded-lg bg-linear-to-br from-blue-600 to-purple-600 shadow-md">
          <Newspaper size={18} className="text-white" />
        </div>

        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            NewsBot
          </h1>
          <p className="text-xs text-gray-400">
            AI-powered insights
          </p>
        </div>
      </div>

      {/* 🔥 RIGHT (TIME + DATE) */}
      <div className="flex items-center gap-4 text-right">
        
        <div className="text-xs text-gray-400 leading-tight">
          <p>{date}</p>
          <p className="text-white text-sm font-medium">{time}</p>
        </div>

      </div>
    </div>
  );
}