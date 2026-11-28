"use client";

import React, { useState, useRef, useEffect } from "react";
import { Sun, Moon, Monitor, ChevronDown, ArrowRight, MessageSquare, HelpCircle, ExternalLink } from "lucide-react";
import { useTheme } from "next-themes";
import { useLanguage } from "@/lib/i18n";
import { getTrayWindowsApiUrl } from "@/lib/tray-windows-api";
import { createClient } from "@/lib/supabase/client";
import { IndonesiaFlag, EnglishFlag } from "./flag-icons";

export function ActionMenu({ isMobile = false }: { isMobile?: boolean }) {
  const { lang, setLang, t } = useLanguage();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authReady, setAuthReady] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const dashboardUrl = getTrayWindowsApiUrl("/dashboard/lisensi");
  const contactUrl = getTrayWindowsApiUrl("/contact");

  useEffect(() => {
    setMounted(true);
    let active = true;

    try {
      const supabase = createClient();
      const refreshAuthState = async () => {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        if (active) {
          setIsLoggedIn(Boolean(data.user));
          setAuthReady(true);
        }
      };
      const syncAuthState = () => {
        if (document.visibilityState === "hidden") return;
        void refreshAuthState().catch((error: unknown) => {
          console.error("Could not refresh the landing-page sign-in state.", error);
          if (active) {
            setIsLoggedIn(false);
            setAuthReady(true);
          }
        });
      };
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (active) {
          setIsLoggedIn(Boolean(session?.user));
          setAuthReady(true);
        }
      });

      window.addEventListener("focus", syncAuthState);
      document.addEventListener("visibilitychange", syncAuthState);
      syncAuthState();

      return () => {
        active = false;
        subscription.unsubscribe();
        window.removeEventListener("focus", syncAuthState);
        document.removeEventListener("visibilitychange", syncAuthState);
      };
    } catch (error) {
      console.error("Could not initialize landing-page sign-in state.", error);
      setAuthReady(true);
      return () => {
        active = false;
      };
    }
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const buttonText = isLoggedIn
    ? "Dashboard"
    : lang === "id"
    ? "Mulai Sekarang"
    : "Get Started";

  if (!mounted || !authReady) {
    return <div className="h-9 w-32 rounded-xl bg-slate-200/60 dark:bg-slate-800/60 animate-pulse" />;
  }

  // Mobile layout inside drawer
  if (isMobile) {
    return (
      <div className="space-y-3 pt-2">
        <a
          href={dashboardUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 font-semibold text-xs shadow-xs transition-all"
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </a>

        {/* Unified Language & Theme Row */}
        <div className="flex items-center justify-between p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                lang === "id"
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs ring-1 ring-slate-200 dark:ring-slate-700"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <IndonesiaFlag className="w-4 h-3" />
              <span>ID</span>
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                lang === "en"
                  ? "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 shadow-xs ring-1 ring-slate-200 dark:ring-slate-700"
                  : "text-slate-500 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <EnglishFlag className="w-4 h-3" />
              <span>EN</span>
            </button>
          </div>

          <div className="flex items-center gap-1 border-l border-slate-200 dark:border-slate-800 pl-2">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`p-1.5 rounded-lg transition-colors ${
                theme === "light"
                  ? "bg-white dark:bg-slate-800 text-amber-500 shadow-xs"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
              title="Light"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`p-1.5 rounded-lg transition-colors ${
                theme === "dark"
                  ? "bg-white dark:bg-slate-800 text-blue-400 shadow-xs"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
              title="Dark"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setTheme("system")}
              className={`p-1.5 rounded-lg transition-colors ${
                theme === "system"
                  ? "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-xs"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              }`}
              title="System"
            >
              <Monitor className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Quick Links inside Mobile Menu: FAQ & Contact */}
        <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <a
            href="#faq"
            className="flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
            <span>FAQ</span>
          </a>
          <a
            href={contactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 p-2 rounded-xl bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
            <span>{t("nav.contact")}</span>
          </a>
        </div>
      </div>
    );
  }

  // Desktop Unified Action Button & Settings Dropdown
  return (
    <div className="relative inline-flex items-center" ref={menuRef}>
      {/* High-End Refined Action Button */}
      <div className="inline-flex items-center rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-sm hover:shadow transition-all group overflow-hidden border border-slate-800 dark:border-slate-200">
        <a
          href={dashboardUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold transition-colors hover:bg-slate-800 dark:hover:bg-slate-200"
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 group-hover:translate-x-0.5 transition-transform" />
        </a>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="px-2 py-2 border-l border-slate-700/60 dark:border-slate-300/60 text-slate-300 dark:text-slate-600 hover:text-white dark:hover:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors flex items-center justify-center"
          title="Menu Cepat: Tema, Bahasa, Kontak & FAQ"
          aria-expanded={open}
        >
          <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {/* Dropdown Popup: Language + Theme (Icons Only) + FAQ + Contact */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150 select-none">
          {/* Row 1: Language Switcher */}
          <div className="grid grid-cols-2 gap-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setLang("id");
                setOpen(false);
              }}
              className={`flex items-center justify-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                lang === "id"
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 ring-1 ring-slate-300 dark:ring-slate-700"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <IndonesiaFlag className="w-4 h-3" />
              <span>ID</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setLang("en");
                setOpen(false);
              }}
              className={`flex items-center justify-center gap-2 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                lang === "en"
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 ring-1 ring-slate-300 dark:ring-slate-700"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50"
              }`}
            >
              <EnglishFlag className="w-4 h-3" />
              <span>EN</span>
            </button>
          </div>

          {/* Row 2: Theme Switcher (ICONS ONLY, NO VERBOSE TEXT) */}
          <div className="grid grid-cols-3 gap-1 py-2 border-b border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setTheme("light");
                setOpen(false);
              }}
              className={`p-2 rounded-xl flex items-center justify-center transition-all ${
                theme === "light"
                  ? "bg-amber-50 dark:bg-amber-950/50 text-amber-500 ring-1 ring-amber-300 dark:ring-amber-800"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              }`}
              title="Light Mode"
            >
              <Sun className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setTheme("dark");
                setOpen(false);
              }}
              className={`p-2 rounded-xl flex items-center justify-center transition-all ${
                theme === "dark"
                  ? "bg-blue-50 dark:bg-blue-950/50 text-blue-400 ring-1 ring-blue-300 dark:ring-blue-800"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              }`}
              title="Dark Mode"
            >
              <Moon className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setTheme("system");
                setOpen(false);
              }}
              className={`p-2 rounded-xl flex items-center justify-center transition-all ${
                theme === "system"
                  ? "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 ring-1 ring-slate-300 dark:ring-slate-700"
                  : "text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800/60"
              }`}
              title="System Default"
            >
              <Monitor className="w-4 h-4" />
            </button>
          </div>

          {/* Row 3: FAQ & Kontak Quick Links */}
          <div className="pt-2 space-y-1 text-xs">
            <a
              href="#faq"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors font-medium"
            >
              <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
              <span>FAQ</span>
            </a>

            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors font-medium"
            >
              <span className="flex items-center gap-2.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-500" />
                <span>{t("nav.contact")}</span>
              </span>
              <ExternalLink className="w-3 h-3 opacity-50" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
