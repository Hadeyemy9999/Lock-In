# 🔒 LOCK-IN - The Sovereignty System

A lightweight, modular web app for building deep focus habits using the 4-pillar framework: **Plan → Execute → Prove → Reflect**

> *Transform scattered focus into disciplined sovereignty. No framework bloat. No server needed. Just you and your goals.*

---

## ✨ Features

- 📋 **Daily Planning** - Set 3 targets and commit to them
- ⚡ **Deep Focus Timer** - Customizable Pomodoro sessions (25/45/90 mins)
- ✅ **Proof System** - Submit and celebrate completed work
- 🧠 **Reflection** - Daily journaling and discipline scoring
- 📊 **Statistics** - Track your progress over time
- 📱 **Mobile Responsive** - Works on any device
- 🔐 **100% Private** - Data stored locally in your browser
- 🚀 **Zero Dependencies** - Pure HTML, CSS, JavaScript
- 💾 **Offline Capable** - Works without internet
- ⬇️ **Data Export** - Download your history as JSON

---

## 🚀 Quick Start

### 30 Seconds to Launch

1. **Download** this repository
   ```bash
   git clone https://github.com/yourusername/lock-in.git
   cd lock-in/app
   ```

2. **Open** the app
   ```bash
   # Windows
   start index.html
   
   # Mac
   open index.html
   
   # Linux
   xdg-open index.html
   ```

3. **Start Planning** - Click the button and begin!

---

## 💻 Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+)
- **Storage**: Browser LocalStorage API
- **Audio**: Web Audio API for notifications
- **Architecture**: Modular MVC pattern

**No build tools. No dependencies. No server. Pure browser-based.**

---

## 📁 Project Structure

```
lock-in/
├── app/
│   ├── index.html              # Main application
│   ├── style.css               # Responsive design
│   ├── app.js                  # Core logic (480+ lines)
│   ├── storage.js              # Data management
│   ├── timer.js                # Focus timer
│   ├── README.md               # User guide
│   ├── QUICK_START.md          # 30-second setup
│   └── FILE_STRUCTURE.md       # Code explanation
├── docs/                       # Additional documentation
│   ├── ARCHITECTURE.md         # Design decisions
│   ├── API.md                  # Function reference
│   └── DEPLOYMENT.md           # Hosting guide
├── LICENSE                     # MIT License
├── CONTRIBUTING.md             # Contribution guidelines
├── .gitignore                  # Git ignore rules
└── README.md                   # This file
```

---

## 🎯 How It Works

### The 4-Pillar Cycle

```
PLAN (Morning)
  ↓ Set 3 targets + focus time
  ↓
EXECUTE (Day)
  ↓ Use timer, track sessions
  ↓
PROVE (Throughout)
  ↓ Submit work proof
  ↓
REFLECT (Evening)
  ↓ Score discipline, write insights
  ↓ (Repeat next day)
```

### Data Flow

```
User Input
    ↓
JavaScript Event Handler (app.js)
    ↓
Data Validation
    ↓
Storage Layer (storage.js)
    ↓
Browser LocalStorage
    ↓ (Persistent across sessions)
Load & Display
```

### File Responsibilities

| File | Lines | Purpose |
|------|-------|---------|
| `index.html` | 278 | App structure, all 6 views |
| `style.css` | 450+ | Responsive mobile-first design |
| `app.js` | 480+ | Feature logic & navigation |
| `storage.js` | 180 | Data persistence |
| `timer.js` | 90 | Focus timer functionality |

---

## 🎮 Usage Guide

### 1. Daily Planning (5 minutes)
1. Click **"Start Planning"**
2. Enter your 3 main targets
3. Choose focus duration (25/45/90 mins)
4. Click **"Save Plan"**

### 2. Deep Work Sessions (Variable)
1. Click **"Start Timer"**
2. Focus on your work
3. Timer counts down with notifications
4. Click **"Stop"** when done
5. Your session auto-saves

### 3. Submit Proof (2 minutes)
1. Click **"Submit Proof"**
2. Upload or paste your work
3. See others' submissions
4. Give reactions to motivate community

### 4. Daily Reflection (5 minutes)
1. Click **"Reflect"**
2. Rate your discipline (1-10)
3. Note what went well
4. Write identity affirmations
5. Click **"Save Reflection"**

