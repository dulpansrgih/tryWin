"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "id" | "en";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  id: {
    // Navigation
    "nav.home": "Beranda",
    "nav.features": "Fitur",
    "nav.license": "Lisensi",
    "nav.docs": "Dokumentasi",
    "nav.faq": "FAQ",
    "nav.contact": "Kontak",
    "nav.get_started": "Mulai Sekarang",
    "nav.download": "Download",

    // Hero
    "hero.badge": "Tray Windows App • Background Utility C# .NET",
    "hero.title_part1": "Pantau Jaringan & Kelola Produktivitas Langsung dari",
    "hero.title_highlight": "Windows Tray",
    "hero.description":
      "Aplikasi Windows tray untuk melihat kecepatan jaringan, mengatur tugas dalam papan kartu yang dapat dipindah, dan menyimpan catatan. Tugas serta catatan dapat disinkronkan ke akun dengan lisensi aktif.",
    "hero.cta_download": "Download untuk Windows",
    "hero.cta_started": "Mulai Sekarang",
    "hero.cta_demo": "Eksplorasi Live Demo",
    "hero.stat_ram": "Windows Forms • .NET 10",
    "hero.stat_security": "Cache Lokal DPAPI",
    "hero.stat_api": "Rilis melalui API proyek utama",

    // Demo Section
    "demo.badge": "Simulasi Interaktif OS",
    "demo.title": "Pengalaman Windows 11 Fluent Taskbar & Tray",
    "demo.subtitle": "Pratinjau interaktif konsep papan tugas, catatan, dan indikator jaringan Tray Windows.",
    "demo.tab_network": "Monitor Jaringan",
    "demo.tab_journal": "Desktop Jurnal",
    "demo.tab_tasks": "Tugas & To-Do",
    "demo.tab_sticky": "Sticky Notes",
    "demo.download_speed": "Kecepatan Unduh (Download)",
    "demo.upload_speed": "Kecepatan Unggah (Upload)",
    "demo.latency": "Latensi & Status",
    "demo.adapter": "Adapter Aktif",
    "demo.journal_placeholder": "Tulis jurnal atau catatan cepat desktop...",
    "demo.journal_btn": "Simpan Catatan",
    "demo.task_placeholder": "Tambahkan tugas baru...",
    "demo.task_btn": "Tambah Task",
    "demo.sticky_title": "Sticky Note Cepat",
    "demo.sticky_pin": "Always on Top",
    "demo.sticky_hint": "Atur tampilan catatan:",

    // Features Section
    "features.badge": "Kemampuan Utama & Arsitektur C#",
    "features.title": "Dirancang Khusus untuk Produktivitas Desktop Maksimal",
    "features.subtitle": "Aplikasi Windows Forms C# .NET 10 yang dipublikasikan sebagai single-file self-contained.",
    "features.net_title": "Real-Time Tray Network Monitor",
    "features.net_desc": "Widget di atas taskbar menampilkan kecepatan download dan upload; tooltip ikon tray juga menunjukkan trafik terkini.",
    "features.journal_title": "Desktop Journal Cepat",
    "features.journal_desc": "Catatan memiliki cache lokal terenkripsi DPAPI dan disinkronkan ke akun saat lisensi aktif. Buka dengan Win + Shift + J.",
    "features.tasks_title": "Daily Task & To-Do Tracker",
    "features.tasks_desc": "Urutkan tugas dengan menyeret kartu di papan dan sematkan tugas pilihan sebagai kartu mengambang di desktop.",
    "features.sticky_title": "Floating Sticky Notes",
    "features.sticky_desc": "Satu catatan mengambang yang dapat dipindah, memakai Always-on-Top dan pengatur transparansi.",
    "features.csharp_title": "Aplikasi Windows Forms C# .NET 10",
    "features.csharp_desc": "Menggunakan notification area Windows dan dapat dipublikasikan bersama .NET Runtime dalam satu file.",
    "features.cloud_title": "Cache Lokal & Sinkronisasi Akun",
    "features.cloud_desc": "Cache lokal dan token dilindungi DPAPI. Tugas dan catatan tersinkron ke server saat lisensi aktif.",

    // Docs Section
    "docs.badge": "Panduan & Dokumentasi",
    "docs.title": "Dokumentasi Penggunaan & Setup",
    "docs.subtitle": "Pelajari langkah instalasi, konfigurasi hotkey Windows, dan integrasi lisensi dalam hitungan menit.",

    // Pricing Section
    "pricing.badge": "Pilihan Lisensi",
    "pricing.title": "Pilih Lisensi yang Sesuai dengan Kebutuhan Anda",
    "pricing.subtitle": "Gunakan fitur desktop yang tersedia saat ini. Key lisensi diterbitkan admin; pembelian online belum tersedia.",
    "pricing.free_name": "Community Free",
    "pricing.free_tagline": "Coba fitur desktop dasar dengan penyimpanan lokal.",
    "pricing.free_price": "Gratis",
    "pricing.free_period": "Selamanya",
    "pricing.free_btn": "Download Sekarang (Free)",
    "pricing.pro_name": "Lisensi Akun",
    "pricing.pro_tagline": "Lisensi mengaktifkan perangkat dan sinkronisasi tugas serta catatan ke akun.",
    "pricing.pro_price": "Diterbitkan admin",
    "pricing.pro_period": "Pembelian online belum tersedia",
    "pricing.pro_btn": "Dapatkan License Key",
    "pricing.popular_badge": "Paling Populer",

    // FAQ
    "faq.badge": "Bantuan & Pertanyaan",
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Informasi seputar instalasi, rilis GitHub, aktivasi lisensi, dan privasi data.",

    // Footer
    "footer.rights": "Hak cipta dilindungi. Dirilis di bawah lisensi resmi.",
    "footer.windows_badge": "Kompatibel Windows 10 & 11 (64-bit)",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.features": "Features",
    "nav.license": "License",
    "nav.docs": "Documentation",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.get_started": "Get Started",
    "nav.download": "Download",

    // Hero
    "hero.badge": "Tray Windows App • C# .NET Background Utility",
    "hero.title_part1": "Monitor Network & Supercharge Productivity Right from",
    "hero.title_highlight": "Windows Tray",
    "hero.description":
      "A Windows tray app for monitoring network speed, organizing draggable task cards, and taking notes. Tasks and notes sync to your account when a license is active.",
    "hero.cta_download": "Download for Windows",
    "hero.cta_started": "Get Started",
    "hero.cta_demo": "Explore Live Demo",
    "hero.stat_ram": "Windows Forms • .NET 10",
    "hero.stat_security": "DPAPI Local Cache",
    "hero.stat_api": "Releases via main project API",

    // Demo Section
    "demo.badge": "Interactive OS Simulation",
    "demo.title": "Windows 11 Fluent Taskbar & Tray Experience",
    "demo.subtitle": "Interactive preview of the Tray Windows task board, notes, and network indicator concepts.",
    "demo.tab_network": "Network Monitor",
    "demo.tab_journal": "Desktop Journal",
    "demo.tab_tasks": "Tasks & To-Do",
    "demo.tab_sticky": "Sticky Notes",
    "demo.download_speed": "Download Throughput",
    "demo.upload_speed": "Upload Throughput",
    "demo.latency": "Latency & Status",
    "demo.adapter": "Active Adapter",
    "demo.journal_placeholder": "Write a quick desktop journal or memo...",
    "demo.journal_btn": "Save Note",
    "demo.task_placeholder": "Add a new task...",
    "demo.task_btn": "Add Task",
    "demo.sticky_title": "Quick Sticky Note",
    "demo.sticky_pin": "Always on Top",
    "demo.sticky_hint": "Adjust the note appearance:",

    // Features Section
    "features.badge": "Capabilities & C# Architecture",
    "features.title": "Engineered for Peak Desktop Productivity",
    "features.subtitle": "A C# .NET 10 Windows Forms app published as a self-contained single file.",
    "features.net_title": "Real-Time Tray Network Monitor",
    "features.net_desc": "A widget above the taskbar shows download and upload rates; the tray icon tooltip also shows current traffic.",
    "features.journal_title": "Instant Desktop Journal",
    "features.journal_desc": "Notes use an encrypted DPAPI local cache and sync to the account when a license is active. Open with Win + Shift + J.",
    "features.tasks_title": "Daily Task & To-Do Tracker",
    "features.tasks_desc": "Reorder tasks by dragging cards on the board and pin selected tasks as floating desktop cards.",
    "features.sticky_title": "Floating Sticky Notes",
    "features.sticky_desc": "One movable floating note with Always-on-Top behavior and an opacity control.",
    "features.csharp_title": "C# .NET 10 Windows Forms App",
    "features.csharp_desc": "Uses the Windows notification area and can bundle the .NET runtime into a single distribution file.",
    "features.cloud_title": "Local Cache & Account Sync",
    "features.cloud_desc": "The local cache and token are protected with DPAPI. Tasks and notes sync to the server when a license is active.",

    // Docs Section
    "docs.badge": "Guides & Documentation",
    "docs.title": "Usage & Setup Documentation",
    "docs.subtitle": "Learn how to install, configure Windows hotkeys, and integrate licenses in minutes.",

    // Pricing Section
    "pricing.badge": "License Options",
    "pricing.title": "Choose the Right License for Your Workflow",
    "pricing.subtitle": "Use the desktop features currently available. License keys are admin-issued; online purchases are not available yet.",
    "pricing.free_name": "Community Free",
    "pricing.free_tagline": "Try the basic desktop features with local storage.",
    "pricing.free_price": "Free",
    "pricing.free_period": "Forever",
    "pricing.free_btn": "Download Free (.exe)",
    "pricing.pro_name": "Account License",
    "pricing.pro_tagline": "The license activates the device and syncs tasks and notes to the account.",
    "pricing.pro_price": "Admin-issued",
    "pricing.pro_period": "Online purchase not available yet",
    "pricing.pro_btn": "Get License Key",
    "pricing.popular_badge": "Most Popular",

    // FAQ
    "faq.badge": "Help & Support",
    "faq.title": "Frequently Asked Questions",
    "faq.subtitle": "Common questions regarding installation, GitHub Releases, license activation, and data privacy.",

    // Footer
    "footer.rights": "All rights reserved. Released under official license.",
    "footer.windows_badge": "Compatible with Windows 10 & 11 (64-bit)",
  },
};

const LanguageContext = createContext<LanguageContextType>({
  lang: "id",
  setLang: () => {},
  t: (key: string) => key,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("id");

  useEffect(() => {
    const saved = localStorage.getItem("preferred_lang") as Language;
    if (saved === "id" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem("preferred_lang", newLang);
    } catch {}
  };

  const t = (key: string): string => {
    return translations[lang]?.[key] || translations["id"]?.[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
