import { db } from "@/lib/db";
import { hashPassword, verifyPassword } from "@/lib/password";

export async function signupUser(data: {
  name: string;
  email: string;
  password: string;
  phone?: string;
}) {
  const existing = await db.user.findUnique({ where: { email: data.email } });
  if (existing) throw new Error("Email already exists");

  const hashed = await hashPassword(data.password);

  return await db.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
      phone: data.phone,
    },
  });
}

export async function loginUser(email: string, password: string) {
  const user = await db.user.findUnique({ where: { email } });
  if (!user) throw new Error("Invalid email or password");

  const ok = await verifyPassword(password, user.password);
  if (!ok) throw new Error("Invalid email or password");

  return user;
}
