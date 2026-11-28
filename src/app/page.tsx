"use client";

import React from "react";
import { Header } from "@/components/header";
import { DownloadButton } from "@/components/download-button";
import { TrayDemo } from "@/components/tray-demo";
import { FeaturesGrid } from "@/components/features-grid";
import { WallpaperSection } from "@/components/wallpaper-section";
import { ComparisonSection } from "@/components/comparison-section";
import { UseCasesSection } from "@/components/use-cases-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { DocsSection } from "@/components/docs-section";
import { PricingSection } from "@/components/pricing-section";
import { FaqSection } from "@/components/faq-section";
import { Footer } from "@/components/footer";
import {
  Activity,
  Download,
  Monitor,
  Terminal,
  Shield,
  Zap,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export default function Home() {
  const { lang, t } = useLanguage();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="flex-1">
        {/* BERANDA SECTION (Hero + Live Preview Demo) */}
        <section id="beranda" className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden scroll-mt-16">
          {/* Ambient Background Blur Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-[900px] h-[400px] bg-gradient-to-tr from-blue-500/15 via-indigo-500/15 to-transparent blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-6">
              {/* Product Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-blue-200 dark:border-blue-900/60 bg-blue-50/80 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold shadow-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{t("hero.badge")}</span>
                <span className="text-slate-400 dark:text-slate-600">•</span>
                <span className="font-mono">v1.2.0</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-[1.15]">
                {t("hero.title_part1")}{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 dark:from-blue-400 dark:via-indigo-300 dark:to-blue-400">
                  {t("hero.title_highlight")}
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-xs sm:text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
                {t("hero.description")}
              </p>

              {/* Centered, Clean Primary Download CTA */}
              <div id="download" className="pt-2 flex flex-col items-center justify-center gap-3 scroll-mt-24">
                <DownloadButton />

                {/* Centered Trust Meta Badges */}
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Bebas Malware / Open Source
                  </span>
                  <span>•</span>
                  <span>Windows 10 / 11 (64-bit)</span>
                  <span>•</span>
                  <span>C# Native AOT (&lt; 25 MB RAM)</span>
                </div>
              </div>

              {/* Engaging Invitation Banner ("Informasi Ajakan") */}
              <div className="pt-2 max-w-xl mx-auto">
                <div className="p-4 rounded-2xl border border-blue-200/80 dark:border-blue-900/50 bg-gradient-to-r from-blue-50/60 via-indigo-50/40 to-slate-50/60 dark:from-blue-950/30 dark:via-indigo-950/20 dark:to-slate-900/30 backdrop-blur-sm text-xs text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-xs">
                  <div className="flex items-center gap-2.5 text-left">
                    <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                    <span>
                      <strong>Mulai Bekerja Lebih Cepat:</strong> Coba simulasi desktop Windows 11 di bawah ini tanpa perlu instalasi.
                    </span>
                  </div>
                  <a
                    href="#demo"
                    className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs shadow-xs transition-colors"
                  >
                    <span>Eksplorasi Demo</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Quick Spec Tags */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t("hero.stat_ram")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{t("hero.stat_security")}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-blue-500" />
                  <span>{t("hero.stat_api")}</span>
                </div>
              </div>
            </div>

            {/* LIVE TRAY & WIDGET DEMO (Part of Beranda) */}
            <div id="demo" className="mt-16 md:mt-24 scroll-mt-24">
              <div className="text-center mb-7">
                <span className="text-xs uppercase tracking-wider font-semibold text-blue-600 dark:text-blue-400">
                  {t("demo.badge")}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 mt-1">
                  {t("demo.title")}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl mx-auto mt-1">
                  {t("demo.subtitle")}
                </p>
              </div>

              <TrayDemo />
            </div>
          </div>
        </section>

        {/* FITUR SECTION (With Merged Native C# Architecture) */}
        <FeaturesGrid />

        {/* EXCLUSIVE AESTHETIC WALLPAPER ENGINE */}
        <WallpaperSection />

        {/* BENCHMARK COMPARISON SECTION */}
        <ComparisonSection />

        {/* REAL-WORLD USE CASES */}
        <UseCasesSection />

        {/* COMMUNITY PRAISE & TESTIMONIALS */}
        <TestimonialsSection />

        {/* LISENSI SECTION */}
        <PricingSection />

        {/* DOKUMENTASI SECTION */}
        <DocsSection />

        {/* FAQ SECTION */}
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
