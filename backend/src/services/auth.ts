import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client.js";

export const loginService = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({
    where: { email },
    include: { department: true },
  });

  if (!user) {
    throw new Error("メールアドレスまたはパスワードが正しくありません。");
  }

  if (!user.isActive) {
    throw new Error("このアカウントは無効です");
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw new Error("メールアドレスまたはパスワードが正しくありません");
  }

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
      departmentId: user.departmentId,
    },
    process.env["JWT_SECRET"]!,
    { expiresIn: "24h" },
  );

  return {
    token,
    role: user.role,
    departmentId: user.departmentId,
  };
};
