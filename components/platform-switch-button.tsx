"use client";

import { useRouter, usePathname } from "next/navigation";
import { ReactNode } from "react";

interface PlatformSwitchButtonProps {
  targetPlatform: "mac" | "windows";
  children: ReactNode;
  className?: string;
}

export default function PlatformSwitchButton({
  targetPlatform,
  children,
  className = "",
}: PlatformSwitchButtonProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handlePlatformSwitch = () => {
    // Extract the path after the current platform
    const pathWithoutPlatform = pathname.replace(/^\/(mac|windows)/, "");

    // Construct the new path with the target platform
    const newPath = `/${targetPlatform}${pathWithoutPlatform}`;

    // Navigate to the new path
    router.push(newPath);
  };

  return (
    <button
      onClick={handlePlatformSwitch}
      className={`hover:opacity-80 transition-opacity ${className}`}
      data-platform-switch
    >
      {children}
    </button>
  );
}
