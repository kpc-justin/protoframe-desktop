"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    // Check if we're in the browser environment
    if (typeof window !== "undefined") {
      const userAgent = navigator.userAgent.toLowerCase();

      // Check if it's Windows
      if (userAgent.includes("windows")) {
        router.push("/windows");
        return;
      }

      // Default to Mac for all other platforms
      router.push("/mac");
    }
  }, [router]);

  // Show loading state while redirecting
  return <></>;
}
