import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders'; // Cambio de ':' por '/'

const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    author: z.string().default('Juan Jimenez'),
    categories: z.array(z.string()),
    image: z.string().optional(),
  })
});

export const collections = { blog };
