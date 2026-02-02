# 🚀 Host Your Tetris Game Online

Your game is ready to be hosted! Choose the easiest method for you.

---

## ⚡ **FASTEST METHOD: Vercel (Recommended - 2 minutes)**

Vercel is the creators of Vite, so your game works perfectly with it. **Completely FREE**.

### **Step 1: Create a GitHub Account (if you don't have one)**
1. Go to https://github.com/signup
2. Sign up with email and create account
3. Verify your email

### **Step 2: Upload Your Game to GitHub**

**Option A: Using Command Line (Recommended)**

1. Open PowerShell in `c:\tetris`
2. Run these commands one by one:

```powershell
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial Tetris game upload"

# Add GitHub as remote (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/tetris-game.git

# Create main branch and push
git branch -M main
git push -u origin main
```

**Option B: Using GitHub Desktop (Visual Method)**

1. Download from https://desktop.github.com/
2. Sign in with your GitHub account
3. Click "File" → "Add Local Repository"
4. Select `c:\tetris` folder
5. Click "Create Repository"
6. Enter "Initial Tetris game" in Summary
7. Click "Commit to main"
8. Click "Publish repository"

### **Step 3: Connect to Vercel**

1. Go to https://vercel.com/signup
2. Click "Continue with GitHub"
3. Authorize Vercel to access your GitHub
4. Click "Import Project"
5. Find and select your "tetris-game" repository
6. Click "Import"
7. Vercel will auto-detect your settings (no need to change anything)
8. Click "Deploy"

**Wait 1-2 minutes...**

✅ Your game is now live! Vercel will show you a URL like:
```
https://tetris-game-xyz123.vercel.app
```

### **Share Your Game**
Copy the URL and share with anyone! They can play from:
- 📱 Phone
- 💻 Computer
- 🖥️ Tablet
- 🌍 Anywhere with internet

---

## 🔧 **Method 2: Netlify (Also Free - 3 minutes)**

Alternative to Vercel with similar ease.

### **Step 1: Build Your Game**
1. Open PowerShell in `c:\tetris`
2. Run: `npm run build`
3. This creates a `dist` folder with your game

### **Step 2: Upload to Netlify**

1. Go to https://app.netlify.com/signup
2. Sign up with GitHub/Google/Email
3. Click "Add new site" → "Deploy manually"
4. **Drag and drop your `dist` folder** into the box
5. Wait for deployment

✅ Your game gets a URL like:
```
https://tetris-game-1234.netlify.app
```

---

## 📦 **Method 3: GitHub Pages (Free - 5 minutes)**

Host directly from GitHub, no extra account needed.

### **Step 1: Have Your Game on GitHub**
(From Vercel instructions above)

### **Step 2: Enable GitHub Pages**

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/tetris-game`
2. Click **Settings** (top right)
3. Scroll to **Pages** section (left sidebar)
4. Under "Source", select:
   - Branch: `main`
   - Folder: `/root` (if dist is at root) or `/docs`
5. Click **Save**

⚠️ **Important:** You need to move your `dist` folder contents first:

```powershell
# In PowerShell, run:
Copy-Item dist\* . -Recurse -Force
git add .
git commit -m "Deploy to GitHub Pages"
git push
```

✅ Your game is at:
```
https://YOUR_USERNAME.github.io/tetris-game
```

---

## 🌐 **Method 4: Traditional Hosting (cPanel/Shared Hosting)**

If you have a web hosting account (like Bluehost, GoDaddy, etc.):

1. Run: `npm run build` in `c:\tetris`
2. Copy contents of `dist` folder
3. Upload to your hosting via FTP or File Manager
4. Place files in `public_html` folder
5. Your game runs at your domain!

---

## ✅ **Quick Comparison**

| Method | Cost | Difficulty | Setup Time | URL Type |
|--------|------|-----------|-----------|----------|
| **Vercel** | FREE | Very Easy | 2 min | `yourname.vercel.app` |
| **Netlify** | FREE | Very Easy | 3 min | `yourname.netlify.app` |
| **GitHub Pages** | FREE | Easy | 5 min | `username.github.io/tetris` |
| **Shared Hosting** | Paid | Medium | 10 min | `yourdomain.com` |

**👉 We recommend Vercel** - It's the easiest and fastest!

---

## 🔐 **Security & Privacy**

✅ Your game is **client-side only** - no data sent to servers
✅ No login required - anyone can play immediately
✅ No personal information collected
✅ Safe to share the URL anywhere

---

## 🎮 **After Hosting**

### **Share with Friends**
- Copy the URL
- Send via WhatsApp, Telegram, Email, etc.
- They can play on phone/computer immediately!

### **Update Your Game**
If you make changes later:

1. Edit files in `c:\tetris`
2. Run: `git add .`
3. Run: `git commit -m "Updated game"`
4. Run: `git push`
5. Vercel automatically redeploys (within 1 minute)

### **Custom Domain**
Once hosted, you can add your own domain name:
- Vercel: Go to Settings → Domains
- Netlify: Go to Site Settings → Custom Domain
- GitHub Pages: Create CNAME file in your repo

---

## 🆘 **Troubleshooting**

### **"Git is not installed"**
Download from https://git-scm.com/download/win

### **"npm not found"**
Download Node.js from https://nodejs.org/ (reinstall)

### **"Build failed"**
Run locally first: `npm run dev` - Make sure game works

### **"Page shows 404"**
- Vercel/Netlify: Wait 2 minutes and refresh
- GitHub Pages: Check branch is set to `main`

### **"Game not loading"**
- Check browser console (F12 → Console tab)
- Try different browser
- Clear browser cache (Ctrl+Shift+Del)

---

## 🎯 **Next Steps**

1. **Choose your method** (Vercel recommended)
2. **Follow the steps above**
3. **Test your game online**
4. **Share the URL with friends!**

That's it! Your Tetris game is now accessible from anywhere in the world! 🌍🎮

