import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { normalizeSkill } from "@/normalization/normalizer";

const ProfileSkillSchema = z.object({
  skillName: z.string(),
  proficiency: z.number().int().min(1).max(5),
  evidenceType: z.enum(["CERTIFICATION", "PROJECT", "EXPERIENCE", "SELF_RATED"]).default("SELF_RATED"),
  evidenceNotes: z.string().optional(),
});

const UpdateProfileSchema = z.object({
  parsedData: z.object({
    education: z.array(z.any()).default([]),
    experience: z.array(z.any()).default([]),
    certifications: z.array(z.string()).default([]),
    projects: z.array(z.any()).default([]),
  }),
  skills: z.array(ProfileSkillSchema),
});

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const profile = await prisma.profile.findUnique({
    where: { userId: session.user.id },
    select: {
      id: true,
      userId: true,
      parsedData: true,
      updatedAt: true,
      profileSkills: {
        select: {
          id: true,
          skillId: true,
          proficiency: true,
          evidenceType: true,
          evidenceNotes: true,
          skill: {
            select: {
              id: true,
              canonicalName: true,
              category: true,
            },
          },
        },
      },
    },
  });
  return NextResponse.json({ profile });
}

export async function PUT(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const body = await req.json();
    const { parsedData, skills } = UpdateProfileSchema.parse(body);

    // Normalize and deduplicate skills in memory before hitting DB
    const normalizedMap = new Map<
      string,
      { proficiency: number; evidenceType: "CERTIFICATION" | "PROJECT" | "EXPERIENCE" | "SELF_RATED"; evidenceNotes?: string }
    >();
    for (const s of skills) {
      const canonical = normalizeSkill(s.skillName).canonicalName.trim();
      if (!canonical) continue;
      normalizedMap.set(canonical, {
        proficiency: s.proficiency,
        evidenceType: s.evidenceType,
        evidenceNotes: s.evidenceNotes,
      });
    }

    const canonicalNames = Array.from(normalizedMap.keys());

    // Run profile upsert and batch skill lookup in parallel
    const [profile, existingSkills] = await Promise.all([
      prisma.profile.upsert({
        where: { userId: session.user.id },
        update: { parsedData, updatedAt: new Date() },
        create: { userId: session.user.id, parsedData },
        select: { id: true, userId: true, parsedData: true, updatedAt: true },
      }),
      canonicalNames.length > 0
        ? prisma.skill.findMany({
            where: { canonicalName: { in: canonicalNames } },
            select: { id: true, canonicalName: true, category: true },
          })
        : Promise.resolve([]),
    ]);

    const skillByName = new Map(existingSkills.map((sk) => [sk.canonicalName, sk]));
    const missingNames = canonicalNames.filter((name) => !skillByName.has(name));

    // Create any missing custom skills in parallel
    if (missingNames.length > 0) {
      const createdSkills = await Promise.all(
        missingNames.map((name) =>
          prisma.skill.upsert({
            where: { canonicalName: name },
            update: {},
            create: { canonicalName: name, category: "TECHNICAL", aliases: "[]" },
            select: { id: true, canonicalName: true, category: true },
          })
        )
      );
      for (const sk of createdSkills) {
        skillByName.set(sk.canonicalName, sk);
      }
    }

    // Replace profile skills in one deleteMany + one createMany batch
    await prisma.profileSkill.deleteMany({ where: { profileId: profile.id } });

    const rowsToCreate = canonicalNames
      .map((name) => {
        const sk = skillByName.get(name);
        const val = normalizedMap.get(name);
        if (!sk || !val) return null;
        return {
          profileId: profile.id,
          skillId: sk.id,
          proficiency: val.proficiency,
          evidenceType: val.evidenceType,
          evidenceNotes: val.evidenceNotes,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);

    if (rowsToCreate.length > 0) {
      await prisma.profileSkill.createMany({ data: rowsToCreate });
    }

    const profileSkills = canonicalNames
      .map((name) => {
        const sk = skillByName.get(name);
        const val = normalizedMap.get(name);
        if (!sk || !val) return null;
        return {
          skillId: sk.id,
          proficiency: val.proficiency,
          evidenceType: val.evidenceType,
          evidenceNotes: val.evidenceNotes,
          skill: sk,
        };
      })
      .filter((r): r is NonNullable<typeof r> => r !== null);

    return NextResponse.json({
      profile: {
        ...profile,
        profileSkills,
      },
    });
  } catch (e) {
    if (e instanceof z.ZodError) return NextResponse.json({ error: e.issues[0]?.message || "Validation error" }, { status: 400 });
    return NextResponse.json({ error: "Failed to save profile" }, { status: 500 });
  }
}
