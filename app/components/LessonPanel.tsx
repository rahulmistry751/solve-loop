'use client'

import { Lesson, ProgressRecord } from '@/app/types'
import { getCompletion, COMPLETION_BG, COMPLETION_LABELS } from '@/lib/completion'

interface LessonPanelProps {
  lesson: Lesson
  progress: ProgressRecord | null
  lessonNumber: number
  totalLessons: number
  onComplete: () => void
  onPrev?: () => void
  onNext?: () => void
}

function formatLastViewed(lastViewedAt: string | null): string | null {
  if (!lastViewedAt) return null
  const mins = Math.floor((Date.now() - new Date(lastViewedAt).getTime()) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return days === 1 ? 'yesterday' : `${days}d ago`
}

function completeButtonClass(isCompleted: boolean): string {
  if (isCompleted) return 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
  return 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-sm'
}

export default function LessonPanel({
  lesson,
  progress,
  lessonNumber,
  totalLessons,
  onComplete,
  onPrev,
  onNext,
}: Readonly<LessonPanelProps>) {
  const completion = getCompletion(progress)
  const lastViewed = formatLastViewed(progress?.lastViewedAt ?? null)

  return (
    <div className="p-8 max-w-3xl mx-auto w-full">
      {/* Header */}
      <div className="mb-7">
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
          <span>Lesson {lessonNumber} of {totalLessons}</span>
          {lastViewed && (
            <>
              <span>·</span>
              <span>Viewed {lastViewed}</span>
            </>
          )}
        </div>
        <div className="flex items-start justify-between gap-4">
          <h1 className="text-2xl font-bold text-gray-900 leading-tight">{lesson.title}</h1>
          {completion !== 'NOT_STARTED' && (
            <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${COMPLETION_BG[completion]}`}>
              {COMPLETION_LABELS[completion]}
            </span>
          )}
        </div>
      </div>

      {/* Description */}
      <section className="mb-7">
        <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{lesson.description}</p>
        </div>
      </section>

      {/* Video */}
      <section className="mb-7">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Video</h2>
        {lesson.videoUrl ? (
          <a href={lesson.videoUrl} target="_blank" rel="noopener noreferrer" className="block group">
            <div className="aspect-video bg-gray-900 rounded-xl flex flex-col items-center justify-center gap-3 group-hover:bg-gray-800 transition-colors border border-gray-200 overflow-hidden">
              <div className="w-16 h-16 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors flex items-center justify-center">
                <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm text-white/60 group-hover:text-white/80 transition-colors">Click to watch</p>
            </div>
          </a>
        ) : (
          <div className="aspect-video bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-7 h-7 text-gray-300 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-gray-400">Video coming soon</p>
              <p className="text-xs text-gray-300 mt-0.5">No video attached to this lesson</p>
            </div>
          </div>
        )}
      </section>

      {/* Resources */}
      {lesson.resources.length > 0 && (
        <section className="mb-7">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Resources</h2>
          <div className="space-y-2">
            {lesson.resources.map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all group shadow-sm"
              >
                <div className="w-8 h-8 rounded-md bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center shrink-0 transition-colors">
                  <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <span className="text-sm text-gray-700 group-hover:text-blue-700 flex-1 leading-snug transition-colors">
                  {resource.title}
                </span>
                <svg className="w-3.5 h-3.5 text-gray-300 group-hover:text-blue-400 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Navigation + Complete */}
      <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
        <div className="flex gap-2">
          <button
            onClick={onPrev}
            disabled={!onPrev}
            className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            ← Prev
          </button>
          <button
            onClick={onNext}
            disabled={!onNext}
            className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            Next →
          </button>
        </div>

        <button
          onClick={onComplete}
          className={`px-6 py-2.5 text-sm font-semibold rounded-lg transition-all ${completeButtonClass(completion === 'COMPLETED')}`}
        >
          {completion === 'COMPLETED' ? '✓ Completed' : 'Mark as Complete'}
        </button>
      </div>
    </div>
  )
}
