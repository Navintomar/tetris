# 🚀 How to Run Tetris Game - Step by Step

## Method 1: Using the Auto-Launcher (Easiest for Windows)

### Step 1: Double-click the launcher file
Navigate to the tetris folder and find:
- **`run-game.bat`** (for Command Prompt/Windows)
- **`run-game.ps1`** (for PowerShell users)

Double-click it. The script will:
1. ✅ Check if Node.js is installed
2. ✅ Install dependencies automatically (if needed)
3. ✅ Start the game server
4. ✅ Tell you where to open the game

### Step 2: Open your browser
Copy and paste in your browser address bar:
```
http://localhost:3000/
```

**That's it! The game is running!** 🎉

---

## Method 2: Manual Command Line (All Platforms)

### For Windows (Command Prompt):

**Step 1:** Press `Windows Key + R`, type `cmd`, and press Enter

**Step 2:** Type these commands one by one:
```batch
cd c:\tetris
npm install
npm run dev
```

**Step 3:** Open browser to `http://localhost:3000/`

---

### For Mac (Terminal):

**Step 1:** Press `Command + Space`, type `Terminal`, press Enter

**Step 2:** Type these commands:
```bash
cd /path/to/tetris
npm install
npm run dev
```

**Step 3:** Open browser to `http://localhost:3000/`

---

### For Linux (Terminal):

**Step 1:** Open your terminal

**Step 2:** Type these commands:
```bash
cd /path/to/tetris
npm install
npm run dev
```

**Step 3:** Open browser to `http://localhost:3000/`

---

## What Each Command Does

| Command | Purpose |
|---------|---------|
| `cd c:\tetris` | Navigate to the game folder |
| `npm install` | Download and install dependencies (run once) |
| `npm run dev` | Start the development server |

---

## ✅ Signs the Game is Running

You should see in the terminal:
```
  VITE v5.4.21  ready in 1061 ms

  ➜  Local:   http://localhost:3000/
```

If you see this, the game is ready! Go to `http://localhost:3000/` in your browser.

---

## 🎮 Once the Game Loads

### You should see:
- ✨ The title "TETRIS" at the top
- 🎯 The game board in the center
- 📦 HOLD box on the left
- 🔼 NEXT box on the right
- 📊 Score, Level, Lines display
- 🎮 Control buttons (on mobile) or use keyboard

### The game is ready to play!
- Use arrow keys to move (desktop)
- Use buttons or swipes (mobile)
- Get the highest score!

---

## ❌ Troubleshooting

### Problem: "Node.js is not installed"
**Solution:**
1. Download from https://nodejs.org/
2. Install it (accept all defaults)
3. Restart your terminal
4. Try again

### Problem: "Cannot find module 'phaser'"
**Solution:**
1. Delete the `node_modules` folder (if it exists)
2. Run `npm install` again
3. Wait for it to complete

### Problem: "Port 3000 is already in use"
**Solution:**
- Method 1: Close other applications using the port
- Method 2: Stop any previous `npm run dev` sessions
- Method 3: Open a different terminal window

### Problem: Game page won't load
**Solution:**
1. Refresh the browser (Ctrl+R or Cmd+R)
2. Clear browser cache
3. Try a different browser
4. Make sure terminal shows "ready" message

### Problem: Keyboard controls not working
**Solution:**
1. Click on the game board to focus it
2. Use the arrow keys
3. Try the on-screen buttons instead

---

## 🛑 When You're Done Playing

### To stop the server:
1. Go to the terminal where you ran `npm run dev`
2. Press **Ctrl + C** (Windows/Linux) or **Command + C** (Mac)
3. Type **Y** and press Enter when asked

The game will stop and the terminal will be available again.

---

## 🎮 Playing the Game

Once loaded, you'll see the Tetris board. Here's how to play:

### Desktop Controls:
- **← / →** - Move left/right
- **↑** - Rotate
- **↓** - Soft drop
- **SPACE** - Hard drop
- **Z / C** - Hold piece
- **ENTER** - Restart

### Mobile Controls:
- Use the touch buttons below the game
- Or swipe on the game board:
  - Swipe left/right to move
  - Swipe up to rotate
  - Swipe down to drop

### Goal:
- Complete full horizontal lines to clear them
- Get the highest score possible
- Don't let blocks reach the top!

---

## 📊 Game Information

- **Scoring**: 1 line = 40pts, 2 lines = 100pts, 3 lines = 300pts, 4 lines = 1200pts
- **Difficulty**: Game speeds up every 10 lines cleared
- **Features**: Hold piece, next preview, difficulty progression

---

## 🎯 Next Steps

After playing and having fun:

### Build for production:
```bash
npm run build
```

### Deploy online:
- Vercel (easiest)
- Netlify
- GitHub Pages
- Any static hosting

---

## Quick Reference Card

```
START GAME:
  Windows:  Double-click run-game.bat
  Mac/Linux: Run: npm run dev
            Then: Open http://localhost:3000/

CONTROLS:
  Desktop:  Arrow Keys + Space
  Mobile:   Touch Buttons or Swipe

STOP GAME:
  Press: Ctrl+C (or Cmd+C on Mac)

NEED HELP:
  Read: QUICK_START.md (detailed guide)
  Read: MOBILE_CONTROLS.md (controls)
  Read: README.md (project info)
```

---

## Success! 🎉

You now know how to:
- ✅ Set up the Tetris game
- ✅ Run it on your computer
- ✅ Play it
- ✅ Stop it when done

**Enjoy the game!** 🕹️
