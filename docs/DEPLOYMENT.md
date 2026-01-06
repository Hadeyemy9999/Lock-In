# Deployment Guide

Complete guide to deploying Lock-In to the web.

---

## Overview

Lock-In is a **static site** - it needs no backend server. You just upload the files and it works!

**Total time:** 5-10 minutes  
**Cost:** Free  
**Technical skill:** Beginner-friendly  

---

## Table of Contents

1. [Netlify (Easiest)](#netlify-easiest--recommended)
2. [GitHub Pages (Free)](#github-pages-free)
3. [Vercel (Automatic)](#vercel-automatic)
4. [Self-Hosting](#self-hosting)
5. [Custom Domain](#custom-domain)
6. [SSL/HTTPS](#ssltls-setup)
7. [Troubleshooting](#troubleshooting)

---

## Netlify (Easiest) ✨ Recommended

### Why Netlify?
- ✅ Easiest setup (drag-drop)
- ✅ Free hosting
- ✅ Auto HTTPS
- ✅ Great for beginners
- ✅ Fast CDN

### Step 1: Create Account
1. Go to [netlify.com](https://netlify.com)
2. Click "Sign Up"
3. Choose "GitHub" for easiest auth (or email)
4. Create free account

### Step 2: Deploy

**Option A: Drag and Drop (Easiest)**

1. Go to [app.netlify.com](https://app.netlify.com)
2. See "Drag and drop" box at top
3. Find your `app` folder on your computer
4. **Drag the folder into the box**
5. Wait 10 seconds
6. **Your site is live!** 🎉

**Option B: Connect GitHub (Best for Teams)**

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click "New site from Git"
3. Click "GitHub"
4. Authorize Netlify
5. Select your `lock-in` repository
6. Click "Deploy"
7. Wait 30 seconds
8. **Site goes live automatically on every push!** 🚀

### Step 3: Get Your URL

After deployment, Netlify gives you a free URL:
```
https://[random-name].netlify.app
```

**Example:**
```
https://loving-babbage-a8c3d.netlify.app
```

### Step 4: Share Your Link

```
Your Lock-In app is live!
https://loving-babbage-a8c3d.netlify.app

Share with friends:
- Copy the URL
- Paste in messages
- They can use it immediately!
```

### Custom Netlify URL

Want a custom name? 

1. Go to Site Settings
2. Click "Domain Management"
3. Change site name
4. New URL: `https://myname.netlify.app`

---

## GitHub Pages (Free)

### Why GitHub Pages?
- ✅ Free hosting
- ✅ Integrated with GitHub
- ✅ Auto-deploys on push
- ✅ Works with custom domain

### Step 1: Push to GitHub

If you haven't already:

```bash
# In your lock-in folder
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/lock-in.git
git branch -M main
git push -u origin main
```

### Step 2: Enable Pages

1. Go to your GitHub repository
2. Click "Settings"
3. Left sidebar → Click "Pages"
4. Under "Source", select:
   - Branch: `main`
   - Folder: `/app` (Important!)
5. Click "Save"
6. Wait 1-2 minutes for deployment

### Step 3: Get Your URL

GitHub provides:
```
https://yourusername.github.io/lock-in/
```

**Note:** It's published from the `/app` folder, not root.

### Auto-Deploy on Push

Once enabled, GitHub Pages automatically deploys whenever you push:

```bash
# Make changes to app
# Commit and push
git add .
git commit -m "Update feature"
git push

# GitHub automatically redeploys in <1 minute
```

---

## Vercel (Automatic)

### Why Vercel?
- ✅ Zero-config deployment
- ✅ Free hosting
- ✅ Auto-deploys on every push
- ✅ Built for JavaScript
- ✅ Fast global CDN

### Step 1: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up"
3. Select "GitHub"
4. Authorize with GitHub

### Step 2: Import Project

1. Click "New Project"
2. Click "Import Git Repository"
3. Enter: `https://github.com/yourusername/lock-in`
4. Click "Import"

### Step 3: Configure

1. Set Project Name: `lock-in`
2. Framework: `Other` (static site)
3. Root Directory: `app/`
4. Click "Deploy"

### Step 4: Wait for Deployment

Vercel deploys automatically. You get:

```
https://lock-in.vercel.app
```

**Auto-deploy:** Every push to main automatically redeploys! 🚀

---

## Self-Hosting

### Using Your Own Server

If you have a web server (Linux, Windows, Mac):

#### On Windows (IIS)

1. Open IIS Manager
2. Create new site
3. Point to `app` folder
4. Set port (80 for HTTP, 443 for HTTPS)
5. Add binding to your domain
6. Start the site

#### On Linux (Apache)

```bash
# Copy app folder to web root
sudo cp -r app/ /var/www/lock-in/

# Set permissions
sudo chmod -R 755 /var/www/lock-in/

# Create Apache config
sudo nano /etc/apache2/sites-available/lock-in.conf

# Add:
<VirtualHost *:80>
    ServerName yourdomain.com
    DocumentRoot /var/www/lock-in/
    <Directory /var/www/lock-in/>
        Options Indexes FollowSymLinks
        AllowOverride All
    </Directory>
</VirtualHost>

# Enable site
sudo a2ensite lock-in
sudo systemctl reload apache2
```

#### On Linux (Nginx)

```bash
# Copy app folder
sudo cp -r app/ /var/www/lock-in/

# Create Nginx config
sudo nano /etc/nginx/sites-available/lock-in

# Add:
server {
    listen 80;
    server_name yourdomain.com;
    
    root /var/www/lock-in;
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}

# Enable site
sudo ln -s /etc/nginx/sites-available/lock-in \
           /etc/nginx/sites-enabled/lock-in
sudo systemctl reload nginx
```

### Using Shared Hosting (cPanel)

1. Login to cPanel
2. Click "File Manager"
3. Navigate to `public_html`
4. Upload contents of `app` folder
5. Your site is now live at `yourdomain.com`

---

## Custom Domain

### Option 1: Domain + Netlify

1. Buy domain from:
   - Namecheap
   - GoDaddy
   - Google Domains
   - Any registrar

2. In Netlify:
   - Go to Site Settings
   - Click "Domain Management"
   - Click "Add domain"
   - Enter your domain
   - Follow DNS instructions

3. Update DNS records at your registrar to point to Netlify

### Option 2: Domain + GitHub Pages

1. Buy domain (same registrars)

2. In GitHub:
   - Go to Settings → Pages
   - Add custom domain
   - Check "Enforce HTTPS"

3. At registrar:
   - Create `CNAME` record pointing to:
   ```
   yourusername.github.io
   ```

4. Wait 15-30 minutes for DNS update

### Example: Custom Domain Setup

**You have:** `lock-in.com`  
**GitHub username:** `johnsmith`  
**Current URL:** `https://johnsmith.github.io/lock-in/`

**Goal:** `https://lock-in.com`

**Steps:**
1. Buy `lock-in.com` domain
2. Go to GitHub → Settings → Pages
3. Add custom domain: `lock-in.com`
4. Go to domain registrar
5. Add `CNAME` record:
   ```
   Host: lock-in.com
   Value: johnsmith.github.io
   ```
6. Wait 24 hours
7. Visit `https://lock-in.com` ✅

---

## SSL/TLS Setup

### What is SSL/HTTPS?

- 🔒 **SSL** = Secure connection
- **HTTPS** = HTTP + SSL
- **Why:** Encrypts user data
- **Required for:** Password fields, payments, etc.

### Lock-In & SSL

Since Lock-In stores data locally (no server communication), SSL is **not strictly required**.

However, it's **still recommended**:
- ✅ Better for user trust
- ✅ Looks more professional
- ✅ Most deployments auto-enable it

### Auto-SSL (Recommended)

All these platforms give **free SSL** automatically:
- ✅ Netlify - Auto HTTPS
- ✅ GitHub Pages - Auto HTTPS
- ✅ Vercel - Auto HTTPS
- ✅ Heroku - Auto HTTPS

**No action needed!** SSL is enabled by default.

### Let's Encrypt (Self-Hosting)

For self-hosted sites:

```bash
# Install Certbot
sudo apt-get install certbot python3-certbot-apache

# Get free SSL certificate
sudo certbot --apache -d yourdomain.com

# Auto-renews every 90 days!
```

---

## Deployment Checklist

Before going live:

- [ ] App tested locally (works in browser)
- [ ] All files included (index.html, .css, .js files)
- [ ] No console errors (F12 → Console tab)
- [ ] Mobile view tested (DevTools)
- [ ] Data persists after page reload
- [ ] All buttons work
- [ ] Timer functions correctly
- [ ] Proof submission works
- [ ] Stats display correctly
- [ ] Export data works

---

## Performance Optimization

### CDN Caching

```
# Netlify: Automatic
# GitHub Pages: Automatic
# Vercel: Automatic
```

### File Size

Current app size:
```
index.html    ~12 KB
style.css     ~18 KB
app.js        ~22 KB
storage.js    ~8 KB
timer.js      ~4 KB
─────────────────────
Total         ~64 KB
```

**Load time:** <500ms on 4G

### Optimization Tips

```javascript
// Use code splitting for future
// Keep images optimized
// Minimize unused CSS/JS
// Enable gzip compression (auto on Netlify/Vercel)
```

---

## Monitoring & Updates

### Check Deployment Status

**Netlify:**
- Go to [app.netlify.com](https://app.netlify.com)
- Select your site
- See deployment history
- Click deployment to see logs

**GitHub Pages:**
- Go to repository
- Click "Deployments"
- See deployment history
- Check status and logs

**Vercel:**
- Go to [vercel.com/dashboard](https://vercel.com/dashboard)
- Click project
- See all deployments
- Check build logs

### Update Your App

Simply push new code:

```bash
# Make changes
# Commit
git add .
git commit -m "Update feature"

# Push
git push

# Automatic redeploy in <2 minutes!
```

### Rollback to Previous Version

All platforms keep deployment history:

**Netlify:**
1. Go to Deploys
2. Click previous deployment
3. Click "Publish deploy"

**GitHub Pages:**
1. Go to Deployments
2. Click previous deployment
3. Revert

**Vercel:**
1. Go to Deployments
2. Click previous deployment
3. Click "Promote to Production"

---

## Troubleshooting

### Site won't load

**Check 1: Files in correct folder?**
```
Make sure app/index.html is at the root of deployed files
```

**Check 2: DNS propagation**
```
Custom domains can take 24 hours
Use: https://dnschecker.org to check status
```

**Check 3: Browser cache**
```
Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
Clear cache: Settings → Clear browsing data
```

### App loads but buttons don't work

**Check 1: Console errors**
```
F12 → Console tab
Look for red error messages
```

**Check 2: File paths**
```
Make sure all files are in same folder
Check index.html script links:
  <script src="storage.js"></script>
  <script src="timer.js"></script>
  <script src="app.js"></script>
```

**Check 3: LocalStorage error**
```
Try incognito mode
Check browser storage is enabled
Try different browser
```

### Data not saving

**Check 1: LocalStorage enabled**
```
Settings → Privacy → Allow cookies/storage
```

**Check 2: Storage space**
```
Most browsers: 10MB minimum
Should be plenty for Lock-In
```

**Check 3: Private/Incognito mode**
```
Some browsers clear storage when closed
Use normal browsing mode
```

### HTTPS not working

**Check 1: Certificate issued**
```
Wait 24-48 hours for certificate
Use https://sslchecker.com to verify
```

**Check 2: Domain DNS**
```
Verify DNS records are correct
Use: https://mxtoolbox.com
```

**Check 3: Redirect HTTP to HTTPS**
```
In Netlify/Vercel: Enable automatic redirect
In web server: Add .htaccess rule
```

### Slow loading

**Check 1: Network speed**
```
Open DevTools → Network tab
Check file sizes
Should be <1MB total
```

**Check 2: CDN caching**
```
Netlify/Vercel handle this automatically
Wait 1 hour for cache to update
```

**Check 3: Browser cache**
```
Hard refresh: Ctrl+Shift+R
Clear cache: Settings
```

---

## Deployment Summary Table

| Platform | Setup | Cost | SSL | CDN | Best For |
|----------|-------|------|-----|-----|----------|
| Netlify | 2 min | Free | ✅ | ✅ | Beginners |
| GitHub Pages | 5 min | Free | ✅ | ✅ | GitHub users |
| Vercel | 3 min | Free | ✅ | ✅ | Auto-deploy |
| Self-hosted | 30 min | $$ | Manual | Maybe | Control |

---

## Post-Deployment

### Share Your App

```markdown
# Share on social media:
"🔒 I just launched Lock-In - a free focus app! 
No sign up, no tracking, just you and your goals.
Check it out: https://yourdomain.com
#productivity #focus #buildinpublic"

# Share in communities:
- Reddit: r/productivity, r/buildinpublic
- Twitter: @YourHandle
- LinkedIn: Career update
- Product Hunt: Submit for feedback
- Hacker News: Share in Show HN
```

### Get Feedback

```markdown
- Open GitHub Issues for bugs
- Start GitHub Discussions for ideas
- Add contact email to README
- Include feedback form link
- Monitor deployment logs for errors
```

### Analytics (Optional)

Add simple analytics to `index.html`:

```html
<!-- Plausible Analytics (privacy-friendly) -->
<script defer data-domain="yourdomain.com" 
        src="https://plausible.io/js/plausible.js"></script>

<!-- Or use Netlify Analytics (built-in) -->
<!-- Go to Netlify → Site settings → Analytics -->
```

---

## Next Steps

1. **Deploy now** - Pick a platform, deploy, get live
2. **Share your link** - Tell friends/family
3. **Gather feedback** - See what users think
4. **Iterate** - Add features based on feedback
5. **Monitor** - Check logs, fix bugs
6. **Scale** - Add more features as you learn

---

## Support

**Deployment questions?**
- Netlify: [docs.netlify.com](https://docs.netlify.com)
- GitHub: [docs.github.com/pages](https://docs.github.com/pages)
- Vercel: [vercel.com/docs](https://vercel.com/docs)

**Having issues?**
- [GitHub Issues](../../issues)
- [GitHub Discussions](../../discussions)

---

**Last Updated:** January 6, 2026

**Ready to go live?** Choose a platform and deploy now! 🚀
