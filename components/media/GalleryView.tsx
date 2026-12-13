import PageHero from "@/components/media/PageHero";
import GalleryGrid from "@/components/media/GalleryGrid";
import { getMediaPages } from "@/lib/content";
import { mediaUrl } from "@/lib/entries/config";
import { listEntries } from "@/lib/entries/store";
import { E } from "@/components/edit/EditContext";

export default function GalleryView() {
  const copy = getMediaPages().gallery;
  const items = listEntries("gallery", { publishedOnly: true })
    .filter((e) => e.image)
    .map((e) => ({ id: e.id, src: mediaUrl(e.image!), title: e.title, category: e.category }));

  return (
    <>
      <PageHero kicker={copy.kicker} title={copy.title} lead={copy.lead} editPath="gallery" />
      <section className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10 lg:py-24">
        {items.length === 0 ? (
          <p className="py-16 text-center text-lg text-navy/45"><E path="gallery.empty">{copy.empty}</E></p>
        ) : (
          <GalleryGrid items={items} allLabel={<E path="gallery.allLabel">{copy.allLabel}</E>} />
        )}
      </section>
    </>
  );
}
