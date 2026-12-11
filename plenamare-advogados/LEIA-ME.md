# Plenamare para Advogados

Landing page da Plenamare voltada aos advogados trabalhistas parceiros. Wireframe v1, dezembro de 2026. Desenvolvido pela Mataco Studio.

Endereço provisório: https://plenamare-advogados.pages.dev (projeto `plenamare-advogados` na Cloudflare Pages)

## Pastas

- `site/`: a versão pronta para publicar. Basta enviar o conteúdo dessa pasta para qualquer hospedagem de site estático (Cloudflare Pages, Netlify, Vercel, servidor próprio). Não precisa de instalação nem de banco de dados.
  - `index.html`: a página inteira (estrutura, estilos e scripts).
  - `fonts/`: Iowan Old Style e ZT Nature, as fontes da identidade.
  - `img/`: fotos do Guilherme e da equipe.
  - `favicon.svg`: ícone da aba.
  - `_headers`: regras de cache usadas pela Cloudflare (as outras hospedagens ignoram).
- `fonte/`: os arquivos de edição.
  - `index.src.html`: a página sem a logomarca e os ícones embutidos. É aqui que se editam textos, cores e seções.
  - `sprite.svg`: logomarca e símbolo da Plenamare.
  - `icones/`: os ícones usados na página (Phosphor Icons, peso Bold, licença MIT, uso livre sem crédito).
  - `build.py`: junta tudo e gera `site/index.html`.

## Como editar

1. Altere `fonte/index.src.html`.
2. Na pasta do repositório, rode `python3 fonte/build.py`.
3. Publique o conteúdo de `site/`.

Para uma alteração pequena de texto, também dá para editar direto o `site/index.html`, mas a mudança se perde se o build for rodado depois sem passar a edição para `fonte/index.src.html`.

## Antes de ir ao ar de vez

- Desligar as notas do wireframe: remover os blocos com a classe `nt` (notas amarelas "Para os sócios"), o destaque `ph` (textos a confirmar) e o botão fixo `wf` no fim da página.
- Retirar a linha `<meta name="robots" content="noindex">` para a página aparecer no Google.
- Ligar o formulário de contato a um destino real (hoje ele só mostra uma mensagem de demonstração).
- Trocar os espaços de foto pelas fotos do Lucas e do Breno.
