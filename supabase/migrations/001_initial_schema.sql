-- Cryptino Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  username TEXT UNIQUE,
  role TEXT DEFAULT 'user' CHECK (role IN ('user', 'vip', 'staff', 'admin')),
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'banned')),
  vip_level INTEGER DEFAULT 0 CHECK (vip_level >= 0 AND vip_level <= 10),
  avatar_url TEXT,
  phone TEXT,
  country TEXT,
  kyc_status TEXT DEFAULT 'none' CHECK (kyc_status IN ('none', 'pending', 'verified', 'rejected')),
  kyc_documents JSONB DEFAULT '[]'::jsonb,
  two_factor_enabled BOOLEAN DEFAULT FALSE,
  notes TEXT,
  ban_reason TEXT,
  banned_at TIMESTAMPTZ,
  banned_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Wallets table
CREATE TABLE IF NOT EXISTS public.wallets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  currency TEXT NOT NULL DEFAULT 'USD',
  balance DECIMAL(18, 8) DEFAULT 0 CHECK (balance >= 0),
  locked_balance DECIMAL(18, 8) DEFAULT 0 CHECK (locked_balance >= 0),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, currency)
);

-- Transactions table
CREATE TABLE IF NOT EXISTS public.transactions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  wallet_id UUID REFERENCES public.wallets(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('deposit', 'withdrawal', 'bet', 'win', 'bonus', 'adjustment', 'refund')),
  amount DECIMAL(18, 8) NOT NULL,
  currency TEXT NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'completed', 'failed', 'cancelled', 'rejected')),
  reference_id TEXT,
  reference_type TEXT,
  tx_hash TEXT,
  notes TEXT,
  admin_id UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Games table
CREATE TABLE IF NOT EXISTS public.games (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  provider_id TEXT,
  name TEXT NOT NULL,
  slug TEXT UNIQUE,
  provider TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('slots', 'live', 'crash', 'table', 'lottery', 'sports', 'other')),
  thumbnail TEXT,
  description TEXT,
  rtp DECIMAL(5, 2),
  volatility TEXT CHECK (volatility IN ('low', 'medium', 'high')),
  min_bet DECIMAL(18, 8) DEFAULT 0.10,
  max_bet DECIMAL(18, 8) DEFAULT 10000,
  is_featured BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT FALSE,
  is_popular BOOLEAN DEFAULT FALSE,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bets table
CREATE TABLE IF NOT EXISTS public.bets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  game_id UUID REFERENCES public.games(id),
  game_name TEXT,
  provider TEXT,
  stake DECIMAL(18, 8) NOT NULL CHECK (stake > 0),
  currency TEXT NOT NULL DEFAULT 'USD',
  outcome TEXT DEFAULT 'pending' CHECK (outcome IN ('pending', 'win', 'loss', 'void', 'cashout')),
  win_amount DECIMAL(18, 8) DEFAULT 0,
  multiplier DECIMAL(18, 8) DEFAULT 1,
  provider_bet_id TEXT,
  round_id TEXT,
  metadata JSONB DEFAULT '{}'::jsonb,
  settled_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Bonuses table
CREATE TABLE IF NOT EXISTS public.bonuses (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('welcome', 'deposit', 'reload', 'cashback', 'vip', 'admin_bonus', 'referral', 'promo')),
  code TEXT,
  amount DECIMAL(18, 8) NOT NULL,
  currency TEXT DEFAULT 'USD',
  wagering_requirement DECIMAL(10, 2) DEFAULT 0,
  wagering_progress DECIMAL(10, 2) DEFAULT 0,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'claimed', 'completed', 'expired', 'cancelled')),
  expires_at TIMESTAMPTZ,
  claimed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Promotions table
CREATE TABLE IF NOT EXISTS public.promotions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT,
  terms TEXT,
  image_url TEXT,
  type TEXT DEFAULT 'general',
  bonus_amount DECIMAL(18, 8),
  bonus_percent DECIMAL(5, 2),
  wagering_requirement DECIMAL(10, 2) DEFAULT 0,
  min_deposit DECIMAL(18, 8),
  max_bonus DECIMAL(18, 8),
  code TEXT UNIQUE,
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  target_audience TEXT DEFAULT 'all' CHECK (target_audience IN ('all', 'new', 'existing', 'vip')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Challenges table
CREATE TABLE IF NOT EXISTS public.challenges (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  type TEXT DEFAULT 'wagering' CHECK (type IN ('wagering', 'wins', 'bets', 'multiplier', 'deposit')),
  target_value DECIMAL(18, 8) NOT NULL,
  reward_amount DECIMAL(18, 8) NOT NULL,
  reward_currency TEXT DEFAULT 'USD',
  start_date TIMESTAMPTZ,
  end_date TIMESTAMPTZ,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- User challenges progress
CREATE TABLE IF NOT EXISTS public.user_challenges (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  challenge_id UUID REFERENCES public.challenges(id) ON DELETE CASCADE NOT NULL,
  progress DECIMAL(18, 8) DEFAULT 0,
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'completed', 'claimed', 'expired')),
  completed_at TIMESTAMPTZ,
  claimed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, challenge_id)
);

