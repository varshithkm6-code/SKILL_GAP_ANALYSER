import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import bcrypt from "bcryptjs";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
  name: z.string().trim().min(2).max(100),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email, password, name } = schema.parse(body);
    const normalizedEmail = email.toLowerCase();

    const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
    if (existing) return NextResponse.json({ error: "Email already registered" }, { status: 409 });

    const counselorEmails = (process.env.COUNSELOR_EMAILS ?? "")
      .split(",")
      .map((e: string) => e.trim().toLowerCase())
      .filter(Boolean);
    const role = counselorEmails.includes(normalizedEmail) ? "COUNSELOR" : "CANDIDATE";
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email: normalizedEmail, name, passwordHash, role },
      select: { id: true, email: true, name: true, role: true },
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: e.issues[0]?.message || "Validation error" }, { status: 400 });
    }
    console.error("[REGISTER] Error:", e);
    const message = e instanceof Error ? e.message : "";
    if (message.includes("Prisma") || message.includes("Server selection") || message.includes("connect")) {
      return NextResponse.json(
        { error: "Database connection unavailable. Please check DATABASE_URL and MongoDB network access." },
        { status: 503 }
      );
    }
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
