# 🛡️ CyberShield – Cyber Hygiene Awareness Platform

> A comprehensive, interactive web-based platform to educate individuals and organizations about cybersecurity best practices through engaging modules, quizzes, videos, and an AI-powered assistant.

![Version](https://img.shields.io/badge/version-4.0-blue)
![HTML](https://img.shields.io/badge/built%20with-HTML%2C%20CSS%2C%20JS-orange)
![License](https://img.shields.io/badge/license-MIT-green)
![Status](https://img.shields.io/badge/status-active-brightgreen)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Modules](#-modules)
- [Screenshots](#-screenshots)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌐 Overview

**CyberShield** is a fully self-contained, single-file web application designed to raise cyber hygiene awareness. It targets everyday users — students, employees, senior citizens, and families — providing accessible, jargon-free education on the most common digital threats faced in India and globally.

The platform is built entirely in vanilla HTML, CSS, and JavaScript with zero dependencies or backend requirements, making it trivially easy to deploy anywhere.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 **Auth Screen** | Login / Sign-up UI with Google OAuth simulation and tab switching |
| 📚 **22 Awareness Modules** | Structured reading articles across Beginner, Intermediate, and Advanced levels |
| 🧠 **Interactive Quizzes** | Per-module quizzes with instant feedback, explanations, and score badges |
| 🎬 **Video-Style Player** | Frame-based animated "video" player with play/pause, seek, and progress tracking |
| 🤖 **AI Security Assistant** | Rule-based chatbot covering common cybersecurity Q&A (phishing, passwords, UPI fraud, etc.) |
| 🔍 **Risk Checker** | Screenshot upload analyzer and URL/link safety checker |
| 📰 **Scam Alerts** | Live-style ticker with scam cards categorized by severity (Critical / High / Medium) |
| 📊 **Dashboard & Stats** | Personal progress tracking with animated stats and module progress bars |
| 🏆 **Scorecard System** | Gold / Silver / Bronze badges based on quiz performance |
| 📱 **Fully Responsive** | Mobile-first sidebar with hamburger menu, works on all screen sizes |
| 🌙 **Toast Notifications** | Non-blocking, auto-dismissing success/error/info toasts |

---

## 📚 Modules

CyberShield covers **22 essential cybersecurity topics**:

1. 🎣 Phishing Attacks
2. 🔑 Password Security
3. 📱 Mobile Security
4. 💸 UPI & Payment Fraud
5. 📡 Social Engineering
6. 🌐 Safe Browsing
7. 🔒 Two-Factor Authentication (2FA)
8. 📶 Public WiFi Risks
9. 💾 Ransomware & Malware
10. 📡 VPN & Network Security
11. 🧒 Child Online Safety
12. 💳 Credit Card & ATM Fraud
13. 🌐 Dark Web & Your Data
14. 📧 Email Security & Encryption
15. 🏠 Smart Home Security
16. 🎮 Gaming Account Security
17. 📰 Fake News & Misinformation
18. 💼 Work from Home Security
19. 🪪 Identity Theft Prevention
20. 🛡️ Data Privacy Rights
21. 🔐 Cyber Laws in India
22. 🧠 Digital Wellbeing

Each module includes a full reading article with tip boxes, warning callouts, and an info box, followed by a 4-question quiz.

---

## 🚀 Getting Started

### Prerequisites

None. CyberShield requires only a modern web browser. No Node.js, no npm, no server.

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/cybershield.git

# Navigate into the folder
cd cybershield
```

### Running Locally

Simply open the HTML file in any browser:

```bash
# On macOS
open cybershield_v4.html

# On Linux
xdg-open cybershield_v4.html

# On Windows
start cybershield_v4.html
```

Or serve it with any static file server:

```bash
# Using Python
python3 -m http.server 8080

# Using Node.js (npx)
npx serve .
```

Then visit `http://localhost:8080/cybershield_v4.html` in your browser.

### Deployment

Since this is a single `.html` file, you can deploy it anywhere:

- **GitHub Pages** — Upload to a repo and enable Pages
- **Netlify / Vercel** — Drag and drop the file
- **Any web host** — Upload via FTP

---

## 🖥️ Usage

1. **Open** the app in a browser.
2. **Log in** using any email and password (auth is simulated — no backend).
3. **Explore the Dashboard** to see your learning stats and quick-access cards.
4. **Go to Modules** to read articles on any cybersecurity topic.
5. **Take a Quiz** after each module to test your understanding and earn a badge.
6. **Watch Videos** — frame-by-frame animated lessons with progress tracking.
7. **Chat with the AI Assistant** for instant answers to security questions.
8. **Use the Risk Checker** to analyze suspicious screenshots or URLs.
9. **Check Scam Alerts** to stay up to date on active threats.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox, animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Fonts | Google Fonts — Poppins, Nunito |
| Icons | Emoji (no icon library dependency) |
| Backend | None (fully client-side) |

---

## 📁 Project Structure

```
cybershield/
│
└── cybershield_v4.html     # Complete single-file application
                            # Contains all HTML, CSS, and JS inline
```

### Internal Architecture (within the single file)

```
cybershield_v4.html
├── <style>                 # All CSS including CSS variables, animations, responsive
├── HTML Sections
│   ├── #page-login         # Login / sign-up screen
│   └── #app-shell          # Main app after login
│       ├── #sidebar        # Navigation sidebar
│       ├── #topbar         # Top navigation bar
│       └── Content Pages
│           ├── #cp-dashboard   # Home dashboard with stats
│           ├── #cp-modules     # Module grid
│           ├── #cp-reader      # Article reader
│           ├── #cp-quiz        # Quiz engine
│           ├── #cp-scorecard   # Quiz results
│           ├── #cp-videos      # Video library
│           ├── #cp-videoplayer # Animated video player
│           ├── #cp-chatbot     # AI security assistant
│           ├── #cp-risk        # Risk checker tool
│           └── #cp-scams       # Scam alerts
└── <script>
    ├── Data: modules[], videos[], scams[]
    ├── State management (localStorage-backed user state)
    ├── Navigation & routing
    ├── Quiz engine
    ├── Video player engine
    ├── Chatbot logic
    ├── Risk checker logic
    └── UI helpers (toast, progress bars, etc.)
```

---

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

- **Add new modules** — Expand coverage of emerging threats
- **Improve chatbot responses** — Extend the Q&A knowledge base
- **Add more quiz questions** — Each module currently has 4; more is better
- **Translate content** — Add Hindi, Telugu, Tamil, or other regional language support
- **Enhance the Risk Checker** — Integrate with real URL scanning APIs (VirusTotal, Google Safe Browsing)
- **Add dark mode** — CSS variable system makes this straightforward

### Steps to Contribute

```bash
# Fork the repo, then clone your fork
git clone https://github.com/your-username/cybershield.git

# Create a feature branch
git checkout -b feature/add-new-module

# Make your changes, then commit
git commit -m "feat: add Deepfake Awareness module"

# Push and open a Pull Request
git push origin feature/add-new-module
```

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgements

- Cybersecurity content informed by CERT-In guidelines, NCSC best practices, and RBI digital safety advisories.
- Fonts provided by [Google Fonts](https://fonts.google.com).
- Built with the goal of making cybersecurity education accessible to every Indian internet user.

---

<div align="center">
  Made with ❤️ to keep the internet safer for everyone
</div>
