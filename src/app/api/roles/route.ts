import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

const ROLES_CACHE_TTL_MS = 5 * 60 * 1000;
let cachedRoles: unknown[] | null = null;
let cachedAt = 0;

export async function GET() {
  const now = Date.now();
  if (cachedRoles && now - cachedAt < ROLES_CACHE_TTL_MS) {
    return NextResponse.json(
      { roles: cachedRoles },
      {
        headers: {
          "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
        },
      }
    );
  }

  const roles = await prisma.role.findMany({
    select: {
      id: true,
      slug: true,
      title: true,
      seniority: true,
      description: true,
      isCustom: true,
      roleSkills: {
        select: {
          id: true,
          required: true,
          weight: true,
          minProficiency: true,
          skill: {
            select: {
              id: true,
              canonicalName: true,
              category: true,
            },
          },
        },
        orderBy: { weight: "desc" },
      },
    },
    orderBy: { title: "asc" },
  });

  cachedRoles = roles;
  cachedAt = now;

  return NextResponse.json(
    { roles },
    {
      headers: {
        "Cache-Control": "public, max-age=60, s-maxage=300, stale-while-revalidate=600",
      },
    }
  );
}
