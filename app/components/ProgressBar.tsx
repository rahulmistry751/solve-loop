'use client'

import Link from 'next/link'

interface ProgressBarProps {
  total: number
  completed: number
}

export default function ProgressBar({ total, completed }: Readonly<ProgressBarProps>) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100)
  const remaining = total - completed

  return (
    <header className="bg-white border-b border-gray-100 px-6 h-14 flex items-center gap-4 shrink-0">
      <Link href="/" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-700 transition-colors shrink-0">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Courses
      </Link>

      <div className="w-px h-5 bg-gray-200 shrink-0" />

      <div className="flex items-center gap-2.5 shrink-0">
        <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <span className="text-sm font-bold text-gray-800 tracking-tight">Course Tracker</span>
      </div>

      <div className="flex-1 flex items-center gap-3">
        <div className="flex-1 bg-gray-100 rounded-full h-2 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="text-sm font-semibold text-gray-700 shrink-0 w-10 text-right">{pct}%</span>
      </div>

      <div className="flex items-center gap-4 shrink-0 text-xs text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
          {completed} done
        </span>
        {remaining > 0 && (
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-gray-200 inline-block" />
            {remaining} left
          </span>
        )}
      </div>
    </header>
  )
}
