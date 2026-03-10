import { api, APIError } from "encore.dev/api";
import db from "../db";
import { User } from "./types";

interface GetUserParams {
  id: string;
}

interface GetUserResponse {
  user: User;
}

// Retrieves a user profile by ID.
export const get = api<GetUserParams, GetUserResponse>(
  { expose: true, method: "GET", path: "/users/:id" },
  async ({ id }) => {
    const user = await db.queryRow<User>`SELECT * FROM users WHERE id = ${id}`;
    if (!user) throw APIError.notFound("User not found");
    return { user };
  }
);
