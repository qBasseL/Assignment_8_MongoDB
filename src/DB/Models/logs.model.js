import { db } from "../db.connection.js";

export const LogsModel = await db.createCollection("Logs", {
  capped: true,
  size: 1024 * 1024,
});
