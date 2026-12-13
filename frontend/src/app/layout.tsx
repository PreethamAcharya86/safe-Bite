import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SafeBite | AI-Powered Food Transparency Platform",
  description:
    "Make informed decisions about packaged food. Search or scan products to inspect ingredients, nutritional values, allergens, and food additives.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f8fbf9] text-[#0f291e]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-emerald-100 bg-white py-6 mt-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-emerald-900/70">
            <div className="flex items-center gap-2 font-medium text-emerald-900">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-600" />
              SafeBite Food Transparency Platform
            </div>
            <p>AI-assisted ingredient, nutrition, allergen &amp; additive insights.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
