# Push lassoapp to GitHub - Step by Step Guide

**Your GitHub Username:** gzinyenya  
**Repository Name:** lassoapp

## Option 1: Using GitHub Desktop (Easiest - Recommended)

### Step 1: Install GitHub Desktop
1. Download from: https://desktop.github.com/
2. Install and open GitHub Desktop
3. Sign in with your GitHub account (username: gzinyenya)

### Step 2: Create Repository on GitHub
1. Go to: https://github.com/new
2. Repository name: `lassoapp`
3. Description: "Interactive Lasso Regression Visualization Tool"
4. Choose: **Public** (for free Streamlit Cloud) or **Private**
5. **DO NOT** check "Initialize with README" (we already have files)
6. Click **"Create repository"**

### Step 3: Add Local Repository
1. In GitHub Desktop: **File → Add Local Repository**
2. Click **"Choose..."** button
3. Navigate to: `C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp`
4. Click **"Add Repository"**

### Step 4: Connect to GitHub
1. In GitHub Desktop, click **"Publish repository"** button (top right)
2. Or go to: **Repository → Repository Settings → Remote**
3. Add remote:
   - Name: `origin`
   - URL: `https://github.com/gzinyenya/lassoapp.git`
4. Click **"Save"**

### Step 5: Commit and Push
1. In GitHub Desktop, you'll see all your files listed
2. At the bottom, write commit message:
   ```
   Initial commit: Lasso Path Explorer - Interactive Lasso Regression Visualization
   ```
3. Click **"Commit to main"** button
4. Click **"Push origin"** button (or "Publish repository" if first time)
5. Wait for upload to complete

### Step 6: Verify
1. Go to: https://github.com/gzinyenya/lassoapp
2. You should see all your files there!

---

## Option 2: Using Git Command Line (If you install Git)

### Step 1: Install Git
1. Download from: https://git-scm.com/download/win
2. Or run: `winget install Git.Git`
3. Restart your terminal after installation

### Step 2: Create Repository on GitHub
1. Go to: https://github.com/new
2. Repository name: `lassoapp`
3. **DO NOT** initialize with README
4. Click **"Create repository"**

### Step 3: Open PowerShell in Project Folder
```powershell
cd "C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp"
```

### Step 4: Initialize and Push
```bash
# Initialize git repository
git init

# Add all files
git add .

# Commit files
git commit -m "Initial commit: Lasso Path Explorer - Interactive Lasso Regression Visualization"

# Add remote repository
git remote add origin https://github.com/gzinyenya/lassoapp.git

# Set main branch
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 5: Enter Credentials
- Username: `gzinyenya`
- Password: Use a **Personal Access Token** (not your GitHub password)
  - Create token: https://github.com/settings/tokens
  - Click "Generate new token (classic)"
  - Select scope: `repo`
  - Copy the token and use it as password

---

## Option 3: Using GitHub Web Interface (No Git Required)

### Step 1: Create Repository
1. Go to: https://github.com/new
2. Repository name: `lassoapp`
3. Description: "Interactive Lasso Regression Visualization Tool"
4. Choose: **Public** or **Private**
5. **DO NOT** check "Initialize with README"
6. Click **"Create repository"**

### Step 2: Upload Files
1. On the new repository page, click **"uploading an existing file"**
2. Drag and drop all files from: `C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp`
3. **Important files to include:**
   - ✅ `app.py`
   - ✅ `requirements.txt`
   - ✅ `.gitignore`
   - ✅ `README.md`
   - ✅ `run_app.bat` (optional)
   - ✅ `QUICK_START.md` (optional)
   - ✅ `STREAMLIT_CLOUD_DEPLOY.md` (optional)
4. Scroll down and write commit message:
   ```
   Initial commit: Lasso Path Explorer
   ```
5. Click **"Commit changes"**

### Step 3: Verify
1. Go to: https://github.com/gzinyenya/lassoapp
2. All files should be visible!

---

## After Pushing to GitHub

Once your code is on GitHub, you can:

1. **Deploy to Streamlit Cloud:**
   - Go to: https://share.streamlit.io/
   - Sign in with GitHub
   - Click "New app"
   - Select repository: `gzinyenya/lassoapp`
   - Main file: `app.py`
   - Click "Deploy"

2. **Your app will be live at:**
   - `https://gzinyenya-lassoapp.streamlit.app` (or similar)

---

## Quick Checklist

- [ ] Repository created on GitHub: https://github.com/gzinyenya/lassoapp
- [ ] All files added to repository
- [ ] Files committed
- [ ] Code pushed to GitHub
- [ ] Repository visible at: https://github.com/gzinyenya/lassoapp

---

## Need Help?

If you encounter issues:
- **Git not found**: Use Option 1 (GitHub Desktop) or Option 3 (Web Interface)
- **Authentication error**: Use Personal Access Token instead of password
- **Files not showing**: Make sure you're in the correct directory

---

**Your Repository URL:** https://github.com/gzinyenya/lassoapp

