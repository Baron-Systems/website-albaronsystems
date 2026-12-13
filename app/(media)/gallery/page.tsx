import type { Metadata } from "next";
import GalleryView from "@/components/media/GalleryView";
import { getSeoFor } from "@/lib/content";

export function generateMetadata(): Metadata {
  return getSeoFor("gallery");
}

export default function GalleryPage() {
  return <GalleryView />;
}
