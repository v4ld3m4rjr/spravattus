-- Create the daily_logs table
create table daily_logs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  date date not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Spravatto Session
  spravatto_session boolean default false,

  -- Physical Stats
  sleep_hours numeric,
  sleep_score numeric,
  stress_score numeric,
  resting_hr numeric,
  hrv numeric,
  
  -- Mental Health (0-10 Scales)
  energy_level smallint check (energy_level >= 0 and energy_level <= 10),
  depression_mood smallint check (depression_mood >= 0 and depression_mood <= 10),
  euphoria_mania smallint check (euphoria_mania >= 0 and euphoria_mania <= 10),
  irritability smallint check (irritability >= 0 and irritability <= 10),
  anxiety smallint check (anxiety >= 0 and anxiety <= 10),
  obsessive_thoughts smallint check (obsessive_thoughts >= 0 and obsessive_thoughts <= 10),
  sensory_overload smallint check (sensory_overload >= 0 and sensory_overload <= 10),
  social_masking smallint check (social_masking >= 0 and social_masking <= 10),
  suicide_risk smallint check (suicide_risk >= 0 and suicide_risk <= 10),

  -- Habits
  took_meds boolean default true,
  exercise boolean default false,

  -- Notes
  daily_notes text,
  additional_notes text,
  
  -- Ensure one log per day per user
  unique(user_id, date)
);

-- Enable Row Level Security
alter table daily_logs enable row level security;

-- Create Policies
create policy "Users can view their own logs"
  on daily_logs for select
  using (auth.uid() = user_id);

create policy "Users can insert their own logs"
  on daily_logs for insert
  with check (auth.uid() = user_id);

create policy "Users can update their own logs"
  on daily_logs for update
  using (auth.uid() = user_id);
