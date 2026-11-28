"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  Wifi,
  BookOpen,
  CheckSquare,
  StickyNote,
  Cpu,
  Layers,
  Sparkles,
  ArrowDownRight,
  ArrowUpRight,
  Plus,
  Trash2,
  Clock,
  Pin,
  Volume2,
  ChevronUp,
  Sliders,
  Check,
  RefreshCw,
  ExternalLink,
  Shield,
  Cloud,
  Maximize2,
  Minus,
  X,
  Image as ImageIcon,
  Palette,
  Eye,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

type ActiveTab = "network" | "journal" | "tasks" | "sticky" | "wallpaper";

interface WallpaperPreset {
  id: string;
  name: string;
  genre: string;
  bgGradient: string;
  previewColor: string;
  mood: string;
}

const WALLPAPERS: WallpaperPreset[] = [
  {
    id: "fluent",
    name: "Windows 11 Fluent Bloom",
    genre: "Modern Minimalist",
    bgGradient: "from-slate-900 via-indigo-950 to-slate-950",
    previewColor: "bg-indigo-600",
    mood: "Elegan, fokus, dan selaras dengan tema sistem Windows.",
  },
  {
    id: "nordic",
    name: "Nordic Minimalist Fjords",
    genre: "Calm Nature & Fog",
    bgGradient: "from-cyan-950 via-slate-900 to-teal-950",
    previewColor: "bg-teal-600",
    mood: "Nuansa hening pegunungan Nordik berbalut kabut tipis.",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk Neo-Tokyo Rain",
    genre: "Retrowave & Neon",
    bgGradient: "from-purple-950 via-slate-950 to-pink-950",
    previewColor: "bg-pink-600",
    mood: "Cahaya neon ungu dan magenta dengan refleksi aspal basah.",
  },
  {
    id: "lofi",
    name: "Cozy Lo-Fi Coffee Sunset",
    genre: "Warm & Nostalgic",
    bgGradient: "from-amber-950 via-slate-900 to-rose-950",
    previewColor: "bg-amber-600",
    mood: "Gradasi senja hangat yang menenangkan untuk sesi coding panjang.",
  },
  {
    id: "ghibli",
    name: "Lush Ghibli Summer Forest",
    genre: "Anime Nature & Peace",
    bgGradient: "from-emerald-950 via-slate-900 to-green-950",
    previewColor: "bg-emerald-600",
    mood: "Hijau dedaunan alami yang menyegarkan pandangan mata lelah.",
  },
];

