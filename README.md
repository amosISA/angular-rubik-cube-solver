# Angular Rubik's Cube Solver

<p align="center">
<svg width="800" height="200" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 200">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#06B6D4;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#3B82F6;stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="800" height="200" fill="#111827"/>
  <text x="50%" y="45%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="48" font-weight="bold" fill="url(#grad1)">
    Angular Rubik's Cube Solver
  </text>
  <text x="50%" y="65%" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#9CA3AF">
    An Interactive 3D Cube Solving Experience
  </text>
  <g transform="translate(60, 55) scale(0.8)">
    <rect x="0" y="0" width="30" height="30" fill="#DC2626" stroke="#111827" stroke-width="2"/>
    <rect x="30" y="0" width="30" height="30" fill="#2563EB" stroke="#111827" stroke-width="2"/>
    <rect x="60" y="0" width="30" height="30" fill="#FBBF24" stroke="#111827" stroke-width="2"/>
    <rect x="0" y="30" width="30" height="30" fill="#16A34A" stroke="#111827" stroke-width="2"/>
    <rect x="30" y="30" width="30" height="30" fill="#FFFFFF" stroke="#111827" stroke-width="2"/>
    <rect x="60" y="30" width="30" height="30" fill="#F97316" stroke="#111827" stroke-width="2"/>
    <rect x="0" y="60" width="30" height="30" fill="#2563EB" stroke="#111827" stroke-width="2"/>
    <rect x="30" y="60" width="30" height="30" fill="#16A34A" stroke="#111827" stroke-width="2"/>
    <rect x="60" y="60" width="30" height="30" fill="#DC2626" stroke="#111827" stroke-width="2"/>
  </g>
</svg>
</p>

An interactive Rubik's Cube solver application built with modern Angular. It features a stunning 3D cube visualizer, multiple input methods including manual color entry and camera/photo scanning, and a solving engine to display the solution steps for cubes of various sizes.

This application is a showcase of advanced web development techniques, including:
- **Modern Angular:** Built with the latest standalone components, signals for reactive state management, and zoneless change detection for optimal performance.
- **Interactive 3D Visualization:** A GPU-accelerated 3D Rubik's Cube rendered with CSS 3D transforms that you can click and drag to rotate.
- **Multiple Input Methods:**
    - **Manual Entry:** A user-friendly interface to paint the colors of each sticker on the cube's faces.
    - **Photo Upload:** Upload images of each face for automatic color detection (simulated).
    - **Camera Capture:** Use your device's camera to capture each face in real-time (simulated).
- **Configurable Solver:**
    - Supports various cube sizes, from 2x2 up to 10x10.
    - Choose from different solving algorithms (e.g., Kociemba's, CFOP).
- **Responsive Design:** A sleek, dark-themed UI built with Tailwind CSS that looks great on any device.

## Core Technologies

- **Framework:** Angular (v20+)
- **State Management:** Angular Signals
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **3D Rendering:** CSS 3D Transforms

## Development

This project is set up to run locally without any external dependencies besides Node.js.

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) (version 18 or higher) installed on your system.

### Installation

Clone the repository and install the dependencies using npm:

```bash
git clone <repository-url>
cd <repository-folder>
npm install
```

### Development Server

To start a local development server with live reloading, run the following command. The application will be available at `http://localhost:8000`.

```bash
npm start
```

### Building for Production

To create a production-ready, optimized build of the application, run:

```bash
npm run build
```

This will generate a single `index.js` file in the root directory. You can then deploy the `index.html`, `index.js`, and any other static assets to your web host. For GitHub Pages, you can simply push the contents of the root directory to your `gh-pages` branch.
