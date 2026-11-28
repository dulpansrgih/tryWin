"use client";

import React, { useState } from "react";
import { BookOpen, Terminal, Keyboard, Shield, HardDrive, Check, Copy, ExternalLink } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function DocsSection() {
  const { t } = useLanguage();
  const [activeDocTab, setActiveDocTab] = useState<"quickstart" | "hotkeys" | "build" | "storage">("quickstart");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(text);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="docs" className="py-24 relative overflow-hidden border-t border-slate-200 dark:border-slate-800 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/60 mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            {t("docs.badge")}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {t("docs.title")}
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {t("docs.subtitle")}
          </p>
        </div>

        {/* Documentation Tab Bar */}
        <div className="max-w-4xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
          <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 p-2 gap-1.5 overflow-x-auto text-xs font-semibold select-none">
            <button
              onClick={() => setActiveDocTab("quickstart")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeDocTab === "quickstart"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Instalasi & Quickstart</span>
            </button>

            <button
              onClick={() => setActiveDocTab("hotkeys")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeDocTab === "hotkeys"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Keyboard className="w-3.5 h-3.5" />
              <span>Daftar Shortcut Windows</span>
            </button>

            <button
              onClick={() => setActiveDocTab("build")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeDocTab === "build"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Build Mandiri (C#)</span>
            </button>

            <button
              onClick={() => setActiveDocTab("storage")}
              className={`px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
                activeDocTab === "storage"
                  ? "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>Penyimpanan & Privasi</span>
            </button>
          </div>

          {/* Doc Content Panels */}
          <div className="p-6 sm:p-8">
            {/* Quickstart Tab */}
            {activeDocTab === "quickstart" && (
              <div className="space-y-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
                    Langkah Memulai Tray Windows App
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400">
                    Aplikasi ini dirancang *standalone* (portabel) atau melalui installer otomatis tanpa dependensi eksternal.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                      1
                    </div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">Download Executable</div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Unduh file <code>TrayWindowsApp-Setup-x64.exe</code> dari tombol unduh resmi rilis GitHub.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                      2
                    </div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">Eksekusi di Background</div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Jalankan aplikasi. Ikon indikator jaringan otomatis muncul di system tray taskbar Windows (kanan bawah).
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-2">
                    <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">
                      3
                    </div>
                    <div className="font-bold text-slate-900 dark:text-slate-100">Gunakan Shortcut</div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Gunakan hotkey global seperti <code>Win + Shift + J</code> untuk membuka jurnal cepat kapan saja.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Hotkeys Tab */}
            {activeDocTab === "hotkeys" && (
              <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">
                  Daftar Shortcut Global Windows
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  Hotkey berikut didaftarkan langsung ke level OS melalui Win32 <code>RegisterHotKey</code>:
                </p>

                <div className="divide-y divide-slate-100 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
                  <div className="p-3.5 flex items-center justify-between bg-white dark:bg-slate-900">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Buka Flyout Monitor Jaringan
                    </span>
                    <kbd className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs font-bold text-slate-700 dark:text-slate-300 shadow-xs">
                      Win + Shift + N
                    </kbd>
                  </div>

                  <div className="p-3.5 flex items-center justify-between bg-white dark:bg-slate-900">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Tulis Catatan Jurnal Cepat
                    </span>
                    <kbd className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs font-bold text-slate-700 dark:text-slate-300 shadow-xs">
                      Win + Shift + J
                    </kbd>
                  </div>

                  <div className="p-3.5 flex items-center justify-between bg-white dark:bg-slate-900">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Buat Sticky Note Desktop Baru
                    </span>
                    <kbd className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs font-bold text-slate-700 dark:text-slate-300 shadow-xs">
                      Win + Shift + S
                    </kbd>
                  </div>

                  <div className="p-3.5 flex items-center justify-between bg-white dark:bg-slate-900">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      Buka Checklist Tugas Harian
                    </span>
                    <kbd className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono text-xs font-bold text-slate-700 dark:text-slate-300 shadow-xs">
                      Win + Shift + T
                    </kbd>
                  </div>
                </div>
              </div>
            )}

            {/* Build Tab */}
            {activeDocTab === "build" && (
              <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                  Kompilasi Mandiri dari Source Code
                </h4>
                <p className="text-slate-600 dark:text-slate-400 mb-3">
                  Prasyarat: .NET SDK 8.0 atau lebih tinggi dan Windows 10/11 64-bit.
                </p>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-4 rounded-2xl bg-slate-950 text-slate-200 relative group border border-slate-800">
                    <div className="text-slate-500 mb-1"># 1. Clone repository project</div>
                    <div className="text-emerald-400">git clone https://github.com/developer/tray-windows-app.git</div>
                    <div className="text-emerald-400">cd tray-windows-app</div>
                  </div>

                  <div className="p-4 rounded-2xl bg-slate-950 text-slate-200 relative group border border-slate-800">
                    <div className="text-slate-500 mb-1"># 2. Build Single File Executable dengan Native AOT</div>
                    <div className="text-emerald-400">
                      dotnet publish -c Release -r win-x64 --self-contained -p:PublishSingleFile=true
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Storage Tab */}
            {activeDocTab === "storage" && (
              <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1">
                  Penyimpanan Lokal & Kebijakan Privasi
                </h4>
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  Aplikasi ini mengusung prinsip <strong>Local-First</strong>. Catatan jurnal, task, dan sticky notes Anda disimpan di direktori lokal komputer pengguna:
                </p>

                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 font-mono text-xs text-slate-800 dark:text-slate-200">
                  %LOCALAPPDATA%\TrayWindowsApp\storage.db
                </div>

                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-400 pt-2">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Tidak ada pelacakan data pribadi atau telemetry tersembunyi.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-500" />
                    <span>Enkripsi file lokal menggunakan standar Windows DPAPI / AES.</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
