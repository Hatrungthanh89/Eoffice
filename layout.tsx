import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { Providers } from "@/components/Providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "E-Office-SISP",
  description: "Hệ thống quản lý công văn đi, đến",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} bg-[#f9fafc] text-slate-800 antialiased`}>
        <Providers>
          <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 overflow-x-hidden p-4 pt-20 md:p-8 md:pt-8 w-full max-w-[100vw]">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
