-- Seed some sample economic events (these would normally come from an API)
INSERT INTO public.economic_events (title, country, impact, forecast, previous, event_date)
VALUES
  ('Non-Farm Payrolls', 'USD', 'high', '180K', '175K', NOW() + INTERVAL '2 days'),
  ('CPI m/m', 'USD', 'high', '0.3%', '0.2%', NOW() + INTERVAL '5 days'),
  ('FOMC Meeting', 'USD', 'high', '-', '-', NOW() + INTERVAL '10 days'),
  ('GDP q/q', 'EUR', 'medium', '0.4%', '0.3%', NOW() + INTERVAL '7 days'),
  ('Retail Sales m/m', 'GBP', 'medium', '0.5%', '0.4%', NOW() + INTERVAL '3 days')
ON CONFLICT DO NOTHING;
