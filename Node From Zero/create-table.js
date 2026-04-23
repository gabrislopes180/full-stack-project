import db from "./db.js";

try {
  await db`
    DO $$
    BEGIN
      IF NOT EXISTS (
        SELECT 1
        FROM pg_constraint
        WHERE conname = 'users_pkey'
      ) THEN
        ALTER TABLE users ADD CONSTRAINT users_pkey PRIMARY KEY (id);
      END IF;
    END $$;
  `;
  console.log("Primary key ensured");
} catch (err) {
  console.error(err);
} finally {
  await db.end();
}
