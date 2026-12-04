import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Blog por markdown no próprio repo — zero dependência de backend.
// Publicar um post = criar um .md em src/content/blog/ e commitar.
// Macrotemas do brandbook: "ganhou-e-nao-recebeu" | "vida-plena" | "tudo-as-claras".
const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    macrotema: z.enum(["ganhou-e-nao-recebeu", "vida-plena", "tudo-as-claras"]),
    author: z.string().default("Equipe Plenamare"),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };

export const MACROTEMAS: Record<string, string> = {
  "ganhou-e-nao-recebeu": "Ganhou e não recebeu?",
  "vida-plena": "Vida plena",
  "tudo-as-claras": "Tudo às claras",
};
