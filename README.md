# Chaotique

### A little chaos. A lot of bliss.

Chaotique is a thoughtfully designed bakery website created for a small dessert brand specialising in handcrafted brownies and cupcakes.

Inspired by the charm of French patisseries, the website combines a playful visual identity with a warm, editorial aesthetic. It provides customers with an elegant way to explore the menu, discover the story behind the brand, and place orders directly through WhatsApp.

## Overview

Chaotique aims to make discovering and ordering desserts feel just as delightful as enjoying them.

The website features a responsive layout, carefully curated product photography, subtle motion effects, and a streamlined ordering experience.

## Features

- **Elegant Landing Page** — A visually engaging hero section introducing the brand.
- **Interactive Menu** — Browse handcrafted brownies and cupcakes with product descriptions and photography.
- **Our Story** — A dedicated section sharing the inspiration behind Chaotique.
- **Custom Order Builder** — Select individual desserts or create assorted dessert boxes.
- **WhatsApp Integration** — Generate an order summary and send it directly to the bakery.
- **Frequently Asked Questions** — Find information about ordering, delivery, and payment.
- **Responsive Design** — Optimised layouts for desktop, tablet, and mobile devices.
- **Motion & Micro-interactions** — Subtle animations that enhance the browsing experience.

## Tech Stack

- React
- Vite
- Tailwind CSS
- Vanilla CSS
- Motion for React
- JavaScript

## Project Structure

```text
chaotique/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── animations/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Menu.jsx
│   │   ├── Story.jsx
│   │   ├── Order.jsx
│   │   ├── FAQ.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── pricing.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Holy-21/chaotique.git
```

Navigate to the project directory:

```bash
cd chaotique
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the website.

### Production Build

To generate an optimised production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Ordering System

Chaotique uses WhatsApp to handle customer orders.

Customers can select individual desserts or configure dessert boxes, enter their delivery details, and generate a formatted order summary that opens in WhatsApp.

The WhatsApp contact number is configured in:

```text
src/data/pricing.js
```

## Design Direction

The visual identity is built around a warm, playful palette:

- Off-white
- Chocolate brown
- Baby pink
- Sage green
- Butter yellow

The design combines expressive typography, dessert photography, generous spacing, and gentle animations to create a distinctive bakery experience.

---

**Chaotique — A little chaos. A lot of bliss.**