# Landing page para escritório de contabilidade (Astro + Tailwind)

Página de vendas para um escritório de contabilidade online que atende MEI e pequenas empresas. O objetivo da página é gerar pedidos de proposta pelo WhatsApp.

Projeto de portfólio: a empresa ("Contabilidade Exemplo"), os preços e os contatos são **fictícios**.

**Ver no ar:** https://mateusmontan.github.io/landing-contabilidade/

![Página](prints/pagina-inteira.png)

## Proposta e documentação

- [Slide de proposta (PDF)](propostas/slide-proposta.pdf): resumo de uma página para apresentar ao cliente.
- [Documento "como funciona" (PDF)](propostas/documento-como-funciona.pdf): explicação detalhada do que o projeto faz, como funciona e o que o cliente precisa fornecer.

## O que tem na página

- **Seções que respondem às dúvidas de quem compra:** o que o escritório faz, como funciona, planos com preço fechado, dúvidas frequentes e contato.
- **Início com a cena do serviço:** um celular mostra a mensagem "Sua guia de novembro está pronta" com uma guia fictícia, e os quatro benefícios aparecem logo abaixo dos botões.
- **Seções com layouts diferentes:** serviços em lista com ícones próprios, passos ligados por uma linha e planos em cards.
- **Planos com alternância mensal/anual:** no anual, o preço antigo aparece riscado, com o novo valor, a economia por ano (ex.: Simples, de R$ 249 para R$ 212, R$ 444 por ano) e o total cobrado. Os cálculos ficam em `src/scripts/regras.ts`, com testes.
- **"Não sabe qual escolher?":** duas perguntas indicam o plano certo, mostram o resultado em destaque com botão para escolhê-lo e marcam o card como "Indicado para você".
- **Formulário de proposta:** valida o nome e o celular com DDD (aceita com ou sem máscara). Ao lado do formulário, uma prévia da mensagem do WhatsApp está sempre visível e muda enquanto você digita. Os botões "Quero o plano X" já preenchem o plano. Na demonstração, nada é enviado: a prévia só mostra o texto que abriria no WhatsApp.
- **Funciona no celular**, com menu fixo e botão de contato sempre visível.
- **SEO e compartilhamento:** título e descrição, Open Graph, URL canônica e dados estruturados (schema.org `AccountingService`) para o Google.
- **Acessibilidade:** link "pular para o conteúdo", foco visível, mensagens de erro ligadas aos campos e respeito a quem prefere menos animação.
- **Leve:** HTML estático gerado pelo Astro, sem framework no navegador, com fontes hospedadas no próprio site (Manrope e Instrument Sans, via `@fontsource`) e sem imagens pesadas.

| Planos (anual) | Formulário |
|---|---|
| ![Planos](prints/planos-anual.png) | ![Formulário](prints/formulario.png) |

## Tecnologias

- [Astro](https://astro.build) (site estático)
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript para os scripts da página
- Fontes Manrope e Instrument Sans (pacotes `@fontsource-variable`)
- Testes com o test runner nativo do Node
- Publicação automática no GitHub Pages com GitHub Actions

## Rodar localmente

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321/landing-contabilidade/
npm test         # testa recomendação, preços anuais, mensagem do WhatsApp e validação
npm run build    # gera a pasta dist/
```

## Para usar num site real

1. Troque os textos, preços (o desconto anual fica em `src/scripts/regras.ts`) e cores em `src/pages/index.astro` e `src/styles/global.css`.
2. Em `src/scripts/pagina.ts`, no envio do formulário, troque a prévia por `window.open('https://wa.me/55DDDNUMERO?text=' + encodeURIComponent(texto))`.
3. Em `astro.config.mjs`, coloque o domínio em `site` e remova `base`. Pode hospedar de graça no GitHub Pages, Cloudflare Pages ou Netlify.
