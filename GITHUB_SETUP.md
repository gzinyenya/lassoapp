# How to Push to GitHub

## Option 1: Using GitHub Desktop (Easiest)

1. **Install GitHub Desktop** (if not already installed):
   - Download from: https://desktop.github.com/

2. **Open GitHub Desktop**:
   - File → Add Local Repository
   - Navigate to: `C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp`
   - Click "Add Repository"

3. **Create Repository on GitHub**:
   - In GitHub Desktop: File → New Repository
   - Name: `lassoapp` (or your preferred name)
   - Choose "Publish repository" to create it on GitHub
   - Or if repository already exists: Repository → Repository Settings → Remote → Add remote

4. **Commit and Push**:
   - Write commit message: "Initial commit: Lasso Path Explorer app"
   - Click "Commit to main"
   - Click "Push origin" or "Publish repository"

## Option 2: Using Git Command Line

1. **Install Git** (if not installed):
   - Download from: https://git-scm.com/download/win
   - Or install via: `winget install Git.Git`

2. **Open PowerShell or Command Prompt** in the project directory:
   ```powershell
   cd "C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp"
   ```

3. **Initialize Git Repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Lasso Path Explorer app"
   ```

4. **Create Repository on GitHub**:
   - Go to https://github.com/new
   - Create a new repository (don't initialize with README)
   - Copy the repository URL

5. **Add Remote and Push**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/lassoapp.git
   git branch -M main
   git push -u origin main
   ```

## Option 3: Using GitHub Web Interface

1. **Create Repository on GitHub**:
   - Go to https://github.com/new
   - Name: `lassoapp`
   - Create repository

2. **Upload Files**:
   - Click "uploading an existing file"
   - Drag and drop all files from the project folder
   - Commit changes

## Files to Include

Make sure these files are included:
- ✅ `app.py`
- ✅ `requirements.txt`
- ✅ `.gitignore`
- ✅ `README.md`

## After Pushing

Once pushed to GitHub, you can deploy to Streamlit Cloud:
1. Go to https://share.streamlit.io
2. Sign in with GitHub
3. Click "New app"
4. Select your repository
5. Main file path: `app.py`
6. Click "Deploy"

