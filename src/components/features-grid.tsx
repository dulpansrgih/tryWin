"use client";

import React from "react";
import {
  Activity,
  BookOpen,
  CheckSquare,
  StickyNote,
  Cpu,
  Cloud,
  Zap,
  Code,
  CheckCircle2,
  Terminal,
  ShieldCheck,
  Timer,
  Sliders,
  Layers,
  BellRing,
  Gauge,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function FeaturesGrid() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Activity,
      color: "text-blue-500 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900/60",
      badge: "Real-time Telemetry",
      title: "Tray Bandwidth Barometer",
      description:
        "Memantau kecepatan download, upload, dan throughput jaringan secara dinamis langsung pada ikon tray Windows tanpa perlu membuka Task Manager.",
    },
    {
      icon: Gauge,
      color: "text-rose-500 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-900/60",
      badge: "Ping & Loss Alert",
      title: "Latensi & Packet Loss Detector",
      description:
        "Memantau stabilitas koneksi internet secara kontinu. Memberikan peringatan instan jika latensi melonjak atau terjadi degradasi jaringan ISP Anda.",
    },
    {
      icon: BookOpen,
      color: "text-indigo-500 bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-900/60",
      badge: "Markdown & Encrypted",
      title: "Desktop Journal & Memo Cepat",
      description:
        "Simpan ide pemrograman, progress harian, atau rangkuman meeting dengan shortcut global (Win + Shift + J). Dilengkapi enkripsi lokal DPAPI/AES-256.",
    },
    {
      icon: CheckSquare,
      color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900/60",
      badge: "Focus Checklist",
      title: "Minimalist Task Tracker",
      description:
        "Kelola tugas penting harian dalam checklist minimalis yang siap dipanggil kapan saja tanpa mengganggu fokus kerja atau memakan banyak layar.",
    },
    {
      icon: StickyNote,
      color: "text-amber-500 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900/60",
      badge: "Always-on-Top",
      title: "Floating Multi-Screen Sticky Notes",
      description:
        "Catatan tempel mengambang dengan pengatur transparansi (10% - 100%), pin Always-on-Top, dan multi-monitor support yang nyaman di mata.",
    },
    {
      icon: Timer,
      color: "text-violet-500 bg-violet-50 dark:bg-violet-950/60 border-violet-200 dark:border-violet-900/60",
      badge: "Productivity",
      title: "Integrated Focus Pomodoro",
      description:
        "Timer fokus 25/5 menit yang terpasang di tray menu untuk membantu Anda mempertahankan alur kerja intensif tanpa aplikasi tambahan.",
    },
    {
      icon: Cpu,
      color: "text-purple-500 bg-purple-50 dark:bg-purple-950/60 border-purple-200 dark:border-purple-900/60",
      badge: "Low Footprint",
      title: "Hardware & Memory Glance",
      description:
        "Pantau beban CPU dan memori RAM komputer Anda secara selayang pandang dengan pembacaan sensor Win32 yang sangat akurat dan hemat daya.",
    },
    {
      icon: ShieldCheck,
      color: "text-teal-500 bg-teal-50 dark:bg-teal-950/60 border-teal-200 dark:border-teal-900/60",
      badge: "100% Local-First",
      title: "Privasi Tanpa Telemetri",
      description:
        "Semua data jurnal, task, dan sticky notes Anda tersimpan secara lokal di mesin Anda. Tidak ada pelacakan, analytics invasif, atau iklan.",
    },
  ];

  return (
    <section id="fitur" className="py-24 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60 mb-3">
            <Zap className="w-3.5 h-3.5" />
            Fitur Lengkap & Arsitektur C#
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            Dirancang Sebagai Utilitas Produktivitas Terlengkap di Windows
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            Semua kebutuhan esensial pengembang, profesional, dan pengguna aktif Windows yang dirangkum menjadi satu kesatuan native berkinerja tinggi.
          </p>
        </div>

        {/* 8 Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border transition-transform group-hover:scale-105 ${item.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-mono">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Merged C# Native Architecture Showcase */}
        <div className="mt-14 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900/60 mb-3">
                <Code className="w-3.5 h-3.5" />
                Fondasi Arsitektur C# Native AOT
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-snug">
                Performa Ekstrim Tanpa Beban Runtime
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Tray Windows App dikompilasi menggunakan C# dengan opsi Native AOT (Ahead-of-Time). Semua proses rendering berbasis Win32 asli Windows tanpa overhead browser engine seperti Electron.
              </p>

              <div className="mt-6 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Win32 NotifyIcon API:</strong> Berjalan senyap di pojok kanan taskbar tanpa window browser terbuka.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Direct Network Polling:</strong> Membaca bytes in/out langsung lewat Windows Network Information API.</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <span><strong>Global Hotkeys:</strong> Shortcut keyboard tingkat OS yang merespon instan dalam hitungan milidetik.</span>
                </div>
              </div>
            </div>

            {/* Terminal Code Snippet */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-200 shadow-xl overflow-hidden font-mono text-xs">
              <div className="px-4 py-3 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  TrayWindowsApp.csproj (Native AOT)
                </span>
                <span>net8.0-windows</span>
              </div>
              <div className="p-5 space-y-2 text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
                <div className="text-slate-500">&lt;!-- Single File Native Executable --&gt;</div>
                <div className="text-blue-300">&lt;PublishAot&gt;<span className="text-emerald-400">true</span>&lt;/PublishAot&gt;</div>
                <div className="text-blue-300">&lt;PublishSingleFile&gt;<span className="text-emerald-400">true</span>&lt;/PublishSingleFile&gt;</div>
                <div className="pt-2 text-slate-500"># Command Build Release:</div>
                <div className="text-indigo-300 font-semibold">$ dotnet publish -c Release -r win-x64</div>
                <div className="text-slate-400 text-[10px]">Alokasi RAM: ~21.4 MB | CPU Idle: 0.1%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
