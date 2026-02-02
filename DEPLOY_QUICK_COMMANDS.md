# 🚀 HOSTING - QUICK COMMANDS

Copy-paste these exact commands to deploy your game online.

---

## **FOR VERCEL (Easiest)**

### **Step 1: Prepare Your Game**
```powershell
cd c:\tetris
npm run build
```

### **Step 2: Initialize Git**
```powershell
git init
git add .
git commit -m "Initial Tetris game"
```

### **Step 3: Create on GitHub**

Go to https://github.com/new
- Name: `tetris-game`
- Make Public
- Click Create

### **Step 4: Upload to GitHub**
```powershell
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git
git branch -M main
git push -u origin main
```

### **Step 5: Deploy on Vercel**

Go to https://vercel.com/signup
- Sign up with GitHub
- Click "Import Project"
- Select tetris-game
- Click "Deploy"

**DONE!** Your URL: https://tetris-game-xxx.vercel.app

---

## **FOR NETLIFY (Also Easy)**

### **Step 1: Build**
```powershell
cd c:\tetris
npm run build
```

### **Step 2: Deploy**
Go to https://app.netlify.com/signup
- Sign up
- Click "Deploy manually"
- Drag your `dist` folder into the box
- Wait 1 minute

**DONE!** Your URL appears automatically

---

## **FOR GITHUB PAGES (Free)**

### **Step 1: Push to GitHub**
(Use Vercel Step 2-4 above)

### **Step 2: Enable Pages**
1. Go to GitHub repo settings
2. Find "Pages" in left menu
3. Set Branch to `main`
4. Set Folder to `/` (root)
5. Save

**DONE!** Your URL: https://YOUR_USERNAME.github.io/tetris-game

---

## **ESSENTIAL COMMANDS**

```powershell
# Check if git is installed
git --version

# Check Node.js version
node --version

# Build your game
npm run build

# Test locally before deploying
npm run dev
# Then open http://localhost:3000/
```

---

## **WHERE TO GET HELP**

- **GitHub issues:** https://github.com/YOUR_USERNAME/tetris-game/issues
- **Vercel support:** https://vercel.com/support
- **Netlify support:** https://www.netlify.com/support/
- **Stack Overflow:** Search "Vite deployment"

---

## **YOUR GAME IS LIVE!**

Share the URL with friends!
They can play from phone, tablet, or computer.
No installation needed!

