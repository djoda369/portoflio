"use client";

import React, { FC, ReactNode } from "react";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import { I18nProvider } from "@/context/i18n";

interface LayoutProps {
  children: ReactNode;
  handleSelectTab?: (tabNumber: number) => void;
}

const Layout: FC<LayoutProps> = ({ children, handleSelectTab }) => {
  return (
    <I18nProvider>
      <div className="min-h-screen max-w-[95%] mx-auto flex flex-col">
        <Header />
        <main className="">{children}</main>
        <Footer />
      </div>
    </I18nProvider>
  );
};

export default Layout;
