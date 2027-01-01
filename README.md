# Abhishek Somwanshi — Personal Portfolio Website

Responsive, dark-first developer portfolio built with semantic **HTML5**, modern **CSS3**, and vanilla **JavaScript** (zero build tools required).

## Features
- **Spotlight Hero** with formal studio portrait, floating Red Hat OpenStack badge, live stats, and quick social links.
- **View & Download Resume (PDF)** directly from `assets/Abhishek_Somwanshi_Resume.pdf`.
- **Important Certificates Wall** displaying **real HD certificate scans** (Red Hat, Nasscom, Edureka, IBM, Meta, AWS Forage, Google, University at Buffalo) with a fullscreen **Lightbox Viewer** (keyboard `←` / `→` / `Esc`) and real Coursera verification links.
- **Complete 35-Credential Archive** (34 certificates + 1 Red Hat badge) with category filter tabs.
- **Projects Showcase** covering 5 projects with category filters and visual UI preview mockups.
- **Dark / Light Theme Toggle** persisted in `localStorage`.
- **Social Media & Contact Hub** linking GitHub, LinkedIn, Instagram, Snapchat, Email (with Copy button), WhatsApp/Call, and a validated quick-message form.

## File Structure
```text
portfolio-website/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── abhishek.jpg
    ├── Abhishek_Somwanshi_Resume.pdf
    └── certs/
        ├── redhat-openstack-badge.png
        ├── redhat-rh134.png
        ├── nasscom-prompt-engineering.png
        ├── edureka-testing-specialization.png
        ├── ibm-deep-learning.png
        ├── meta-django.png
        ├── aws-solutions-architecture.png
        ├── google-agile.png
        ├── ub-blockchain-specialization.png
        ├── hkust-software-engineering-specialization.png
        ├── hkust-software-design-pm.png
        └── google-play-it-safe.png
```

## Run Locally
Double-click `index.html` to open in any browser, or run a local server:
```bash
python -m http.server 8000
```

## Deploy for Free (GitHub Pages)
1. Push this folder to a GitHub repository (e.g., `portfolio`).
2. Go to **Settings → Pages → Build and deployment → Deploy from branch (`main` / root)**.
3. Your live site will be ready at `https://abhishek96-as.github.io/abhishek96-as.github.io-/`.
