export interface Lead {
  id: string;
  case_id: string;
  agent_name: string;
  lead_type: string;
  description: string;
  location: string | null;
  confidence_score: number;
  status: string;
  source_url: string | null;
  on_chain_hash: string | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
  updated_at: string;
}
