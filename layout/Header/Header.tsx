"use client";

import Link from "next/link";
import React, { FC } from "react";
import { useI18n } from "@/context/i18n";
import LanguageSwitcher from "@/components/LanguageSwitcher/LanguageSwitcher";

interface HeaderProps {}

const Header: FC<HeaderProps> = () => {
  const { t } = useI18n();

  return (
    <header className="fixed flex items-center w-full justify-between h-20 max-w-[95%] bg-[#f3f3f3] z-10">
      <Link href="/">
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 cursor-pointer">
            <div className="w-[25px] h-[25px] bg-[#EEA302] rounded-full"></div>
            <p className="text-[22px] font-semibold">Djordje Stankovic</p>
          </button>
          <p>{t("header.fullstackDeveloper")}</p>
        </div>
      </Link>
      <div className="flex items-center gap-2">
        <LanguageSwitcher />
        <Link href="/resume">
          <button className="h-6 w-24 hover:text-[#926402] cursor-pointer border-r-[1px] border-black pr-2">
            <p className=" text-center">{t("common.resume")}</p>
          </button>
        </Link>
        <Link href="/projects">
          <button className="h-6 w-24 hover:text-[#926402] cursor-pointer border-r-[1px] border-black pr-2">
            <p className=" text-center">{t("common.projects")}</p>
          </button>
        </Link>
        <Link href="/contact">
          <button className="h-6 w-24 hover:text-[#926402] cursor-pointer">
            <p className=" border-black text-center">{t("common.contact")}</p>
          </button>
        </Link>
      </div>
    </header>
  );
};

export default Header;
