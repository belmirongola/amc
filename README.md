# Site da Igreja

Site institucional em português: próximo culto (calculado automaticamente), versículo do dia,
quem somos, em que cremos, primeira visita, horários, ministérios, agenda, pregações,
pedido de oração, dízimos e ofertas, e contactos. Tema claro e escuro, adaptado a telemóvel.

## Editar o conteúdo
Todo o conteúdo está no bloco `CONFIG` no início do `<script>` em `site/page.html`
(nome, morada, WhatsApp, horários, ministérios, eventos, dados bancários, versículos).
Os valores marcados com `[EDITAR]` ou "a preencher" são exemplos.

## Gerar e publicar
```
npm run build    # gera dist/index.html
npm run dev      # gera e serve localmente
```
O deploy é feito pelo Cloudflare Pages (projeto `amc-site`) a cada push para `main`.
Comando de build: `npm run build`. Pasta de saída: `dist`.
URL: https://amc-site-dm2.pages.dev

## Editar conteúdo

Todo o conteúdo está no bloco `CONFIG`, no fim de `site/page.html`.

- **Congregações:** copie um bloco em `congregations` e preencha. As fotografias de cada congregação vão em `site/img/congregacoes/<slug>/` (ex.: `img/congregacoes/viana/lider.webp`). Cada congregação abre em `#c/<slug>`.
- **YouTube:** preencha `youtube` com a ligação do canal. Enquanto estiver vazio, o botão abre uma pesquisa no YouTube.
- **Sobre nós e doutrina:** `about` e `beliefs`.
