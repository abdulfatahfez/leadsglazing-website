import { defineCollection, z } from "astro:content";

// Buyer guides at /guides/<slug>/. One Markdown file per guide in src/content/guides/.
const guides = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    service: z.string(), // key in servicePages (src/data/site.js)
    image: z.string(), // a photo in public/images/
    order: z.number(),
    published: z.string(), // YYYY-MM-DD
    faqs: z.array(z.object({ q: z.string(), a: z.string() })),
  }),
});

export const collections = { guides };
