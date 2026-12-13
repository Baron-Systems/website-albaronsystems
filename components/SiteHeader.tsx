import Header from "./Header";
import { getSolutionList } from "@/lib/content";

/* Server wrapper: gives the (client) Header the current solutions list. */
export default function SiteHeader({ variant }: { variant?: "light" | "dark" }) {
  return <Header variant={variant} solutions={getSolutionList()} />;
}
