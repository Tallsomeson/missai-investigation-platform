import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Case } from "./types";

interface GetCaseParams {
  id: string;
}

interface GetCaseResponse {
  case: Case;
  leads_count: number;
  sightings_count: number;
  agent_activity: AgentActivity[];
}

interface AgentActivity {
  id: number;
  case_id: string;
  agent_name: string;
  activity_type: string;
  description: string;
  confidence_score: number | null;
  created_at: string;
}

// Retrieves a single case by ID with agent activity, leads count, and sightings count.
export const get = api<GetCaseParams, GetCaseResponse>(
  { expose: true, method: "GET", path: "/cases/:id" },
  async ({ id }) => {
    const row = await db.queryRow<Case>`SELECT * FROM cases WHERE id = ${id}`;
    if (!row) throw APIError.notFound("Case not found");

    const leadsRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM leads WHERE case_id = ${id}
    `;
    const sightingsRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM sightings WHERE case_id = ${id}
    `;

    const activity = await db.queryAll<AgentActivity>`
      SELECT id, case_id, agent_name, activity_type, description, confidence_score, created_at
      FROM agent_activity WHERE case_id = ${id} ORDER BY created_at DESC LIMIT 20
    `;

    const daysMissing = Math.floor(
      (Date.now() - new Date(row.created_at).getTime()) / 86400000
    );

    return {
      case: { ...row, days_missing: daysMissing },
      leads_count: leadsRow?.count ?? 0,
      sightings_count: sightingsRow?.count ?? 0,
      agent_activity: activity,
    };
  }
);
