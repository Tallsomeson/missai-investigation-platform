import { api } from "encore.dev/api";
import db from "../db";
import { Lead } from "./types";

interface ListLeadsParams {
  caseId: string;
}

interface ListLeadsResponse {
  leads: Lead[];
}

// Lists all leads for a case, sorted by confidence score descending.
export const list = api<ListLeadsParams, ListLeadsResponse>(
  { expose: true, method: "GET", path: "/leads/:caseId" },
  async ({ caseId }) => {
    const leads = await db.queryAll<Lead>`
      SELECT id, case_id, agent_name, lead_type, description, location,
             confidence_score, status, source_url, on_chain_hash, metadata, created_at, updated_at
      FROM leads
      WHERE case_id = ${caseId}
      ORDER BY confidence_score DESC, created_at DESC
    `;
    return { leads };
  }
);
