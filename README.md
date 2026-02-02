# 🎮 TETRIS - Professional Edition

A modern, fully-responsive Tetris game built with **TypeScript**, **Phaser 3**, and **Vite**. Features professional UI design, strategic HOLD mechanic, NEXT piece preview, and comprehensive mobile support.

**[Play Now](#how-to-play) | [Features](#-features) | [Controls](#-controls)**

---

## ✨ Features

### Core Gameplay
- ✅ Classic Tetris mechanics with 7 tetromino pieces
- ✅ **HOLD piece** system - Save and swap pieces strategically
- ✅ **NEXT piece** preview - Plan ahead
- ✅ Line clearing with scoring multipliers
- ✅ Progressive difficulty (10 levels+)
- ✅ Game over detection and restart

### User Interface
- ✅ **Professional three-panel layout** (HOLD | Game | NEXT + Stats)
- ✅ **Color-coded statistics** (Score in yellow, Level in red, Lines in cyan)
- ✅ **Fully responsive design** (Desktop, Tablet, Mobile)
- ✅ **Auto-responsive** layout adapts to screen size
- ✅ Modern visual design with smooth animations
- ✅ Clean visual hierarchy and spacing

### Input Methods
- ✅ **Keyboard controls** - Arrow keys, Space, Z/C for hold
- ✅ **Touch buttons** - Auto-appear on mobile devices
- ✅ **Swipe gestures** - Natural touch controls (left/right/up/down)
- ✅ **Hybrid input** - Seamless keyboard + touch support

### Mobile Optimization
- ✅ **Touch-friendly buttons** (minimum 36px)
- ✅ **Swipe gesture support** with configurable threshold
- ✅ **Portrait & landscape** orientation support
- ✅ **Auto device detection** - Controls adjust automatically
- ✅ **Responsive typography** - Readable on all sizes
- ✅ **Optimized performance** - Smooth 60 FPS on mobile

---

## 🎮 How to Play

### Objective
Clear as many lines as possible by completing horizontal rows of blocks!

### Controls

#### ⌨️ Keyboard (All Devices)
| Key | Action |
|-----|--------|
| **← →** | Move piece left/right |
| **↑** | Rotate piece |
| **↓** | Soft drop (faster descent) |
| **SPACE** | Hard drop (instant placement) |
| **Z or C** | Hold piece (save for later) |
| **ENTER** | Restart game (after game over) |

#### 📱 Mobile Touch Controls
- **Left/Right Buttons** - Move piece
- **Rotate Button** - Rotate piece
- **Drop Button** - Soft drop
- **Hard Drop Button** - Instant placement
- **Hold Button** - Save piece
- **Swipe Gestures** - Swipe left/right/up/down on game board

---

## 🎯 Scoring System

| Action | Points |
|--------|--------|
| 1 Line | 40 × Level |
| 2 Lines | 100 × Level |
| 3 Lines | 300 × Level |
| 4 Lines (Tetris!) | 1200 × Level |
| Hard Drop Bonus | +1 per block dropped |

### Difficulty Progression
- **Level 1:** Normal speed
- **Every 10 lines:** Level increases, game speeds up
- **Speed increase:** -30ms per level (minimum 100ms)
- **Higher levels = Higher scores possible**

### Strategy Tips
1. Use HOLD strategically to save pieces
2. Watch the NEXT preview to plan
3. Build wells for T-spins
4. Complete multiple lines for bonus multipliers
5. Stay calm - focus on long-term strategy!

---

## 🛠️ Development

### Prerequisites
- **Node.js** v16 or higher
- **npm** (comes with Node.js)

### Installation

```bash
# Clone or navigate to project directory
cd tetris

# Install dependencies
npm install
```

### Development Server

```bash
npm run dev
```

- Opens game at `http://localhost:3000`
- Hot module replacement (HMR) for instant updates
- Perfect for testing and development

### Production Build

```bash
npm run build
```

- Creates optimized build in `dist/` folder
- Minified and bundled code
- Ready for deployment

### Preview Production Build

```bash
npm run preview
```

- Serves the production build locally
- Verify build works before deploying

---

## 📁 Project Structure

```
tetris/
├── index.html                 # Main HTML with professional layout
├── src/
│   ├── main.ts               # Vite entry point, Phaser config
│   ├── style.css             # Global styles (currently in HTML)
│   └── game/
│       ├── GameScene.ts      # Main game logic with HOLD/NEXT
│       ├── Grid.ts           # Game grid and collision
│       ├── Tetromino.ts      # Piece definitions
│       └── constants.ts      # Game constants
├── package.json              # Dependencies and scripts
├── vite.config.ts            # Vite configuration
├── tsconfig.json             # TypeScript configuration
└── README.md                 # This file
```

---

## 🎨 Design Features

### Professional Layout
- Three-panel design: HOLD | Game Board | NEXT + Stats
- Responsive adaptation for all screen sizes
- Clean visual hierarchy
- Modern color scheme

### Responsive Breakpoints
- **Desktop (1024px+):** Full three-column layout
- **Tablet (768px-1023px):** Horizontal arrangement
- **Mobile (<768px):** Vertical stacking with adapted controls
- **Small Mobile (<480px):** Ultra-compact layout

### Color Scheme
- **Score:** Yellow (#ffff00) - High visibility
- **Level:** Red (#ff6b6b) - Visual urgency
- **Lines:** Cyan (#4ecdc4) - Progress indicator
- **Background:** Dark gradient for contrast
- **Accents:** Semi-transparent overlays for depth

---

## 📊 Browser Support

| Browser | Support | Status |
|---------|---------|--------|
| Chrome/Edge | 88+ | ✅ Full support |
| Firefox | 85+ | ✅ Full support |
| Safari | 14+ | ✅ Full support |
| iOS Safari | 12+ | ✅ Full support |
| Chrome Android | Latest | ✅ Full support |
| Samsung Internet | 14+ | ✅ Full support |

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### GitHub Pages
```bash
npm run build
# Upload dist/ folder to gh-pages branch
```

### Any Static Hosting
Simply upload the `dist/` folder contents!

---

## 📚 Documentation

- **[MOBILE_IMPROVEMENTS.md](./MOBILE_IMPROVEMENTS.md)** - Detailed mobile features
- **[WHATS_NEW.md](./WHATS_NEW.md)** - Complete feature list
- **[COMPARISON.md](./COMPARISON.md)** - Compare with official Tetris
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Technical details
- **[BEFORE_AFTER.md](./BEFORE_AFTER.md)** - Visual transformation
- **[CHANGELOG.md](./CHANGELOG.md)** - Version history

---

## 🎓 Learning Resources

This game demonstrates:
- ✅ **TypeScript** - Type-safe game development
- ✅ **Phaser 3** - Professional game framework
- ✅ **Vite** - Fast, modern build tooling
- ✅ **Responsive Design** - Mobile-first CSS
- ✅ **Touch API** - Advanced touch handling
- ✅ **Game Architecture** - Clean code patterns
- ✅ **State Management** - Game state handling

Perfect for learning game development!

---

## 🐛 Troubleshooting

### Game not loading?
- Check browser console for errors (F12)
- Ensure Node.js and npm are installed
- Try clearing browser cache
- Check that port 3000 is not in use

### Touch controls not working?
- Ensure you're on a touch-capable device
- Try refreshing the page
- Check browser console for errors
- Test on another device/browser

### Performance issues?
- Close other browser tabs
- Try different browser
- Test on newer device
- Check for JavaScript errors (F12)

---

## 🎮 Game Tips

### Beginner
1. Don't rush - take your time
2. Use HOLD to counter bad pieces
3. Keep the board relatively flat
4. Watch for double and triple line opportunities

### Intermediate
1. Build defensive wells
2. Set up for T-spins
3. Save HOLD for I-pieces
4. Manage the board height

### Advanced
1. Master complex T-spins
2. Optimize piece placement
3. Maximize line clears
4. Speed optimize for harder levels

---

## 📞 Support

- Check the documentation files
- Review the code comments
- Test on different devices
- Consult Phaser documentation at https://phaser.io

---

## 📜 License

This game is open source and free to use. Perfect for learning, modifying, and deploying!

---

## 🎉 Acknowledgments

- Inspired by the official Tetris game (https://play.tetris.com/)
- Built with [Phaser 3](https://phaser.io/)
- Powered by [Vite](https://vitejs.dev/)
- Developed with [TypeScript](https://www.typescriptlang.org/)

---

## 🚀 Get Started

```bash
# Install
npm install

# Develop
npm run dev

# Build
npm run build

# Deploy
# Upload dist/ to your hosting service
```

**Happy playing! 🎮**

Generates optimized build in `dist/` folder

## 🚀 Deployment

### Deploy to Vercel (Easiest)

1. Push code to GitHub
2. Go to vercel.com
3. Import your GitHub repository
4. Click Deploy
5. Your game is live!

### Deploy to Netlify

1. Push code to GitHub
2. Go to netlify.com
3. Connect your GitHub account
4. Select your tetris repository
5. Deploy!

## 📁 Project Structure

```
src/
├── main.ts           # Entry point
├── style.css         # Global styles
└── game/
    ├── GameScene.ts  # Main game logic
    ├── Grid.ts       # Game grid management
    ├── Tetromino.ts  # Piece logic
    └── constants.ts  # Game constants
```

## 🎨 Technologies Used

- **Phaser 3** - Game framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Fast build tool
- **HTML5/CSS3** - Frontend

## 📝 License

Free to use and modify!

## 🎉 Enjoy!

Have fun playing and challenging your friends!
