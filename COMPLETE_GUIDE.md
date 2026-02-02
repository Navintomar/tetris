# 🎮 TETRIS GAME - COMPLETE SETUP & PLAY GUIDE

## ⏱️ Time Required: ~5 minutes

---

## 🔧 PREREQUISITE CHECK

Before starting, make sure you have Node.js installed.

### Check if installed:

**Windows (Command Prompt):**
```cmd
node --version
npm --version
```

**Mac/Linux (Terminal):**
```bash
node --version
npm --version
```

### Expected output:
```
v18.0.0  (or higher)
9.0.0    (or higher)
```

### If NOT installed:
1. Go to: https://nodejs.org/
2. Download the LTS version (Long Term Support)
3. Run the installer
4. Accept all defaults
5. Restart your computer
6. Continue below

---

## ✅ STEP-BY-STEP SETUP & RUN

### OPTION 1: Windows Users (Recommended - Easiest)

#### Step 1: Find the game folder
- Open File Explorer
- Navigate to: `C:\tetris`

#### Step 2: Run the launcher
- Look for file: **`run-game.bat`**
- Double-click it
- Wait for command window to appear

#### Step 3: Let it install (first time only)
- Script will check Node.js
- Script will install dependencies
- You'll see status messages like:
  ```
  [1/3] Checking Node.js... OK
  [2/3] Installing dependencies...
  [3/3] Starting development server...
  ```

#### Step 4: Open the game
- Look in the command window for: `http://localhost:3000/`
- Open your web browser (Chrome, Firefox, etc.)
- Paste this URL in the address bar: `http://localhost:3000/`
- Press Enter

**🎉 Game is now running!**

---

### OPTION 2: Command Prompt/Terminal (All Systems)

#### Step 1: Open Command Prompt
**Windows:**
- Press: `Windows Key + R`
- Type: `cmd`
- Press: `Enter`

**Mac:**
- Press: `Command + Space`
- Type: `Terminal`
- Press: `Enter`

**Linux:**
- Open Terminal application

#### Step 2: Go to the game folder
```bash
cd c:\tetris
```

(On Mac: `cd /path/to/tetris`)
(On Linux: `cd /path/to/tetris`)

#### Step 3: Install dependencies (first time only)
```bash
npm install
```

Wait for it to complete (1-2 minutes). You'll see:
```
added 123 packages in 45s
```

#### Step 4: Start the game
```bash
npm run dev
```

You should see:
```
  VITE v5.4.21  ready in 1061 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

#### Step 5: Open browser
- Open your browser
- Type in address bar: `http://localhost:3000/`
- Press Enter

**🎉 Game is now running!**

---

### OPTION 3: PowerShell (Windows Users)

#### Step 1: Open PowerShell as Administrator
- Right-click Windows menu
- Click "Windows PowerShell (Admin)"

#### Step 2: Go to game folder
```powershell
cd c:\tetris
```

#### Step 3: Run the launcher
```powershell
.\run-game.ps1
```

If you get an error, run this first:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

#### Step 4: Follow the script
- It will install if needed
- Game will start automatically

#### Step 5: Open browser to `http://localhost:3000/`

---

## 🎮 NOW PLAY THE GAME!

### When the game loads, you should see:

```
        ┌─────────────────────┐
        │       TETRIS        │
        └─────────────────────┘
    
    HOLD │   MAIN GAME   │ SCORE
         │    BOARD      │ LEVEL
         │   (10x20)     │ LINES
         │               │ NEXT
         └───────────────┘
    
    [← LEFT] [RIGHT →]
    [↻ ROTATE] [⬇ DROP]
    [⬇ HARD DROP]
    [↻ RESTART]
```

### Controls:

**Desktop (Keyboard):**
```
← / → Arrow Keys  = Move Left/Right
↑ Arrow Key       = Rotate
↓ Arrow Key       = Soft Drop
SPACE             = Hard Drop
Z or C            = Hold Piece
ENTER             = Restart
```

**Mobile (Touch Buttons or Swipe):**
```
Tap buttons on screen for actions
OR
Swipe left/right  = Move
Swipe up          = Rotate
Swipe down        = Drop
```

---

## 🎯 GAME RULES

### Objective:
1. Blocks fall from top
2. Arrange them to complete horizontal lines
3. Complete lines disappear and earn points
4. Don't let blocks reach the top!

