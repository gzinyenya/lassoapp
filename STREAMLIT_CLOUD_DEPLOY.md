# Deploy to Streamlit Cloud - Step by Step Guide

## Prerequisites

✅ Your code must be on GitHub (public or private repository)

## Step 1: Push to GitHub (if not already done)

### Option A: Using GitHub Desktop
1. Install GitHub Desktop: https://desktop.github.com/
2. Open GitHub Desktop → File → Add Local Repository
3. Navigate to: `C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp`
4. Click "Add Repository"
5. Create a new repository on GitHub:
   - Click "Publish repository" button
   - Name: `lassoapp` (or your preferred name)
   - Make it Public (required for free Streamlit Cloud) or Private (if you have Streamlit Cloud for Teams)
6. Write commit message: "Initial commit: Lasso Path Explorer"
7. Click "Commit to main" then "Push origin"

### Option B: Using Git Command Line
```bash
cd "C:\Users\Zimwara\OneDrive - Suffolk University\Desktop\lassoapp"
git init
git add .
git commit -m "Initial commit: Lasso Path Explorer"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/lassoapp.git
git push -u origin main
```

### Option C: Using GitHub Web Interface
1. Go to https://github.com/new
2. Create repository named `lassoapp`
3. Click "uploading an existing file"
4. Drag and drop all files from your project folder
5. Commit changes

## Step 2: Deploy to Streamlit Cloud

1. **Go to Streamlit Cloud**
   - Visit: https://share.streamlit.io/
   - Sign in with your GitHub account

2. **Create New App**
   - Click the "New app" button
   - Or go to: https://share.streamlit.io/deploy

3. **Configure Your App**
   - **Repository**: Select your GitHub repository (`lassoapp`)
   - **Branch**: `main` (or `master` if that's your default branch)
   - **Main file path**: `app.py`
   - **App URL**: Will be auto-generated (e.g., `lasso-path-explorer.streamlit.app`)

4. **Advanced Settings** (Optional)
   - Click "Advanced settings" if you need to:
     - Set Python version (default is 3.11)
     - Add secrets/environment variables
     - Configure dependencies

5. **Deploy**
   - Click "Deploy" button
   - Wait for deployment (usually 1-3 minutes)
   - Your app will be live at the generated URL!

## Step 3: Verify Deployment

After deployment, Streamlit Cloud will:
- ✅ Install dependencies from `requirements.txt`
- ✅ Run your `app.py` file
- ✅ Show deployment logs
- ✅ Provide a public URL for your app

## Troubleshooting

### Common Issues:

1. **"Module not found" errors**
   - Check that all dependencies are in `requirements.txt`
   - Make sure versions are compatible

2. **"File not found" errors**
   - Ensure all file paths are relative (not absolute)
   - Check that all necessary files are committed to GitHub

3. **Deployment fails**
   - Check the deployment logs in Streamlit Cloud
   - Verify your `app.py` runs locally first: `streamlit run app.py`

4. **App is slow**
   - Use `@st.cache_data` for expensive operations (already implemented)
   - Consider reducing dataset size for sample data

## Your App Files (Ready for Deployment)

✅ `app.py` - Main application file
✅ `requirements.txt` - All dependencies listed
✅ `.gitignore` - Excludes unnecessary files
✅ `README.md` - Project documentation

## After Deployment

- Your app will be accessible at: `https://YOUR-APP-NAME.streamlit.app`
- You can share this URL with anyone
- Updates: Just push to GitHub and Streamlit Cloud will auto-deploy
- Monitor usage and logs in your Streamlit Cloud dashboard

## Need Help?

- Streamlit Cloud Docs: https://docs.streamlit.io/streamlit-community-cloud
- Streamlit Community: https://discuss.streamlit.io/

