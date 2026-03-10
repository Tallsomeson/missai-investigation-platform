CREATE TABLE users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'family',
  plan_type TEXT NOT NULL DEFAULT 'free',
  wallet_address TEXT,
  country TEXT,
  language TEXT DEFAULT 'en',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  subscription_expires_at TIMESTAMPTZ
);

CREATE TABLE cases (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  first_name TEXT NOT NULL,
  age INTEGER,
  gender TEXT,
  last_seen_location TEXT NOT NULL,
  last_seen_date TIMESTAMPTZ NOT NULL,
  description TEXT,
  clothing_description TEXT,
  photo_url TEXT,
  status TEXT NOT NULL DEFAULT 'active',
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  share_photo_publicly BOOLEAN NOT NULL DEFAULT TRUE,
  anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  on_chain_hash TEXT,
  block_number BIGINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE agent_activity (
  id BIGSERIAL PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES cases(id),
  agent_name TEXT NOT NULL,
  activity_type TEXT NOT NULL,
  description TEXT NOT NULL,
  confidence_score DOUBLE PRECISION,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE leads (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES cases(id),
  agent_name TEXT NOT NULL,
  lead_type TEXT NOT NULL,
  description TEXT NOT NULL,
  location TEXT,
  confidence_score DOUBLE PRECISION NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active',
  source_url TEXT,
  on_chain_hash TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE evidence (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES cases(id),
  source TEXT NOT NULL,
  evidence_type TEXT NOT NULL,
  url TEXT,
  description TEXT,
  extracted_features JSONB,
  on_chain_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE sightings (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES cases(id),
  contributor_id TEXT REFERENCES users(id),
  photo_url TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  location_description TEXT,
  description TEXT NOT NULL,
  anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'pending',
  verification_notes TEXT,
  miss_tokens_earned INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE on_chain_events (
  id BIGSERIAL PRIMARY KEY,
  case_id TEXT REFERENCES cases(id),
  event_type TEXT NOT NULL,
  description TEXT NOT NULL,
  tx_hash TEXT,
  block_number BIGINT,
  amount_usdc DOUBLE PRECISION,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE fundraising_campaigns (
  id TEXT PRIMARY KEY,
  case_id TEXT NOT NULL REFERENCES cases(id),
  family_user_id TEXT NOT NULL REFERENCES users(id),
  title TEXT NOT NULL,
  story TEXT,
  goal_usdc DOUBLE PRECISION NOT NULL,
  current_amount_usdc DOUBLE PRECISION NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'USDC',
  is_public BOOLEAN NOT NULL DEFAULT TRUE,
  show_donors BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'active',
  on_chain_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE fundraising_transactions (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES fundraising_campaigns(id),
  tx_type TEXT NOT NULL,
  amount_usdc DOUBLE PRECISION NOT NULL,
  from_address TEXT,
  to_address TEXT,
  tx_hash TEXT,
  donor_name TEXT,
  anonymous BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE miss_token_transactions (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id),
  event_type TEXT NOT NULL,
  amount INTEGER NOT NULL,
  sighting_id TEXT REFERENCES sightings(id),
  status TEXT NOT NULL DEFAULT 'confirmed',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE miss_token_balances (
  user_id TEXT PRIMARY KEY REFERENCES users(id),
  balance INTEGER NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  user_id TEXT REFERENCES users(id),
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  metadata JSONB,
  ip_address TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_cases_status ON cases(status);
CREATE INDEX idx_cases_created_at ON cases(created_at);
CREATE INDEX idx_cases_user_id ON cases(user_id);
CREATE INDEX idx_leads_case_id ON leads(case_id);
CREATE INDEX idx_leads_confidence ON leads(confidence_score);
CREATE INDEX idx_agent_activity_case_id ON agent_activity(case_id);
CREATE INDEX idx_sightings_case_id ON sightings(case_id);
CREATE INDEX idx_sightings_location ON sightings(latitude, longitude);
CREATE INDEX idx_on_chain_events_case_id ON on_chain_events(case_id);
CREATE INDEX idx_on_chain_events_tx_hash ON on_chain_events(tx_hash);
