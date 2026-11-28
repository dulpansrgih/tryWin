"use client";

import React, { useState } from "react";
import {
  Palette,
  Sparkles,
  Zap,
  Monitor,
  Clock,
  Layers,
  ArrowRight,
  CheckCircle2,
  Sliders,
  SunMedium,
  Moon,
  Laptop,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

interface WallpaperTheme {
  id: string;
  name: string;
  genre: string;
  gradient: string;
  accent: string;
  description: string;
  tags: string[];
}

const WALLPAPER_THEMES: WallpaperTheme[] = [
  {
    id: "fluent",
    name: "Windows 11 Fluent Bloom",
    genre: "Modern Minimalist",
    gradient: "from-slate-900 via-indigo-950 to-slate-950",
    accent: "bg-indigo-500",
    description: "Desain abstrak bernuansa mika glassmorphism khas Windows 11 yang elegan dan profesional.",
    tags: ["Glassmorphism", "Dark Indigo", "Focus"],
  },
  {
    id: "nordic",
    name: "Nordic Minimalist Fjords",
    genre: "Calm Nature & Mist",
    gradient: "from-cyan-950 via-slate-900 to-teal-950",
    accent: "bg-teal-500",
    description: "Keheningan panorama kabut pegunungan Nordik Skandinavia untuk meredakan ketegangan mata.",
    tags: ["Clean Fjord", "Serene", "Cold Mist"],
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neo-Tokyo Rain",
    genre: "Retrowave & Neon",
    gradient: "from-purple-950 via-slate-950 to-pink-950",
    accent: "bg-pink-500",
    description: "Pancaran neon magenta dan violet futuristik dengan efek pantulan aspal basah malam hari.",
    tags: ["Synthwave", "Neo-Tokyo", "High Energy"],
  },
  {
    id: "lofi",
    name: "Cozy Lo-Fi Coffee Sunset",
    genre: "Warm & Nostalgic",
    gradient: "from-amber-950 via-slate-900 to-rose-950",
    accent: "bg-amber-500",
    description: "Gradasi warna senja keemasan bernuansa kafe santai yang sempurna untuk marathon coding.",
    tags: ["Sunset Gold", "Warm Study", "Lo-Fi Beats"],
  },
  {
    id: "ghibli",
    name: "Lush Ghibli Summer Forest",
    genre: "Anime Nature & Peace",
    gradient: "from-emerald-950 via-slate-900 to-green-950",
    accent: "bg-emerald-500",
    description: "Palet hijau dedaunan hutan musim panas bergaya anime yang memberikan kesegaran alami.",
    tags: ["Summer Greens", "Anime Vibe", "Eye Relief"],
  },
  {
    id: "deepspace",
    name: "Cosmic Nebula & Starlight",
    genre: "Deep Space & Stars",
    gradient: "from-blue-950 via-violet-950 to-slate-950",
    accent: "bg-blue-500",
    description: "Kedalaman luar angkasa dengan nebula ultraviolet dan taburan bintang untuk layar OLED.",
    tags: ["OLED True Black", "Starlight", "Astronomy"],
  },
];

export function WallpaperSection() {
  const { lang } = useLanguage();
  const [selectedTheme, setSelectedTheme] = useState<WallpaperTheme>(WALLPAPER_THEMES[0]);
  const [timeMode, setTimeMode] = useState<"day" | "sunset" | "night">("night");

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50/60 dark:bg-slate-950/60 border-y border-slate-200/80 dark:border-slate-800/80">
      {/* Dynamic Background Glow from current wallpaper */}
      <div
        className={`absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr ${selectedTheme.gradient} opacity-20 blur-3xl pointer-events-none transition-all duration-700`}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900/60 mb-3 shadow-xs">
            <Palette className="w-3.5 h-3.5" />
            <span>{lang === "id" ? "Fitur Eksklusif Baru" : "Exclusive New Feature"}</span>
            <span className="text-slate-400">•</span>
            <span>Aesthetic Wallpaper Engine</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight">
            {lang === "id"
              ? "Ubah Suasana Desktop Windows Anda Tanpa Mengorbankan Kinerja"
              : "Transform Your Windows Desktop Aesthetic with Zero Performance Cost"}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {lang === "id"
              ? "Lupakan software wallpaper berat yang memakan 500 MB RAM dan menguras baterai laptop. Tray Windows App menggunakan native Win32 System API untuk mengganti wallpaper 4K secara instan dengan 0% beban CPU."
              : "Forget bloated wallpaper tools consuming 500+ MB RAM and draining battery. Tray Windows App utilizes native Win32 APIs for instant 4K transitions with 0% CPU overhead."}
          </p>
        </div>

        {/* Interactive Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Virtual Desktop Screen */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-300/80 dark:border-slate-700/80 bg-slate-900 shadow-2xl overflow-hidden p-2.5 sm:p-3 relative group">
              {/* Virtual Monitor Bezel Top Bar */}
              <div className="flex items-center justify-between px-3 py-2 bg-slate-950/70 rounded-t-2xl border-b border-slate-800 text-[11px] text-slate-400 font-mono">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-slate-300 font-semibold ml-2">
                    4K Ultra-HD Desktop Canvas (3840 × 2160)
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-indigo-400">
                    RAM: 0.0 MB
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-400">
                    CPU: 0.0%
                  </span>
                </div>
              </div>

              {/* Wallpaper Canvas Viewport */}
              <div
                className={`w-full h-80 sm:h-96 rounded-b-2xl bg-gradient-to-br ${selectedTheme.gradient} p-6 flex flex-col justify-between relative overflow-hidden transition-all duration-700`}
              >
                {/* Atmospheric Overlays */}
                <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/60 pointer-events-none" />

                {/* Day / Sunset / Night subtle lighting */}
                {timeMode === "sunset" && (
                  <div className="absolute inset-0 bg-amber-500/10 mix-blend-color-dodge pointer-events-none transition-all duration-500" />
                )}
                {timeMode === "day" && (
                  <div className="absolute inset-0 bg-blue-300/10 mix-blend-screen pointer-events-none transition-all duration-500" />
                )}

                {/* Top Desktop Elements: Clock & Date */}
                <div className="relative z-10 flex items-start justify-between">
                  <div>
                    <div className="text-3xl sm:text-4xl font-extralight text-white/95 tracking-wider font-mono">
                      {timeMode === "night" ? "21:45" : timeMode === "sunset" ? "17:30" : "09:15"}
                    </div>
                    <div className="text-xs text-white/70 mt-0.5 font-medium">
                      {lang === "id" ? "Rabu, 28 Oktober 2026 • Cuaca Cerah" : "Wednesday, Oct 28, 2026 • Clear Sky"}
                    </div>
                  </div>

                  {/* Quick Hotkey Indicator */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-white/90 text-xs shadow-md">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Hotkey: <kbd className="px-1 py-0.5 bg-white/20 rounded font-mono text-[10px]">Win + Shift + W</kbd></span>
                  </div>
                </div>

                {/* Center: Current Wallpaper Info Card Floating in Desktop */}
                <div className="relative z-10 max-w-sm p-4 rounded-2xl bg-black/40 backdrop-blur-md border border-white/15 text-white shadow-xl">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] uppercase tracking-wider font-bold text-indigo-300 font-mono">
                      {selectedTheme.genre}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1">
                    {selectedTheme.name}
                  </h4>
                  <p className="text-xs text-white/80 leading-relaxed">
                    {selectedTheme.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {selectedTheme.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] px-2 py-0.5 rounded-full bg-white/15 text-white/90 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Taskbar Preview */}
                <div className="relative z-10 flex items-center justify-between pt-2 border-t border-white/10 text-white/70 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded bg-blue-500/80 flex items-center justify-center text-[10px] font-bold text-white">
                      ⊞
                    </div>
                    <span className="text-[11px] hidden sm:inline text-white/60">
                      Windows 11 Native Taskbar
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px]">
                    <span className="flex items-center gap-1 text-emerald-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Tray Active
                    </span>
                    <span>100% Bat</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Time Mode Switcher */}
            <div className="mt-4 flex items-center justify-between p-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                {lang === "id" ? "Simulasi Waktu Otomatis:" : "Auto Time-of-Day Simulation:"}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setTimeMode("day")}
                  className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-colors flex items-center gap-1 ${
                    timeMode === "day"
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  <SunMedium className="w-3 h-3" />
                  <span>Pagi / Siang</span>
                </button>
                <button
                  onClick={() => setTimeMode("sunset")}
                  className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-colors flex items-center gap-1 ${
                    timeMode === "sunset"
                      ? "bg-amber-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  <SunMedium className="w-3 h-3 text-amber-300" />
                  <span>Senja</span>
                </button>
                <button
                  onClick={() => setTimeMode("night")}
                  className={`px-2.5 py-1 rounded-xl text-xs font-medium transition-colors flex items-center gap-1 ${
                    timeMode === "night"
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
                  }`}
                >
                  <Moon className="w-3 h-3" />
                  <span>Malam</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Theme Selector Cards & Core Benefits */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 font-mono">
                {lang === "id" ? "Pilih Preset Wallpaper (Klik untuk Mengganti)" : "Select Preset Wallpaper (Click to Swap)"}
              </h3>
              <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                6 Tema Siap Pakai
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {WALLPAPER_THEMES.map((theme) => {
                const isSelected = selectedTheme.id === theme.id;
                return (
                  <button
                    key={theme.id}
                    onClick={() => setSelectedTheme(theme)}
                    className={`p-3.5 rounded-2xl border text-left transition-all duration-200 flex items-start gap-3 group relative overflow-hidden ${
                      isSelected
                        ? "border-blue-500 bg-blue-50/90 dark:bg-blue-950/50 shadow-md ring-2 ring-blue-500/20"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl shrink-0 bg-gradient-to-br ${theme.gradient} border border-white/20 shadow-xs flex items-center justify-center text-white`}
                    >
                      <Palette className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                          {theme.name}
                        </span>
                        {isSelected && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0 ml-1" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {theme.genre}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Highlights of Wallpaper Engine */}
            <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm space-y-3.5 mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
                {lang === "id" ? "Keunggulan Teknis Wallpaper Engine Native:" : "Technical Highlights of Native Engine:"}
              </h4>

              <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-start gap-2.5">
                  <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>0% Beban Baterai & RAM:</strong> Menggunakan Win32 API resmi untuk update background langsung di explorer shell Windows tanpa proses renderer yang aktif terus-menerus.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Layers className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Multi-Monitor & Ultrawide:</strong> Dukungan otomatis untuk monitor ganda dengan resolusi berbeda hingga 8K tanpa distorsi aspek rasio.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>
                    <strong>Sinkronisasi Jam & Suasana:</strong> Otomatis menyesuaikan kecerahan dan saturasi visual mengikuti waktu pagi, siang, dan malam hari.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
