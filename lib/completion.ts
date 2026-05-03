export type CompletionStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'

export function getCompletion(progress: {
  completed: boolean
  lastViewedAt: string | null
} | null | undefined): CompletionStatus {
  if (!progress?.lastViewedAt) return 'NOT_STARTED'
  if (progress.completed) return 'COMPLETED'
  return 'IN_PROGRESS'
}

export const COMPLETION_LABELS: Record<CompletionStatus, string> = {
  NOT_STARTED: 'Not Started',
  IN_PROGRESS: 'In Progress',
  COMPLETED: 'Completed',
}

export const COMPLETION_COLORS: Record<CompletionStatus, string> = {
  NOT_STARTED: 'text-gray-400',
  IN_PROGRESS: 'text-blue-500',
  COMPLETED: 'text-green-500',
}

export const COMPLETION_BG: Record<CompletionStatus, string> = {
  NOT_STARTED: 'bg-gray-100 text-gray-500',
  IN_PROGRESS: 'bg-blue-50 text-blue-700',
  COMPLETED: 'bg-green-50 text-green-700',
}
