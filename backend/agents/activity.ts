import { api } from "encore.dev/api";
import { Query } from "encore.dev/api";
import db from "../db";
import { AgentActivity } from "./types";

interface ListActivityParams {
  caseId: string;
  agentName: Query<string> | undefined;
}

interface ListActivityResponse {
  activities: AgentActivity[];
}

// Lists all agent activities for a given case, ordered by most recent first.
export const activity = api<ListActivityParams, ListActivityResponse>(
  { expose: true, method: "GET", path: "/agents/:caseId/activity" },
  async ({ caseId, agentName }) => {
    let activities: AgentActivity[];

    if (agentName) {
      activities = await db.queryAll<AgentActivity>`
        SELECT id, case_id, agent_name, activity_type, description, confidence_score, metadata, created_at
        FROM agent_activity
        WHERE case_id = ${caseId} AND agent_name = ${agentName}
        ORDER BY created_at DESC
        LIMIT 100
      `;
    } else {
      activities = await db.queryAll<AgentActivity>`
        SELECT id, case_id, agent_name, activity_type, description, confidence_score, metadata, created_at
        FROM agent_activity
        WHERE case_id = ${caseId}
        ORDER BY created_at DESC
        LIMIT 200
      `;
    }

    return { activities };
  }
);
