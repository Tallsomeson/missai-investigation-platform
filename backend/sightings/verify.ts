import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Sighting } from "./types";

interface VerifySightingParams {
  id: string;
  status: string;
  verification_notes?: string;
}

interface VerifySightingResponse {
  sighting: Sighting;
  tokens_awarded: number;
}

function generateTxHash(): string {
  return "0x" + crypto.randomUUID().replace(/-/g, "").padEnd(64, "0");
}

// Verifies a community sighting and awards MISS tokens to the contributor.
export const verify = api<VerifySightingParams, VerifySightingResponse>(
  { expose: true, method: "POST", path: "/sightings/:id/verify" },
  async ({ id, status, verification_notes }) => {
    const validStatuses = ["verified", "rejected", "pending"];
    if (!validStatuses.includes(status)) {
      throw APIError.invalidArgument("Invalid status");
    }

    const existing = await db.queryRow<Sighting>`SELECT * FROM sightings WHERE id = ${id}`;
    if (!existing) throw APIError.notFound("Sighting not found");

    const now = new Date().toISOString();
    const tokensAwarded = status === "verified" ? 50 : 0;

    await db.exec`
      UPDATE sightings
      SET status = ${status}, verification_notes = ${verification_notes ?? null}, miss_tokens_earned = ${tokensAwarded}
      WHERE id = ${id}
    `;

    if (status === "verified" && existing.contributor_id) {
      await db.exec`
        INSERT INTO miss_token_transactions (user_id, event_type, amount, sighting_id, status, created_at)
        VALUES (${existing.contributor_id}, 'sighting_verified', ${tokensAwarded}, ${id}, 'confirmed', ${now})
      `;

      // Upsert miss_token_balances
      await db.exec`
        INSERT INTO miss_token_balances (user_id, balance, updated_at)
        VALUES (${existing.contributor_id}, ${tokensAwarded}, ${now})
        ON CONFLICT (user_id)
        DO UPDATE SET balance = miss_token_balances.balance + ${tokensAwarded}, updated_at = ${now}
      `;

      const txHash = generateTxHash();
      await db.exec`
        INSERT INTO on_chain_events (case_id, event_type, description, tx_hash, block_number, created_at)
        VALUES (
          ${existing.case_id}, 'sighting_verified',
          ${"Community sighting verified. " + tokensAwarded + " MISS tokens awarded to contributor."},
          ${txHash}, ${Math.floor(Math.random() * 1000000) + 18000000}, ${now}
        )
      `;
    }

    const updated = await db.queryRow<Sighting>`SELECT * FROM sightings WHERE id = ${id}`;
    return { sighting: updated!, tokens_awarded: tokensAwarded };
  }
);
