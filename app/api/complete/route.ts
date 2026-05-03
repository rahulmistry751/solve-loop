import { prisma } from '@/lib/prisma'

const USER_ID = 1

export async function POST(request: Request) {
  const { lessonId } = await request.json()

  const existing = await prisma.userProgress.findUnique({
    where: { userId_lessonId: { userId: USER_ID, lessonId } },
  })

  const record = await prisma.userProgress.upsert({
    where: { userId_lessonId: { userId: USER_ID, lessonId } },
    create: { userId: USER_ID, lessonId, completed: true, lastViewedAt: new Date() },
    update: { completed: existing ? !existing.completed : true },
  })

  return Response.json(record)
}
