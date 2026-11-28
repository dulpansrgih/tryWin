"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function FaqSection() {
  const { t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: "Apakah pengguna harus menginstal .NET Runtime terlebih dahulu?",
      a: "Tidak perlu. Hasil build C# dikompilasi secara self-contained (Single-File Executable) atau Native AOT, sehingga semua dependensi .NET sudah dikemas di dalam file TrayWindowsApp.exe.",
    },
    {
      q: "Bagaimana cara kerja aktivasi License Key?",
      a: "License Key dapat diperoleh melalui portal akun resmi. Cukup masukkan serial key yang valid pada aplikasi desktop untuk membuka seluruh fitur Pro seumur hidup tanpa biaya langganan bulanan.",
    },
    {
      q: "Bagaimana cara kerja tombol Download yang terhubung ke GitHub Release?",
      a: "Tombol download di landing page ini menggunakan GitHub REST API. Saat Anda mem-publish rilis baru di GitHub Releases, landing page ini secara otomatis mendeteksi versi terbaru, ukuran file, tanggal rilis, dan menyajikan file installer .exe atau .zip yang paling mutakhir.",
    },
    {
      q: "Apa perbedaan antara Paket Free dan License Key (Pro)?",
      a: "Paket Free (Community) mencakup monitor jaringan tray, sticky notes lokal (hingga 3 catatan), dan to-do list harian. Sedangkan Paket Pro (License Key) memberikan sticky notes tak terbatas, diagnostik latensi ping mendalam, serta pencadangan cloud yang aman.",
    },
    {
      q: "Berapa kapasitas RAM dan CPU yang digunakan oleh aplikasi di background?",
      a: "Aplikasi ini dirancang ultra-ringan dengan C#. Penggunaan RAM startup hanya berkisar 20 - 25 MB dan pemakaian CPU idle sekitar 0.1%. Sangat efisien dibandingkan aplikasi desktop berbasis Electron.",
    },
    {
      q: "Apakah aplikasi mendukung Windows 10 dan Windows 11?",
      a: "Ya! Aplikasi ini sepenuhnya mendukung Windows 10 (versi 1809 atau lebih baru) dan seluruh varian Windows 11 dengan arsitektur 64-bit (x64).",
    },
  ];

  return (
    <section id="faq" className="py-24 border-t border-slate-200 dark:border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            {t("faq.badge")}
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {t("faq.title")}
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            {t("faq.subtitle")}
          </p>
        </div>

        <div className="space-y-3.5">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full px-6 py-4 text-left font-bold text-xs sm:text-sm text-slate-900 dark:text-slate-100 flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-blue-500" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
