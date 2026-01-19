// Course model
export interface Lesson {
  _id: string;
  title: string;
  contentHtml: string;
  videoUrl?: string;
  order: number;
}

export interface Course {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnailUrl: string;
  lessons: Lesson[];
  instructor?: {
    name: string;
    avatar?: string;
    bio?: string;
  };
}

export interface CourseSummary {
  _id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnailUrl: string;
  lessonsCount?: number;
  lessons?: Array<{ _id: string; title: string; duration?: number }>;
}

// User model
export interface User {
  id: string;  // Backend sends 'id', not '_id'
  _id?: string; // Optional for compatibility
  name: string;
  email: string;
  role: 'user' | 'admin';
  createdAt?: string;
  updatedAt?: string;
}

// Enrollment model
export interface Enrollment {
  _id: string;
  courseId: CourseSummary;
  completedLessonIds: string[];
  percentage: number;
}

// API Response types
export interface PaginatedResponse<T> {
  data: T[];
  page: number;
  totalPages: number;
  totalItems: number;
  hasNextPage?: boolean;
  hasPrevPage?: boolean;
}

export interface AuthResponse {
  user: User;
  token?: string;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface SignupForm {
  name: string;
  email: string;
  password: string;
}

export interface CourseFilters {
  search?: string;
  category?: string;
  difficulty?: string;
  price?: string;
  page?: number;
  limit?: number;
}

export interface CourseFormData {
  title: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  thumbnailUrl: string;
  lessons: Omit<Lesson, '_id'>[];
}
