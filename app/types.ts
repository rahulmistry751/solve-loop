export interface LessonResource {
  id: number
  lessonId: number
  title: string
  url: string
  orderIndex: number
}

export interface Lesson {
  id: number
  moduleId: number
  title: string
  description: string
  videoUrl: string | null
  orderIndex: number
  resources: LessonResource[]
}

export interface Module {
  id: number
  courseId: number
  title: string
  orderIndex: number
  lessons: Lesson[]
}

export interface Course {
  id: number
  title: string
  modules: Module[]
}

export interface ProgressRecord {
  id: number
  userId: number
  lessonId: number
  completed: boolean
  lastViewedAt: string | null
}

export interface ProgressState {
  progress: ProgressRecord[]
  lastLessonId: number | null
}
