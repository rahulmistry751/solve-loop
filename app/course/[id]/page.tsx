import { notFound } from 'next/navigation'
import { prisma } from '@/lib/prisma'
import SolveLoopApp from '@/app/components/SolveLoopApp'
import { Course } from '@/app/types'

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const courseId = parseInt(id)

  if (isNaN(courseId)) notFound()

  const course = await prisma.course.findUnique({
    where: { id: courseId },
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

  if (!course) notFound()

  return <SolveLoopApp initialCourse={course as Course} />
}
