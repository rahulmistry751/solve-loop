'use client'

import { useEffect, useState, useCallback } from 'react'
import { Course, ProgressRecord } from '@/app/types'
import { getCompletion } from '@/lib/completion'
import Sidebar from './Sidebar'
import LessonPanel from './LessonPanel'
import ProgressBar from './ProgressBar'

interface SolveLoopAppProps {
  initialCourse: Course
}

export default function SolveLoopApp({ initialCourse }: Readonly<SolveLoopAppProps>) {
  const course = initialCourse
  const allLessons = course.modules.flatMap((m) => m.lessons)

  const [progress, setProgress] = useState<ProgressRecord[]>([])
  const [activeLessonId, setActiveLessonId] = useState<number | null>(null)
  const [resumeId, setResumeId] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/progress')
      .then((r) => r.json())
      .then(({ progress: p, lastLessonId }: { progress: ProgressRecord[]; lastLessonId: number | null }) => {
        setProgress(p)
        setResumeId(lastLessonId)
        setActiveLessonId(lastLessonId ?? allLessons[0]?.id ?? null)
        setLoading(false)
      })
  }, [])

  const progressMap = new Map(progress.map((p) => [p.lessonId, p]))

  const updateProgress = useCallback((updated: ProgressRecord) => {
    setProgress((prev) => {
      const idx = prev.findIndex((p) => p.lessonId === updated.lessonId)
      if (idx >= 0) {
        const next = [...prev]
        next[idx] = updated
        return next
      }
      return [...prev, updated]
    })
  }, [])

  async function handleSelectLesson(lessonId: number) {
    setActiveLessonId(lessonId)
    const res = await fetch('/api/resume', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId }),
    })
    updateProgress(await res.json())
  }

  async function handleComplete() {
    if (!activeLessonId) return
    const res = await fetch('/api/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ lessonId: activeLessonId }),
    })
    updateProgress(await res.json())
  }

  const activeLessonIdx = allLessons.findIndex((l) => l.id === activeLessonId)
  const activeLesson = activeLessonIdx >= 0 ? allLessons[activeLessonIdx] : null
  const activeProgress = activeLessonId ? (progressMap.get(activeLessonId) ?? null) : null

  function handleNavigate(direction: 'prev' | 'next') {
    const target = direction === 'prev' ? allLessons[activeLessonIdx - 1] : allLessons[activeLessonIdx + 1]
    if (target) void handleSelectLesson(target.id)
  }

  const completedCount = allLessons.filter(
    (l) => getCompletion(progressMap.get(l.id) ?? null) === 'COMPLETED'
  ).length

  const showResumeBanner =
    resumeId !== null &&
    resumeId !== allLessons[0]?.id &&
    activeLessonId === resumeId

  if (loading) {
    return (
      <div className="h-screen flex flex-col">
        <div className="bg-white border-b border-gray-100 h-14 shrink-0 animate-pulse" />
        <div className="flex flex-1 overflow-hidden">
          <div className="w-72 shrink-0 bg-white border-r border-gray-100 p-5 space-y-5">
            <div className="space-y-1.5">
              <div className="h-3.5 bg-gray-100 rounded w-3/4 animate-pulse" />
              <div className="h-2.5 bg-gray-100 rounded w-1/2 animate-pulse" />
            </div>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-9 bg-gray-100 rounded-lg animate-pulse" />
            ))}
          </div>
          <div className="flex-1 p-8 max-w-3xl space-y-6">
            <div className="space-y-2">
              <div className="h-3 bg-gray-100 rounded w-1/4 animate-pulse" />
              <div className="h-7 bg-gray-100 rounded w-2/3 animate-pulse" />
            </div>
            <div className="h-36 bg-gray-100 rounded-xl animate-pulse" />
            <div className="aspect-video bg-gray-100 rounded-xl animate-pulse" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col">
      <ProgressBar total={allLessons.length} completed={completedCount} />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          course={course}
          activeLessonId={activeLessonId}
          progress={progress}
          onSelectLesson={handleSelectLesson}
        />

        <main className="flex-1 overflow-y-auto bg-gray-50">
          {showResumeBanner && (
            <div className="bg-blue-50 border-b border-blue-100 px-8 py-2.5 text-sm text-blue-700 flex items-center gap-2">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>Continuing where you left off</span>
            </div>
          )}

          {activeLesson ? (
            <LessonPanel
              lesson={activeLesson}
              progress={activeProgress}
              lessonNumber={activeLessonIdx + 1}
              totalLessons={allLessons.length}
              onComplete={handleComplete}
              onPrev={activeLessonIdx > 0 ? () => handleNavigate('prev') : undefined}
              onNext={activeLessonIdx < allLessons.length - 1 ? () => handleNavigate('next') : undefined}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 text-sm">
              Select a lesson to get started
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
