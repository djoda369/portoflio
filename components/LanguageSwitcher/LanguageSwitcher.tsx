"use client";

import React from "react";
import { useI18n } from "@/context/i18n";

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useI18n();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => setLanguage("en")}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          language === "en"
            ? "bg-[#27b8fc] text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("sr")}
        className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
          language === "sr"
            ? "bg-[#27b8fc] text-white"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
      >
        SR
      </button>
    </div>
  );
};

export default LanguageSwitcher;

