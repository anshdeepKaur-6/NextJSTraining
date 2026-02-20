import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { signupUser } from "@/services/authService";
import { signToken } from "@/lib/jwt";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const user = await signupUser({
      name: body.name,
      email: body.email,
      password: body.password,
      phone: body.phone,
    });

    const token = signToken({ userId: user.id });

    const cookieStore = await cookies();
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Signup failed" },
      { status: 400 }
    );
  }
}
