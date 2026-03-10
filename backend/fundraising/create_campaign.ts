import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Campaign } from "./types";

interface CreateCampaignParams {
  case_id: string;
  family_user_id: string;
  title: string;
  story?: string;
  goal_usdc: number;
  currency?: string;
  is_public?: boolean;
  show_donors?: boolean;
}

interface CreateCampaignResponse {
  campaign: Campaign;
}

// Creates a fundraising campaign for a missing person case.
export const createCampaign = api<CreateCampaignParams, CreateCampaignResponse>(
  { expose: true, method: "POST", path: "/fundraising/campaigns" },
  async (params) => {
    if (params.goal_usdc <= 0) {
      throw APIError.invalidArgument("Goal must be greater than 0");
    }

    const caseRow = await db.queryRow<{ id: string }>`SELECT id FROM cases WHERE id = ${params.case_id}`;
    if (!caseRow) throw APIError.notFound("Case not found");

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const onChainAddress = "0x" + crypto.randomUUID().replace(/-/g, "").slice(0, 40);

    await db.exec`
      INSERT INTO fundraising_campaigns (
        id, case_id, family_user_id, title, story, goal_usdc, current_amount_usdc,
        currency, is_public, show_donors, status, on_chain_address, created_at
      ) VALUES (
        ${id}, ${params.case_id}, ${params.family_user_id}, ${params.title},
        ${params.story ?? null}, ${params.goal_usdc}, 0,
        ${params.currency ?? "USDC"}, ${params.is_public ?? true},
        ${params.show_donors ?? true}, 'active', ${onChainAddress}, ${now}
      )
    `;

    const campaign = await db.queryRow<Campaign>`SELECT * FROM fundraising_campaigns WHERE id = ${id}`;
    return { campaign: campaign! };
  }
);
