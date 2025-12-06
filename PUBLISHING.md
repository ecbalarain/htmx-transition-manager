# 🚀 Publishing Guide

## Prerequisites

✅ Git repository initialized
✅ Initial commit created
✅ package.json configured

## Step 1: Create GitHub Repository

### Option A: Using GitHub CLI (Recommended)

```bash
# Install GitHub CLI if you haven't
# macOS: brew install gh
# Then authenticate
gh auth login

# Create the repository
gh repo create htmx-transition-manager --public --source=. --remote=origin --push

# That's it! Your repo is live at:
# https://github.com/ecbalarain/htmx-transition-manager
```

### Option B: Using GitHub Web UI

1. Go to https://github.com/new
2. Repository name: `htmx-transition-manager`
3. Description: `Declarative CSS transitions for HTMX content swapping`
4. Make it **Public**
5. **DO NOT** initialize with README (we already have one)
6. Click "Create repository"
7. Run these commands:

```bash
cd /Users/arain/Desktop/dev/projects/planko/static/js/htmx-transition-manager
git remote add origin https://github.com/ecbalarain/htmx-transition-manager.git
git branch -M main
git push -u origin main
```

## Step 2: Publish to NPM

### First-time NPM Setup

```bash
# Create NPM account if you don't have one
# Visit: https://www.npmjs.com/signup

# Login to NPM
npm login
# Enter username: [your-npm-username]
# Enter password: [your-password]
# Enter email: [your-email]
```

### Publish the Package

```bash
cd /Users/arain/Desktop/dev/projects/planko/static/js/htmx-transition-manager

# Do a dry run first to see what will be published
npm publish --dry-run

# If everything looks good, publish!
npm publish

# 🎉 Your package is now live at:
# https://www.npmjs.com/package/htmx-transition-manager
```

## Step 3: Create GitHub Release

### Using GitHub CLI

```bash
gh release create v1.0.0 \
  --title "v1.0.0 - Initial Release" \
  --notes "🎭 HTMX Transition Manager v1.0.0

**Features:**
- 10 built-in animation presets
- Declarative attribute-based API
- Support for custom animations
- Works with HTMX 1.9+ and 2.0+
- Comprehensive documentation and demo

**Installation:**
\`\`\`bash
npm install htmx-transition-manager
\`\`\`

**CDN:**
\`\`\`html
<script src=\"https://unpkg.com/htmx-transition-manager/transition-manager.js\"></script>
<link rel=\"stylesheet\" href=\"https://unpkg.com/htmx-transition-manager/transitions.css\">
\`\`\`"
```

### Using GitHub Web UI

1. Go to your repo: https://github.com/ecbalarain/htmx-transition-manager
2. Click "Releases" → "Create a new release"
3. Tag: `v1.0.0`
4. Title: `v1.0.0 - Initial Release`
5. Description: Copy from above
6. Click "Publish release"

## Step 4: Share with Community

### HTMX Discord
1. Join: https://htmx.org/discord
2. Post in `#extensions` channel:

```
🎭 New Extension: HTMX Transition Manager

Declarative CSS transitions for content swapping!

✨ Features:
- 10 built-in animations (fade, slide, scale, flip, zoom, etc.)
- Simple attribute-based API
- Works with HTMX 1.9+ and 2.0+

GitHub: https://github.com/ecbalarain/htmx-transition-manager
NPM: npm install htmx-transition-manager
Demo: https://github.com/ecbalarain/htmx-transition-manager/blob/main/demo.html

Would love feedback! 🙏
```

### Twitter/X
```
🎭 Just released HTMX Transition Manager!

Declarative CSS transitions for @htmx_org content swapping

✅ 10 built-in animations
✅ Simple HTML attributes
✅ Zero dependencies
✅ <2KB

GitHub: https://github.com/ecbalarain/htmx-transition-manager

#htmx #webdev #javascript
```

### Reddit r/htmx
Title: `[Extension] HTMX Transition Manager - Declarative CSS Transitions`

Body:
```
Hey everyone! 👋

I built an HTMX extension for smooth CSS transitions during content swaps.

**What it does:**
Add smooth animations to your HTMX swaps with simple HTML attributes:

    <button 
      hx-delete="/item/5"
      hx-target="closest .item"
      transition-out="slideLeft"
      transition-duration="250ms">
      Delete
    </button>

**Features:**
- 10 built-in animations (fade, slide, scale, flip, zoom, collapse, bounce)
- Custom animation support
- Works with all swap styles
- HTMX 1.9+ and 2.0+ compatible
- Less than 2KB

**Links:**
- GitHub: https://github.com/ecbalarain/htmx-transition-manager
- NPM: `npm install htmx-transition-manager`
- Demo included in the repo

Would love to hear your feedback and suggestions! 🙏
```

## Step 5: Submit to HTMX Extensions

1. Fork https://github.com/bigskysoftware/htmx-extensions
2. Add your extension to the list
3. Submit a PR

## Verification Checklist

After publishing, verify:

- [ ] GitHub repo is public and accessible
- [ ] NPM package appears at npmjs.com
- [ ] README renders correctly on GitHub
- [ ] Demo.html works when viewed raw
- [ ] Installation instructions are correct
- [ ] Links in package.json work

## Future Updates

When you make changes:

```bash
# 1. Update version in package.json
# 2. Commit changes
git add .
git commit -m "Version 1.0.1: Bug fixes"
git push

# 3. Create Git tag
git tag v1.0.1
git push origin v1.0.1

# 4. Publish to NPM
npm publish

# 5. Create GitHub release
gh release create v1.0.1 --notes "Bug fixes and improvements"
```

## Support

If you run into issues:
- GitHub CLI: https://cli.github.com/manual/
- NPM Publishing: https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry

---

Good luck! 🚀
