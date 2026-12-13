import { requireAdmin } from "@/lib/auth";

export default async function EditLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return children;
}