### 5. Track Progress
1. Click **"Stats"**
2. See your metrics:
   - Days completed
   - Average discipline score
   - Current streak
   - Total focus hours
3. Export data as JSON backup

---

## 🔧 Customization

### Change App Title
Edit `app/index.html` line 12:
```html
<h1>🔒 YOUR APP NAME</h1>
```

### Change Color Scheme
Edit `app/style.css` lines 1-10:
```css
:root {
  --primary: #2563eb;      /* Change this */
  --secondary: #7c3aed;
  --success: #10b981;
  /* ... etc */
}
```

### Add New Features
All business logic is in `app.js`. Each feature is a separate function with comments. Add new functions following the same pattern.

### Modify Focus Durations
Edit `app/index.html` line ~140:
```html
<option value="25">25 Minutes</option>
<option value="45">45 Minutes</option>
<option value="90">90 Minutes</option>
<!-- Add more options here -->
```

---

## 📊 Data Storage

### What Gets Stored?
- Daily plans (targets + duration)
- Timer sessions (start time, duration)
- Proof submissions (text + reactions)
- Reflections (score + journal)
- Statistics (calculated real-time)

### Where?
**Stored in your browser's LocalStorage** - completely private and local

### How to Access?
1. Open browser DevTools (F12)
2. Go to Application → Storage → Local Storage
3. Click your domain
4. Search for keys starting with `lockIn_`

### How to Export?
1. Click **"Stats"**
2. Click **"Export Data"**
3. Your data downloads as `lock-in-export.json`

### How to Clear?
1. Click **"Stats"**
2. Click **"Clear All Data"**
3. All data is deleted (this cannot be undone!)

---

## 🚀 Deployment

