import api from '@/lib/api';
import type { 
  User, 
  Course, 
  CourseSummary, 
  Enrollment, 
  AuthResponse, 
  PaginatedResponse, 
  CourseFilters,
  CourseFormData,
  LoginForm,
  SignupForm
} from '@/types';

// Auth endpoints
export const authService = {
  login: async (data: LoginForm): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', data);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  signup: async (data: SignupForm): Promise<AuthResponse> => {
    const response = await api.post('/auth/signup', data);
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  },

  logout: async (): Promise<void> => {
    localStorage.removeItem('token');
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore logout errors
    }
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await api.get('/auth/me');
    return response.data.user;
  },
};

// Course endpoints
export const courseService = {
  getAll: async (filters: CourseFilters = {}): Promise<PaginatedResponse<CourseSummary>> => {
    const params = new URLSearchParams();
    if (filters.search) params.append('search', filters.search);
    if (filters.category) params.append('category', filters.category);
    if (filters.difficulty) params.append('difficulty', filters.difficulty);
    if (filters.price) params.append('price', filters.price);
    if (filters.page) params.append('page', filters.page.toString());
    if (filters.limit) params.append('limit', filters.limit.toString());
    
    const response = await api.get(`/courses?${params.toString()}`);
    return {
      data: response.data.data,
      page: response.data.page,
      totalPages: response.data.totalPages,
      totalItems: response.data.totalItems,
      hasNextPage: response.data.hasNextPage,
      hasPrevPage: response.data.hasPrevPage
    };
  },

  getBySlug: async (slug: string): Promise<Course> => {
    const response = await api.get(`/courses/${slug}`);
    return response.data.data;
  },

  create: async (data: CourseFormData): Promise<Course> => {
    const response = await api.post('/courses', data);
    return response.data.data;
  },

  update: async (id: string, data: Partial<CourseFormData>): Promise<Course> => {
    const response = await api.put(`/courses/${id}`, data);
    return response.data.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/courses/${id}`);
  },
};

// Enrollment endpoints
export const enrollmentService = {
  enroll: async (courseId: string): Promise<Enrollment> => {
    const response = await api.post('/enrollments', { courseId });
    return response.data.data;
  },

  getMyEnrollments: async (): Promise<Enrollment[]> => {
    const response = await api.get('/enrollments');
    return response.data.data;
  },

  updateProgress: async (
    enrollmentId: string, 
    lessonId: string, 
    completed: boolean
  ): Promise<Enrollment> => {
    const response = await api.put(`/enrollments/${enrollmentId}/progress`, {
      lessonId,
      completed,
    });
    return response.data.data;
  },
};

// Admin endpoints
export const adminService = {
  getUsers: async (page = 1, limit = 20): Promise<{ data: User[]; totalPages: number; totalItems: number }> => {
    const response = await api.get(`/admin/users?page=${page}&limit=${limit}`);
    return {
      data: response.data.data,
      totalPages: response.data.totalPages,
      totalItems: response.data.totalItems
    };
  },

  getReports: async (): Promise<any> => {
    const response = await api.get('/admin/reports');
    return response.data.data;
  },

  updateUserRole: async (userId: string, role: 'user' | 'admin'): Promise<User> => {
    const response = await api.patch(`/admin/users/${userId}/role`, { role });
    return response.data.data;
  },
};
