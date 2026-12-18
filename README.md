# Landing page para escritório de contabilidade (Astro + Tailwind)

Página de vendas para um escritório de contabilidade online que atende MEI e pequenas empresas. O objetivo da página é gerar pedidos de proposta pelo WhatsApp.

Projeto de portfólio: a empresa ("Contabilidade Exemplo"), os preços e os contatos são **fictícios**.

**Ver no ar:** https://mateusmontan.github.io/landing-contabilidade/

![Página](prints/pagina-inteira.png)

## O que tem na página

- **Seções que respondem às dúvidas de quem compra:** o que o escritório faz, como funciona, planos com preço fechado, dúvidas frequentes e contato.
- **Planos com alternância mensal/anual:** o preço com desconto é calculado na hora.
- **"Não sabe qual escolher?":** duas perguntas indicam o plano certo e destacam o card correspondente.
- **Formulário de proposta:** valida o nome e o celular com DDD (aceita com ou sem máscara) e monta a mensagem para o WhatsApp. Os botões "Quero o plano X" já preenchem o plano no formulário. Na demonstração, a mensagem aparece na tela em vez de abrir o WhatsApp.
- **Funciona no celular**, com menu fixo e botão de contato sempre visível.
- **SEO e compartilhamento:** título e descrição, Open Graph, URL canônica e dados estruturados (schema.org `AccountingService`) para o Google.
- **Acessibilidade:** link "pular para o conteúdo", foco visível, mensagens de erro ligadas aos campos e respeito a quem prefere menos animação.
- **Leve:** HTML estático gerado pelo Astro, sem framework no navegador, sem fontes externas e sem imagens pesadas.

| Planos (anual) | Formulário |
|---|---|
| ![Planos](prints/planos-anual.png) | ![Formulário](prints/formulario.png) |

## Tecnologias

- [Astro](https://astro.build) (site estático)
- [Tailwind CSS 4](https://tailwindcss.com)
- TypeScript para os scripts da página
- Testes com o test runner nativo do Node
- Publicação automática no GitHub Pages com GitHub Actions

## Rodar localmente

Requer Node 22 ou mais novo.

```bash
npm install
npm run dev      # http://localhost:4321/landing-contabilidade/
npm test         # testa a recomendação de plano e a validação do formulário
npm run build    # gera a pasta dist/
```

## Para usar num site real

1. Troque os textos, preços e cores em `src/pages/index.astro` e `src/styles/global.css`.
2. Em `src/scripts/pagina.ts`, no envio do formulário, troque a prévia por `window.open('https://wa.me/55DDDNUMERO?text=' + encodeURIComponent(texto))`.
3. Em `astro.config.mjs`, coloque o domínio em `site` e remova `base`. Pode hospedar de graça no GitHub Pages, Cloudflare Pages ou Netlify.