### Features:
- **HOLD**: Save a piece for later (use Z key or HOLD button)
- **NEXT**: See next piece coming
- **Scoring**: Get more points as you level up
- **Difficulty**: Game gets faster every 10 lines cleared

### Points:
```
1 Line Cleared  = 40 × Current Level
2 Lines Cleared = 100 × Current Level
3 Lines Cleared = 300 × Current Level
4 Lines Cleared = 1200 × Current Level (TETRIS!)
```

---

## 💡 TIPS FOR PLAYING

1. **Look ahead**: Check the NEXT box to plan
2. **Use HOLD**: Save pieces for tough situations
3. **Build patterns**: Try to complete 4-line Tetris for big points
4. **Keep space**: Leave one side open for long I-pieces
5. **Don't rush**: Speed comes with practice

---

## 🛑 STOPPING THE GAME

When done playing:

1. Go back to the terminal/command prompt
2. Press: `Ctrl + C` (or `Cmd + C` on Mac)
3. The terminal will ask: `Terminate batch job (Y/N)?`
4. Type: `Y`
5. Press: `Enter`

The game is now stopped.

---

## ❌ TROUBLESHOOTING

### "Node is not installed"
```
✓ Install from: https://nodejs.org/
✓ Restart computer after installing
✓ Try again
```

### "npm command not found"
```
✓ Node.js wasn't installed correctly
✓ Try uninstalling and reinstalling
✓ Make sure to restart after install
```

### "npm install keeps failing"
```
✓ Delete the node_modules folder
✓ Run: npm install again
✓ If still failing, restart computer
```

### "Port 3000 is already in use"
```
✓ Close other applications
✓ Stop any previous npm run dev sessions
✓ Try a different terminal window
✓ Wait 30 seconds and try again
```

### "Browser won't load the page"
```
✓ Make sure URL is: http://localhost:3000/
✓ Refresh page: Ctrl+R (or Cmd+R)
✓ Clear browser cache: Ctrl+Shift+Delete
✓ Try a different browser
```

### "Keyboard controls don't work"
```
✓ Click on the game board
✓ Try using the buttons instead
✓ Refresh the page
```

### "On mobile, buttons don't appear"
```
✓ The game detects mobile automatically
✓ Try refreshing page
✓ Make sure browser allows JavaScript
✓ Try a different browser
```

---

## 📱 WORKS ON

- ✅ Windows (10, 11)
- ✅ Mac (Monterey and newer)
- ✅ Linux (Ubuntu, etc.)
- ✅ iPhones & iPads
- ✅ Android phones & tablets
- ✅ Any modern web browser

---

## 🚀 EXTRA: BUILD FOR PRODUCTION

After you're done playing, if you want to deploy the game online:

```bash
npm run build
```

This creates an optimized version in the `dist` folder that you can upload to:
- **Vercel** (recommended, free tier available)
- **Netlify** (free tier available)
- **GitHub Pages** (free)
- Any static hosting service

---

## ✨ WHAT'S NEW

Your version of Tetris includes:

✅ Professional layout (like official Tetris.com)
✅ HOLD and NEXT pieces
✅ Mobile-friendly with touch buttons
✅ Swipe gesture controls
✅ Responsive design (works on all devices)
✅ Beautiful modern UI
✅ Score/Level/Lines tracking
✅ Progressive difficulty
✅ Smooth animations

---

## 📚 MORE HELP

If you need more details:
- **HOW_TO_RUN.md** - Detailed step-by-step
- **QUICK_START.md** - Comprehensive tutorial
- **MOBILE_CONTROLS.md** - All controls explained
- **QUICK_REFERENCE.txt** - Quick lookup card

---

## 🎉 YOU'RE READY!

Now:
1. ✅ You know how to run the game
2. ✅ You know how to play
3. ✅ You know the controls
4. ✅ You can troubleshoot issues

**Go run the game and have fun!** 🕹️

---

## 🆘 LAST RESORT

If everything fails:

1. Uninstall Node.js completely
2. Delete the tetris folder
3. Download fresh from: https://github.com/
4. Reinstall Node.js
5. Try again from scratch

Or ask for help with:
- Specific error messages
- Your operating system
- What you've already tried

---

**Happy Gaming!** 🎮🎉
