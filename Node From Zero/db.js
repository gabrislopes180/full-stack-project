import postgres from "postgres";

const db = postgres(process.env.DATABASE_URL, {
  ssl: "require",
  prepare: false,
});

export default db;
