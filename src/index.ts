import { Elysia } from "elysia";
import { usersRoute } from "./routes/users-route";

const port = Number(process.env.PORT ?? 3000);

export const app = new Elysia()
  .use(usersRoute)
  .get("/", () => ({
    message: "Hello from Elysia + Bun + Drizzle + MySQL",
  }))
  .get("/health", () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }))
  .listen(port);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`,
);
