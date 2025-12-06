"use client";

import React from "react";
import { useI18n } from "@/context/i18n";
import { renderTranslatedHtml } from "@/helpers/translationHelper";

const Resume = () => {
  const { t } = useI18n();
  return (
    <div className="pt-[180px] mx-auto">
      <h2 className="text-[42px] font-semibold max-w-[69%] mx-auto">
        {t("resume.title")}
      </h2>
      <section className="border-b-[1px] border-[#c7c7c7]">
        <div className="py-[100px] w-full flex justify-between max-w-[69%] mx-auto">
          <h4 className="text-2xl font-semibold">
            {t("resume.workExperience.title")}
          </h4>
          <div className="flex flex-col gap-5">
            <div className="flex gap-5 items-start">
              <p>{t("resume.workExperience.lumenSpei.period")}</p>
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.workExperience.lumenSpei.position")}
                </span>
                <ul className="list-disc">
                  <li className="mb-2 ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.lumenSpei.desc1")
                    )}
                  </li>
                  <li className="mb-2 ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.lumenSpei.desc2")
                    )}
                  </li>
                  <li className="ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.lumenSpei.desc3")
                    )}
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex gap-5 justify-end">
              <p>{t("resume.workExperience.etherealSoft.period")}</p>
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.workExperience.etherealSoft.position")}
                </span>
                <ul className="list-disc">
                  <li className="ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.etherealSoft.desc1")
                    )}
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex gap-5 justify-end">
              <p>{t("resume.workExperience.zerox.period")}</p>
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.workExperience.zerox.position")}
                </span>
                <ul className="list-disc">
                  <li className="mb-2 ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.zerox.desc1")
                    )}
                  </li>
                  <li className="mb-2 ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.zerox.desc2")
                    )}
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex gap-5 justify-end">
              <p>{t("resume.workExperience.freelance.period")}</p>
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.workExperience.freelance.position")}
                </span>
                <ul className="list-disc">
                  <li className="ml-5">
                    {renderTranslatedHtml(
                      t("resume.workExperience.freelance.desc1")
                    )}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b-[1px] border-[#c7c7c7]">
        <div className="py-[100px] w-full flex justify-between max-w-[69%] mx-auto">
          <h4 className="text-2xl font-semibold">
            {t("resume.education.title")}
          </h4>
          <div className="flex flex-col gap-5">
            <div className="flex gap-5 items-start">
              <p>{t("resume.education.masters.period")}</p>
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.education.masters.degree")}
                </span>
                <ul className="list-disc">
                  <li className="mb-2 ml-5">
                    {renderTranslatedHtml(t("resume.education.masters.desc1"))}
                  </li>
                </ul>
              </div>
            </div>
            <div className="flex gap-5 items-start justify-end">
              <p>{t("resume.education.bachelors.period")}</p>
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.education.bachelors.degree")}
                </span>
                <ul className="list-disc">
                  <li className="mb-2 ml-5">
                    {t("resume.education.bachelors.desc1")}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="border-b-[1px] border-[#c7c7c7]">
        <div className="py-[100px] w-full flex justify-between max-w-[69%] mx-auto">
          <h4 className="text-2xl font-semibold">{t("resume.skills.title")}</h4>
          <div className="flex flex-col gap-5">
            <div className="flex gap-5 items-start justify-end">
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.skills.frontend.title")}
                </span>
                <ul className="list-disc ml-5">
                  <li>
                    {renderTranslatedHtml(t("resume.skills.frontend.item1"))}
                  </li>
                  <li>
                    {renderTranslatedHtml(t("resume.skills.frontend.item2"))}
                  </li>
                  <li>
                    {renderTranslatedHtml(t("resume.skills.frontend.item3"))}
                  </li>
                  <li>
                    {renderTranslatedHtml(t("resume.skills.frontend.item4"))}
                  </li>
                </ul>
                <p className="mt-2 text-sm">
                  {renderTranslatedHtml(
                    t("resume.skills.frontend.deliverable")
                  )}
                </p>
              </div>
            </div>

            <div className="flex gap-5 items-start justify-end">
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.skills.backend.title")}
                </span>
                <ul className="list-disc ml-5">
                  <li>
                    {renderTranslatedHtml(t("resume.skills.backend.item1"))}
                  </li>
                  <li>{t("resume.skills.backend.item2")}</li>
                </ul>
                <p className="mt-2 text-sm">
                  {renderTranslatedHtml(t("resume.skills.backend.deliverable"))}
                </p>
              </div>
            </div>
            <div className="flex gap-5 items-start justify-end">
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.skills.mobile.title")}
                </span>
                <ul className="list-disc ml-5">
                  <li>
                    {renderTranslatedHtml(t("resume.skills.mobile.item1"))}
                  </li>
                </ul>
                <p className="mt-2 text-sm">
                  {renderTranslatedHtml(t("resume.skills.mobile.deliverable"))}
                </p>
              </div>
            </div>
            <div className="flex gap-5 items-start justify-end">
              <div className="flex flex-col gap-5 max-w-[500px]">
                <span className="font-semibold text-[18px]">
                  {t("resume.skills.python.title")}
                </span>
                <ul className="list-disc ml-5">
                  <li>{t("resume.skills.python.item1")}</li>
                </ul>
                <p className="mt-2 text-sm">
                  {renderTranslatedHtml(t("resume.skills.python.deliverable"))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resume;
