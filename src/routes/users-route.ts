import { Elysia, t } from "elysia";
import { DuplicateEmailError, registerUser } from "../services/users-services";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+$/;

export const usersRoute = new Elysia({ prefix: "/api/users" })
  .onError(({ code, set }) => {
    if (code === "VALIDATION") {
      set.status = 400;
      return { error: "Input tidak valid" };
    }

    if (code === "PARSE") {
      set.status = 400;
      return { error: "Format JSON tidak valid" };
    }
  })
  .post(
    "/",
    async ({ body, set }) => {
      const name = body.name.trim();
      const email = body.email.trim();

      if (!name) {
        set.status = 400;
        return { error: "Name wajib diisi" };
      }

      if (!EMAIL_REGEX.test(email)) {
        set.status = 400;
        return { error: "Format email tidak valid" };
      }

      try {
        await registerUser({
          name,
          email,
          password: body.password,
        });

        set.status = 201;
        return { data: "OK" };
      } catch (error) {
        if (error instanceof DuplicateEmailError) {
          set.status = error.status;
          return { error: error.message };
        }

        console.error("Failed to register user:", error instanceof Error ? error.message : "Unknown error");
        set.status = 500;
        return { error: "Internal server error" };
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 1, maxLength: 255 }),
        email: t.String({ minLength: 1, maxLength: 255 }),
        password: t.String({ minLength: 1 }),
      }),
    },
  );
