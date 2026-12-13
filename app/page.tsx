import type { Metadata } from "next";
import HomeView from "@/components/pages/HomeView";
import { getSeoFor } from "@/lib/content";

export function generateMetadata(): Metadata {
  return getSeoFor("home");
}

export default function Home() {
  return <HomeView />;
}
