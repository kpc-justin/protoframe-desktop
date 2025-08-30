import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DesktopProvider } from "@/context/PFDesktopContext";
import { FileManagerProvider } from "@/context/FileManagerContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ProtoFrame Desktop",
  description: "Desktop application built with Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <DesktopProvider>
          <FileManagerProvider>{children}</FileManagerProvider>
        </DesktopProvider>
      </body>
    </html>
  );
}
