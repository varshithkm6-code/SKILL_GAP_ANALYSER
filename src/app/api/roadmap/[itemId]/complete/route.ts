import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { computeScore } from "@/scoring/engine";
import type { SkillInput, RoleRequirement } from "@/scoring/types";

export async function PATCH(
  _req: NextRequest,
  { params }: { params: Promise<{ itemId: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { itemId } = await params;

  // Verify ownership
  const item = await prisma.roadmapItem.findUnique({
    where: { id: itemId },
    include: { analysis: true },
  });
  if (!item) return NextResponse.json({ error: "Item not found" }, { status: 404 });
  if (item.analysis.userId !== session.user.id) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const newCompleted = !item.completed;

  // Toggle completion + load profile, role, and completed items in parallel
  const [updated, profile, role, completedItems] = await Promise.all([
    prisma.roadmapItem.update({
      where: { id: itemId },
      data: {
        completed: newCompleted,
        completedAt: newCompleted ? new Date() : null,
      },
      include: { skill: { select: { id: true, canonicalName: true } } },
    }),
    prisma.profile.findUnique({
      where: { userId: session.user.id },
      include: {
        profileSkills: {
          include: { skill: { select: { id: true, canonicalName: true } } },
        },
      },
    }),
    prisma.role.findUnique({
      where: { id: item.analysis.roleId },
      include: {
        roleSkills: {
          include: { skill: { select: { id: true, canonicalName: true } } },
        },
      },
    }),
    prisma.roadmapItem.findMany({
      where: { analysisId: item.analysisId, completed: true, id: { not: itemId } },
      include: { skill: { select: { id: true, canonicalName: true } } },
    }),
  ]);

  let newScore: number | null = null;
  if (profile && role) {
    // Include current item if it was just marked completed
    const activeCompleted = newCompleted ? [...completedItems, updated] : completedItems;
    const completedSkillIds = new Set(activeCompleted.map((ci) => ci.skillId));

    const userSkills: SkillInput[] = profile.profileSkills.map((ps) => ({
      skillId: ps.skillId,
      canonicalName: ps.skill.canonicalName,
      // If the skill was just completed via roadmap, boost to minProficiency
      userProficiency: completedSkillIds.has(ps.skillId)
        ? Math.max(ps.proficiency, 3)
        : ps.proficiency,
      evidenceType: ps.evidenceType as SkillInput["evidenceType"],
    }));

    // Add roadmap-completed skills not in profile
    for (const ci of activeCompleted) {
      if (!userSkills.find((s) => s.skillId === ci.skillId)) {
        userSkills.push({
          skillId: ci.skillId,
          canonicalName: ci.skill.canonicalName,
          userProficiency: 3,
          evidenceType: "PROJECT",
        });
      }
    }

    const requirements: RoleRequirement[] = role.roleSkills.map((rs) => ({
      skillId: rs.skillId,
      canonicalName: rs.skill.canonicalName,
      required: rs.required,
      weight: rs.weight,
      minProficiency: rs.minProficiency,
    }));

    const { score } = computeScore(userSkills, requirements);
    newScore = score;

    // Update analysis score and log event in parallel
    await Promise.all([
      prisma.analysis.update({
        where: { id: item.analysisId },
        data: { score },
      }),
      prisma.progressEvent.create({
        data: {
          userId: session.user.id,
          analysisId: item.analysisId,
          eventType: newCompleted ? "ITEM_COMPLETED" : "ITEM_UNCOMPLETED",
          payload: { itemId, newScore },
        },
      }),
    ]);
  } else {
    await prisma.progressEvent.create({
      data: {
        userId: session.user.id,
        analysisId: item.analysisId,
        eventType: newCompleted ? "ITEM_COMPLETED" : "ITEM_UNCOMPLETED",
        payload: { itemId, newScore },
      },
    });
  }

  return NextResponse.json({ item: updated, newScore });
}
