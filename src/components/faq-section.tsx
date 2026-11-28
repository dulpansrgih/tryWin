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
      a: "Tidak perlu untuk paket self-contained. Aplikasi desktop menggunakan Windows Forms .NET 10 dan bukan Native AOT.",
    },
    {
      q: "Bagaimana cara kerja aktivasi License Key?",
      a: "Key diterbitkan admin dan ditautkan ke akun melalui portal akun. Masukkan key pada aplikasi desktop; satu key aktif pada satu perangkat. Verifikasi online memiliki toleransi offline maksimal tujuh hari.",
    },
    {
      q: "Bagaimana cara kerja tombol Download yang terhubung ke GitHub Release?",
      a: "Landing page meminta metadata rilis kepada API proyek utama. Rilis hanya muncul setelah repository GitHub dikonfigurasi dan memiliki release publik.",
    },
    {
      q: "Apa perbedaan antara Paket Free dan License Key (Pro)?",
      a: "Fitur dasar menyimpan data secara lokal. Lisensi mengaktifkan perangkat dan sinkronisasi tugas serta catatan ke akun. Pembelian online dan fitur paket tambahan belum tersedia.",
    },
    {
      q: "Berapa kapasitas RAM dan CPU yang digunakan oleh aplikasi di background?",
      a: "Penggunaan RAM dan CPU bergantung pada perangkat serta aktivitas aplikasi. Nilai CPU, memori, dan trafik dibaca langsung pada dashboard desktop.",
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
