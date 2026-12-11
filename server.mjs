// Servidor estático de produção para o Railway.
// Astro gera a pasta `dist/` (site estático); aqui a gente serve ela.
// Railway: Build = `npm run build`  ·  Start = `npm start`
import { createServer } from "node:http";
import sirv from "sirv";

// assets com hash no nome → cache forte; o resto (html) leva cache curto.
const opcoes = {
  gzip: true,
  brotli: true,
  setHeaders(res, pathname) {
    if (pathname.startsWith("/_astro/") || pathname.startsWith("/fonts/")) {
      res.setHeader("cache-control", "public, max-age=31536000, immutable");
    } else {
      res.setHeader("cache-control", "public, max-age=300");
    }
  },
};

// Site principal (Astro → dist/).
const serveSite = sirv("dist", opcoes);
// LP de advogados: HTML estático pronto, servido no subdomínio advogados.plenamare.com.br.
const serveAdvogados = sirv("plenamare-advogados/site", opcoes);

const port = process.env.PORT || 3000;

createServer((req, res) => {
  const host = (req.headers.host || "").toLowerCase();
  const serve = host.startsWith("advogados.") ? serveAdvogados : serveSite;
  serve(req, res, () => {
    res.statusCode = 404;
    res.setHeader("content-type", "text/html; charset=utf-8");
    res.end("<h1>404 — página não encontrada</h1>");
  });
}).listen(port, () => {
  console.log(`Plenamare no ar em :${port}`);
});
