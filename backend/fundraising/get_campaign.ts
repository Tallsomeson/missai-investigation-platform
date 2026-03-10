import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Campaign, FundraisingTransaction } from "./types";

interface GetCampaignParams {
  id: string;
}

interface GetCampaignResponse {
  campaign: Campaign;
  transactions: FundraisingTransaction[];
}

// Retrieves a fundraising campaign with its full transaction history.
export const getCampaign = api<GetCampaignParams, GetCampaignResponse>(
  { expose: true, method: "GET", path: "/fundraising/campaigns/:id" },
  async ({ id }) => {
    const campaign = await db.queryRow<Campaign>`
      SELECT * FROM fundraising_campaigns WHERE id = ${id}
    `;
    if (!campaign) throw APIError.notFound("Campaign not found");

    const transactions = await db.queryAll<FundraisingTransaction>`
      SELECT * FROM fundraising_transactions WHERE campaign_id = ${id} ORDER BY created_at DESC
    `;

    return { campaign, transactions };
  }
);
