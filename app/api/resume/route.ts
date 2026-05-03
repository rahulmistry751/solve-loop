import { prisma } from '@/lib/prisma'

const USER_ID = 1

export async function POST(request: Request) {
  const { lessonId } = await request.json()

  const [, progress] = await Promise.all([
    prisma.userState.upsert({
      where: { userId: USER_ID },
      create: { userId: USER_ID, lastLessonId: lessonId },
      update: { lastLessonId: lessonId },
    }),
    prisma.userProgress.upsert({
      where: { userId_lessonId: { userId: USER_ID, lessonId } },
      create: { userId: USER_ID, lessonId, lastViewedAt: new Date() },
      update: { lastViewedAt: new Date() },
    }),
  ])

  return Response.json(progress)
}
