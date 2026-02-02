# 🚀 Quick Start Guide

## For Players: How to Play

### 1. Start the Game
```bash
npm run dev
```
Open http://localhost:3000 in your browser

### 2. Basic Controls

**Keyboard (All devices):**
- ← → : Move left/right
- ↑ : Rotate
- ↓ : Soft drop
- SPACE : Hard drop
- Z or C : Hold piece
- ENTER : Restart game

**Mobile Touch:**
- Press the colored buttons below the game
- OR swipe on the game board:
  - Swipe left/right to move
  - Swipe up to rotate
  - Swipe down to drop

### 3. Game Objective
- Complete horizontal lines to clear them
- Clear more lines = Higher score
- Reach harder levels for more points
- Use HOLD strategically to survive longer

---

## For Developers: Getting Started

### Installation
```bash
cd tetris
npm install
```

### Development
```bash
npm run dev
```
- Hot reload enabled
- Open http://localhost:3000
- Make changes, see instant updates

### Build for Production
```bash
npm run build
```
- Creates `dist/` folder
- Minified and optimized
- Ready to deploy

### Deploy
```bash
# Upload dist/ folder to:
# - Vercel
# - Netlify
# - GitHub Pages
# - Any static hosting
```

---

## Project Structure at a Glance

```
tetris/
├── index.html            ← Main game page (with layout)
├── src/
│   ├── main.ts           ← Game initialization
│   └── game/
│       ├── GameScene.ts  ← Game logic (70% of code)
│       ├── Grid.ts       ← Game grid
│       ├── Tetromino.ts  ← Pieces
│       └── constants.ts  ← Settings
└── package.json          ← Dependencies

Key files to understand:
1. index.html - UI layout and styling
2. GameScene.ts - Core gameplay logic
3. main.ts - Game configuration
```

---

## Key Features to Try

### 1. HOLD Piece
- Press Z or C (or HOLD button)
- Save your current piece
- Swap with held piece
- Strategic gameplay!

### 2. NEXT Preview
- See next piece in right sidebar
- Plan your moves ahead
- Better positioning

### 3. Mobile Controls
- Auto-appear on phones/tablets
- Tap any button to control
- Or use swipe gestures
- All controls responsive

### 4. Responsive Design
- Try on phone, tablet, desktop
- Layout adapts automatically
- Always looks great
- Touch-optimized

---

## Customization Guide

### Change Colors
Edit `index.html` in the `<style>` section:
```css
#score-display { color: #ffff00; }   /* Change to your color */
#level-display { color: #ff6b6b; }
#lines-display { color: #4ecdc4; }
```

### Adjust Game Speed
Edit `src/game/GameScene.ts`:
```typescript
this.dropSpeed = 500;  // milliseconds (lower = faster)
// Edit the formula: 500 - (level - 1) * 30
```

### Change Board Size
Edit `src/main.ts`:
```typescript
width: 300,   // Change to your size
height: 600,
```

### Modify Layout
Edit `index.html` CSS:
```css
.game-container {
  gap: 32px;  /* Change spacing */
  /* Modify layout as needed */
}
```

---

## Common Issues & Solutions

### "Port 3000 already in use"
```bash
# Use different port:
npm run dev -- --port 3001
```

### "Game doesn't load"
- Clear browser cache (Ctrl+Shift+Del)
- Check console for errors (F12)
- Try different browser
- Restart dev server

### "Touch controls not working"
- Check you're on a touch device
- Refresh browser
- Try another device
- Check for JavaScript errors (F12)

### "Game too slow/fast"
- Adjust `dropSpeed` in GameScene.ts
- Reduce other browser tabs
- Try different browser
- Check device CPU usage

---

## Understanding the Code

### Game Loop
```typescript
update(time) {
  // Called every frame (60 times/sec)
  // Check if piece should fall
  // Draw game state
}
```

### Game State
```typescript
score      // Player's points
level      // Current difficulty
linesCleared // Total lines completed
piece      // Currently falling piece
nextPiece  // Preview piece
heldPiece  // Saved piece (new!)
grid       // Game board state
```

