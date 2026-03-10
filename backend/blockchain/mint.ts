import { api, APIError } from "encore.dev/api";
import db from "../db";

interface MintParams {
  case_id: string;
  event_type: string;
  description: string;
  amount_usdc?: number;
}

interface MintResponse {
  tx_hash: string;
  block_number: number;
  event_id: number;
}

function generateTxHash(): string {
  return "0x" + crypto.randomUUID().replace(/-/g, "").padEnd(64, "0");
}

// Mints an on-chain record for a case event with a simulated blockchain transaction.
export const mint = api<MintParams, MintResponse>(
  { expose: true, method: "POST", path: "/blockchain/mint" },
  async ({ case_id, event_type, description, amount_usdc }) => {
    const caseRow = await db.queryRow<{ id: string }>`SELECT id FROM cases WHERE id = ${case_id}`;
    if (!caseRow) throw APIError.notFound("Case not found");

    const txHash = generateTxHash();
    const blockNumber = Math.floor(Math.random() * 1000000) + 18000000;
    const now = new Date().toISOString();

    await db.exec`
      INSERT INTO on_chain_events (case_id, event_type, description, tx_hash, block_number, amount_usdc, created_at)
      VALUES (${case_id}, ${event_type}, ${description}, ${txHash}, ${blockNumber}, ${amount_usdc ?? null}, ${now})
    `;

    const row = await db.queryRow<{ id: number }>`
      SELECT id FROM on_chain_events WHERE tx_hash = ${txHash} LIMIT 1
    `;

    return { tx_hash: txHash, block_number: blockNumber, event_id: row?.id ?? 0 };
  }
);
