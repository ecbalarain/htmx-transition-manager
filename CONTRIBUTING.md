# Contributing to HTMX Transition Manager

First off, thank you for considering contributing! 🎉

## Ways to Contribute

### 1. Report Bugs
Found a bug? Please open an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Browser/HTMX version info

### 2. Suggest Animations
Have an idea for a new animation preset?
- Describe the animation behavior
- Provide a use case
- Bonus: Submit CSS code

### 3. Improve Documentation
- Fix typos
- Add examples
- Clarify explanations
- Improve README

### 4. Submit Code

#### Development Setup

```bash
# Clone the repo
git clone https://github.com/yourusername/htmx-transition-manager.git
cd htmx-transition-manager

# Open demo.html in your browser
open demo.html
```

#### Code Style

- Use clear, descriptive variable names
- Comment complex logic
- Follow existing code structure
- Keep animations accessible (support prefers-reduced-motion)

#### Adding a New Animation

1. Add keyframes to `transitions.css`:
```css
@keyframes htmx-my-animation-out {
    from { /* starting state */ }
    to { /* ending state */ }
}

.htmx-transition-out.htmx-transition-myAnimation {
    animation-name: htmx-my-animation-out;
}
```

2. Add corresponding `-in` version
3. Document in README.md
4. Add example to demo.html

#### Pull Request Process

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-animation`)
3. Make your changes
4. Test in demo.html
5. Commit with clear message
6. Push to your fork
7. Open a Pull Request

#### PR Checklist

- [ ] Code follows existing style
- [ ] Changes tested in demo.html
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] No console errors

## Questions?

Open an issue with the `question` label.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on the code, not the person
- Help others learn

Thank you for making this extension better! 🚀
