"use client";

import React, { useState } from "react";
import Link from "next/link";
import { DownloadButton } from "./download-button";
import { ActionMenu } from "./action-menu";
import { Menu, X, Activity, Home, Zap, Key, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="#beranda" className="flex items-center gap-2.5 group shrink-0">
          <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 flex items-center gap-1.5 leading-none">
              <span>Tray Windows App</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 font-mono font-normal">
                C# .NET
              </span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight">
              System Tray Suite
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links (Beranda, Fitur, Lisensi, Dokumentasi with icons!) */}
        <nav className="hidden lg:flex items-center gap-7 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <a
            href="#beranda"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <Home className="w-3.5 h-3.5 text-blue-500" />
            <span>{t("nav.home")}</span>
          </a>

          <a
            href="#fitur"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>{t("nav.features")}</span>
          </a>

          <a
            href="#lisensi"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <Key className="w-3.5 h-3.5 text-emerald-500" />
            <span>{t("nav.license")}</span>
          </a>

          <a
            href="#docs"
            className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-indigo-500" />
            <span>{t("nav.docs")}</span>
          </a>
        </nav>

        {/* Right Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Repository GitHub"
            aria-label="GitHub Repository"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          {/* Desktop Unified Action Button with Theme & Language Popup */}
          <ActionMenu />

          <DownloadButton variant="nav" />
        </div>

        {/* Mobile menu trigger */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4 space-y-3">
          <nav className="flex flex-col gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <a
              href="#beranda"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
            >
              <Home className="w-4 h-4 text-blue-500" />
              <span>{t("nav.home")}</span>
            </a>

            <a
              href="#fitur"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-500" />
              <span>{t("nav.features")}</span>
            </a>

            <a
              href="#lisensi"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
            >
              <Key className="w-4 h-4 text-emerald-500" />
              <span>{t("nav.license")}</span>
            </a>

            <a
              href="#docs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2.5 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4 text-indigo-500" />
              <span>{t("nav.docs")}</span>
            </a>
          </nav>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <ActionMenu isMobile={true} />
            <div className="pt-1">
              <DownloadButton variant="compact" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
