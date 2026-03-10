import { api } from "encore.dev/api";
import db from "../db";
import { Case, CreateCaseParams, CreateCaseResponse } from "./types";

function generateTxHash(): string {
  const uuid = crypto.randomUUID().replace(/-/g, "");
  return "0x" + uuid.padEnd(64, "0");
}

const AGENT_NAMES = [
  "Tracker",
  "Vision",
  "Linguist",
  "Web Crawler",
  "Pattern Recognition",
  "Intelligence",
  "Verification",
];

// Creates a new missing person case and initializes the AI agent pipeline.
export const create = api<CreateCaseParams, CreateCaseResponse>(
  { expose: true, method: "POST", path: "/cases" },
  async (params) => {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const txHash = generateTxHash();
    const blockNumber = Math.floor(Math.random() * 1000000) + 18000000;

    await db.exec`
      INSERT INTO cases (
        id, user_id, first_name, age, gender, last_seen_location, last_seen_date,
        description, clothing_description, photo_url, status, is_public,
        share_photo_publicly, anonymous, on_chain_hash, block_number, created_at, updated_at
      ) VALUES (
        ${id}, ${params.user_id}, ${params.first_name}, ${params.age ?? null},
        ${params.gender ?? null}, ${params.last_seen_location}, ${params.last_seen_date},
        ${params.description ?? null}, ${params.clothing_description ?? null},
        ${params.photo_url ?? null}, 'active', ${params.is_public ?? true},
        ${params.share_photo_publicly ?? true}, ${params.anonymous ?? false},
        ${txHash}, ${blockNumber}, ${now}, ${now}
      )
    `;

    for (const agentName of AGENT_NAMES) {
      await db.exec`
        INSERT INTO agent_activity (case_id, agent_name, activity_type, description, confidence_score, created_at)
        VALUES (
          ${id}, ${agentName}, 'initialization',
          ${"Initializing " + agentName + " Agent for case " + id + "..."},
          ${0}, ${now}
        )
      `;
    }

    await db.exec`
      INSERT INTO on_chain_events (case_id, event_type, description, tx_hash, block_number, created_at)
      VALUES (
        ${id}, 'case_created',
        ${"Missing person case created for " + params.first_name + " — registered on-chain"},
        ${txHash}, ${blockNumber}, ${now}
      )
    `;

    const row = await db.queryRow<Case>`
      SELECT * FROM cases WHERE id = ${id}
    `;

    const c = row!;
    const daysMissing = Math.floor(
      (Date.now() - new Date(c.created_at).getTime()) / 86400000
    );

    return { case: { ...c, days_missing: daysMissing } };
  }
);
