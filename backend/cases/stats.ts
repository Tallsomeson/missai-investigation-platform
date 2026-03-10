import { api } from "encore.dev/api";
import db from "../db";

interface GlobalStats {
  total_cases: number;
  resolved_cases: number;
  active_cases: number;
  total_sightings: number;
  total_countries: number;
  on_chain_events_count: number;
}

// Retrieves global platform statistics.
export const stats = api<void, GlobalStats>(
  { expose: true, method: "GET", path: "/cases/stats" },
  async () => {
    const totalRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM cases
    `;
    const resolvedRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM cases WHERE status = 'resolved'
    `;
    const activeRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM cases WHERE status = 'active'
    `;
    const sightingsRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM sightings
    `;
    const countriesRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(DISTINCT country)::int as count FROM users WHERE country IS NOT NULL
    `;
    const eventsRow = await db.queryRow<{ count: number }>`
      SELECT COUNT(*)::int as count FROM on_chain_events
    `;

    return {
      total_cases: totalRow?.count ?? 0,
      resolved_cases: resolvedRow?.count ?? 0,
      active_cases: activeRow?.count ?? 0,
      total_sightings: sightingsRow?.count ?? 0,
      total_countries: countriesRow?.count ?? 0,
      on_chain_events_count: eventsRow?.count ?? 0,
    };
  }
);
