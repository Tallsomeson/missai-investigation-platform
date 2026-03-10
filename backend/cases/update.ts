import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Case } from "./types";

interface UpdateCaseParams {
  id: string;
  status: string;
  user_id: string;
}

interface UpdateCaseResponse {
  case: Case;
}

// Updates the status of a missing person case.
export const update = api<UpdateCaseParams, UpdateCaseResponse>(
  { expose: true, method: "PUT", path: "/cases/:id" },
  async ({ id, status, user_id }) => {
    const validStatuses = ["active", "resolved", "closed"];
    if (!validStatuses.includes(status)) {
      throw APIError.invalidArgument("Invalid status. Must be one of: active, resolved, closed");
    }

    const existing = await db.queryRow<Case>`SELECT * FROM cases WHERE id = ${id}`;
    if (!existing) throw APIError.notFound("Case not found");
    if (existing.user_id !== user_id) {
      throw APIError.permissionDenied("Not authorized to update this case");
    }

    const now = new Date().toISOString();
    await db.exec`
      UPDATE cases SET status = ${status}, updated_at = ${now} WHERE id = ${id}
    `;

    const updated = await db.queryRow<Case>`SELECT * FROM cases WHERE id = ${id}`;
    const daysMissing = Math.floor(
      (Date.now() - new Date(updated!.created_at).getTime()) / 86400000
    );

    return { case: { ...updated!, days_missing: daysMissing } };
  }
);
