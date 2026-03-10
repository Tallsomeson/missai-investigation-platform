export interface AgentActivity {
  id: number;
  case_id: string;
  agent_name: string;
  activity_type: string;
  description: string;
  confidence_score: number | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}
