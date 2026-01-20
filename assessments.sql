-- Create the assessments table to store standardized questionnaire results
create table assessments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  type text not null, -- 'phq-9', 'gad-7', 'asrm', etc.
  score numeric not null,
  max_score numeric not null,
  
  -- Store the raw answers as JSONB for detailed analysis if needed
  responses jsonb, 
  
  -- Optional: Severity label (e.g., 'Severe Depression')
  severity_label text
);

-- RLS Policies
alter table assessments enable row level security;

create policy "Users can view their own assessments"
  on assessments for select
  using (auth.uid() = user_id);

create policy "Users can insert their own assessments"
  on assessments for insert
  with check (auth.uid() = user_id);
