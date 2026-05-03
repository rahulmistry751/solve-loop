import { prisma } from '@/lib/prisma'

const USER_ID = 1

export async function GET() {
  const [progress, state] = await Promise.all([
    prisma.userProgress.findMany({ where: { userId: USER_ID } }),
    prisma.userState.findUnique({ where: { userId: USER_ID } }),
  ])
  return Response.json({ progress, lastLessonId: state?.lastLessonId ?? null })
}
