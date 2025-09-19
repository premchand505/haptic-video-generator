"use client"
import React, { useRef } from "react";
import { Plus } from "lucide-react"; // icon library

const Page = () => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileClick = () => {
    fileInputRef.current?.click(); // trigger hidden file input
  };

  return (
    <section className="pt-30">
      <h1 className="pt-30 font-bold text-center text-transparent bg-gradient-to-b from-black-950 to-black-700 bg-clip-text text-5xl">
        HapticVideo
      </h1>

      <div className="flex flex-col md:flex-row justify-center items-center">
        <h1 className="font-bold mt-4 text-center text-transparent bg-gradient-to-r from-sunglow-500 to-sunglow-400 bg-clip-text text-3xl">
          Transform Your Videos
        </h1>
        <h1 className="font-bold mt-4 text-center text-transparent bg-gradient-to-b from-sunglow-500 to-sunglow-200 bg-clip-text text-3xl md:ml-3">
          Add Immersive Haptics
        </h1>
      </div>

      <div className="flex items-center justify-center mt-30 flex-col">
        <h1 className="font-bold text-center text-transparent bg-gradient-to-b from-sunglow-50 to-sunglow-400 bg-clip-text text-2xl mb-6">
          Start Generating
        </h1>

        {/* ChatGPT style upload bar */}
        <div className="w-full max-w-2xl flex items-center bg-white/5 border border-gray-300 dark:border-gray-700 rounded-2xl p-2 shadow-lg">
          {/* Hidden file input */}
          <input
            type="file"
            accept="video/mp4,video/mkv,video/webm"
            ref={fileInputRef}
            className="hidden"
          />

          {/* Plus button for upload */}
          <button
            onClick={handleFileClick}
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-sunglow-400 hover:bg-sunglow-500 transition"
          >
            <Plus size={20} className="text-black" />
          </button>

          {/* Filename display */}
          <span className="flex-1 px-3 py-2 text-sm text-gray-600 dark:text-gray-300 truncate">
            Upload a video file...
          </span>

          {/* Generate button */}
          <button className="px-4 py-2 bg-sunglow-400 hover:bg-sunglow-500 text-black font-semibold rounded-xl transition">
            Generate
          </button>
        </div>
      </div>
    </section>
  );
};

export default Page;
