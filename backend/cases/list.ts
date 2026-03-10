import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";
import { Case } from "./types";

interface ListCasesParams {
  status: Query<string> | undefined;
  userId: Query<string> | undefined;
  isPublic: Query<string> | undefined;
}

interface ListCasesResponse {
  cases: Case[];
}

// Lists missing person cases with optional filters.
export const list = api<ListCasesParams, ListCasesResponse>(
  { expose: true, method: "GET", path: "/cases" },
  async (params) => {
    let query = "SELECT * FROM cases WHERE 1=1";
    const queryParams: (string | boolean | null)[] = [];
    let paramIndex = 1;

    if (params.status) {
      query += ` AND status = $${paramIndex++}`;
      queryParams.push(params.status);
    }
    if (params.userId) {
      query += ` AND user_id = $${paramIndex++}`;
      queryParams.push(params.userId);
    }
    if (params.isPublic === "true") {
      query += ` AND is_public = $${paramIndex++}`;
      queryParams.push(true);
    }

    query += " ORDER BY created_at DESC LIMIT 200";

    const rows = await db.rawQueryAll<Case>(query, ...queryParams);
    const cases = rows.map((c) => ({
      ...c,
      days_missing: Math.floor(
        (Date.now() - new Date(c.created_at).getTime()) / 86400000
      ),
    }));

    return { cases };
  }
);
