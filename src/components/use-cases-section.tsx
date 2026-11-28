"use client";

import React from "react";
import { Terminal, Gamepad2, Feather, BatteryCharging, Sparkles } from "lucide-react";

export function UseCasesSection() {
  const personas = [
    {
      icon: Terminal,
      color: "text-blue-500 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900/60",
      role: "Software Engineers & DevOps",
      scenario:
        "Memantau transfer data saat pull image Docker / cloning repository, serta mencatat log perbaikan bug langsung ke jurnal tanpa perlu berpindah dari VS Code atau IDE.",
    },
    {
      icon: Gamepad2,
      color: "text-rose-500 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-900/60",
      role: "Gamer & Streamer",
      scenario:
        "Mengetahui lonjakan ping dan packet loss jaringan secara real-time lewat tray bar tanpa harus membuka task manager yang memakan resource rendering GPU.",
    },
    {
      icon: Feather,
      color: "text-amber-500 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900/60",
      role: "Content Creator & Writer",
      scenario:
        "Menempelkan sticky note transparan di atas jendela browser untuk mencatat outline naskah dan mengaktifkan focus timer Pomodoro agar tidak terdistraksi.",
    },
    {
      icon: BatteryCharging,
      color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900/60",
      role: "Pengguna Laptop & Minimalis",
      scenario:
        "Menghemat daya baterai laptop secara signifikan. Berjalan di latar belakang dengan alokasi RAM hanya 21 MB dan penggunaan CPU idle 0.1%.",
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900/60 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Penggunaan Nyata
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Dirancang untuk Pengguna yang Mengutamakan Efisiensi
          </h2>
          <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Lihat bagaimana Tray Windows App membantu berbagai alur kerja profesional setiap hari.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {personas.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border mb-4 ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
                    {item.role}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.scenario}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
