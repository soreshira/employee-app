import type { Context } from "hono";
import { loginService } from "../services/auth.js";

export const login = async (c: Context) => {
  const { email, password } = await c.req.json();

  if (!email || !password) {
    return c.json({ message: "メールアドレスとパスワードは必須です" }, 400);
  }

  try {
    const result = await loginService(email, password);
    return c.json(result, 200);
  } catch (e) {
    const message = e instanceof Error ? e.message : "ログインに失敗しました";
    return c.json({ message }, 400);
  }
};
