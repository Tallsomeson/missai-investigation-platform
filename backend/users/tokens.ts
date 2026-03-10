import { api, APIError } from "encore.dev/api";
import db from "../db";

interface GetTokensParams {
  id: string;
}

interface TokenTransaction {
  id: number;
  user_id: string;
  event_type: string;
  amount: number;
  sighting_id: string | null;
  status: string;
  created_at: string;
}

interface GetTokensResponse {
  balance: number;
  transactions: TokenTransaction[];
}

// Retrieves a user's MISS token balance and transaction history.
export const tokens = api<GetTokensParams, GetTokensResponse>(
  { expose: true, method: "GET", path: "/users/:id/tokens" },
  async ({ id }) => {
    const userRow = await db.queryRow<{ id: string }>`SELECT id FROM users WHERE id = ${id}`;
    if (!userRow) throw APIError.notFound("User not found");

    const balanceRow = await db.queryRow<{ balance: number }>`
      SELECT balance FROM miss_token_balances WHERE user_id = ${id}
    `;

    const transactions = await db.queryAll<TokenTransaction>`
      SELECT id, user_id, event_type, amount, sighting_id, status, created_at
      FROM miss_token_transactions
      WHERE user_id = ${id}
      ORDER BY created_at DESC
      LIMIT 50
    `;

    return { balance: balanceRow?.balance ?? 0, transactions };
  }
);
