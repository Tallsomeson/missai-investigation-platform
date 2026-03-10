import { api, APIError } from "encore.dev/api";
import db from "../db";
import { User } from "./types";

interface RegisterParams {
  email: string;
  name: string;
  role: string;
  country?: string;
  language?: string;
}

interface RegisterResponse {
  user: User;
}

// Registers a new user on the Missai platform.
export const register = api<RegisterParams, RegisterResponse>(
  { expose: true, method: "POST", path: "/users/register" },
  async (params) => {
    const existing = await db.queryRow<{ id: string }>`
      SELECT id FROM users WHERE email = ${params.email}
    `;
    if (existing) {
      throw APIError.alreadyExists("A user with this email already exists");
    }

    const validRoles = ["family", "contributor", "organization", "admin"];
    const role = validRoles.includes(params.role) ? params.role : "family";

    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const walletAddress = "0x" + crypto.randomUUID().replace(/-/g, "").slice(0, 40);

    await db.exec`
      INSERT INTO users (id, email, name, role, plan_type, wallet_address, country, language, created_at)
      VALUES (
        ${id}, ${params.email}, ${params.name}, ${role}, 'free',
        ${walletAddress}, ${params.country ?? null}, ${params.language ?? "en"}, ${now}
      )
    `;

    if (role === "contributor" || role === "family") {
      await db.exec`
        INSERT INTO miss_token_balances (user_id, balance, updated_at)
        VALUES (${id}, 0, ${now})
        ON CONFLICT (user_id) DO NOTHING
      `;
    }

    const user = await db.queryRow<User>`SELECT * FROM users WHERE id = ${id}`;
    return { user: user! };
  }
);
