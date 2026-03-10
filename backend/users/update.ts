import { api, APIError } from "encore.dev/api";
import db from "../db";
import { User } from "./types";

interface UpdateUserParams {
  id: string;
  name?: string;
  language?: string;
  country?: string;
  wallet_address?: string;
}

interface UpdateUserResponse {
  user: User;
}

// Updates a user's profile information.
export const update = api<UpdateUserParams, UpdateUserResponse>(
  { expose: true, method: "PUT", path: "/users/:id" },
  async ({ id, name, language, country, wallet_address }) => {
    const existing = await db.queryRow<User>`SELECT * FROM users WHERE id = ${id}`;
    if (!existing) throw APIError.notFound("User not found");

    const updatedName = name ?? existing.name;
    const updatedLanguage = language ?? existing.language;
    const updatedCountry = country ?? existing.country;
    const updatedWallet = wallet_address ?? existing.wallet_address;

    await db.exec`
      UPDATE users
      SET name = ${updatedName}, language = ${updatedLanguage},
          country = ${updatedCountry}, wallet_address = ${updatedWallet}
      WHERE id = ${id}
    `;

    const user = await db.queryRow<User>`SELECT * FROM users WHERE id = ${id}`;
    return { user: user! };
  }
);
