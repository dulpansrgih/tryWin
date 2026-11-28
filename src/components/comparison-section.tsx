"use client";

import React from "react";
import { Check, X, Zap, Cpu, HardDrive, Shield } from "lucide-react";

export function ComparisonSection() {
  const rows = [
    {
      metric: "Konsumsi Memori RAM",
      tray: "< 25 MB (Ultra Ringan)",
      electron: "350 MB - 600 MB",
      widgets: "150 MB - 300 MB",
      highlight: true,
    },
    {
      metric: "Penggunaan CPU saat Idle",
      tray: "~ 0.1 %",
      electron: "2.5 % - 5 %",
      widgets: "1.2 % - 2 %",
      highlight: true,
    },
    {
      metric: "Waktu Startup Windows",
      tray: "Instan (< 0.1 detik)",
      electron: "3.5 - 5 detik",
      widgets: "2 - 3 detik",
      highlight: true,
    },
    {
      metric: "Ukuran File Executable",
      tray: "~ 24 MB (Single Binary)",
      electron: "180 MB - 250 MB",
      widgets: "Terikat OS Windows",
      highlight: false,
    },
    {
      metric: "Latensi Respon Shortcut OS",
      tray: "< 5 ms (Win32 Hook)",
      electron: "80 ms - 150 ms",
      widgets: "Tidak konsisten",
      highlight: true,
    },
    {
      metric: "Privasi Data & Penyimpanan",
      tray: "100% Lokal & Offline",
      electron: "Sering butuh cloud sync",
      widgets: "Wajib Akun Microsoft",
      highlight: false,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/60 mb-3">
            <Zap className="w-3.5 h-3.5" />
            Benchmark Performa
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            C# Native AOT vs Aplikasi Tradisional
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Bukti nyata mengapa arsitektur native C# jauh lebih unggul dan efisien daripada aplikasi desktop berbasis Electron.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-slate-950/70">
                  <th className="py-4 px-6 font-bold text-slate-800 dark:text-slate-200">
                    Parameter Kinerja
                  </th>
                  <th className="py-4 px-6 font-bold text-blue-600 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/40">
                    Tray Windows App (C#)
                  </th>
                  <th className="py-4 px-6 font-medium text-slate-500 dark:text-slate-400">
                    Aplikasi Electron
                  </th>
                  <th className="py-4 px-6 font-medium text-slate-500 dark:text-slate-400">
                    Widget Bawaan OS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {rows.map((r, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                    <td className="py-4 px-6 font-medium text-slate-900 dark:text-slate-100">
                      {r.metric}
                    </td>
                    <td className="py-4 px-6 font-bold text-blue-600 dark:text-blue-400 bg-blue-50/30 dark:bg-blue-950/20 font-mono">
                      {r.tray}
                    </td>
                    <td className="py-4 px-6 text-slate-500 dark:text-slate-400 font-mono">
                      {r.electron}
                    </td>
                    <td className="py-4 px-6 text-slate-500 dark:text-slate-400 font-mono">
                      {r.widgets}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
