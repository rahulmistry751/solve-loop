import Link from 'next/link'
import { prisma } from '@/lib/prisma'

const USER_ID = 1

function plural(count: number, word: string) {
  return count === 1 ? `1 ${word}` : `${count} ${word}s`
}

function courseStatusBadge(completed: number, total: number, started: boolean) {
  if (total > 0 && completed === total) return { label: 'Completed', cls: 'bg-green-50 text-green-700' }
  if (started) return { label: 'In Progress', cls: 'bg-blue-50 text-blue-700' }
  return { label: 'Not Started', cls: 'bg-gray-100 text-gray-500' }
}

export default async function DashboardPage() {
  const [courses, allProgress] = await Promise.all([
    prisma.course.findMany({
      include: {
        modules: {
          orderBy: { orderIndex: 'asc' },
          include: {
            lessons: { select: { id: true }, orderBy: { orderIndex: 'asc' } },
          },
        },
      },
    }),
    prisma.userProgress.findMany({
      where: { userId: USER_ID },
      select: { lessonId: true, completed: true, lastViewedAt: true },
    }),
  ])

  const completedIds = new Set(allProgress.filter((p) => p.completed).map((p) => p.lessonId))
  const viewedIds = new Set(allProgress.filter((p) => p.lastViewedAt).map((p) => p.lessonId))

  const stats = courses.map((course) => {
    const ids = course.modules.flatMap((m) => m.lessons.map((l) => l.id))
    const total = ids.length
    const completed = ids.filter((id) => completedIds.has(id)).length
    const started = ids.some((id) => viewedIds.has(id))
    return { course, total, completed, started }
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-6 h-14 flex items-center">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-800 tracking-tight">Course Tracker</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
          <p className="text-sm text-gray-400 mt-1">
            {courses.length === 0 ? 'No courses found. Run the database seed first.' : `${plural(courses.length, 'course')} available`}
          </p>
        </div>

        {courses.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stats.map(({ course, total, completed, started }) => {
              const pct = total === 0 ? 0 : Math.round((completed / total) * 100)
              const badge = courseStatusBadge(completed, total, started)

              return (
                <Link key={course.id} href={`/course/${course.id}`} className="group block">
                  <div className="bg-white rounded-xl border border-gray-200 shadow-sm group-hover:shadow-md group-hover:border-blue-200 transition-all p-6 flex flex-col gap-4 h-full">
                    <div>
                      <h2 className="text-base font-bold text-gray-900 group-hover:text-blue-700 transition-colors leading-snug">
                        {course.title}
                      </h2>
                      <p className="text-xs text-gray-400 mt-1">
                        {plural(course.modules.length, 'module')} &middot; {plural(total, 'lesson')}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {course.modules.slice(0, 3).map((mod) => (
                        <span key={mod.id} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md leading-5">
                          {mod.title}
                        </span>
                      ))}
                      {course.modules.length > 3 && (
                        <span className="px-2 py-0.5 bg-gray-100 text-gray-400 text-xs rounded-md leading-5">
                          +{course.modules.length - 3} more
                        </span>
                      )}
                    </div>

                    <div className="mt-auto space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>{completed} of {total} completed</span>
                        <span className="font-semibold text-gray-700">{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badge.cls}`}>
                        {badge.label}
                      </span>
                      <span className="text-sm font-semibold text-blue-600 group-hover:text-blue-700 transition-colors">
                        {started ? 'Continue' : 'Start'} →
                      </span>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
