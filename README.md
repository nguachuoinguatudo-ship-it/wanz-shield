# 🛡️ WANZ SHIELD — Enterprise Security API & Protection Gate Wall

> **Powered by WANZ** | Ready for Deployment on **Vercel**

**WANZ SHIELD** is a high-performance, Cloudflare-grade Security Edge API and Interactive Protection Gate Wall designed to protect websites and APIs from automated bots, DDoS attacks, scrapers, and malicious traffic surges.

---

## ✨ Features

- **🛡️ Cloudflare-Style Security Gate Wall ("Tembok Pertama Masuk")**: Modern interactive challenge screen featuring cryptographic Proof of Work (PoW), SHA-256 session tokens, and interactive Wanz Captcha (3x3 Crypto Matrix + Drag-to-Unlock slider).
- **🤖 Advanced Anti-Bot Engine**: Traps automated headless browsers (Selenium, Puppeteer, PhantomJS, Headless Chrome) and scanner tools (sqlmap, nmap, nikto, python-requests).
- **⚡ Sliding-Window Rate Limiter & Anti-DDoS**: Configurable request limits per minute per IP, burst protection, and live attack surge dampener.
- **🎛️ Dynamic Security Defense Modes**:
  - `Standard`: Default baseline filtering.
  - `Aggressive`: Strict fingerprint checks.
  - `Under Attack!`: Forces interactive Captcha gate for all untrusted traffic.
  - `Lockdown`: Emergency traffic block.
- **🎮 Interactive Security Console & API Simulator**: Real-time threat feed, API key manager (`wanz_sec_live_...`), IP blacklist/whitelist ACLs, and live request tester.
- **📚 Ready-to-Use SDKs & Docs**: Copy-paste integration for Next.js (`middleware.ts`), Express.js, Python FastAPI/Flask, HTML script embed, and cURL.
- **🚀 100% Vercel Edge Native**: Built for Vercel Edge Runtime and Serverless Functions with zero latency overhead.

---

## 🚀 Quick Start & Vercel Deployment

### 1. Local Development

```bash
cd /root/wanz-shield
npm install
npm run dev
```

Open `http://localhost:3000` to access the Wanz Shield Dashboard & Control Center.

### 2. Deploying to Vercel

1. Push this project to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Vercel will automatically detect Next.js and apply the security headers from `vercel.json`.
4. Click **Deploy**!

---

## 📡 API Endpoints

- `POST /api/v1/verify` — Edge verification route evaluating client IP, user-agent, headers, and rate limits.
- `GET /api/v1/challenge` — Generates PoW and Captcha challenge tokens.
- `POST /api/v1/challenge` — Solves and authenticates challenge proofs.
- `GET /api/v1/analytics` — Fetches real-time attack telemetry and edge node status.
- `POST /api/v1/rules` — Configures defense mode and firewall rules.
- `POST /api/v1/keys` — Generates and revokes API keys.

---

*Powered by WANZ Security Systems*
