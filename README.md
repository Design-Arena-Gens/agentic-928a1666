# Alien Escape - AI Motion Canvas

This project renders a looping AI-inspired video scene where a weeping alien sprints through a neon wasteland while axe-wielding humans give chase. The effect is achieved with a fully custom HTML5 canvas animation wrapped inside a modern Next.js site to make deployment to Vercel frictionless.

## 🚀 Getting Started

### Prerequisites

- [Node.js 18+](https://nodejs.org/)
- [npm](https://www.npmjs.com/)

### Install & Run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` and the animation will begin automatically.

### Production Build

```bash
npm run build
npm start
```

## 🧩 Project Layout

```
├── app/
│   ├── components/AlienScene.js   # Canvas animation logic
│   ├── globals.css                # Application-wide styling
│   └── page.js                    # Landing page layout
├── next.config.mjs
├── package.json
└── README.md
```

## ✨ Highlights

- Custom canvas animation with layered background, parallax stars, and dynamic tears.
- Responsive, center-aligned layout optimized for desktop and mobile.
- Zero external textures or video files—everything is rendered programmatically for a true AI-art vibe.

Feel free to remix the story, color palette, or choreography to craft your own sci-fi chase sequence.
