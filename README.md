# Next.js Developer Portfolio

A sleek, responsive, and performance-optimized single-page personal portfolio built using **Next.js 14 (App Router)** and **Tailwind CSS**.

## 🚀 Features Built

*   **Navigation Bar**: Persistent header featuring a clean brand identity logo and interactive smooth-scrolling links.
*   **Hero Section**: High-impact introduction area utilizing sharp typography, dynamic call-to-action buttons, and modern layout accents.
*   **Experience & Services Section**: Clean stacked list highlighting past career checkpoints and core technical specialities.
*   **Portfolio Grid**: A highly optimized visual dynamic showcase featuring custom project title headers and fluid, responsive hover-animated **Image Thumbnails**.
*   **Contact Form**: Production-ready minimalist message submission interface.

## 🛠️ Technical Implementation

### Next.js Image Optimization
Project thumbnails are fully optimized using native `<Image />` tags instead of generic HTML elements. Features include:
*   Fluid responsive breakpoints (`sizes`).
*   Intelligent lazy loading with explicit lazy exemptions (`priority`) for faster initial above-the-fold content painting.
*   Configured remote asset security patterns inside `next.config.mjs` to fetch images securely from third-party APIs.

### Layout & Animations
*   Built entirely on a custom layout grid powered by **Tailwind CSS Grid & Flexbox**.
*   Fluid user transitions using modern utility classes (`transition-transform`, `duration-500`, `ease-out`).

---

## 💻 Getting Started

### 1. Installation
Clone the repository, shift directory, and install dependencies:
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
