import { fastify } from "fastify";
import cors from "@fastify/cors";
import { DatabasePostgres } from "./database-postgres.js";

const server = fastify();
await server.register(cors, {
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
});

const db = new DatabasePostgres();

server.get("/", () => {
  return "Hello World";
});

server.post("/users", async (req, res) => {
  const { name, email, phone } = req.body;

  await db.create({
    name: name,
    email: email,
    phone: phone,
  });

  return res.status(201).send("User created");
});

server.get("/users", async (req) => {
  try {
    const search = req.query.search;
    const users = await db.list(search);
    return users;
  } catch (error) {
    console.error("Error fetching users:", error);
    return "An error occurred while fetching users";
  }
});

server.get("/users/:id", async (req, res) => {
  const userId = req.params.id;

  const users = await db.list();

  const userById = users.find((user) => user.id === userId);

  if (!userById) {
    return res.status(404).send("User not found");
  }

  return res.status(200).send(userById);
});

server.put("/users/:id", async (req, res) => {
  const userId = req.params.id;
  const { name, email, phone } = req.body;

  await db.update(userId, {
    name: name,
    email: email,
    phone: phone,
  });

  return res.status(204).send(`user has been updated with id ${userId} `);
});

server.delete("/users/:id", async (req, res) => {
  const userId = req.params.id;

  await db.delete(userId);

  return res.status(204).send();
});

server.listen({
  port: 8080,
});
