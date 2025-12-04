# 🚀 GitHub Pages Deployment Guide

## Quick Deployment Steps

### Step 1: Push to GitHub
1. Make sure all files are committed:
   ```bash
   git add .
   git commit -m "Initial commit: DataInsight AI EDA/EFA tool"
   git push origin main
   ```

### Step 2: Enable GitHub Pages
1. Go to your repository on GitHub: `https://github.com/[your-username]/lassoapp`
2. Click on **Settings** (top menu)
3. Scroll down to **Pages** (left sidebar)
4. Under **Source**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Click **Save**

### Step 3: Access Your Site
- Your site will be available at: `https://[your-username].github.io/lassoapp/`
- It may take 1-2 minutes to deploy
- You'll see a green checkmark when deployment is complete

## File Structure for GitHub Pages

Make sure your repository has this structure:
```
lassoapp/
├── index.html          ← Main entry point (required)
├── app.js              ← Application logic
├── README.md           ← Documentation
├── .gitignore          ← Git ignore rules
└── GITHUB_PAGES_DEPLOY.md  ← This file
```

## Important Notes

1. **index.html is Required**: GitHub Pages looks for `index.html` in the root directory
2. **No Backend Needed**: This is a static site - everything runs in the browser
3. **HTTPS by Default**: GitHub Pages provides free HTTPS
4. **Custom Domain**: You can add a custom domain in Settings → Pages

## Troubleshooting

### Site Not Loading?
- Check that `index.html` is in the root directory
- Verify the branch is set to `main` (or `master`)
- Wait 2-3 minutes for deployment to complete
- Check the Actions tab for deployment status

### 404 Error?
- Ensure `index.html` exists in the root
- Check file names are correct (case-sensitive)
- Clear browser cache and try again

### External Libraries Not Loading?
- All libraries are loaded from CDN (no local files needed)
- Check your internet connection
- Verify CDN links in `index.html` are accessible

## Updating Your Site

1. Make changes to your files
2. Commit and push:
   ```bash
   git add .
   git commit -m "Update: [describe changes]"
   git push origin main
   ```
3. GitHub Pages will automatically rebuild (usually takes 1-2 minutes)

## Testing Locally Before Deploying

Before pushing to GitHub, test locally:

### Option 1: Simple HTTP Server
```bash
# Python 3
python -m http.server 8000

# Then visit: http://localhost:8000
```

### Option 2: VS Code Live Server
- Install "Live Server" extension
- Right-click `index.html` → "Open with Live Server"

### Option 3: Direct File Open
- Simply double-click `index.html` (some features may not work due to CORS)

## Customization

### Change Repository Name
If you want a different URL:
1. Rename repository on GitHub
2. Update Pages settings if needed
3. New URL: `https://[username].github.io/[new-repo-name]/`

### Update Site Title
Edit the `<title>` tag in `index.html`

### Add Custom Domain
1. Add CNAME file with your domain
2. Configure DNS settings
3. Enable custom domain in GitHub Pages settings

## Success Checklist

- [ ] Repository is public (or you have GitHub Pro)
- [ ] `index.html` exists in root directory
- [ ] GitHub Pages is enabled in Settings
- [ ] Branch is set to `main` (or `master`)
- [ ] Site is accessible at `https://[username].github.io/lassoapp/`
- [ ] All visualizations load correctly
- [ ] File upload works
- [ ] AI assistant is functional

## Need Help?

- GitHub Pages Documentation: https://docs.github.com/en/pages
- GitHub Community: https://github.community/
- Check repository Issues for common problems

---

**Your site should be live in minutes! 🎉**

