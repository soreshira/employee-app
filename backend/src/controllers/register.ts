import type { Context } from "hono";
import { registerService } from "../services/register.js";

export const register = async (c: Context) => {
  const { email, password, departmentId } = await c.req.json();

  if (!email || !password || !departmentId) {
    return c.json(
      { message: "メールアドレス・パスワード・部署は必須です" },
      400,
    );
  }

  try {
    const result = await registerService(email, password, departmentId);
    return c.json(result, 201);
  } catch (e) {
    const message = e instanceof Error ? e.message : "登録に失敗しました";
    return c.json({ message }, 400);
  }
};
