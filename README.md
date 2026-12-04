# Plenamare — Site público

Site institucional e de captação da **Plenamare** ("Do aperto à vida plena").
Repositório **somente da parte pública** (LPs, blog, institucional). O sistema
interno (inbox/CRM/análise) vive em repositório separado.

## Stack

- **[Astro](https://astro.build)** (static) — HTML por página, SEO de verdade (saímos do SPA do Nexos).
- **Markdown no repo** para o blog (`src/content/blog/`) — zero dependência de backend. Publicar = commit.
- **Fontes placeholder**: Fraunces (display) + Figtree (corpo). ⚠️ O manual pede **Iowan Old Style** + **ZT Nature** (licenciadas) — trocar em `src/styles/tokens.css` quando a marca entregar os arquivos.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/ (estático)
npm run preview  # serve o build
```

## Estrutura

```
src/
  config/site.ts        → fonte única de branding (WhatsApp, CNPJ, nav) — único lugar a editar
  styles/tokens.css     → paleta e tipografia da marca (IdV)
  styles/global.css     → base + botões + helpers
  layouts/Base.astro    → <head>/SEO/OG + header/footer
  components/            → Header, Footer, WhatsappButton
  pages/                 → index, como-funciona, e-seguro, para-advogados, quem-somos, blog/, privacidade, termos
  content/blog/*.md      → posts (macrotema: ganhou-e-nao-recebeu | vida-plena | tudo-as-claras)
```

## Diretrizes de marca (brandbook + IdV)

- **Fugir da estética de fintech**: nada de azul neon, telas, robôs, gráficos. Visual palpável, brasileiro, acolhedor (creme, luz natural, "momento depois", Pix caindo).
- **Zero juridiquês**: nada de "cessão de crédito", "deságio", "ativos judiciais". É "a gente compra seu processo e paga agora, no Pix".
- **Confiança é o eixo**: responder "é golpe?" em todo lugar. Número único oficial, advogado junto, CNPJ/endereço/rostos, "nunca pedimos dinheiro/senha/código".
- **Nunca** usar urgência ("última chance", "só hoje") nem prometer dinheiro fácil.

## Pendências antes de ir ao ar

- [ ] WhatsApp oficial, CNPJ, razão social e endereço reais em `src/config/site.ts`
- [ ] Logotipo oficial (hoje há marca-símbolo provisória no Header e no favicon)
- [ ] Fontes licenciadas (Iowan Old Style / ZT Nature)
- [ ] Fotos reais (sócios, trabalhadores — direção de imagem do brandbook)
- [ ] Domínio definitivo + `SITE_URL` no build (sitemap/canonical)
- [ ] Keyword-LPs por empresa (Correios, Caixa, Bradesco, Petrobras…) — próxima fatia
- [ ] Páginas de Privacidade e Termos (jurídico/LGPD)
- [ ] 301 das URLs antigas do nexosativos.com.br → novas