### Deploy to Netlify (Recommended - Free & Easiest)
1. Go to [netlify.com](https://netlify.com)
2. Sign up (free GitHub login)
3. Drag & drop the `app` folder
4. Your live URL is ready in 10 seconds!

### Deploy to GitHub Pages
1. Push to GitHub
2. Go to Settings → Pages
3. Enable GitHub Pages from `main` branch
4. Your site deploys automatically!

### Deploy to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Connect your GitHub repo
3. Auto-deploys on every push!

**See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed instructions.**

---

## 💾 System Requirements

### Browsers Supported
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

### Device Support
- ✅ Desktop & Laptop
- ✅ Tablet
- ✅ Mobile Phone
- ✅ Any device with a modern browser

### No Server Required
- ✅ Runs entirely in browser
- ✅ Works offline
- ✅ No installation needed
- ✅ No backend required

---

## 📖 Documentation

| Document | Purpose |
|----------|---------|
| [QUICK_START.md](app/QUICK_START.md) | 30-second setup guide |
| [FILE_STRUCTURE.md](app/FILE_STRUCTURE.md) | Code explanation for learners |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Design decisions & patterns |
| [docs/API.md](docs/API.md) | Function reference |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Hosting guides |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |

---

## 🤝 Contributing

Want to improve Lock-In? We'd love your help!

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit (`git commit -m 'Add amazing feature'`)
5. Push (`git push origin feature/amazing-feature`)
6. Open a Pull Request

**See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.**

---

## 📝 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

**TL;DR:** You can use, modify, and distribute this freely. Just give credit.

---

## 🙋 FAQ

### Q: Will my data sync across devices?
**A:** Not yet. Data stays in each browser. Future version will add cloud sync.

### Q: Is this open source?
**A:** Yes! MIT licensed. Use it however you want.

### Q: Can I add this to my website?
**A:** Yes! Embed it in an iframe or fork the code.

### Q: How do I backup my data?
**A:** Click Stats → Export Data. Download happens automatically.

### Q: What if I lose my data?
**A:** Data is stored in your browser. Clearing browser cache deletes it. **Always export regularly!**

### Q: Can I self-host this?
**A:** Yes! It's just HTML/CSS/JS. Upload to any server.

### Q: Is my data secure?
**A:** Yes. All data stored locally. Never sent anywhere.

### Q: Can I add custom features?
**A:** Yes! Code is simple and well-commented. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## 🎯 Roadmap

### Version 1.0 (Current)
- ✅ Daily planning system
- ✅ Focus timer
- ✅ Proof submissions
- ✅ Reflection journaling
- ✅ Statistics tracking
- ✅ Mobile responsive

### Version 1.1 (Planned)
- [ ] Cloud backup
- [ ] Multi-device sync
- [ ] Social sharing
- [ ] Habit streaks
- [ ] Analytics dashboard

### Version 2.0 (Future)
- [ ] User accounts
- [ ] Team/group mode
- [ ] Leaderboards
- [ ] AI coaching
- [ ] Mobile app
- [ ] Calendar view
- [ ] Goal templates
- [ ] Payment integration

---

## 🐛 Troubleshooting

### App Won't Load
- ✓ Ensure all files are in same folder
- ✓ Check file paths in HTML
- ✓ Try different browser
- ✓ Clear browser cache

### Buttons Don't Work
- ✓ Press F12 to see console errors
- ✓ Check JavaScript is enabled
- ✓ Look for red errors in console
- ✓ Try another browser

### Data Not Saving
- ✓ Check LocalStorage is enabled
- ✓ Check you have storage space
- ✓ Try incognito mode
- ✓ Check browser permissions

### Mobile Layout Broken
- ✓ Force refresh (Ctrl+Shift+R or Cmd+Shift+R)
- ✓ Clear browser cache
- ✓ Zoom to 100%
- ✓ Try different browser

**Still stuck?** Open an issue on GitHub!

---

## 👥 Community

- **Issues** - Report bugs [here](../../issues)
- **Discussions** - Share ideas [here](../../discussions)
- **Pull Requests** - Submit improvements [here](../../pulls)

---

## 💡 Philosophy

Lock-In is built on a simple philosophy:

> **Remove friction. Build discipline. Transform focus into sovereignty.**

We believe:
- ✨ Simple is better than complex
- 🔧 Tools should get out of the way
- 🎯 Focus is a superpower
- 🔐 Your data is yours alone
- 🚀 Code should be readable
- 📚 Documentation matters
- 🤝 Community strengthens resolve

---

## 📞 Support

- **Questions?** Open a [GitHub Discussion](../../discussions)
- **Found a bug?** Open a [GitHub Issue](../../issues)
- **Have an idea?** Start a [GitHub Discussion](../../discussions)

---

## 🙏 Acknowledgments

Built with ❤️ based on the **Sovereignty Lock-In Manual** framework:
- **Plan** - Commit to targets
- **Execute** - Build focus discipline  
- **Prove** - Document your work
- **Reflect** - Journal and grow

---

## 📈 Statistics

```
Current Version: 1.0
Total Lines of Code: ~1500
Files: 5 core modules
Documentation Pages: 8
Browser Support: 95%+
Bundle Size: ~45KB
Load Time: <500ms
No Dependencies: 100%
Open Source: 100%
Mobile Friendly: 100%
```

---

## 🔐 Security & Privacy

- ✅ **All data stays on your device** - No tracking
- ✅ **No authentication required** - No servers
- ✅ **No analytics** - Complete privacy
- ✅ **No cookies** - Just LocalStorage
- ✅ **Open source** - Fully auditable code
- ✅ **No telemetry** - You're in control

**Your focus is your business. Lock-In keeps it that way.**

---

## 📄 License & Usage

```
The Sovereignty Lock-In Manual © 2026
Lock-In Web App © 2026
MIT License - Use freely

You are free to:
✅ Use commercially
✅ Modify the code
✅ Distribute copies
✅ Use privately

You must:
✅ Include license
✅ State changes
✅ Give credit

No guarantee:
⚠️  Provided as-is
⚠️  No liability
⚠️  No warranty
```

---

## 🎉 Let's Go!

**Ready to lock in?**

1. [Download](../../archive/main.zip) or [Clone](../../)
2. Open `app/index.html`
3. Start planning
4. Build your focus
5. Share your wins

---

## 🏆 Success Stories

Want to share your Lock-In journey? Open a [Discussion](../../discussions) and tell us:
- How you're using Lock-In
- What you've accomplished
- Tips for others
- Feature requests

---

**LOCK IN. EXECUTE. PROVE. REFLECT.** 🔒

---

*Built by developers for people who want to focus.*

*Last Updated: January 6, 2026*
