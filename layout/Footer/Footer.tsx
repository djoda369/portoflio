"use client";

import React from "react";
import { ImGithub, ImLinkedin, ImTwitter } from "react-icons/im";
import { useI18n } from "@/context/i18n";

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer className="w-full flex justify-between pt-4 pb-4 border-t-[1px] border-[#c7c7c7]">
      <div className="flex flex-col gap-1">
        <p className="font-bold">{t("common.phone")}</p>
        <a href="tel:+381 65 8531 970" target="_blank">
          +381 65 8531 970
        </a>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-bold">{t("common.email")}</p>
        <a href="mailto:djordje.stankoic.priv@gmail.com" target="_blank">
          djordje.stankoic.priv@gmail.com
        </a>
      </div>
      <div className="flex flex-col gap-1">
        <p className="font-bold">{t("common.followMe")}</p>
        <div className="flex gap-2">
          <a href="https://www.linkedin.com/in/djordje369/" target="_blank">
            <ImLinkedin size={"20px"} />
          </a>
          <a href="https://github.com/djoda369" target="_blank">
            <ImGithub size={"20px"} />
          </a>
        </div>
      </div>
      <div className="flex flex-col gap-1 justify-end">
        <p>{t("footer.copyright")}</p>
      </div>
    </footer>
  );
};

export default Footer;
