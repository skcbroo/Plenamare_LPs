// Content Collections (Astro 5 — Content Layer API).
// O blog da Plenamare é feito de arquivos Markdown em src/content/blog/*.md.
// Cada arquivo vira uma página HTML estática em /blog/<slug> (SEO de verdade —
// o motivo de o site ser estático). Publicar = criar/editar um .md e dar deploy.
import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  // O slug do post = nome do arquivo (ex.: cessao-de-credito.md → /blog/cessao-de-credito).
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    // Resumo do card e meta description de fallback.
    excerpt: z.string(),
    category: z.string().default("Geral"),
    author: z.string().default("Plenamare"),
    // Data de publicação (ordena a listagem; "YYYY-MM-DD" no frontmatter).
    date: z.coerce.date(),
    // Capa opcional. Sem capa, o card usa o gradiente do mar da marca
    // (direção visual: nada de foto de stock).
    cover: z.string().optional(),
    // draft: true esconde o post do site (fica só no repo).
    draft: z.boolean().default(false),
    // SEO — sobrescreve title/excerpt no <title> e na meta description, se quiser.
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
  }),
});

export const collections = { blog };
