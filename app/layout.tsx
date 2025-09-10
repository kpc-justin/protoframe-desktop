import type { Metadata } from "next";
import "./globals.css";
import { DesktopProvider } from "@/context/PFDesktopContext";
import { FileManagerProvider } from "@/context/FileManagerContext";

export const metadata: Metadata = {
  title: "ProtoFrame Desktop",
  description: "Rapid prototyping platform for desktop applications",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <DesktopProvider>
          <FileManagerProvider>{children}</FileManagerProvider>
        </DesktopProvider>
      </body>
    </html>
  );
}
