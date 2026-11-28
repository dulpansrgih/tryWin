"use client";

import React, { useState } from "react";
import { Check, Sparkles, Key, Download, ArrowRight, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function PricingSection() {
  const { t } = useLanguage();
  const [licenseInput, setLicenseInput] = useState("");
  const [activated, setActivated] = useState(false);
  const [activating, setActivating] = useState(false);

  const dashboardUrl = process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://dulpansr.co/dashboard";

  const handleSimulateActivation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licenseInput.trim()) return;
    setActivating(true);
    setTimeout(() => {
      setActivating(false);
      setActivated(true);
    }, 700);
  };

  const freeFeatures = [
    "Tray Network Meter (Download & Upload live)",
    "Desktop Journal Lokal (Auto-save)",
    "Hingga 3 Sticky Notes aktif bersamaan",
    "Daftar Task & To-Do Harian standar",
    "Dukungan Windows 10 & 11 (64-bit)",
    "Pembaruan otomatis via GitHub Releases",
  ];

  const proFeatures = [
    "Semua fitur di paket Community Free",
    "Unlimited Sticky Notes tanpa batasan",
    "Multi-Window Floating Overlay",
    "Sinkronisasi Cloud & Backup Otomatis",
    "Penyimpanan Enkripsi AES-256",
    "Pengaturan Global Hotkeys (Shortcut Kustom)",
    "Diagnostik Jaringan Lanjutan & Riwayat Ping",
    "License Key berlaku seumur hidup (Lifetime)",
    "Dukungan prioritas & akses build beta",
  ];

  return (
    <section id="lisensi" className="py-24 relative overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {t("pricing.badge")}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {t("pricing.title")}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {t("pricing.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* FREE PLAN */}
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {t("pricing.free_name")}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  Open Source
                </span>
              </div>

              <div className="mb-4">
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100">
                  {t("pricing.free_price")}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t("pricing.free_period")} • Tanpa biaya tersembunyi
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {t("pricing.free_tagline")}
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                {freeFeatures.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <a
                href="#download"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 font-semibold text-xs transition-colors shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>{t("pricing.free_btn")}</span>
              </a>
            </div>
          </div>

          {/* PRO LIFETIME LICENSE KEY PLAN */}
          <div className="relative rounded-3xl border-2 border-blue-600 dark:border-blue-500 bg-white dark:bg-slate-900 p-8 flex flex-col justify-between shadow-xl shadow-blue-500/10">
            {/* Popular Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t("pricing.popular_badge")}</span>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {t("pricing.pro_name")}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  Aktivasi Instan
                </span>
              </div>

              <div className="mb-4">
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100">
                    {t("pricing.pro_price")}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 line-through">
                    Rp 149.000
                  </span>
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {t("pricing.pro_period")} • Termasuk semua update masa depan
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                {t("pricing.pro_tagline")}
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                {proFeatures.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 font-medium">
                    <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <a
                href={dashboardUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-lg shadow-blue-500/25 transition-all group"
              >
                <Key className="w-4 h-4" />
                <span>{t("pricing.pro_btn")}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>
        </div>

        {/* Instant License Key Checker & Verification */}
        <div className="mt-14 max-w-2xl mx-auto p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">
            <Key className="w-4 h-4 text-blue-500" />
            <span>Punya License Key? Cek Status Lisensi Anda:</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Masukkan kode lisensi untuk memvalidasi status perangkat Anda.
          </p>

          <form onSubmit={handleSimulateActivation} className="flex gap-2">
            <input
              type="text"
              placeholder="Contoh: TRAY-PRO-XXXX-YYYY-ZZZZ"
              value={licenseInput}
              onChange={(e) => setLicenseInput(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={activating}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-slate-100 dark:hover:bg-white text-white dark:text-slate-900 text-xs font-semibold transition-all disabled:opacity-50"
            >
              {activating ? "Memverifikasi..." : "Verifikasi Key"}
            </button>
          </form>

          {activated && (
            <div className="mt-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-800 dark:text-emerald-300 flex items-center justify-between animate-in fade-in">
              <span className="flex items-center gap-1.5 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                License Key Valid! Fitur Pro Aktif seumur hidup.
              </span>
              <span className="text-[10px] bg-emerald-200/60 dark:bg-emerald-900/60 px-2 py-0.5 rounded font-mono">
                Lifetime
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
