/* Renders the plain-text body format used in the dashboard:
   blank line = new paragraph, "## " heading, "### " sub-heading,
   lines starting with "- " = bullet list, "> " = quote.
   Rendered as React text, so no HTML from the editor ever reaches the page. */
export default function RichText({ text }: { text: string }) {
  const blocks = text.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);

  return (
    <div className="flex flex-col gap-6 text-lg leading-[1.9] text-navy/75">
      {blocks.map((block, i) => {
        if (block.startsWith("### ")) {
          return <h3 key={i} className="mt-4 text-xl font-bold text-navy md:text-2xl">{block.slice(4)}</h3>;
        }
        if (block.startsWith("## ")) {
          return <h2 key={i} className="mt-6 text-2xl font-extrabold text-navy md:text-3xl">{block.slice(3)}</h2>;
        }
        const lines = block.split("\n");
        if (lines.every((l) => l.trim().startsWith("- "))) {
          return (
            <ul key={i} className="flex flex-col gap-2.5">
              {lines.map((l, j) => (
                <li key={j} className="flex gap-3">
                  <span className="mt-[0.8em] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  <span>{l.trim().slice(2)}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (lines.every((l) => l.trim().startsWith("> "))) {
          return (
            <blockquote key={i} className="border-r-4 border-gold pr-5 text-xl font-semibold text-navy">
              {lines.map((l) => l.trim().slice(2)).join(" ")}
            </blockquote>
          );
        }
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <span key={j}>
                {j > 0 && <br />}
                {l}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}
