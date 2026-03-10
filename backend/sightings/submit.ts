import { api, APIError } from "encore.dev/api";
import db from "../db";
import { Sighting } from "./types";

interface SubmitSightingParams {
  case_id: string;
  contributor_id?: string;
  photo_url?: string;
  latitude?: number;
  longitude?: number;
  location_description?: string;
  description: string;
  anonymous?: boolean;
}

interface SubmitSightingResponse {
  sighting: Sighting;
}

// Submits a community sighting report for a missing person case.
export const submit = api<SubmitSightingParams, SubmitSightingResponse>(
  { expose: true, method: "POST", path: "/sightings" },
  async (params) => {
    if (!params.description || params.description.trim().length < 10) {
      throw APIError.invalidArgument("Description must be at least 10 characters");
    }

    const caseRow = await db.queryRow<{ id: string }>`SELECT id FROM cases WHERE id = ${params.case_id}`;
    if (!caseRow) throw APIError.notFound("Case not found");

    const id = crypto.randomUUID();
    const now = new Date().toISOString();

    await db.exec`
      INSERT INTO sightings (
        id, case_id, contributor_id, photo_url, latitude, longitude,
        location_description, description, anonymous, status, miss_tokens_earned, created_at
      ) VALUES (
        ${id}, ${params.case_id}, ${params.contributor_id ?? null},
        ${params.photo_url ?? null}, ${params.latitude ?? null}, ${params.longitude ?? null},
        ${params.location_description ?? null}, ${params.description},
        ${params.anonymous ?? false}, 'pending', 0, ${now}
      )
    `;

    // Insert agent activity for the new sighting
    await db.exec`
      INSERT INTO agent_activity (case_id, agent_name, activity_type, description, confidence_score, created_at)
      VALUES (
        ${params.case_id}, 'Verification', 'sighting_received',
        ${"New community sighting received. Queued for verification. Location: " + (params.location_description || "coordinates provided")},
        ${0.5}, ${now}
      )
    `;

    const sighting = await db.queryRow<Sighting>`SELECT * FROM sightings WHERE id = ${id}`;
    return { sighting: sighting! };
  }
);
