import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Youluno Express",
  description: "Editor visual rápido estilo arrastar e soltar do Youluno.",
  applicationName: "Youluno Express",
};

export const viewport: Viewport = {
  themeColor: "#0e0e11",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark">
      <body className="antialiased bg-[#0e0e11] text-white">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
