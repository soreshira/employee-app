import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../prisma/client.js";

export const registerService = async (
  email: string,
  password: string,
  departmentId: number,
) => {
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      email,
      passwordHash,
      role: "admin",
      isActive: true,
      departmentId,
    },
  });

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
      departmentId: user.departmentId,
    },
    process.env["JWT_SECRET"]!,
    {
      expiresIn: "24h",
    },
  );

  return {
    token,
    role: user.role,
    departmentId: user.departmentId,
  };
};
