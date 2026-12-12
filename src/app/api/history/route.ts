import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const analyses = await prisma.analysis.findMany({
    where: { userId: session.user.id },
    select: {
      id: true,
      score: true,
      confidence: true,
      createdAt: true,
      role: {
        select: {
          id: true,
          title: true,
          seniority: true,
        },
      },
      gaps: {
        select: {
          status: true,
        },
      },
      roadmapItems: {
        where: { completed: true },
        select: { id: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ analyses });
}
