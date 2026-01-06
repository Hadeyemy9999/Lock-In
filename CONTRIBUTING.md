# Contributing to Lock-In

First off, thank you for considering contributing to Lock-In! It's people like you that make Lock-In such a great tool.

---

## Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code.

### Our Pledge
We are committed to providing a welcoming and inspiring community for all. Please read and follow our Code of Conduct.

---

## How Can I Contribute?

### Reporting Bugs
Before creating bug reports, please check if your issue has already been reported. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps which reproduce the problem**
* **Provide specific examples to demonstrate the steps**
* **Describe the behavior you observed after following the steps**
* **Explain which behavior you expected to see instead and why**
* **Include screenshots and animated GIFs if possible**
* **Include your OS and browser version**

### Suggesting Enhancements
Enhancement suggestions are tracked as [GitHub issues](../../issues). When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a step-by-step description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior and expected behavior**
* **Explain why this enhancement would be useful**

### Pull Requests
* Fill in the required template
* Follow the styleguides
* End all files with a newline
* Avoid platform-specific code

---

## Styleguides

### Git Commit Messages
* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

Example:
```
Add plan view with target setting

- Add three target inputs
- Add duration selector
- Add save functionality
- Closes #123
```

### JavaScript Styleguide
* Use ES6+ features
* Use meaningful variable names
* Add comments for complex logic
* Keep functions focused (single responsibility)
* Max line length: 100 characters

Example:
```javascript
// Good
function savePlan() {
  const targets = [
    document.getElementById('target1').value,
    document.getElementById('target2').value,
    document.getElementById('target3').value
  ];
  
  // Validate before saving
  if (!targets.every(t => t.trim())) {
    showError('All targets are required');
    return;
  }
  
  storage.savePlan(targets);
}
```

### HTML/CSS Styleguide
* Use semantic HTML5 tags
* Use CSS custom properties for colors
* Mobile-first responsive design
* Use meaningful class names

---

## Development Setup

### Prerequisites
* Git
* A text editor (VS Code recommended)
* A modern browser (Chrome, Firefox, Safari, or Edge)

### Steps
1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/lock-in.git
   cd lock-in
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes**
   - Edit files in the `app/` folder
   - Follow the styleguides above

4. **Test your changes**
   - Open `app/index.html` in your browser
   - Test all features you modified
   - Test on mobile (use browser DevTools)
   - Check the console (F12) for errors

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add amazing feature"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**
   - Go to the main repository
   - Click "Pull requests" → "New Pull Request"
   - Select your fork and branch
   - Fill in the PR template
   - Submit!

---

## Pull Request Process

1. Update documentation with any new features
2. Update the changelog
3. Ensure no console errors in browser DevTools
4. Test on at least 2 browsers
5. Test on mobile view
6. Request review from maintainers
7. Address any feedback
8. Get approved and merge!

---

## File Structure for Contributors

```
lock-in/app/
├── index.html              ← UI structure
├── style.css               ← Styling
├── app.js                  ← Main logic
├── storage.js              ← Data management
├── timer.js                ← Timer functionality
└── docs/
    ├── ARCHITECTURE.md     ← Design docs
    └── API.md              ← Function reference
```

### Before Editing a File
1. Read the existing code structure
2. Check [docs/ARCHITECTURE.md](../docs/ARCHITECTURE.md)
3. Check [docs/API.md](../docs/API.md)
4. Ask questions in GitHub Discussions

---

## Adding a New Feature

### Checklist
- [ ] Create a GitHub issue first (discuss the idea)
- [ ] Create a feature branch
- [ ] Add HTML (structure in `index.html`)
- [ ] Add CSS (styling in `style.css`)
- [ ] Add JavaScript (logic in `app.js`)
- [ ] Add storage functions (if needed in `storage.js`)
- [ ] Test on desktop and mobile
- [ ] Update documentation
- [ ] Submit pull request

### Example: Adding a "Pomodoro" Feature

**1. Create Issue**
- "Add Pomodoro timer option"
- Discuss in comments

**2. Create Branch**
```bash
git checkout -b feature/pomodoro-timer
```

**3. Edit HTML** (index.html)
```html
<select id="timerType">
  <option value="focus">Focus (25 min)</option>
  <option value="pomodoro">Pomodoro (4x25)</option>
</select>
```

**4. Edit CSS** (style.css)
```css
.timer-type-selector {
  margin: 1rem 0;
  padding: 1rem;
}
```

**5. Edit JavaScript** (app.js)
```javascript
function getPomodoroConfig() {
  return {
    rounds: 4,
    focusTime: 25,
    breakTime: 5
  };
}
```

**6. Test**
- Open app in browser
- Test the new feature
- Check console (F12) for errors

**7. Commit & Push**
```bash
git add .
git commit -m "Add pomodoro timer option"
git push origin feature/pomodoro-timer
```

**8. Open PR**
- Go to GitHub
- Create pull request
- Fill in template
- Request review

---

## Community & Discussion

* **Questions?** [GitHub Discussions](../../discussions)
* **Ideas?** [GitHub Discussions](../../discussions)
* **Bugs?** [GitHub Issues](../../issues)
* **Code review?** [GitHub Pull Requests](../../pulls)

---

## Documentation

Help is always appreciated. You can contribute to documentation by:

1. Fixing typos
2. Clarifying confusing sections
3. Adding examples
4. Improving formatting
5. Translating to other languages

**Process:**
1. Fork the repo
2. Edit the `.md` files
3. Commit with clear message
4. Open PR with "docs: " prefix

Example:
```bash
git commit -m "docs: clarify timer configuration options"
```

---

## Translation

Want to help translate Lock-In? Great!

1. Create a new folder: `locales/[language-code]/`
2. Translate the strings
3. Create a pull request
4. We'll integrate it!

---

## Questions?

* **Setup help?** [GitHub Discussions](../../discussions)
* **Code questions?** [GitHub Discussions](../../discussions)
* **Need mentoring?** [GitHub Discussions](../../discussions)

Don't be shy—ask away! We're all here to help.

---

## Recognition

Contributors will be recognized in:
* README.md (Contributors section)
* CHANGELOG.md
* GitHub's contributor graph
* Release notes

---

## License

By contributing, you agree that your contributions will be licensed under its MIT License.

---

## Final Notes

* Be respectful and kind
* Focus on the code, not the person
* Help others learn
* Share knowledge
* Have fun!

---

**Thank you for contributing to Lock-In!** 🙏

Together, we're building a tool that helps people focus and achieve their goals.

**LOCK IN. EXECUTE. PROVE. REFLECT.** 🔒
