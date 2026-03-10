import { api } from "encore.dev/api";
import db from "../db";
import { Lead } from "./types";

interface CreateLeadParams {
  case_id: string;
  agent_name: string;
  lead_type: string;
  description: string;
  location?: string;
  confidence_score: number;
  source_url?: string;
}

interface CreateLeadResponse {
  lead: Lead;
}

// Creates a new investigative lead for a case.
export const create = api<CreateLeadParams, CreateLeadResponse>(
  { expose: true, method: "POST", path: "/leads" },
  async (params) => {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();

    await db.exec`
      INSERT INTO leads (id, case_id, agent_name, lead_type, description, location, confidence_score, status, source_url, created_at, updated_at)
      VALUES (
        ${id}, ${params.case_id}, ${params.agent_name}, ${params.lead_type},
        ${params.description}, ${params.location ?? null}, ${params.confidence_score},
        'active', ${params.source_url ?? null}, ${now}, ${now}
      )
    `;

    const lead = await db.queryRow<Lead>`SELECT * FROM leads WHERE id = ${id}`;
    return { lead: lead! };
  }
);
