import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";

interface OnChainEvent {
  id: number;
  case_id: string | null;
  event_type: string;
  description: string;
  tx_hash: string | null;
  block_number: number | null;
  amount_usdc: number | null;
  metadata: Record<string, unknown> | null;
  created_at: string;
}

interface ListEventsParams {
  caseId: Query<string> | undefined;
}

interface ListEventsResponse {
  events: OnChainEvent[];
}

// Lists on-chain events, optionally filtered by case ID.
export const events = api<ListEventsParams, ListEventsResponse>(
  { expose: true, method: "GET", path: "/blockchain/events" },
  async ({ caseId }) => {
    let evts: OnChainEvent[];

    if (caseId) {
      evts = await db.queryAll<OnChainEvent>`
        SELECT * FROM on_chain_events WHERE case_id = ${caseId} ORDER BY created_at DESC LIMIT 100
      `;
    } else {
      evts = await db.queryAll<OnChainEvent>`
        SELECT * FROM on_chain_events ORDER BY created_at DESC LIMIT 100
      `;
    }

    return { events: evts };
  }
);
