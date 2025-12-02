# Cryptino Gaming Platform

A full-stack React + Node.js gaming application with casino games, VIP system, and admin panel.

![Cryptino](https://via.placeholder.com/800x400/0D1117/00D4AA?text=Cryptino+Gaming+Platform)

## 🎮 Features

### Player Features
- 🎰 Slot Games, Live Casino, Crash Games
- 🏆 VIP Club with 10 Tiers & Exclusive Rewards
- 💰 Wallet Management & Transactions
- 🎯 Daily & Weekly Challenges
- 🎁 Promotions & Bonus System
- ✅ KYC Verification

### Admin Features
- 👥 User Management (CRUD, roles, banning)
- 💳 Wallet Adjustments & Transaction Logs
- 🎮 Game Provider Integration
- 📊 Reports & Analytics Dashboard
- 🎁 Bonus & Promotion Management
- 🔔 Notifications System

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18 + Vite + TypeScript + Tailwind CSS |
| Backend | Node.js + Express |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (Email/Password + Google OAuth) |
| Game API | RapidAPI Gaming Provider |
| Charts | Recharts |
| Icons | React Icons |

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account ([supabase.com](https://supabase.com))
- RapidAPI key (optional, for real games)

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd gp

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### Environment Setup

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Copy the environment template:

```bash
# Create frontend env
cp .env.example frontend/.env

# Create backend env
cp .env.example backend/.env
```

3. Fill in your credentials:

**Frontend (.env)**
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_API_URL=http://localhost:3001/api
```

**Backend (.env)**
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key
RAPIDAPI_KEY=your-rapidapi-key
RAPIDAPI_HOST=live-casino-slots-evolution-jili-and-50-plus-provider.p.rapidapi.com
PORT=3001
CORS_ORIGIN=http://localhost:5173
```

### Database Setup

1. Open your Supabase SQL Editor
2. Run the migrations in order:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_seed_data.sql`

### Run Development Servers

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Visit `http://localhost:5173` for the app.

### Create Admin User

1. Sign up with your email
2. Run in Supabase SQL Editor:
```sql
UPDATE public.profiles 
SET role = 'admin' 
WHERE email = 'your-email@example.com';
```

## 📁 Project Structure

```
/gp
├── .env.example           # Environment template
├── docker-compose.yml     # Production Docker config
├── docker-compose.dev.yml # Development Docker config
├── README.md
│
├── frontend/
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   ├── Dockerfile
│   ├── Dockerfile.dev
│   ├── nginx.conf
│   └── src/
│       ├── main.tsx          # Entry point
│       ├── App.tsx           # Routes
│       ├── index.css         # Global styles
│       ├── lib/              # API & Supabase clients
│       ├── hooks/            # useAuth, etc.
│       ├── types/            # TypeScript types
│       ├── components/
│       │   ├── layout/       # Navbar, Sidebar, Footer
│       │   ├── games/        # GameCard, GameSection
│       │   └── ui/           # Button, Input, Modal
│       └── pages/
│           ├── Home.tsx
│           ├── auth/         # Login, Signup
│           ├── casino/       # Casino games
│           ├── challenges/   # Daily challenges
│           ├── promotions/   # Promo listings
│           ├── vip/          # VIP club
│           ├── profile/      # User account pages
│           └── admin/        # Admin dashboard
│
├── backend/
│   ├── package.json
│   ├── Dockerfile
│   ├── Dockerfile.dev
│   └── src/
│       ├── index.js          # Express server
│       ├── lib/              # Supabase client
│       ├── middleware/       # Auth middleware
│       ├── providers/        # RapidAPI integration
│       └── routes/           # API endpoints
│           ├── auth.js
│           ├── games.js
│           ├── wallet.js
│           ├── users.js
│           └── reports.js
│
└── supabase/
    └── migrations/
        ├── 001_initial_schema.sql
        └── 002_seed_data.sql
```

## 🔌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/auth/verify` | Verify JWT token |
| GET | `/api/auth/me` | Get current user |

### Games
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/games` | List all games |
| GET | `/api/games/:id` | Get game details |
| GET | `/api/games/providers` | List providers |
| GET | `/api/games/categories` | List categories |
| POST | `/api/games/bets` | Place a bet |
| GET | `/api/games/bets/me` | User bet history |

### Wallet
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/wallet` | Get user wallets |
| GET | `/api/wallet/:id` | Get wallet by ID |
| POST | `/api/wallet/deposit` | Request deposit |
| POST | `/api/wallet/withdraw` | Request withdrawal |
| POST | `/api/wallet/:id/adjust` | Admin: Adjust balance |

### Users (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user details |
| PATCH | `/api/users/:id` | Update user |
| POST | `/api/users/:id/ban` | Ban/unban user |
| POST | `/api/users/:id/bonus` | Send bonus |

### Reports (Admin)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/dashboard` | Dashboard stats |
| GET | `/api/reports/revenue` | Revenue report |
| GET | `/api/reports/users` | Users report |
| GET | `/api/reports/games` | Games report |
| GET | `/api/reports/top-players` | Top players |

## 🐳 Docker Deployment

### Development
```bash
docker-compose -f docker-compose.dev.yml up
```

### Production
```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f
```

## ☁️ Cloud Deployment

### Vercel (Frontend)
```bash
cd frontend
npm run build
vercel --prod
```

### Railway/Render (Backend)
1. Connect your repository
2. Set environment variables
3. Deploy

### Supabase
1. Create project at [supabase.com](https://supabase.com)
2. Run migrations
3. Enable Google OAuth in Auth settings

## 🔒 Security Notes

| Variable | Visibility | Notes |
|----------|------------|-------|
| `SUPABASE_ANON_KEY` | ✅ Client | Safe for frontend |
| `SUPABASE_SERVICE_KEY` | ❌ Server only | Never expose! |
| `RAPIDAPI_KEY` | ❌ Server only | Never expose! |

## 🎨 Design System

### Colors
| Name | Hex | Usage |
|------|-----|-------|
| Primary | `#00D4AA` | Buttons, accents |
| Dark | `#0D1117` | Background |
| Surface | `#1C2333` | Cards |
| Border | `#2D3748` | Dividers |

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold, tracking-tight
- Body: Regular, leading-relaxed

## 📄 License

MIT License - see LICENSE file for details.

