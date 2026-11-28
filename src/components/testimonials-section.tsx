"use client";

import React from "react";
import { Star, MessageSquareQuote, CheckCircle, Terminal, Shield } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { useLanguage } from "@/lib/i18n";

interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatarText: string;
  contentId: string;
  contentEn: string;
  rating: number;
  highlight: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: "Dimas Prasetyo",
    role: "Senior DevOps Engineer",
    company: "Cloud Infrastructure",
    avatarText: "DP",
    contentId:
      "Monitoring latency dan throughput jaringan langsung di tray Windows adalah game changer. Saya tidak perlu lagi membuka Task Manager atau terminal hanya untuk mengecek lonjakan paket data saat deploys.",
    contentEn:
      "Tracking network latency and throughput right inside the Windows tray is a total game changer. I no longer need to open Task Manager or a terminal just to check packet spikes during deploys.",
    rating: 5,
    highlight: "RAM < 25 MB Sangat Ringan",
  },
  {
    name: "Sarah Jenkins",
    role: "Full-Stack Software Engineer",
    company: "Remote Contributor",
    avatarText: "SJ",
    contentId:
      "Shortcut cepat Win+Shift+J untuk desktop journal harian membantu saya menulis changelog dan ide coding tanpa beralih jendela kerja. Sangat cepat dan responsif berkat Native C#.",
    contentEn:
      "The global Win+Shift+J hotkey for quick desktop journaling helps me capture changelogs and code ideas without window switching. Incredibly snappy thanks to Native C#.",
    rating: 5,
    highlight: "Instant Global Shortcuts",
  },
  {
    name: "Rian Hendrawan",
    role: "Content Creator & Streamer",
    company: "Tech Creator",
    avatarText: "RH",
    contentId:
      "Fitur Aesthetic Wallpaper-nya luar biasa! Biasanya saya pakai wallpaper engine yang makan ratusan megabyte RAM, tapi ini 0% CPU dan bisa ganti suasana saat streaming dengan satu shortcut.",
    contentEn:
      "The Aesthetic Wallpaper feature is fantastic! I used to run bloated engines consuming hundreds of MBs of RAM, but this uses 0% CPU and changes moods instantly during streams.",
    rating: 5,
    highlight: "Aesthetic Wallpaper 0% CPU",
  },
];

export function TestimonialsSection() {
  const { lang } = useLanguage();

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60 mb-3 shadow-xs">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>{lang === "id" ? "Ulasan Pengguna & Komunitas" : "Community & Developer Praise"}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            {lang === "id"
              ? "Dipercaya Pengembang, Profesional, & Pengguna Aktif Windows"
              : "Trusted by Developers, Creators, and Windows Power Users"}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === "id"
              ? "Lihat bagaimana Tray Windows App membantu ratusan pengguna menghemat memori, memantau jaringan, dan meningkatkan alur kerja harian."
              : "See how Tray Windows App helps users save RAM, monitor network health, and elevate daily workflows."}
          </p>
        </div>

        {/* 3 Columns Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                {/* Rating Stars & Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40">
                    {t.highlight}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed mb-6 italic">
                  "{lang === "id" ? t.contentId : t.contentEn}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-xs font-bold font-mono shadow-xs">
                  {t.avatarText}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                    {t.name}
                    <CheckCircle className="w-3.5 h-3.5 text-blue-500 inline" />
                  </h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.role} • {t.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Global Stats Counter Ribbon */}
        <div className="mt-12 p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 backdrop-blur-sm grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-blue-400 font-mono">
              &lt; 25 MB
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Alokasi Memori RAM
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 font-mono">
              0.0%
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              CPU Idle Background
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">
              100%
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Offline & Tanpa Pelacak
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 font-mono">
              4.9 / 5
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Kepuasan Pengguna
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
