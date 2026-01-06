# Quick Git & GitHub Guide

Ready to push your Lock-In app to GitHub? Follow this guide!

---

## Prerequisites

- Git installed ([git-scm.com](https://git-scm.com))
- GitHub account ([github.com](https://github.com))
- Your Lock-In project folder

---

## Step 1: Create Repository on GitHub

1. Go to [github.com/new](https://github.com/new)
2. **Repository name:** `lock-in`
3. **Description:** "Free, private focus app based on Sovereignty system"
4. **Public** (so others can see and use it)
5. **Check:** "Add a README file" (unchecked - we have one)
6. **License:** MIT License
7. Click **"Create repository"**

**Copy your repository URL:**
```
https://github.com/yourusername/lock-in.git
```

---

## Step 2: Initialize Local Repository

Open PowerShell/Terminal in your Lock-in folder:

```bash
# Navigate to folder
cd c:\Users\ibada\Desktop\Lock-in

# Initialize git
git init

# Add all files
git add .

# First commit
git commit -m "Initial commit - Lock-In v1.0.0"

# Rename branch to main (if needed)
git branch -M main

# Add remote (use YOUR URL)
git remote add origin https://github.com/yourusername/lock-in.git

# Push to GitHub
git push -u origin main
```

---

## Step 3: Verify on GitHub

1. Go to `https://github.com/yourusername/lock-in`
2. Should see all your files
3. README should display
4. You're live! 🎉

---

## Ongoing Git Workflow

### Make Changes
```bash
# Make edits to files
# Edit app.js, README, etc.
```

### Commit Changes
```bash
# See what changed
git status

# Stage changes
git add .

# Commit with message
git commit -m "Add feature X"

# Push to GitHub
git push
```

### Useful Commands

```bash
# See commit history
git log

# See what's different
git diff

# See branches
git branch -a

# Undo last commit (keep changes)
git reset --soft HEAD~1

# View remote URL
git remote -v

# Update from GitHub
git pull
```

---

## Common Git Workflows

### Workflow 1: Simple Update

```bash
# 1. Make changes
# 2. Check status
git status

# 3. Stage all
git add .

# 4. Commit
git commit -m "Update features"

# 5. Push
git push
```

### Workflow 2: Feature Branch

```bash
# Create new branch
git checkout -b feature/new-timer

# Make changes
# ... edit files ...

# Commit changes
git add .
git commit -m "Add new timer option"

# Push branch
git push origin feature/new-timer

# On GitHub: Create Pull Request
# After review: Merge to main
# Delete branch
```

### Workflow 3: Update from Others

```bash
# Someone made changes on GitHub
# You want to get them locally

# Fetch latest
git fetch origin

# Merge into your branch
git merge origin/main

# Or pull (fetch + merge)
git pull
```

---

## File Naming Tips

Good commit messages:

```bash
# ✅ GOOD
git commit -m "Add reflection feature"
git commit -m "Fix timer bug in pause function"
git commit -m "Update documentation"
git commit -m "Optimize CSS media queries"

# ❌ BAD
git commit -m "asdf"
git commit -m "stuff"
git commit -m "fix"
git commit -m "work"
```

---

## .gitignore Explained

The `.gitignore` file tells git what files to SKIP:

```
# Don't commit these:
node_modules/          ← Node packages
.env                   ← Environment variables
*.log                  ← Log files
dist/                  ← Build output
.DS_Store              ← Mac system files
Thumbs.db              ← Windows thumbnails
```

**Ours includes all this automatically!**

---

## GitHub Pages Deployment

If hosting on GitHub Pages:

**In GitHub:**
1. Go to Settings → Pages
2. Source: Deploy from branch
3. Branch: main
4. Folder: /app
5. Save

**Result:** Your app auto-deploys at:
```
https://yourusername.github.io/lock-in/
```

---

## Troubleshooting Git

### "fatal: not a git repository"
```bash
# Make sure you're in the right folder
cd c:\Users\ibada\Desktop\Lock-in
git status  # Should work now
```

### "Permission denied (publickey)"
```bash
# You need SSH key set up
# Or use HTTPS with personal access token

# Alternative: Use HTTPS instead of SSH
git remote set-url origin https://github.com/yourusername/lock-in.git
git push  # Enter username & token
```

### "nothing to commit, working tree clean"
```bash
# No changes to commit
# Make edits first, then try again
```

### Accidentally committed secret file
```bash
# Remove from git (but keep locally)
git rm --cached filename
git commit -m "Remove filename"
git push

# Add to .gitignore
echo "filename" >> .gitignore
git add .gitignore
git commit -m "Add filename to gitignore"
git push
```

---

## First Time Git Configuration

Set your name and email (one time):

```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Verify:
```bash
git config --list
```

---

## GitHub Features to Use

### 1. Issues
Track bugs and ideas:
```
- Click Issues
- Click New Issue
- Describe problem/idea
- Add label (bug/enhancement)
- Assign to someone
```

### 2. Discussions
Ask questions:
```
- Click Discussions
- Start new discussion
- Get community feedback
```

### 3. Releases
Mark milestones:
```
- Click Releases
- Create new release
- Add version number
- Add release notes
- Tag it!
```

### 4. Projects
Organize work:
```
- Click Projects
- Create new project
- Add tasks/cards
- Organize with columns
```

---

## Collaboration Tips

### Accept Pull Requests
```bash
# Someone submitted changes:
# 1. Go to Pull Requests tab
# 2. Review changes
# 3. Comment if needed
# 4. Click "Merge pull request"
```

### Review Code
```bash
# Click on Files Changed tab
# Hover over line
# Click + to comment
# Submit review
```

### Respond to Issues
```bash
# Someone found a bug:
# 1. Go to Issues tab
# 2. Click issue
# 3. Write response
# 4. Close issue if solved
```

---

## Git Cheat Sheet

```bash
# Setup (first time)
git config --global user.name "Name"
git config --global user.email "email"

# Initialize project
git init
git add .
git commit -m "Initial commit"
git remote add origin URL
git push -u origin main

# Regular workflow
git status           # See changes
git add .            # Stage changes
git commit -m "msg"  # Commit with message
git push             # Push to GitHub
git pull             # Pull from GitHub

# Branching
git branch           # List branches
git checkout -b name # Create & switch branch
git checkout main    # Switch to main
git merge branch     # Merge branch to main

# History
git log              # See commits
git diff             # See changes
git show commit      # See specific commit
```

---

## GitHub Actions (Optional)

Automate tasks like testing:

Create `.github/workflows/test.yml`:

```yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm test
```

Auto-runs tests on every push!

---

## Next Steps

1. **Create GitHub repo** (Step 1 above)
2. **Initialize local repo** (Step 2 above)
3. **Push to GitHub** (Step 2 above)
4. **Verify it's live** (Step 3 above)
5. **Enable GitHub Pages** (if desired)
6. **Start collaborating!**

---

## Help & Resources

- **Git docs:** [git-scm.com/doc](https://git-scm.com/doc)
- **GitHub guides:** [github.com/skills](https://github.com/skills)
- **GitHub help:** [github.com/support](https://github.com/support)
- **Interactive git:** [learngitbranching.js.org](https://learngitbranching.js.org)

---

## Example: Full First Push

```bash
# Open PowerShell in your lock-in folder
cd c:\Users\ibada\Desktop\Lock-in

# Initialize
git init
git config --global user.name "Your Name"
git config --global user.email "your@email.com"

# Add all files
git add .

# First commit
git commit -m "Initial commit - Lock-In v1.0.0"

# Rename branch (GitHub default is main, not master)
git branch -M main

# Add remote (use YOUR GitHub repo URL)
git remote add origin https://github.com/yourusername/lock-in.git

# Push!
git push -u origin main

# Done! Check GitHub.com to verify 🎉
```

---

**You're ready to share your code with the world!** 🚀

Remember: Open source is about collaboration. Welcome contributors, respond to feedback, and have fun building together!

**LOCK IN. EXECUTE. PROVE. REFLECT.** 🔒
