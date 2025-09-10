import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function Home() {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent")?.toLowerCase() || "";

  // Check if it's Windows
  if (userAgent.includes("windows")) {
    redirect("/windows");
  }

  // Default to Mac for all other platforms
  redirect("/mac");
}
