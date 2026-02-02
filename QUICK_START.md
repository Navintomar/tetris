# 🎮 Tetris Game - Quick Start Guide

## Prerequisites

Make sure you have these installed on your computer:
- **Node.js** (version 14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Check if Node.js is installed:
```bash
node --version
npm --version
```

---

## Step 1: Open Terminal/Command Prompt

### On Windows:
1. Press **Windows Key + R**
2. Type `cmd` or `powershell`
3. Press **Enter**

### On Mac:
1. Press **Command + Space**
2. Type `Terminal`
3. Press **Enter**

### On Linux:
Open your terminal application

---

## Step 2: Navigate to the Tetris Game Folder

```bash
cd c:\tetris
```

*(If you're on Mac/Linux, use the appropriate path to the tetris folder)*

---

## Step 3: Install Dependencies

Run this command once to install required packages:

```bash
npm install
```

Wait for it to complete (you'll see a list of installed packages).

---

## Step 4: Start the Development Server

```bash
npm run dev
```

You should see output like:
```
  VITE v5.4.21  ready in 1061 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

---

## Step 5: Open the Game in Your Browser

1. **Copy the URL**: `http://localhost:3000/`
2. **Open your web browser** (Chrome, Firefox, Safari, Edge, etc.)
3. **Paste the URL** in the address bar
4. **Press Enter**

The Tetris game should now load! 🎉

---

## How to Play

### 🎮 Desktop Controls (Keyboard)

| Key | Action |
|-----|--------|
| **← Arrow Left** | Move piece left |
| **→ Arrow Right** | Move piece right |
| **↑ Arrow Up** | Rotate piece |
| **↓ Arrow Down** | Soft drop (slow drop) |
| **SPACE** | Hard drop (instant drop) |
| **Z or C** | Hold piece |
| **ENTER** | Restart game (when game over) |

### 📱 Mobile Controls (Phone/Tablet)

If playing on a mobile device, use the on-screen buttons:
- **← LEFT** - Move left
- **RIGHT →** - Move right
- **↻ ROTATE** - Rotate piece
- **⬇ DROP** - Soft drop
- **⬇ HARD DROP** - Hard drop
- **⏸ HOLD** - Hold current piece

**OR** swipe on the game board:
- Swipe **left/right** to move
- Swipe **up** to rotate
- Swipe **down** to drop

---

## Game Rules

### 🎯 Objective
- Stack falling Tetromino pieces
- Complete full horizontal lines to clear them
- Don't let pieces reach the top
- Get the highest score possible

### 📊 Scoring System
- **1 Line**: 40 × Level
- **2 Lines**: 100 × Level
- **3 Lines**: 300 × Level
- **4 Lines (Tetris)**: 1200 × Level

### 📈 Difficulty
- Level increases every 10 lines cleared
- Game speed increases with each level
- Maximum speed limit (doesn't get impossible)

---

## Game Features

✨ **Professional Layout**
- HOLD box (left side)
- Main game board (center)
- NEXT piece preview (right side)
- Score, Level, Lines display

🎨 **Beautiful Design**
- Modern gradient background
- Responsive to all screen sizes
- Works on desktop, tablet, and phone

🎮 **Multiple Control Methods**
- Keyboard controls (desktop)
- Touch buttons (mobile)
- Swipe gestures (mobile)

---

## Stopping the Game

To stop the development server:

1. Go to the terminal/command prompt
2. Press **Ctrl + C** (Windows/Linux) or **Command + C** (Mac)
3. Type **Y** and press **Enter** when asked

---

## Troubleshooting

### "npm: command not found"
- **Solution**: Node.js is not installed. Download and install from https://nodejs.org/

### "Cannot find module"
- **Solution**: Run `npm install` in the tetris folder

### Port 3000 already in use
- **Solution 1**: Close other applications using port 3000
- **Solution 2**: Stop any previous `npm run dev` sessions

### Game doesn't load
- **Solution 1**: Refresh the browser (Ctrl+R or Cmd+R)
- **Solution 2**: Clear browser cache (Ctrl+Shift+Delete)
- **Solution 3**: Try a different browser

### Keyboard controls not working
- **Solution**: Click on the game board first to give it focus

---

## Next Steps

After playing:

### 📦 Building for Production
To create a production build:
```bash
npm run build
```

### 🌐 Deploying Online
The game can be deployed to:
- **Vercel** (recommended - free tier available)
- **Netlify** (free tier available)
- **GitHub Pages** (free)
- **Any static hosting service**

---

## Game Tips & Tricks

💡 **Get a High Score**
1. Plan ahead - watch the NEXT piece preview
2. Use the HOLD feature strategically
3. Try to complete 4-line Tetris combos for maximum points
4. Don't rush - precision is key

🎮 **Pro Tips**
- Clear lines at the bottom first
- Keep the left or right side empty for I-pieces
- Use HOLD to save difficult pieces
- Watch for upcoming pieces in the NEXT box

---

## Still Having Issues?

1. Make sure you're in the correct folder: `c:\tetris`
2. Make sure you ran `npm install`
3. Check that port 3000 is not blocked
4. Try restarting your terminal
5. Try a different browser

**Need more help?** All documentation files are in the tetris folder:
- `MOBILE_IMPROVEMENTS.md` - Technical improvements
- `MOBILE_CONTROLS.md` - Control guide
- `CHANGELOG.md` - What was changed
- `README.md` - Project overview

---

## Have Fun! 🎉

Now you should be able to run and play the Tetris game!

**Happy gaming!** 🕹️
