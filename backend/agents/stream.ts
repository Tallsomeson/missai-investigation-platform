import { api } from "encore.dev/api";
import db from "../db";
import { AgentActivity } from "./types";

interface StreamHandshake {
  caseId: string;
}

// Streams real-time agent activity updates for a given case via WebSocket.
export const agentStream = api.streamOut<StreamHandshake, AgentActivity>(
  { expose: true, path: "/agents/stream" },
  async (handshake, stream) => {
    const { caseId } = handshake;
    let lastId = 0;

    // Get initial lastId
    const lastRow = await db.queryRow<{ id: number }>`
      SELECT id FROM agent_activity WHERE case_id = ${caseId} ORDER BY id DESC LIMIT 1
    `;
    if (lastRow) lastId = lastRow.id;

    // Poll every 3 seconds for new activity
    const maxIterations = 100;
    let iterations = 0;

    while (iterations < maxIterations) {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      iterations++;

      const newActivities = await db.queryAll<AgentActivity>`
        SELECT id, case_id, agent_name, activity_type, description, confidence_score, metadata, created_at
        FROM agent_activity
        WHERE case_id = ${caseId} AND id > ${lastId}
        ORDER BY id ASC
        LIMIT 20
      `;

      for (const act of newActivities) {
        try {
          await stream.send(act);
          lastId = act.id;
        } catch (_err) {
          await stream.close();
          return;
        }
      }
    }

    await stream.close();
  }
);
