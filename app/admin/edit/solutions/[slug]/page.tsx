import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EditShell from "@/components/edit/EditShell";
import Header from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import SolutionPage from "@/components/solutions/SolutionPage";
import { getSolution } from "@/lib/content";
import { decodeSlug } from "@/lib/entries/params";

export async function generateMetadata(props: PageProps<"/admin/edit/solutions/[slug]">): Promise<Metadata> {
  const solution = getSolution(decodeSlug((await props.params).slug));
  return { title: `تعديل: ${solution?.name ?? "حل"}` };
}

export default async function EditSolution(props: PageProps<"/admin/edit/solutions/[slug]">) {
  const slug = decodeSlug((await props.params).slug);
  const solution = getSolution(slug);
  if (!solution) notFound();
  const href = `/admin/edit/solutions/${encodeURIComponent(slug)}`;
  return (
    <EditShell scope={`solution:${slug}`} currentHref={href} viewHref={`/solutions/${encodeURIComponent(slug)}`}>
      <Header variant="dark" />
      <main>
        <SolutionPage slug={slug} solution={solution} />
      </main>
      <Footer />
    </EditShell>
  );
}
