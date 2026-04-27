import { Elysia, t } from "elysia";
import { usersService } from "../services/users-service";

export const usersRoute = new Elysia({ prefix: "/api/users" })
  .post("/", async ({ body, set }) => {
    try {
      const result = await usersService.register(body);
      return result;
    } catch (error: any) {
      set.status = 400;
      if (error.message === "Email sudah terdaftar") {
        set.status = 409;
        return { error: error.message };
      }
      return { error: "Terjadi kesalahan pada server" };
    }
  }, {
    body: t.Object({
      name: t.String(),
      email: t.String({ format: "email" }),
      password: t.String(),
    })
  });
