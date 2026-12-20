import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres"
import { relations } from "./schema"

const db = drizzle(process.env.DATABASE_URL!, { relations: relations })
