import { api, APIError } from "encore.dev/api";
import db from "../db";
import { FundraisingTransaction } from "./types";

interface DonateParams {
  id: string;
  amount_usdc: number;
  from_address?: string;
  donor_name?: string;
  anonymous?: boolean;
}

interface DonateResponse {
  transaction: FundraisingTransaction;
  new_total: number;
}

function generateTxHash(): string {
  return "0x" + crypto.randomUUID().replace(/-/g, "").padEnd(64, "0");
}

// Records a donation to a fundraising campaign and updates the campaign total.
export const donate = api<DonateParams, DonateResponse>(
  { expose: true, method: "POST", path: "/fundraising/campaigns/:id/donate" },
  async ({ id, amount_usdc, from_address, donor_name, anonymous }) => {
    if (amount_usdc <= 0) {
      throw APIError.invalidArgument("Donation amount must be greater than 0");
    }

    const campaign = await db.queryRow<{ id: string; on_chain_address: string | null; current_amount_usdc: number; case_id: string }>`
      SELECT id, on_chain_address, current_amount_usdc, case_id FROM fundraising_campaigns WHERE id = ${id}
    `;
    if (!campaign) throw APIError.notFound("Campaign not found");

    const txId = crypto.randomUUID();
    const txHash = generateTxHash();
    const now = new Date().toISOString();
    const newTotal = campaign.current_amount_usdc + amount_usdc;

    await db.exec`
      INSERT INTO fundraising_transactions (
        id, campaign_id, tx_type, amount_usdc, from_address, to_address, tx_hash,
        donor_name, anonymous, status, created_at
      ) VALUES (
        ${txId}, ${id}, 'donation', ${amount_usdc}, ${from_address ?? null},
        ${campaign.on_chain_address ?? null}, ${txHash},
        ${donor_name ?? null}, ${anonymous ?? false}, 'confirmed', ${now}
      )
    `;

    await db.exec`
      UPDATE fundraising_campaigns SET current_amount_usdc = ${newTotal} WHERE id = ${id}
    `;

    await db.exec`
      INSERT INTO on_chain_events (case_id, event_type, description, tx_hash, block_number, amount_usdc, created_at)
      VALUES (
        ${campaign.case_id}, 'donation_received',
        ${(amount_usdc).toFixed(2) + " USDC donation received for campaign " + id},
        ${txHash}, ${Math.floor(Math.random() * 1000000) + 18000000}, ${amount_usdc}, ${now}
      )
    `;

    const transaction = await db.queryRow<FundraisingTransaction>`
      SELECT * FROM fundraising_transactions WHERE id = ${txId}
    `;

    return { transaction: transaction!, new_total: newTotal };
  }
);
