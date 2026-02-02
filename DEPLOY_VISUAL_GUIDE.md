# 🚀 DEPLOY IN 5 MINUTES - Visual Guide

## The EASIEST Way: Vercel + GitHub

```
YOUR COMPUTER          GITHUB              VERCEL
     ↓                   ↓                   ↓
  Game Code ------→ Repository ------→ Live URL
  (c:\tetris)       (tetris-game)    (tetris.vercel.app)
```

---

## 📋 Checklist - Do These 3 Things

- [ ] Create GitHub account (https://github.com/signup)
- [ ] Upload game to GitHub
- [ ] Connect to Vercel and deploy

---

## ⏱️ FAST TRACK (5 Minutes)

### **Part 1: GitHub Setup (2 minutes)**

**1️⃣ Create GitHub Account**
```
Go to: https://github.com/signup
- Enter your email
- Create password
- Username (example: johndoe)
- Verify email
```

**2️⃣ Create New Repository on GitHub**
```
Go to: https://github.com/new
- Repository name: tetris-game
- Description: My awesome Tetris game
- Make it Public (so it's free)
- Click "Create repository"
```

**3️⃣ Copy Your Repository URL**
```
On GitHub page, you'll see a green button saying:
"<> Code"

Click it, then copy the HTTPS URL:
https://github.com/YOUR_USERNAME/tetris-game.git

(Save this somewhere, you'll need it)
```

### **Part 2: Upload Your Game (2 minutes)**

**4️⃣ Open PowerShell in Your Game Folder**
```
1. Open c:\tetris folder in Windows Explorer
2. Right-click in empty area
3. Select "Open in Terminal" or "Open PowerShell here"
```

**5️⃣ Run These Commands ONE BY ONE**

```powershell
# First command - Initialize git
git init

# Second command - Add all files
git add .

# Third command - Create commit
git commit -m "Initial Tetris game upload"

# Fourth command - Connect to GitHub
# (Replace URL with your copied URL from step 3)
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git

# Fifth command - Create main branch
git branch -M main

# Sixth command - Upload to GitHub
git push -u origin main
```

**If asked for login:** 
- Enter your GitHub username and password
- Or authorize with GitHub token

✅ **Your game is now on GitHub!**

### **Part 3: Deploy to Vercel (1 minute)**

**6️⃣ Sign Up on Vercel**
```
Go to: https://vercel.com/signup

Click: "Continue with GitHub"
Click: "Authorize Vercel"
```

**7️⃣ Import Your Repository**
```
1. Click "Add new Project"
2. Click "Import Git Repository"
3. Paste your repository URL
4. Select your tetris-game repo
5. Click "Import"
```

**8️⃣ Deploy**
```
Vercel shows your settings (don't change anything)
Click: "Deploy"

Wait 1-2 minutes...
```

✅ **Your game is LIVE!**

---

## 🎉 Your Game URL

After deployment, Vercel shows you:
```
https://tetris-game-abc123.vercel.app
```

**This is your live game URL!**

---

## 📱 Play Your Game

### From Your Phone
- Open Safari or Chrome
- Paste the URL
- Play immediately!

### Share with Friends
- Copy the URL
- Send via WhatsApp/Email/Telegram
- They can play without downloading anything!

---

## 🔄 Update Your Game Later

If you make changes locally:

```powershell
# In PowerShell (in c:\tetris folder)
git add .
git commit -m "Updated game features"
git push
```

**Vercel automatically redeploys in 1-2 minutes!**

---

## ❓ Common Questions

**Q: Is it really free?**
A: Yes! Vercel is free for personal projects. GitHub is free for public repos.

**Q: How long does it stay live?**
A: Forever! As long as your repo exists.

**Q: Can I use my own domain name?**
A: Yes! After deployment, add your domain in Vercel Settings.

**Q: How many people can play?**
A: Unlimited! It's a static website (no server limits).

**Q: What if I make a mistake?**
A: You can delete and restart. GitHub and Vercel are very forgiving.

---

## 🆘 If Something Goes Wrong

### Error: "Git is not found"
```
Download from: https://git-scm.com/download/win
Install it, restart PowerShell, try again
```

### Error: "Permission denied (publickey)"
```
GitHub needs authentication. When PowerShell asks for username/password:
- Username: YOUR_GITHUB_USERNAME
- Password: YOUR_GITHUB_PASSWORD
```

### GitHub page shows 404
```
Wait 5 minutes, then refresh
Your files are still uploading
```

### Vercel shows blank page
```
Refresh browser (Ctrl+F5)
Check browser console (F12) for errors
Wait another minute
```

---

## 🎮 Success! You Did It!

Your Tetris game is now:
- ✅ Live on the internet
- ✅ Playable on any device
- ✅ Shareable with anyone
- ✅ Updated automatically when you change code

**Enjoy your online game!** 🎉

