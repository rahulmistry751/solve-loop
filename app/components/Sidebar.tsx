'use client'

import { Course, ProgressRecord } from '@/app/types'
import { getCompletion } from '@/lib/completion'

interface SidebarProps {
  course: Course
  activeLessonId: number | null
  progress: ProgressRecord[]
  onSelectLesson: (lessonId: number) => void
}

function badgeClass(completion: string, isActive: boolean): string {
  if (completion === 'COMPLETED') return 'bg-green-500 text-white'
  if (completion === 'IN_PROGRESS') return 'bg-blue-100 text-blue-600 ring-1 ring-blue-300'
  if (isActive) return 'bg-blue-100 text-blue-500'
  return 'bg-gray-100 text-gray-400'
}

export default function Sidebar({ course, activeLessonId, progress, onSelectLesson }: Readonly<SidebarProps>) {
  const progressMap = new Map(progress.map((p) => [p.lessonId, p]))
  const allLessons = course.modules.flatMap((m) => m.lessons)
  const totalCompleted = allLessons.filter(
    (l) => getCompletion(progressMap.get(l.id) ?? null) === 'COMPLETED'
  ).length

  const lessonNumbers = new Map<number, number>()
  let n = 0
  for (const mod of course.modules) {
    for (const lesson of mod.lessons) {
      lessonNumbers.set(lesson.id, ++n)
    }
  }

  return (
    <aside className="w-72 shrink-0 bg-white border-r border-gray-100 overflow-y-auto flex flex-col">
      <div className="px-5 py-4 border-b border-gray-100">
        <h2 className="text-sm font-bold text-gray-900 leading-snug mb-0.5">{course.title}</h2>
        <p className="text-xs text-gray-400">{totalCompleted} of {allLessons.length} lessons completed</p>
      </div>

      <nav className="py-3 flex-1">
        {course.modules.map((mod) => {
          const moduleCompleted = mod.lessons.filter(
            (l) => getCompletion(progressMap.get(l.id) ?? null) === 'COMPLETED'
          ).length
          const modulePct = mod.lessons.length === 0 ? 0 : Math.round((moduleCompleted / mod.lessons.length) * 100)

          return (
            <div key={mod.id} className="mb-4">
              <div className="px-5 pb-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                    {mod.title}
                  </span>
                  <span className="text-xs text-gray-400">{moduleCompleted}/{mod.lessons.length}</span>
                </div>
                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-400 rounded-full transition-all duration-300"
                    style={{ width: `${modulePct}%` }}
                  />
                </div>
              </div>

              {mod.lessons.map((lesson) => {
                const completion = getCompletion(progressMap.get(lesson.id) ?? null)
                const isActive = lesson.id === activeLessonId
                const num = lessonNumbers.get(lesson.id) ?? 0

                return (
                  <button
                    key={lesson.id}
                    onClick={() => onSelectLesson(lesson.id)}
                    className={`w-full text-left px-5 py-2.5 flex items-center gap-3 transition-all ${
                      isActive ? 'bg-blue-50 border-r-2 border-blue-500' : 'hover:bg-gray-50'
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center text-xs font-semibold transition-colors ${badgeClass(completion, isActive)}`}>
                      {completion === 'COMPLETED' ? '✓' : num}
                    </span>
                    <span className={`text-sm flex-1 leading-tight transition-colors ${
                      isActive ? 'text-blue-700 font-medium' : 'text-gray-700'
                    }`}>
                      {lesson.title}
                    </span>
                    {completion === 'IN_PROGRESS' && (
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    )}
                  </button>
                )
              })}
            </div>
          )
        })}
      </nav>
    </aside>
  )
}
