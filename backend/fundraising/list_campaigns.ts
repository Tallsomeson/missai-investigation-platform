import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";
import { Campaign } from "./types";

interface ListCampaignsParams {
  caseId: Query<string> | undefined;
}

interface ListCampaignsResponse {
  campaigns: Campaign[];
}

// Lists fundraising campaigns, optionally filtered by case ID.
export const listCampaigns = api<ListCampaignsParams, ListCampaignsResponse>(
  { expose: true, method: "GET", path: "/fundraising/campaigns" },
  async ({ caseId }) => {
    let campaigns: Campaign[];

    if (caseId) {
      campaigns = await db.queryAll<Campaign>`
        SELECT * FROM fundraising_campaigns WHERE case_id = ${caseId} ORDER BY created_at DESC
      `;
    } else {
      campaigns = await db.queryAll<Campaign>`
        SELECT * FROM fundraising_campaigns WHERE is_public = true ORDER BY created_at DESC LIMIT 50
      `;
    }

    return { campaigns };
  }
);
