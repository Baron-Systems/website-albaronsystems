import { CONTENT_TYPES, readImage } from "@/lib/entries/uploads";

/* Serves uploaded images. File names are random and never reused, so they
   can be cached forever. */
export async function GET(_req: Request, ctx: RouteContext<"/media/[file]">) {
  const { file } = await ctx.params;
  const data = await readImage(file);
  if (!data) return new Response("Not found", { status: 404 });
  const ext = file.slice(file.lastIndexOf(".") + 1);
  return new Response(new Uint8Array(data), {
    headers: {
      "Content-Type": CONTENT_TYPES[ext],
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; sandbox",
    },
  });
}
