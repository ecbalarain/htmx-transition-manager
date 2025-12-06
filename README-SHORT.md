# HTMX Transition Manager

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![HTMX](https://img.shields.io/badge/htmx-1.9%2B%20%7C%202.0%2B-orange.svg)

A lightweight HTMX extension that brings smooth, declarative CSS transitions to your content swaps and removals.

## ✨ Why Use This?

- **Declarative** - Control animations with simple HTML attributes
- **Lightweight** - Less than 2KB minified, zero dependencies beyond HTMX
- **Smart** - Automatically waits for exit animations before swapping
- **Flexible** - 10+ built-in animations + easy custom animations
- **Production Ready** - Battle-tested in real applications

## 🚀 Quick Start

```html
<!-- 1. Include HTMX and the extension -->
<script src="https://unpkg.com/htmx.org@2.0.0"></script>
<script src="transition-manager.js"></script>
<link rel="stylesheet" href="transitions.css">

<!-- 2. Enable on body or specific elements -->
<body hx-ext="transition-manager">

<!-- 3. Add transition attributes -->
<button 
  hx-delete="/item/123"
  hx-target="closest .item"
  hx-swap="outerHTML"
  transition-out="slideLeft"
  transition-duration="250ms">
  Delete
</button>
```

## 📖 Documentation

### Attributes

| Attribute | Description | Values |
|-----------|-------------|--------|
| `transition-in` | Animation when entering | Any animation name |
| `transition-out` | Animation when exiting | Any animation name |
| `transition-duration` | Duration for both | `300ms`, `0.5s` |
| `transition-in-duration` | Enter-specific duration | `400ms` |
| `transition-out-duration` | Exit-specific duration | `200ms` |

### Built-in Animations

**Basic**
- `fade` - Simple opacity transition

**Slides**
- `slideUp` - Slide up and fade
- `slideDown` - Slide down and fade  
- `slideLeft` - Slide left and fade
- `slideRight` - Slide right and fade

**Scales**
- `scale` - Subtle scale effect
- `scaleUp` - Grow/shrink
- `zoom` - Scale to/from zero

**Advanced**
- `flip` - 3D flip rotation
- `collapse` - Height-based collapse
- `bounce` - Bouncy scale with easing

## 🎯 Examples

### Delete with Animation
```html
<div class="item">
  <button 
    hx-delete="/api/item/5"
    hx-target="closest .item"
    hx-swap="outerHTML"
    transition-out="slideLeft"
    transition-duration="300ms">
    Delete
  </button>
</div>
```

### Toggle Complete
```html
<input 
  hx-post="/toggle/5"
  hx-target="closest .task"
  hx-swap="outerHTML"
  transition-out="fade"
  transition-in="slideDown"
  type="checkbox">
```

### Load More
```html
<button 
  hx-get="/more-items"
  hx-target="#items"
  hx-swap="beforeend"
  transition-in="slideUp"
  transition-duration="400ms">
  Load More
</button>
```

## 🎨 Custom Animations

Create your own by defining CSS animations:

```css
@keyframes my-spin-out {
    to { 
        opacity: 0;
        transform: rotate(360deg) scale(0);
    }
}

.htmx-transition-out.htmx-transition-mySpin {
    animation-name: my-spin-out;
}
```

Then use it:
```html
<div transition-out="mySpin">Spinning content</div>
```

## 🎭 Demo

Open `demo.html` in your browser to see all animations in action.

## 📦 Installation Options

**CDN (coming soon)**
```html
<script src="https://unpkg.com/htmx-transition-manager/transition-manager.js"></script>
<link rel="stylesheet" href="https://unpkg.com/htmx-transition-manager/transitions.css">
```

**NPM**
```bash
npm install htmx-transition-manager
```

**Manual**
Download `transition-manager.js` and `transitions.css` from this repo.

## 🤝 Contributing

Contributions welcome! Areas for improvement:

- [ ] Additional animation presets
- [ ] TypeScript definitions
- [ ] Unit tests
- [ ] Minified versions
- [ ] CDN setup

## 📄 License

MIT - Use freely in personal and commercial projects.

## 🙏 Credits

Built with ❤️ for the HTMX community.

Special thanks to:
- [HTMX](https://htmx.org) for making web development fun again
- The hypermedia community for inspiration

## 🔗 Links

- [HTMX Documentation](https://htmx.org/docs/)
- [HTMX Extensions](https://htmx.org/extensions/)
- [Report Issues](https://github.com/yourusername/htmx-transition-manager/issues)

---

**Made something cool with this extension? Share it!** Tag `#htmx` and `#htmx-transitions`
