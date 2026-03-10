import { api } from "encore.dev/api";
import db from "../db";
import { Sighting } from "./types";

interface ListSightingsParams {
  caseId: string;
}

interface ListSightingsResponse {
  sightings: Sighting[];
}

// Lists all sightings for a given case.
export const list = api<ListSightingsParams, ListSightingsResponse>(
  { expose: true, method: "GET", path: "/sightings/:caseId" },
  async ({ caseId }) => {
    const sightings = await db.queryAll<Sighting>`
      SELECT * FROM sightings
      WHERE case_id = ${caseId}
      ORDER BY created_at DESC
    `;
    return { sightings };
  }
);
