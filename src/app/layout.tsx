import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { LanguageProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Tray Windows App - Smart System Tray Productivity & Network Monitor",
  description:
    "Aplikasi Windows System Tray modern berbasis C# .NET untuk memantau jaringan real-time, desktop journal, sticky notes, dan task manager.",
  keywords: [
    "tray windows app",
    "windows system tray",
    "network monitor windows",
    "desktop journal",
    "sticky notes",
    "c# tray application",
  ],
  authors: [{ name: "Tray Windows App Team" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
