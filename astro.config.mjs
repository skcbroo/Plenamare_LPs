// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Domínio definitivo ainda não cravado (plena­mare.com.br a confirmar no registro INPI/DNS).
// Trocar aqui quando fechar — alimenta o sitemap e as URLs canônicas.
const SITE = process.env.SITE_URL || "https://plenamare.com.br";

// https://astro.build/config
export default defineConfig({
  site: SITE,
  integrations: [sitemap()],
  // HTML estático por página = SEO de verdade (o motivo de termos saído do SPA).
  output: "static",
});