### Main Methods
```typescript
move(dir)       // Move piece left/right
rotate()        // Rotate piece
drop()          // Soft drop (fall faster)
hardDrop()      // Hard drop (instant)
holdPiece()     // NEW: Save piece
```

---

## File Modification Guide

### To Add a New Feature

1. **Add UI Element** (index.html)
   ```html
   <button id="my-button">Click Me</button>
   ```

2. **Style It** (CSS in head)
   ```css
   #my-button {
     /* Your styles */
   }
   ```

3. **Add Logic** (GameScene.ts)
   ```typescript
   const btn = document.getElementById("my-button");
   btn.addEventListener("click", () => {
     // Your code here
   });
   ```

4. **Test It**
   - Save file
   - Hot reload happens automatically
   - Check if it works

### Example: Add Sound
1. Store sound file in `src/assets/`
2. Load in GameScene: `this.sound.add('name')`
3. Play when needed: `this.sound.play('name')`
4. Done!

---

## Deployment Checklist

- [ ] Run `npm run build`
- [ ] Check `dist/` folder created
- [ ] Run `npm run preview`
- [ ] Test game works
- [ ] Try all controls
- [ ] Test on mobile device
- [ ] Upload `dist/` to hosting
- [ ] Test live URL
- [ ] Share with friends!

---

## Learn More

### Documentation Files
- **README.md** - Full documentation
- **WHATS_NEW.md** - Feature overview
- **IMPLEMENTATION.md** - Code details
- **COMPARISON.md** - vs Official Tetris

### External Resources
- Phaser Docs: https://phaser.io/
- TypeScript: https://www.typescriptlang.org/
- Vite: https://vitejs.dev/
- MDN Web Docs: https://developer.mozilla.org/

### Next Steps
1. Play the game and have fun
2. Read the code comments
3. Try modifying something
4. Add your own features
5. Deploy your version
6. Share with others!

---

## Quick Commands Reference

```bash
# Development
npm install              # Install dependencies
npm run dev             # Start dev server
npm run preview         # Preview production build

# Production
npm run build           # Create optimized build

# Maintenance
npm update              # Update dependencies
npm audit               # Check for vulnerabilities
```

---

## Success Indicators

✅ Game loads at localhost:3000  
✅ Pieces fall and respond to input  
✅ Lines clear when completed  
✅ Score increases correctly  
✅ Buttons work (mobile/desktop)  
✅ HOLD mechanic functions  
✅ NEXT preview shows piece  
✅ Game restarts on game over  

If all these work, your game is ready! 🎉

---

## Need Help?

1. **Check Documentation** - See IMPLEMENTATION.md
2. **Review Code Comments** - Well-commented code
3. **Check Browser Console** - Press F12
4. **Search Errors** - Usually very helpful
5. **Try Different Browser** - Isolate issues
6. **Restart Everything** - Sometimes helps

---

## Pro Tips

1. **Use VS Code** - Great for TypeScript
2. **Enable ESLint** - Catch errors early
3. **Test on Real Device** - Don't just use desktop
4. **Keep Games Simple** - Start small, expand
5. **Save Often** - Version control with Git
6. **Comment Your Code** - Future you will thank you
7. **Refactor Regularly** - Keep code clean

---

## What's Next?

### Easy Additions
- [ ] Add sound effects
- [ ] Add game themes
- [ ] Add difficulty settings
- [ ] Add pause feature
- [ ] Add statistics

### Medium Additions
- [ ] Add leaderboard
- [ ] Save high scores
- [ ] Add animations
- [ ] Add keyboard help
- [ ] Add settings menu

### Advanced Additions
- [ ] Multiplayer mode
- [ ] AI opponent
- [ ] Mobile app wrapper
- [ ] Server leaderboard
- [ ] Achievements

---

## Celebrate! 🎉

You now have a professional Tetris game that:
- ✅ Works on all devices
- ✅ Has all modern features
- ✅ Looks professional
- ✅ Is ready to deploy
- ✅ Is easy to customize

**Go make it your own!** 🚀
