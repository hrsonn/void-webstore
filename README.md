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

### Less is everything.

<br>

![Preview](./assets/images/preview.png)

<br>

[![Repository](https://img.shields.io/badge/repository-void--webstore-0a0a0a?style=flat-square&logo=github&logoColor=white)](https://github.com/hrsonn/void-webstore)

![HTML5](https://img.shields.io/badge/HTML5-minimal-black?style=flat-square&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-monochrome-black?style=flat-square&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-black?style=flat-square&logo=javascript)

![Dependencies](https://img.shields.io/badge/dependencies-0-black?style=flat-square)
![Frameworks](https://img.shields.io/badge/frameworks-none-black?style=flat-square)
![Status](https://img.shields.io/badge/status-active-black?style=flat-square)

</div>

---

## Overview

VOID is an alternative streetwear webstore concept focused on minimalism, dark aesthetics, and immersive interaction design.

Built entirely with vanilla technologies, the project explores how far a modern e-commerce experience can go without frameworks, libraries, or dependencies.

The visual direction follows a monochrome identity:
oversized silhouettes, restrained typography, sharp spacing, and interface reduction.

---

## Purpose

This project was created to demonstrate:

- Strong front-end fundamentals
- UI/UX consistency without frameworks
- Clean architecture using pure HTML, CSS, and JavaScript
- Minimalist interaction design
- High visual identity with low technical overhead

---

## Preview

<div align="center">

| Home | Product |
|---|---|
| ![](./assets/images/home-preview.png) | ![](./assets/images/product-preview.png) |

</div>

---

## Stack

```txt
HTML5
CSS3
Vanilla JavaScript
LocalStorage API
ViaCEP API
````

---

## Features

* Scroll snap navigation
* Dynamic product filtering
* Persistent shopping cart
* CEP auto-fill with ViaCEP
* Product gallery interactions
* Review carousel
* FAQ accordion system
* IntersectionObserver reveal animations
* Toast notification system
* Fully responsive layout

---

## Design System

### Palette

```css
:root {
  --bg: #0a0a0a;
  --surface: #111111;
  --surface-alt: #1a1a1a;

  --border: #2a2a2a;

  --text-primary: #f0f0f0;
  --text-muted: #888888;

  --accent: #ffffff;
  --accent-dim: rgba(255,255,255,0.08);
}
```

### Typography

| Role    | Font        | Usage                   |
| ------- | ----------- | ----------------------- |
| Display | Anton       | Headlines / branding    |
| Body    | DM Sans     | Interface & readability |
| Accent  | Great Vibes | Brand signature         |

---

## Project Structure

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

## Technical Decisions

| Decision                  | Reason                                         |
| ------------------------- | ---------------------------------------------- |
| Vanilla-only architecture | Stronger control and zero abstraction overhead |
| Single CSS file           | Easier maintenance and styling consistency     |
| Single JS file            | Centralized logic and lightweight structure    |
| localStorage cart         | Fast interaction without authentication        |
| Scroll snap               | Immersive navigation with minimal JS           |
| No dependencies           | Reduced bloat and improved simplicity          |

---

## Performance Goals

```txt
• Zero dependencies
• Lightweight rendering
• Minimal DOM complexity
• Responsive-first approach
• No framework overhead
• Fast initial load
```

---

## Getting Started

```bash
# clone repository
git clone https://github.com/hrsonn/void-webstore.git

# enter project
cd void-webstore

# run locally
open index.html
```

No build process.
No package manager.
No configuration.

---

## Future Backlog

| Module         | Planned Implementation   |
| -------------- | ------------------------ |
| Authentication | JWT / OAuth              |
| Payments       | Mercado Pago integration |
| Shipping       | Correios API             |
| Products       | Dynamic CRUD system      |
| Orders         | Full order pipeline      |
| Admin          | Metrics dashboard        |

---

## Author

Built by **hrsonn**
Front-end developer focused on clean interfaces,
minimal systems, and intentional design.

<br>

[![GitHub](https://img.shields.io/badge/@hrsonn-black?style=flat-square\&logo=github)](https://github.com/hrsonn)

---

<div align="center">

```txt
NO LABELS. NO NOISE. JUST VOID.
```

</div>
