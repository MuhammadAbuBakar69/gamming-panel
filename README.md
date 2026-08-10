<h1 align="center">🎮 Cryptino — Gaming Platform</h1>
<p align="center"><b>Full-stack gaming platform with casino games, VIP system, wallet management, and admin panel.</b></p>

<p align="center">
  <a href="https://gamming-panel.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-000000?style=for-the-badge&logo=vercel&logoColor=white" /></a>
  <img src="https://img.shields.io/badge/status-active-success?style=for-the-badge" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232a?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" />
  <img src="https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white" />
  <img src="https://img.shields.io/badge/RapidAPI-0055A5?style=for-the-badge" />
</p>

## 🎮 Features

### Player Features
- 🎰 Slot Games, Live Casino, Crash Games
- 🏆 VIP Club with 10 Tiers & Exclusive Rewards
- 💰 Wallet Management & Transactions
- 🎯 Daily & Weekly Challenges
- 🎁 Promotions & Bonus System
- ✅ KYC Verification

### Admin Features
- 👥 User Management
- 📊 Analytics & Reporting
- 💳 Transaction Monitoring
- 🎮 Game Configuration
- 📢 Promotion Management

## 🧱 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React, TypeScript |
| Backend | Node.js, Express |
| Database | Supabase (PostgreSQL) |
| Game Data | RapidAPI |
| Auth | JWT-based middleware |
| Deploy | Docker Compose, Vercel |

## 📁 Structure

```
├── frontend/              # React + TypeScript SPA
├── backend/
│   └── src/
│       ├── routes/        # auth, games, reports, users, wallet
│       ├── middleware/    # JWT auth guard
│       ├── providers/     # RapidAPI integration
│       └── lib/           # Supabase client
├── docker-compose.yml     # Full-stack orchestration
└── .env.example
```

## 🚀 Getting Started

```bash
cp .env.example .env
docker compose up -d   # full stack via Docker
# or run frontend + backend separately
cd frontend && npm install && npm run dev
cd backend && npm install && npm run dev
```

---

<p align="center"><i>Full-stack gaming platform — player experience + admin control.</i></p>
