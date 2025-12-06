"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/context/i18n";
import { renderTranslatedHtml } from "@/helpers/translationHelper";

const Projects = () => {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-[95%]">
      <h2 className="text-[42px] font-semibold max-w-[69%] mx-auto mb-16">
        {t("projects.title")}
      </h2>

      {/* Project 1 - Digital Signage Software */}
      <section className="mb-20 max-w-[69%] mx-auto">
        <div className="flex flex-col gap-8 items-center">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4">
              <h3 className="text-[32px] font-bold">
                {t("projects.digitalSignage.title")}
              </h3>
            </div>
            <p className="text-[16px] leading-relaxed">
              {renderTranslatedHtml(t("projects.digitalSignage.description"))}
            </p>
          </div>
          <div className="flex-1 w-full">
            <div className="relative h-[660px] w-full  rounded-lg overflow-hidden">
              <Image
                src="/img/ProjectImages/TrackEditorPhotos.jpg"
                alt="Digital Signage Software - Trackeditor and Mediamaker"
                fill
                className="object-cover z-1"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project 3 - Booking Site */}
      <section className="mb-20 max-w-[69%] mx-auto ">
        <div className="flex flex-col gap-8 items-center">
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-4 justify-between">
              <h3 className="text-[32px] font-bold ">
                {t("projects.bookingSystem.title")}
              </h3>
              <a href="https://app.backstagefriseur.at" target="_blank">
                <button className="bg-[#27b8fc] text-white px-4 py-2 rounded-md hover:bg-[#1ea3e6] duration-400 cursor-pointer">
                  <p>{t("common.visitWebsite")}</p>
                </button>
              </a>
            </div>
            <p className="text-[16px] leading-relaxed">
              {renderTranslatedHtml(t("projects.bookingSystem.description"))}
            </p>
          </div>
          <div className="flex-1 w-full">
            <div className="relative h-[660px] w-full rounded-lg overflow-hidden">
              <Image
                src="/img/ProjectImages/BackstageFriseur.jpg"
                alt="Booking Management System - Backstage Friseur"
                fill
                className="object-cover z-1"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;
