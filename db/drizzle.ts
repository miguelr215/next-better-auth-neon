import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";

config({ path: ".env" }); // Load environment variables from .env file

export const db = drizzle(process.env.DATABASE_URL!);
