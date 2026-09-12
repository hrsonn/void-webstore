<!--
██╗   ██╗ ██████╗ ██╗██████╗
██║   ██║██╔═══██╗██║██╔══██╗
██║   ██║██║   ██║██║██║  ██║
╚██╗ ██╔╝██║   ██║██║██║  ██║
 ╚████╔╝ ╚██████╔╝██║██████╔╝
  ╚═══╝   ╚═════╝ ╚═╝╚═════╝
-->

<div align="center">

# V O I D

### Menos é tudo.

<br>

![Preview](./assets/images/preview.png)

<br>

[![Repositório](https://img.shields.io/badge/reposit%C3%B3rio-void--webstore-0a0a0a?style=flat-square&logo=github&logoColor=white)](https://github.com/hrsonn/void-webstore)
[![Autor](https://img.shields.io/badge/autor-hrsonn-0a0a0a?style=flat-square&logo=github&logoColor=white)](https://github.com/hrsonn)
[![Licença](https://img.shields.io/badge/licen%C3%A7a-n%C3%A3o%20definida-0a0a0a?style=flat-square)](#licença)

<br>

![HTML5](https://img.shields.io/badge/HTML5-minimalista-0a0a0a?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-monocrom%C3%A1tico-0a0a0a?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-0a0a0a?style=flat-square&logo=javascript&logoColor=white)
![Depend%C3%AAncias](https://img.shields.io/badge/depend%C3%AAncias-0-0a0a0a?style=flat-square)
![Frameworks](https://img.shields.io/badge/frameworks-nenhum-0a0a0a?style=flat-square)
![Status](https://img.shields.io/badge/status-ativo-0a0a0a?style=flat-square)

</div>

---

<div align="center">

**[Visão Geral](#visão-geral)** · **[Propósito](#propósito)** · **[Preview](#preview)** · **[Funcionalidades](#funcionalidades)** · **[Stack](#stack)** · **[Design System](#design-system)** · **[Estrutura](#estrutura-do-projeto)** · **[Como Rodar](#como-rodar)** · **[Roadmap](#próximos-passos)**

</div>

---

## Visão Geral

**VOID** é um conceito alternativo de loja virtual de streetwear focado em minimalismo, estética escura e design de interação imersivo.

Construído inteiramente com tecnologias vanilla, o projeto explora até onde uma experiência de e-commerce moderna pode ir sem frameworks, bibliotecas ou dependências.

A direção visual segue uma identidade monocromática — silhuetas ampliadas, tipografia contida, espaçamento preciso e redução de interface.

<br>

> Sem frameworks. Sem ruído. Só VOID.

---

## Propósito

Este projeto foi criado para demonstrar:

- Fundamentos sólidos de front-end
- Consistência de UI/UX sem frameworks
- Arquitetura limpa usando HTML, CSS e JavaScript puros
- Design de interação minimalista
- Identidade visual forte com baixo overhead técnico

---

## Preview

<div align="center">

| Home | Produto |
|:---:|:---:|
| ![Preview da home](./assets/images/home-preview.png) | ![Preview do produto](./assets/images/product-preview.png) |

</div>

---

## Funcionalidades

| Categoria | Detalhes |
|---|---|
| Navegação | Scroll snap entre seções, animações de revelação com IntersectionObserver |
| Compras | Filtro dinâmico de produtos, carrinho persistente via `localStorage` |
| Checkout | Preenchimento automático de endereço com a API do ViaCEP |
| Conteúdo | Galeria de produtos interativa, carrossel de avaliações, FAQ em acordeão |
| Feedback | Sistema de notificações toast |
| Layout | Totalmente responsivo, com abordagem mobile-first |

---

## Stack

```txt
HTML5
CSS3
JavaScript Vanilla
LocalStorage API
API ViaCEP
```

Sem ferramentas de build. Sem gerenciador de pacotes. Sem bundler. Só o navegador.

---

## Design System

### Paleta

```css
:root {
  --bg: #0a0a0a;
  --surface: #111111;
  --surface-alt: #1a1a1a;

  --border: #2a2a2a;

  --text-primary: #f0f0f0;
  --text-muted: #888888;

  --accent: #ffffff;
  --accent-dim: rgba(255, 255, 255, 0.08);
}
```

### Tipografia

| Papel | Fonte | Uso |
|---|---|---|
| Display | Anton | Títulos / branding |
| Corpo | DM Sans | Interface e legibilidade |
| Destaque | Great Vibes | Assinatura da marca |

---

## Estrutura do Projeto

```txt
void-webstore
│
├── index.html
├── home.html
├── shop.html
├── product.html
├── product-boxy.html
├── product-longsleeve.html
├── about.html
├── reviews.html
├── cart.html
├── checkout.html
├── contact.html
├── 404.html
│
├── css
│   └── styles.css
│
├── js
│   └── main.js
│
└── assets
    ├── images
    └── icons
```

---

## Decisões Técnicas

| Decisão | Motivo |
|---|---|
| Arquitetura 100% vanilla | Mais controle e zero overhead de abstração |
| Um único arquivo CSS | Manutenção mais fácil e consistência de estilo |
| Um único arquivo JS | Lógica centralizada e estrutura enxuta |
| Carrinho em `localStorage` | Interação rápida sem necessidade de autenticação |
| Scroll snap | Navegação imersiva com JS mínimo |
| Zero dependências | Menos peso e mais simplicidade |

---

## Metas de Performance

```txt
• Zero dependências
• Renderização leve
• DOM com complexidade mínima
• Abordagem responsive-first
• Sem overhead de framework
• Carregamento inicial rápido
```

---

## Como Rodar

```bash
# clone o repositório
git clone https://github.com/hrsonn/void-webstore.git

# entre na pasta do projeto
cd void-webstore

# rode localmente — é só abrir
open index.html
```

Sem processo de build. Sem gerenciador de pacotes. Sem configuração.

---

## Próximos Passos

| Módulo | Implementação Planejada |
|---|---|
| Autenticação | JWT / OAuth |
| Pagamentos | Integração com Mercado Pago |
| Frete | API dos Correios |
| Produtos | Sistema CRUD dinâmico |
| Pedidos | Pipeline completo de pedidos |
| Admin | Dashboard de métricas |

---

## Licença

<!-- Se o projeto tiver uma licença, troque a linha abaixo pelo badge correspondente (ex: MIT, GPL-3.0) e adicione um arquivo LICENSE na raiz do repo. -->

Este projeto atualmente não possui uma licença definida. Todos os direitos reservados ao autor, salvo indicação em contrário.

---

## Autor

Feito por **hrsonn** — desenvolvedor front-end focado em interfaces limpas, sistemas minimalistas e design intencional.

Com a colaboração de **vitorjohnny**, que ajudou no desenvolvimento do projeto.

<br>

[![GitHub](https://img.shields.io/badge/@hrsonn-0a0a0a?style=flat-square&logo=github&logoColor=white)](https://github.com/hrsonn)
[![GitHub](https://img.shields.io/badge/@vitorjohnny-0a0a0a?style=flat-square&logo=github&logoColor=white)](https://github.com/vitorjohnny)

---

<div align="center">

```txt
SEM RÓTULOS. SEM RUÍDO. SÓ VOID.
```

</div>
