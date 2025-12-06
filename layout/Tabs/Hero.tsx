"use client";

import React, { FC } from "react";

import Image from "next/image";

import ImageSrc from "@/public/img/MyImage.jpg";
import Link from "next/link";
import { useI18n } from "@/context/i18n";

const Hero = () => {
  const { t } = useI18n();

  const renderTranslation = (key: string) => {
    const text = t(key);
    // Parse HTML tags like <strong> from translation strings
    const parts = text.split(/(<strong>.*?<\/strong>)/g);
    return parts.map((part, index) => {
      if (part.startsWith("<strong>") && part.endsWith("</strong>")) {
        const content = part.replace(/<\/?strong>/g, "");
        return <strong key={index}>{content}</strong>;
      }
      return <React.Fragment key={index}>{part}</React.Fragment>;
    });
  };

  return (
    <div className="h-full flex items-center justify-center">
      <div className="flex gap-4 ">
        <div className="h-[540px] w-[540px]  overflow-hidden relative">
          <Image
            src={ImageSrc}
            alt="Selected image preview"
            fill
            unoptimized
            className="object-contain object-center rounded-full"
          />
        </div>
        <div className="-mt-9 pb-4 max-w-[540px]">
          <h1 className="text-[100px] font-bold">{t("common.hello")}</h1>
          <h4 className="text-[22px] font-semibold">
            {t("common.aBitAboutMe")}
          </h4>
          <p className="mb-9">
            {renderTranslation("hero.introduction")}{" "}
            <b>{t("hero.websiteInfo")}</b>{" "}
            {renderTranslation("hero.projectsInvitation")}
          </p>
          <div className="flex gap-[45px]">
            <Link href="/resume">
              <button className="w-[150px] h-[150px] bg-[#EEA302] duration-400 hover:bg-transparent flex items-center justify-center rounded-full border-[1px] border-black cursor-pointer font-bold text-xl">
                {t("common.resume")}
              </button>
            </Link>
            <Link href="/projects">
              <button className="w-[150px] h-[150px] bg-[#ff3b25] duration-400 hover:bg-transparent flex items-center justify-center rounded-full border-[1px] border-black cursor-pointer font-bold text-xl">
                {t("common.projects")}
              </button>
            </Link>
            <button className="w-[150px] h-[150px] bg-[#80d8da] duration-400 hover:bg-transparent flex items-center justify-center rounded-full border-[1px] border-black cursor-pointer font-bold text-xl">
              {t("common.contact")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
