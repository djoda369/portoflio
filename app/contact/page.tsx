"use client";

import React, { useState, FormEvent } from "react";
import { useI18n } from "@/context/i18n";

const ContactPage = () => {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // Simulate API call - replace with actual API endpoint
    try {
      // Here you would typically send the data to your backend/API
      // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

      // Simulate delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    } catch (error) {
      setStatus("error");
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    }
  };

  return (
    <div className="pt-[180px] pb-[90px] mx-auto max-w-[95%]">
      <div className="max-w-[800px] mx-auto">
        <h2 className="text-[42px] font-semibold mb-4">{t("contact.title")}</h2>
        <p className="text-[16px] text-gray-600 mb-12">
          {t("contact.subtitle")}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-[16px] font-semibold">
              {t("contact.name")}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder={t("contact.namePlaceholder")}
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#27b8fc] focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-[16px] font-semibold">
              {t("contact.email")}
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={t("contact.emailPlaceholder")}
              required
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#27b8fc] focus:border-transparent transition-all"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[16px] font-semibold">
              {t("contact.message")}
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder={t("contact.messagePlaceholder")}
              required
              rows={8}
              className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#27b8fc] focus:border-transparent transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-[#27b8fc] text-white px-6 py-4 rounded-md font-semibold text-[16px] hover:bg-[#1ea3e6] transition-colors duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {status === "sending"
              ? t("contact.sending")
              : t("contact.sendButton")}
          </button>

          {status === "success" && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-md text-green-800">
              {t("contact.success")}
            </div>
          )}

          {status === "error" && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-800">
              {t("contact.error")}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default ContactPage;
