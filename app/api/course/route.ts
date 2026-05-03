import { prisma } from '@/lib/prisma'

export async function GET() {
  const courses = await prisma.course.findMany({
    include: {
      modules: {
        orderBy: { orderIndex: 'asc' },
        include: {
          lessons: {
            orderBy: { orderIndex: 'asc' },
            include: {
              resources: { orderBy: { orderIndex: 'asc' } },
            },
          },
        },
      },
    },
  })
  return Response.json(courses)
}
