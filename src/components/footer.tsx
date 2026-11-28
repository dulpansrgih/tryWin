"use client";

import React from "react";
import Link from "next/link";
import { Activity, MessageSquare, ExternalLink, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n";

export function Footer() {
  const { t } = useLanguage();
  const currentYear = 2026;

  const dashboardUrl = process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://dulpansr.co/dashboard";
  const contactUrl = process.env.NEXT_PUBLIC_CONTACT_URL || "https://dulpansr.co/contact";

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-md pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800">
          {/* Brand Info (Span 2 cols on lg) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
                  <span>Tray Windows App</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono">
                    v1.2.0
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Windows System Tray Productivity Suite
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm">
              Aplikasi pemantau jaringan dan pengelola produktivitas desktop berbasis C# .NET. Berjalan senyap, ringan, dan hemat memori di latar belakang Windows.
            </p>

            <div className="flex items-center gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-mono">
                Win 10 & 11 (64-bit)
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 font-mono">
                MIT License
              </span>
            </div>
          </div>

          {/* Col 2: Navigasi Produk */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Produk
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a href="#beranda" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("nav.home")}
                </a>
              </li>
              <li>
                <a href="#fitur" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("nav.features")}
                </a>
              </li>
              <li>
                <a href="#lisensi" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("nav.license")}
                </a>
              </li>
              <li>
                <a href="#docs" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  {t("nav.docs")}
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Sumber Daya & Teknis */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Sumber Daya
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a href="#faq" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1.5"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub Releases</span>
                </a>
              </li>
              <li>
                <a
                  href="#download"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Unduh Installer (.exe)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Bantuan & Kontak */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider">
              Dukungan & Kontak
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href={contactUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t("nav.contact")}</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href={dashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors flex items-center gap-1"
                >
                  <span>Portal Lisensi</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Laporkan Issue / Bug
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar (Clean, zero popup) */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            © {currentYear} Tray Windows App. {t("footer.rights")}
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {t("nav.contact")}
            </a>
            <span>•</span>
            <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Native AOT Verified x64</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
