// Servidor estático de produção para o Railway.
// Astro gera a pasta `dist/` (site estático); aqui a gente serve ela.
// Railway: Build = `npm run build`  ·  Start = `npm start`
import { createServer } from "node:http";
import sirv from "sirv";

const serve = sirv("dist", {
  gzip: true,
  brotli: true,
  // assets do Astro têm hash no nome → podem ser cacheados forte;
  // o sirv aplica cache curto no resto (html).
  setHeaders(res, pathname) {
    if (pathname.startsWith("/_astro/") || pathname.startsWith("/fonts/")) {
      res.setHeader("cache-control", "public, max-age=31536000, immutable");
    } else {
      res.setHeader("cache-control", "public, max-age=300");
    }
  },
});

const port = process.env.PORT || 3000;

// Domínio canônico é o apex (plenamare.com.br). Qualquer acesso via www
// cai no apex com 301 — mantém SEO consolidado numa URL só (igual ao
// `site` do astro.config.mjs e às canônicas).
const CANONICAL_HOST = process.env.CANONICAL_HOST || "plenamare.com.br";

createServer((req, res) => {
  const host = (req.headers.host || "").toLowerCase();
  if (host === `www.${CANONICAL_HOST}`) {
    res.statusCode = 301;
    res.setHeader("location", `https://${CANONICAL_HOST}${req.url}`);
    res.end();
    return;
  }

  serve(req, res, () => {
    res.statusCode = 404;
    res.setHeader("content-type", "text/html; charset=utf-8");
    res.end("<h1>404 — página não encontrada</h1>");
  });
}).listen(port, () => {
  console.log(`Plenamare no ar em :${port}`);
});
