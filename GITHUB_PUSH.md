# Push to GitHub - Commands

After creating your GitHub repository, run these commands:

```bash
# Add GitHub remote (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
If your GitHub username is `muhammad-danyal` and repo name is `portfolio`:
```bash
git remote add origin https://github.com/muhammad-danyal/portfolio.git
git branch -M main
git push -u origin main
```

After pushing, go to Step 3 in DEPLOYMENT.md to deploy on Vercel!

