import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Lead } from "./types";

interface UpdateLeadParams {
  id: string;
  status: string;
}

interface UpdateLeadResponse {
  lead: Lead;
}

// Updates the status of an investigative lead.
export const update = api<UpdateLeadParams, UpdateLeadResponse>(
  { expose: true, method: "PUT", path: "/leads/:id" },
  async ({ id, status }) => {
    const validStatuses = ["active", "verifying", "confirmed", "dismissed"];
    if (!validStatuses.includes(status)) {
      throw APIError.invalidArgument("Invalid status");
    }

    const existing = await db.queryRow<Lead>`SELECT * FROM leads WHERE id = ${id}`;
    if (!existing) throw APIError.notFound("Lead not found");

    const now = new Date().toISOString();
    await db.exec`
      UPDATE leads SET status = ${status}, updated_at = ${now} WHERE id = ${id}
    `;

    const updated = await db.queryRow<Lead>`SELECT * FROM leads WHERE id = ${id}`;
    return { lead: updated! };
  }
);
