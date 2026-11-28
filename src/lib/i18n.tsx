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
      "Aplikasi system tray Windows berkinerja tinggi yang berjalan senyap di latar belakang. Dilengkapi pemantau kecepatan jaringan real-time, desktop journal harian, task to-do list, dan sticky notes dalam satu paket native C#.",
    "hero.cta_download": "Download untuk Windows",
    "hero.cta_started": "Mulai Sekarang",
    "hero.cta_demo": "Eksplorasi Live Demo",
    "hero.stat_ram": "RAM Startup: < 25 MB",
    "hero.stat_security": "100% Offline & Aman",
    "hero.stat_api": "Terhubung GitHub Releases",

    // Demo Section
    "demo.badge": "Simulasi Interaktif OS",
    "demo.title": "Pengalaman Windows 11 Fluent Taskbar & Tray",
    "demo.subtitle": "Uji langsung widget tray di bawah ini. Klik ikon tray di sudut kanan taskbar untuk membuka popup menu cepat!",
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
    "demo.sticky_hint": "Pilih warna sticky note di bawah ini untuk kustomisasi:",

    // Features Section
    "features.badge": "Kemampuan Utama & Arsitektur C#",
    "features.title": "Dirancang Khusus untuk Produktivitas Desktop Maksimal",
    "features.subtitle": "Tanpa membebani sistem operasi Anda. Dibangun native C# .NET 8 untuk kecepatan, efisiensi memori, dan akses instan.",
    "features.net_title": "Real-Time Tray Network Monitor",
    "features.net_desc": "Menampilkan throughput download, upload, dan ping secara dinamis langsung di icon taskbar tanpa perlu membuka Task Manager.",
    "features.journal_title": "Desktop Journal Cepat",
    "features.journal_desc": "Simpan ide, progress pekerjaan, atau ringkasan harian dengan satu shortcut global (Win + Shift + J) yang tersimpan rapi.",
    "features.tasks_title": "Daily Task & To-Do Tracker",
    "features.tasks_desc": "Kelola tugas penting hari ini dalam checklist minimalis yang siap dipanggil kapan saja tanpa mengganggu fokus kerja.",
    "features.sticky_title": "Floating Sticky Notes",
    "features.sticky_desc": "Catatan tempel transparan dengan fitur Always-on-Top dan palet warna modern yang melekat rapi di desktop Windows.",
    "features.csharp_title": "Arsitektur Native C# .NET 8 AOT",
    "features.csharp_desc": "Dibuat dengan C# dan Win32 NotifyIcon API dengan alokasi memori < 25 MB RAM dan CPU ~0.1%, instan sejak Windows booting.",
    "features.cloud_title": "Cloud & Backup Synchronization",
    "features.cloud_desc": "Sinkronisasikan catatan jurnal, aktivasi lisensi Pro, dan konfigurasi profil Anda secara otomatis dan aman.",

    // Docs Section
    "docs.badge": "Panduan & Dokumentasi",
    "docs.title": "Dokumentasi Penggunaan & Setup",
    "docs.subtitle": "Pelajari langkah instalasi, konfigurasi hotkey Windows, dan integrasi lisensi dalam hitungan menit.",

    // Pricing Section
    "pricing.badge": "Pilihan Lisensi",
    "pricing.title": "Pilih Lisensi yang Sesuai dengan Kebutuhan Anda",
    "pricing.subtitle": "Mulai dengan paket Free selamanya atau buka seluruh potensi profesional dengan License Key Lifetime.",
    "pricing.free_name": "Community Free",
    "pricing.free_tagline": "Ideal untuk pemantauan jaringan dasar dan produktivitas personal.",
    "pricing.free_price": "Gratis",
    "pricing.free_period": "Selamanya",
    "pricing.free_btn": "Download Sekarang (Free)",
    "pricing.pro_name": "Pro Lifetime License",
    "pricing.pro_tagline": "Untuk profesional & developer yang membutuhkan fitur tak terbatas dan cloud sync.",
    "pricing.pro_price": "Rp 79.000",
    "pricing.pro_period": "Sekali Bayar (Lifetime)",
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
      "A high-performance Windows system tray utility running quietly in the background. Featuring live network speed tracking, daily desktop journaling, task to-do lists, and sticky notes built natively in C#.",
    "hero.cta_download": "Download for Windows",
    "hero.cta_started": "Get Started",
    "hero.cta_demo": "Explore Live Demo",
    "hero.stat_ram": "Startup RAM: < 25 MB",
    "hero.stat_security": "100% Offline & Secure",
    "hero.stat_api": "Synced via GitHub Releases",

    // Demo Section
    "demo.badge": "Interactive OS Simulation",
    "demo.title": "Windows 11 Fluent Taskbar & Tray Experience",
    "demo.subtitle": "Test the tray widgets below. Click the tray icon in the bottom-right taskbar to toggle the quick flyout menu!",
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
    "demo.sticky_hint": "Select a color below to customize your sticky note:",

    // Features Section
    "features.badge": "Capabilities & C# Architecture",
    "features.title": "Engineered for Peak Desktop Productivity",
    "features.subtitle": "Zero bloat, zero system slowdowns. Built natively in C# .NET 8 for speed, memory efficiency, and instant accessibility.",
    "features.net_title": "Real-Time Tray Network Monitor",
    "features.net_desc": "Displays live upload/download throughput and latency graphs right inside your taskbar icon without needing Task Manager.",
    "features.journal_title": "Instant Desktop Journal",
    "features.journal_desc": "Capture thoughts, coding progress, or meeting minutes with a single global hotkey (Win + Shift + J).",
    "features.tasks_title": "Daily Task & To-Do Tracker",
    "features.tasks_desc": "Manage critical tasks in a distraction-free checklist designed to keep your workday organized and focused.",
    "features.sticky_title": "Floating Sticky Notes",
    "features.sticky_desc": "Semi-transparent sticky notes with Always-on-Top pin support and sleek modern color themes.",
    "features.csharp_title": "Native C# .NET 8 AOT Architecture",
    "features.csharp_desc": "Constructed with C# and Win32 NotifyIcon API, consuming < 25 MB RAM and ~0.1% CPU, launching instantly on Windows boot.",
    "features.cloud_title": "Cloud & Backup Synchronization",
    "features.cloud_desc": "Sync your notes, activate Pro licenses, and backup your configuration safely across devices.",

    // Docs Section
    "docs.badge": "Guides & Documentation",
    "docs.title": "Usage & Setup Documentation",
    "docs.subtitle": "Learn how to install, configure Windows hotkeys, and integrate licenses in minutes.",

    // Pricing Section
    "pricing.badge": "License Options",
    "pricing.title": "Choose the Right License for Your Workflow",
    "pricing.subtitle": "Get started with the Community Free tier or unlock full capabilities with a Lifetime Pro License Key.",
    "pricing.free_name": "Community Free",
    "pricing.free_tagline": "Ideal for basic network monitoring and personal productivity.",
    "pricing.free_price": "Free",
    "pricing.free_period": "Forever",
    "pricing.free_btn": "Download Free (.exe)",
    "pricing.pro_name": "Pro Lifetime License",
    "pricing.pro_tagline": "For developers and professionals who need unlimited notes, diagnostic logs, and cloud sync.",
    "pricing.pro_price": "$9.99",
    "pricing.pro_period": "One-Time Payment (Lifetime)",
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