-- Activity logs table
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  details JSONB DEFAULT '{}'::jsonb,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- VIP levels configuration
CREATE TABLE IF NOT EXISTS public.vip_levels (
  level INTEGER PRIMARY KEY CHECK (level >= 0 AND level <= 10),
  name TEXT NOT NULL,
  min_wager DECIMAL(18, 8) DEFAULT 0,
  cashback_percent DECIMAL(5, 2) DEFAULT 0,
  weekly_bonus_percent DECIMAL(5, 2) DEFAULT 0,
  level_up_bonus DECIMAL(18, 8) DEFAULT 0,
  withdrawal_priority BOOLEAN DEFAULT FALSE,
  dedicated_support BOOLEAN DEFAULT FALSE,
  custom_limits BOOLEAN DEFAULT FALSE,
  exclusive_promotions BOOLEAN DEFAULT FALSE,
  icon TEXT,
  color TEXT
);

-- Insert default VIP levels
INSERT INTO public.vip_levels (level, name, min_wager, cashback_percent, weekly_bonus_percent, level_up_bonus) VALUES
  (0, 'Bronze', 0, 0, 0, 0),
  (1, 'Silver', 1000, 5, 1, 10),
  (2, 'Gold', 5000, 7, 2, 25),
  (3, 'Platinum', 15000, 10, 3, 50),
  (4, 'Diamond', 50000, 12, 4, 100),
  (5, 'Elite', 100000, 15, 5, 250),
  (6, 'Master', 250000, 18, 6, 500),
  (7, 'Legend', 500000, 20, 7, 1000),
  (8, 'Champion', 1000000, 22, 8, 2500),
  (9, 'Royal', 2500000, 25, 9, 5000),
  (10, 'Imperial', 5000000, 30, 10, 10000)
ON CONFLICT (level) DO NOTHING;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_profiles_username ON public.profiles(username);
CREATE INDEX IF NOT EXISTS idx_profiles_role ON public.profiles(role);
CREATE INDEX IF NOT EXISTS idx_wallets_user_id ON public.wallets(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON public.transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_wallet_id ON public.transactions(wallet_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON public.transactions(type);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON public.transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON public.transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_bets_user_id ON public.bets(user_id);
CREATE INDEX IF NOT EXISTS idx_bets_game_id ON public.bets(game_id);
CREATE INDEX IF NOT EXISTS idx_bets_created_at ON public.bets(created_at);
CREATE INDEX IF NOT EXISTS idx_games_category ON public.games(category);
CREATE INDEX IF NOT EXISTS idx_games_provider ON public.games(provider);
CREATE INDEX IF NOT EXISTS idx_bonuses_user_id ON public.bonuses(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_logs_user_id ON public.activity_logs(user_id);

-- Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bonuses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Admins can view all profiles" ON public.profiles
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('admin', 'staff')
    )
  );

CREATE POLICY "Admins can update all profiles" ON public.profiles
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Wallets policies
CREATE POLICY "Users can view own wallets" ON public.wallets
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can view all wallets" ON public.wallets
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('admin', 'staff')
    )
  );

-- Transactions policies
CREATE POLICY "Users can view own transactions" ON public.transactions
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can view all transactions" ON public.transactions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('admin', 'staff')
    )
  );

-- Bets policies
CREATE POLICY "Users can view own bets" ON public.bets
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Users can insert own bets" ON public.bets
  FOR INSERT WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can view all bets" ON public.bets
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('admin', 'staff')
    )
  );

-- Bonuses policies
CREATE POLICY "Users can view own bonuses" ON public.bonuses
  FOR SELECT USING (user_id = auth.uid());

CREATE POLICY "Admins can manage all bonuses" ON public.bonuses
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Games are publicly viewable
ALTER TABLE public.games ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Games are viewable by everyone" ON public.games
  FOR SELECT USING (true);

CREATE POLICY "Admins can manage games" ON public.games
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Promotions are publicly viewable
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Promotions are viewable by everyone" ON public.promotions
  FOR SELECT USING (is_active = true);

CREATE POLICY "Admins can manage promotions" ON public.promotions
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Challenges are publicly viewable
ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Challenges are viewable by everyone" ON public.challenges
  FOR SELECT USING (is_active = true);

-- VIP levels are publicly viewable
ALTER TABLE public.vip_levels ENABLE ROW LEVEL SECURITY;
CREATE POLICY "VIP levels are viewable by everyone" ON public.vip_levels
  FOR SELECT USING (true);

-- Function to handle new user creation
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, username)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'username', split_part(NEW.email, '@', 1))
  );
  
  -- Create default USD wallet
  INSERT INTO public.wallets (user_id, currency, balance)
  VALUES (NEW.id, 'USD', 0);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_wallets_updated_at
  BEFORE UPDATE ON public.wallets
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_transactions_updated_at
  BEFORE UPDATE ON public.transactions
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TRIGGER update_games_updated_at
  BEFORE UPDATE ON public.games
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
