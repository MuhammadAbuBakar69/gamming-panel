-- Seed data for development
-- Run this after the initial schema migration

-- Insert sample games
INSERT INTO public.games (name, slug, provider, category, rtp, volatility, is_featured, is_new, is_popular) VALUES
  ('Aviator', 'aviator', 'Spribe', 'crash', 97.00, 'medium', true, false, true),
  ('Sweet Bonanza 1000', 'sweet-bonanza-1000', 'Pragmatic Play', 'slots', 96.48, 'high', true, true, true),
  ('Gates of Olympus 1000', 'gates-of-olympus-1000', 'Pragmatic Play', 'slots', 96.50, 'high', true, true, true),
  ('Le Viking', 'le-viking', 'Hacksaw Gaming', 'slots', 96.20, 'high', false, true, false),
  ('Big Bass Bonanza', 'big-bass-bonanza', 'Pragmatic Play', 'slots', 96.71, 'high', true, false, true),
  ('Sugar Rush 1000', 'sugar-rush-1000', 'Pragmatic Play', 'slots', 96.53, 'high', false, true, true),
  ('Wanted Dead or a Wild', 'wanted-dead-or-wild', 'Hacksaw Gaming', 'slots', 96.38, 'high', true, false, true),
  ('Chaos Crew', 'chaos-crew', 'Hacksaw Gaming', 'slots', 96.40, 'high', false, false, true),
  ('Blackjack', 'blackjack', 'Evolution Gaming', 'live', 99.50, 'low', true, false, true),
  ('Roulette', 'roulette', 'Evolution Gaming', 'live', 97.30, 'medium', true, false, true),
  ('Baccarat', 'baccarat', 'Evolution Gaming', 'live', 98.76, 'low', false, false, true),
  ('Crazy Time', 'crazy-time', 'Evolution Gaming', 'live', 96.08, 'high', true, false, true),
  ('Monopoly Live', 'monopoly-live', 'Evolution Gaming', 'live', 96.23, 'medium', false, false, true),
  ('Plinko', 'plinko', 'Spribe', 'crash', 97.00, 'medium', true, false, true),
  ('Mines', 'mines', 'Spribe', 'crash', 97.00, 'low', true, false, true),
  ('Dice', 'dice', 'Spribe', 'crash', 99.00, 'low', false, false, false),
  ('Goal', 'goal', 'Spribe', 'crash', 97.00, 'medium', false, true, false),
  ('Keno', 'keno', 'Spribe', 'lottery', 95.00, 'medium', false, false, false)
ON CONFLICT (slug) DO NOTHING;

-- Insert sample promotions
INSERT INTO public.promotions (title, slug, description, type, bonus_percent, wagering_requirement, is_active, target_audience) VALUES
  (
    'Welcome Bonus',
    'welcome-bonus',
    'Get a 100% bonus on your first deposit up to $500!',
    'welcome',
    100.00,
    35.00,
    true,
    'new'
  ),
  (
    'Weekly Reload',
    'weekly-reload',
    'Get a 50% reload bonus every Monday up to $200.',
    'reload',
    50.00,
    25.00,
    true,
    'existing'
  ),
  (
    'VIP Cashback',
    'vip-cashback',
    'Exclusive weekly cashback for VIP members. Up to 15% back on losses.',
    'cashback',
    15.00,
    1.00,
    true,
    'vip'
  ),
  (
    'Weekend Special',
    'weekend-special',
    'Double your deposit this weekend! 100% bonus up to $300.',
    'deposit',
    100.00,
    30.00,
    true,
    'all'
  )
ON CONFLICT (slug) DO NOTHING;

-- Insert sample challenges
INSERT INTO public.challenges (title, description, type, target_value, reward_amount, is_active) VALUES
  ('First Steps', 'Place your first 10 bets', 'bets', 10, 5.00, true),
  ('High Roller', 'Wager $1,000 in total', 'wagering', 1000, 50.00, true),
  ('Lucky Streak', 'Win 5 bets in a row', 'wins', 5, 25.00, true),
  ('Big Win Hunter', 'Hit a 50x multiplier or higher', 'multiplier', 50, 100.00, true),
  ('Deposit Champion', 'Make 3 deposits this week', 'deposit', 3, 20.00, true),
  ('Slot Master', 'Play 100 slot rounds', 'bets', 100, 30.00, true),
  ('Live Casino Pro', 'Wager $500 on live games', 'wagering', 500, 35.00, true)
ON CONFLICT DO NOTHING;

-- Create admin user profile (you'll need to sign up first and then run this)
-- UPDATE public.profiles SET role = 'admin' WHERE email = 'admin@cryptino.com';