export function TrayDemo() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ActiveTab>("network");
  const [trayMenuOpen, setTrayMenuOpen] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncedNotice, setSyncedNotice] = useState(false);

  // Selected aesthetic wallpaper
  const [selectedWallpaper, setSelectedWallpaper] = useState<WallpaperPreset>(WALLPAPERS[0]);
  const [wallpaperNotice, setWallpaperNotice] = useState(false);

  // Dynamic simulated network speed & history for SVG chart
  const [downloadSpeed, setDownloadSpeed] = useState(4.8);
  const [uploadSpeed, setUploadSpeed] = useState(1.2);
  const [ping, setPing] = useState(13);
  const [speedHistory, setSpeedHistory] = useState<number[]>([2.1, 3.4, 4.2, 3.8, 5.1, 4.8, 3.9, 4.5, 5.4, 4.8]);

  // Journal state
  const [journalNote, setJournalNote] = useState("");
  const [journals, setJournals] = useState<Array<{ id: number; text: string; time: string; tag: string }>>([
    {
      id: 1,
      text: "Optimasi Win32 Hook C# untuk polling adapter jaringan tanpa latency.",
      time: "10:32 WIB",
      tag: "C# Dev",
    },
    {
      id: 2,
      text: "Testing sinkronisasi API token dengan cloud gateway.",
      time: "09:45 WIB",
      tag: "Sync API",
    },
    {
      id: 3,
      text: "Release v1.2.0 build x64 siap dipublish ke GitHub Release.",
      time: "08:15 WIB",
      tag: "Release",
    },
  ]);

  // Tasks state
  const [tasks, setTasks] = useState([
    { id: 1, title: "Cek kestabilan latency jaringan di background", completed: true },
    { id: 2, title: "Verifikasi API key dari cloud dashboard", completed: true },
    { id: 3, title: "Publish build C# release ke GitHub Releases", completed: true },
    { id: 4, title: "Review catatan jurnal harian dan sticky note desktop", completed: false },
    { id: 5, title: "Konfigurasi auto-start via Windows Registry Run", completed: false },
  ]);
  const [newTaskInput, setNewTaskInput] = useState("");

  // Sticky Note state
  const [stickyColor, setStickyColor] = useState<"amber" | "blue" | "emerald" | "pink">("amber");
  const [stickyText, setStickyText] = useState(
    "📌 Shortcut Cepat Windows:\n• Win + Shift + N: Monitor Jaringan\n• Win + Shift + J: Tulis Jurnal\n• Win + Shift + S: Sticky Baru\n• Win + Shift + W: Ganti Wallpaper"
  );
  const [isPinned, setIsPinned] = useState(true);

  // Background fluctuation
  useEffect(() => {
    const interval = setInterval(() => {
      const nextDl = Number((3.5 + Math.random() * 2.8).toFixed(1));
      const nextUl = Number((0.8 + Math.random() * 1.1).toFixed(1));
      const nextPing = Math.floor(11 + Math.random() * 6);

      setDownloadSpeed(nextDl);
      setUploadSpeed(nextUl);
      setPing(nextPing);
      setSpeedHistory((prev) => [...prev.slice(1), nextDl]);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  const handleSyncToDashboard = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncedNotice(true);
      setTimeout(() => setSyncedNotice(false), 3000);
    }, 1000);
  };

  const handleApplyWallpaper = (wp: WallpaperPreset) => {
    setSelectedWallpaper(wp);
    setWallpaperNotice(true);
    setTimeout(() => setWallpaperNotice(false), 2500);
  };

  const handleAddJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!journalNote.trim()) return;
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")} WIB`;
    setJournals([
      {
        id: Date.now(),
        text: journalNote.trim(),
        time: timeStr,
        tag: "Desktop Log",
      },
      ...journals,
    ]);
    setJournalNote("");
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    setTasks([...tasks, { id: Date.now(), title: newTaskInput.trim(), completed: false }]);
    setNewTaskInput("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const completedTasksCount = tasks.filter((t) => t.completed).length;

  return (
    <div
      className={`w-full max-w-5xl mx-auto rounded-3xl border border-slate-300/80 dark:border-slate-800 p-2 sm:p-3.5 shadow-2xl backdrop-blur-md transition-all duration-700 bg-gradient-to-br ${selectedWallpaper.bgGradient}`}
    >
      <div className="rounded-2xl border border-white/20 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl shadow-2xl overflow-hidden transition-all">
        {/* Realistic Windows 11 Title Bar */}
        <div className="px-4 py-2.5 bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between select-none">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600 hover:bg-amber-400 transition-colors cursor-pointer flex items-center justify-center group">
                <Minus className="w-2 h-2 text-transparent group-hover:text-slate-800" />
              </div>
              <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600 hover:bg-emerald-400 transition-colors cursor-pointer flex items-center justify-center group">
                <Maximize2 className="w-1.5 h-1.5 text-transparent group-hover:text-slate-800" />
              </div>
              <div className="w-3 h-3 rounded-full bg-slate-300 dark:bg-slate-600 hover:bg-rose-500 transition-colors cursor-pointer flex items-center justify-center group">
                <X className="w-2 h-2 text-transparent group-hover:text-white" />
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Tray Windows App</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-mono">
                C# Native AOT
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <button
              onClick={handleSyncToDashboard}
              disabled={isSyncing}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-blue-600 transition-colors"
              title="Sinkronkan data dengan cloud"
            >
              <RefreshCw className={`w-3 h-3 ${isSyncing ? "animate-spin text-blue-500" : ""}`} />
              <span>{isSyncing ? "Syncing..." : "Cloud Sync"}</span>
            </button>

            <span className="px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[10px]">
              RAM: 21.4 MB
            </span>
            <span className="px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-[10px]">
              CPU: 0.1%
            </span>
          </div>
        </div>

        {/* Sync or Wallpaper Notification Toast */}
        {syncedNotice && (
          <div className="px-4 py-2 bg-emerald-500 text-white text-xs font-semibold flex items-center justify-between animate-in slide-in-from-top duration-200">
            <span className="flex items-center gap-2">
              <Check className="w-4 h-4 stroke-[3]" />
              Data Jurnal & Task berhasil disinkronkan ke cloud backup!
            </span>
          </div>
        )}

        {wallpaperNotice && (
          <div className="px-4 py-2 bg-indigo-600 text-white text-xs font-semibold flex items-center justify-between animate-in slide-in-from-top duration-200">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Wallpaper Desktop Berhasil Diganti: <strong>{selectedWallpaper.name}</strong> (Shortcut: Win + Shift + W)
            </span>
          </div>
        )}

        {/* Tab Controls (Including Aesthetic Wallpaper Tab!) */}
        <div className="flex flex-wrap border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 px-3 pt-2 gap-1.5 select-none overflow-x-auto">
          <button
            onClick={() => setActiveTab("network")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all border-b-2 shrink-0 ${
              activeTab === "network"
                ? "border-blue-600 text-blue-600 dark:text-blue-400 bg-white dark:bg-slate-900 shadow-xs"
                : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Activity className="w-4 h-4 text-blue-500" />
            <span>{t("demo.tab_network")}</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 font-mono">
              {downloadSpeed} MB/s
            </span>
          </button>

          <button
            onClick={() => setActiveTab("journal")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all border-b-2 shrink-0 ${
              activeTab === "journal"
                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400 bg-white dark:bg-slate-900 shadow-xs"
                : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <span>{t("demo.tab_journal")}</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400">
              {journals.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("tasks")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all border-b-2 shrink-0 ${
              activeTab === "tasks"
                ? "border-emerald-600 text-emerald-600 dark:text-emerald-400 bg-white dark:bg-slate-900 shadow-xs"
                : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <CheckSquare className="w-4 h-4 text-emerald-500" />
            <span>{t("demo.tab_tasks")}</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-emerald-100 dark:bg-emerald-950/70 text-emerald-600 dark:text-emerald-400">
              {completedTasksCount}/{tasks.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab("sticky")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all border-b-2 shrink-0 ${
              activeTab === "sticky"
                ? "border-amber-500 text-amber-600 dark:text-amber-400 bg-white dark:bg-slate-900 shadow-xs"
                : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <StickyNote className="w-4 h-4 text-amber-500" />
            <span>{t("demo.tab_sticky")}</span>
          </button>

          <button
            onClick={() => setActiveTab("wallpaper")}
            className={`flex items-center gap-2 px-3.5 py-2.5 rounded-t-xl text-xs sm:text-sm font-semibold transition-all border-b-2 shrink-0 ${
              activeTab === "wallpaper"
                ? "border-purple-600 text-purple-600 dark:text-purple-400 bg-white dark:bg-slate-900 shadow-xs"
                : "border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Palette className="w-4 h-4 text-purple-500" />
            <span>Wallpaper Estetik</span>
            <span className="px-1.5 py-0.2 rounded text-[10px] bg-purple-100 dark:bg-purple-950/70 text-purple-600 dark:text-purple-400 font-semibold">
              Fitur Baru
            </span>
          </button>
        </div>

        {/* Main Stage Area */}
        <div className="p-6 sm:p-8 min-h-[380px] bg-gradient-to-b from-white/60 to-slate-50/60 dark:from-slate-900/60 dark:to-slate-950/60">
          {/* TAB 1: Network Monitor */}
          {activeTab === "network" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span>{t("demo.download_speed")}</span>
                    <ArrowDownRight className="w-4 h-4 text-emerald-500" />
                  </div>
                  <div className="text-3xl font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                    {downloadSpeed} <span className="text-xs font-normal text-slate-500">MB/s</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((downloadSpeed / 8) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span>{t("demo.upload_speed")}</span>
                    <ArrowUpRight className="w-4 h-4 text-blue-500" />
                  </div>
                  <div className="text-3xl font-extrabold font-mono text-blue-600 dark:text-blue-400">
                    {uploadSpeed} <span className="text-xs font-normal text-slate-500">MB/s</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((uploadSpeed / 4) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs">
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span>{t("demo.latency")}</span>
                    <Wifi className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="text-3xl font-extrabold font-mono text-indigo-600 dark:text-indigo-400">
                    {ping} <span className="text-xs font-normal text-slate-500">ms</span>
                  </div>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 font-medium flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                    <span>0% Packet Loss • Wi-Fi 6 (Intel AX201)</span>
                  </div>
                </div>
              </div>

              {/* Live Animated Throughput Chart */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 shadow-xs">
                <div className="flex items-center justify-between mb-3 text-xs">
                  <span className="font-semibold text-slate-800 dark:text-slate-200">
                    Riwayat Kecepatan Jaringan Realtime (Detik Terakhir)
                  </span>
                  <span className="font-mono text-slate-400 text-[11px]">
                    Throughput: {downloadSpeed} MB/s
                  </span>
                </div>

                <div className="h-20 w-full flex items-end gap-1.5 pt-2">
                  {speedHistory.map((val, idx) => {
                    const heightPercent = Math.min((val / 7) * 100, 100);
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 h-full justify-end group">
                        <div
                          className="w-full rounded-t-md bg-gradient-to-t from-blue-600 to-indigo-500 transition-all duration-500 group-hover:from-emerald-500 group-hover:to-teal-400"
                          style={{ height: `${heightPercent}%` }}
                        />
                        <span className="text-[9px] font-mono text-slate-400 group-hover:text-blue-500">
                          {val}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Adapter & Gateway info */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Adapter Aktif:</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    Wi-Fi 6 AX201 160MHz (192.168.1.104)
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Gateway & DNS:</div>
                  <div className="font-mono text-slate-800 dark:text-slate-200">
                    192.168.1.1 (Cloudflare 1.1.1.1)
                  </div>
                </div>
                <div>
                  <div className="text-slate-500 dark:text-slate-400">Total Sesi:</div>
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    4.21 GB Unduh • 1.05 GB Unggah
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-medium">
                  ✓ Win32 Hook Stabil
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Journal */}
          {activeTab === "journal" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <form onSubmit={handleAddJournal} className="flex gap-2">
                <input
                  type="text"
                  placeholder={t("demo.journal_placeholder")}
                  value={journalNote}
                  onChange={(e) => setJournalNote(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t("demo.journal_btn")}</span>
                </button>
              </form>

              <div className="space-y-2.5 max-h-[240px] overflow-y-auto pr-1">
                {journals.map((j) => (
                  <div
                    key={j.id}
                    className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-start justify-between gap-3 shadow-xs hover:border-indigo-300 dark:hover:border-indigo-800 transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                        {j.text}
                      </p>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400">
                        <Clock className="w-3 h-3" />
                        <span>{j.time}</span>
                        <span>•</span>
                        <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold text-[10px]">
                          {j.tag}
                        </span>
                      </div>
                    </div>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md font-mono shrink-0">
                      AES Encrypted
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Tasks */}
          {activeTab === "tasks" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  type="text"
                  placeholder={t("demo.task_placeholder")}
                  value={newTaskInput}
                  onChange={(e) => setNewTaskInput(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>{t("demo.task_btn")}</span>
                </button>
              </form>

              <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
                {tasks.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => toggleTask(t.id)}
                    className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                      t.completed
                        ? "border-emerald-200/60 dark:border-emerald-950/60 bg-emerald-50/40 dark:bg-emerald-950/20 text-slate-500 dark:text-slate-400"
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 shadow-xs"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-colors ${
                          t.completed
                            ? "bg-emerald-500 border-emerald-600 text-white"
                            : "border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800"
                        }`}
                      >
                        {t.completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                      <span className={`text-xs sm:text-sm ${t.completed ? "line-through opacity-70" : "font-medium"}`}>
                        {t.title}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteTask(t.id);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                      title="Hapus tugas"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Sticky Notes */}
          {activeTab === "sticky" && (
            <div className="animate-in fade-in duration-200 flex flex-col sm:flex-row gap-6 items-start">
              <div
                className={`w-full sm:w-80 rounded-2xl p-5 shadow-2xl border transition-colors duration-200 ${
                  stickyColor === "amber"
                    ? "bg-amber-100/95 dark:bg-amber-950/70 border-amber-300 dark:border-amber-800 text-amber-950 dark:text-amber-100"
                    : stickyColor === "blue"
                    ? "bg-sky-100/95 dark:bg-sky-950/70 border-sky-300 dark:border-sky-800 text-sky-950 dark:text-sky-100"
                    : stickyColor === "emerald"
                    ? "bg-emerald-100/95 dark:bg-emerald-950/70 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100"
                    : "bg-rose-100/95 dark:bg-rose-950/70 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100"
                }`}
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-black/10 dark:border-white/10 text-xs font-semibold">
                  <span className="flex items-center gap-1.5">
                    <StickyNote className="w-4 h-4" />
                    {t("demo.sticky_title")}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsPinned(!isPinned)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isPinned ? "bg-black/15 dark:bg-white/15" : "opacity-60"
                    }`}
                    title={isPinned ? "Always on Top Aktif" : "Klik untuk pin"}
                  >
                    <Pin className="w-3.5 h-3.5" />
                  </button>
                </div>

                <textarea
                  value={stickyText}
                  onChange={(e) => setStickyText(e.target.value)}
                  rows={6}
                  className="w-full bg-transparent resize-none text-xs font-mono leading-relaxed focus:outline-none"
                  placeholder="Ketik catatan sticky di sini..."
                />

                <div className="pt-2 text-[10px] opacity-70 flex items-center justify-between">
                  <span>Auto-saved ke disk lokal</span>
                  <span>{isPinned ? "📌 Always On Top" : "Standard"}</span>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div>
                  <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 uppercase tracking-wider mb-1">
                    Kustomisasi Sticky Notes
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    Setiap sticky note berjalan sebagai floating window transparan yang menempel di desktop Windows Anda tanpa mengganggu aplikasi yang sedang aktif.
                  </p>
                </div>

                <div>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300 block mb-2">
                    {t("demo.sticky_hint")}
                  </span>
                  <div className="flex gap-2.5">
                    {(["amber", "blue", "emerald", "pink"] as const).map((color) => (
                      <button
                        key={color}
                        onClick={() => setStickyColor(color)}
                        className={`w-8 h-8 rounded-full border-2 transition-transform ${
                          stickyColor === color ? "scale-110 ring-2 ring-blue-500" : "opacity-80 hover:opacity-100"
                        } ${
                          color === "amber"
                            ? "bg-amber-400 border-amber-500"
                            : color === "blue"
                            ? "bg-sky-400 border-sky-500"
                            : color === "emerald"
                            ? "bg-emerald-400 border-emerald-500"
                            : "bg-rose-400 border-rose-500"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-600 dark:text-slate-300 space-y-1">
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    Fitur Pro (Tersedia dengan License Key):
                  </div>
                  <div>• Jumlah sticky notes tak terbatas di beberapa monitor</div>
                  <div>• Sinkronisasi otomatis ke akun cloud</div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: AESTHETIC WALLPAPER ENGINE (NEW!) */}
          {activeTab === "wallpaper" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                    <Palette className="w-4 h-4 text-purple-500" />
                    <span>Dynamic Aesthetic Wallpaper Engine</span>
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    Ubah estetika latar belakang desktop Windows Anda langsung dari system tray tanpa aplikasi wallpaper yang boros RAM.
                  </p>
                </div>

                <div className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-xs font-semibold shrink-0">
                  Shortcut: <code>Win + Shift + W</code>
                </div>
              </div>

              {/* Wallpaper Grid Selector */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {WALLPAPERS.map((wp) => {
                  const isSelected = selectedWallpaper.id === wp.id;
                  return (
                    <div
                      key={wp.id}
                      onClick={() => handleApplyWallpaper(wp)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between group ${
                        isSelected
                          ? "border-purple-600 dark:border-purple-500 bg-purple-50/50 dark:bg-purple-950/40 shadow-lg ring-2 ring-purple-500/20"
                          : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-purple-300 dark:hover:border-purple-800 shadow-xs"
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Visual Gradient Swatch */}
                        <div
                          className={`h-20 w-full rounded-xl bg-gradient-to-br ${wp.bgGradient} flex items-center justify-center p-3 relative shadow-inner overflow-hidden`}
                        >
                          <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />
                          <div className="relative z-10 flex items-center gap-2 text-white text-xs font-semibold">
                            <span className={`w-2.5 h-2.5 rounded-full ${wp.previewColor}`} />
                            <span>{wp.name}</span>
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900 dark:text-slate-100">
                              {wp.name}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-mono text-slate-600 dark:text-slate-400">
                              {wp.genre}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                            {wp.mood}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                        <span className="text-[11px] text-slate-400">Resolusi 4K Ultra-HD</span>
                        <span
                          className={`inline-flex items-center gap-1 ${
                            isSelected
                              ? "text-purple-600 dark:text-purple-400"
                              : "text-slate-400 group-hover:text-purple-500"
                          }`}
                        >
                          {isSelected ? (
                            <>
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>Sedang Digunakan</span>
                            </>
                          ) : (
                            <>
                              <Eye className="w-3.5 h-3.5" />
                              <span>Terapkan</span>
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Wallpaper Features Highlights */}
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/60 flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="space-y-0.5">
                  <div className="font-semibold text-slate-800 dark:text-slate-200">
                    Otomatisasi Wallpaper Harian (Daily Auto-Rotate)
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Ganti wallpaper otomatis setiap pagi atau sinkronkan dengan mode gelap/terang Windows.
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-medium">
                  ⚡ 0% Tambahan RAM (Native Win32 Wallpaper API)
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Realistic Windows 11 Bottom Taskbar */}
        <div className="relative border-t border-slate-200 dark:border-slate-800 bg-slate-200/90 dark:bg-slate-950/90 backdrop-blur-2xl px-4 py-2 flex items-center justify-between select-none">
          {/* Start Menu / Taskbar Icons */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 hover:bg-blue-700 flex items-center justify-center cursor-pointer shadow-xs transition-transform active:scale-95">
              <div className="grid grid-cols-2 gap-0.5">
                <div className="w-1.5 h-1.5 bg-white rounded-xs" />
                <div className="w-1.5 h-1.5 bg-white rounded-xs" />
                <div className="w-1.5 h-1.5 bg-white rounded-xs" />
                <div className="w-1.5 h-1.5 bg-white rounded-xs" />
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-1 px-3 py-1 rounded-lg bg-white/70 dark:bg-slate-800/70 border border-slate-300/80 dark:border-slate-700 text-xs text-slate-500">
              <span>Search apps, notes, tasks...</span>
            </div>

            <div className="w-7 h-7 rounded-lg hover:bg-white/50 dark:hover:bg-slate-800/50 flex items-center justify-center cursor-pointer text-slate-600 dark:text-slate-300">
              <Layers className="w-4 h-4" />
            </div>
          </div>

          {/* Right Corner: Windows 11 System Tray with Clickable Tray Menu */}
          <div className="flex items-center gap-2 relative">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md hover:bg-white/40 dark:hover:bg-slate-800/40 text-slate-600 dark:text-slate-300 cursor-pointer text-xs">
              <ChevronUp className="w-3.5 h-3.5" />
            </div>

            {/* Tray Windows App Icon */}
            <div className="relative">
              <button
                onClick={() => setTrayMenuOpen(!trayMenuOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs transition-colors shadow-sm ring-2 ring-blue-400/30"
                title="Tray Windows App - Klik untuk membuka menu tray"
              >
                <Activity className="w-3.5 h-3.5" />
                <span className="font-bold text-[11px]">{downloadSpeed}M</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              </button>

              {/* Windows 11 Quick Flyout Menu */}
              {trayMenuOpen && (
                <div className="absolute right-0 bottom-full mb-3 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-2.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800">
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100 flex items-center justify-between">
                      <span>Tray Windows App</span>
                      <span className="text-[10px] text-emerald-500 font-normal">Active (C# .NET)</span>
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      ↓ {downloadSpeed} MB/s • ↑ {uploadSpeed} MB/s • {ping}ms
                    </div>
                  </div>

                  <div className="py-1.5 space-y-0.5 text-xs">
                    <button
                      onClick={() => {
                        setActiveTab("network");
                        setTrayMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-2.5"
                    >
                      <Activity className="w-4 h-4 text-blue-500" />
                      <span>Buka Statistik Jaringan</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("journal");
                        setTrayMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-2.5"
                    >
                      <BookOpen className="w-4 h-4 text-indigo-500" />
                      <span>Tulis Jurnal Cepat</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("tasks");
                        setTrayMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-2.5"
                    >
                      <CheckSquare className="w-4 h-4 text-emerald-500" />
                      <span>Lihat Daftar Tugas ({completedTasksCount}/{tasks.length})</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("sticky");
                        setTrayMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center gap-2.5"
                    >
                      <StickyNote className="w-4 h-4 text-amber-500" />
                      <span>Buat Sticky Note Baru</span>
                    </button>

                    <button
                      onClick={() => {
                        setActiveTab("wallpaper");
                        setTrayMenuOpen(false);
                      }}
                      className="w-full px-3 py-2 text-left rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-purple-700 dark:text-purple-300 flex items-center gap-2.5 font-semibold"
                    >
                      <Palette className="w-4 h-4 text-purple-500" />
                      <span>Ganti Wallpaper Estetik</span>
                    </button>

                    <a
                      href={process.env.NEXT_PUBLIC_DASHBOARD_URL || "https://dulpansr.co/dashboard"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full px-3 py-2 text-left rounded-xl bg-blue-50/70 dark:bg-blue-950/50 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-between"
                    >
                      <span className="flex items-center gap-2.5">
                        <Cloud className="w-4 h-4 text-blue-500" />
                        <span>Sinkronisasi Cloud</span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                    </a>
                  </div>

                  <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 px-3 flex items-center justify-between">
                    <span>Global Hotkey: <code>Win+Shift+N</code></span>
                    <span>v1.2.0</span>
                  </div>
                </div>
              )}
            </div>

            {/* Standard Tray Items */}
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-xs px-2 py-1 rounded-lg hover:bg-white/40 dark:hover:bg-slate-800/40">
              <Wifi className="w-3.5 h-3.5" />
              <Volume2 className="w-3.5 h-3.5" />
            </div>

            <div className="text-right text-[11px] leading-tight text-slate-700 dark:text-slate-300 px-1">
              <div>12:45</div>
              <div className="text-[10px] text-slate-500">28/11/2026</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
