import apiClient from './axios';

// Types
export interface User {
  id: number;
  name: string;
  phone?: string;
  email?: string;
  phoneVerified: boolean;
  emailVerified: boolean;
  createdAt: string;
  courses?: any[];
  payments?: any[];
}

export interface Course {
  id: number;
  title: string;
  enTitle: string;
  description: string;
  price: number;
  hero: string;
  Intro: string;
  time: string;
  seasons: number;
  createdAt: string;
  episodes?: any[];
  users?: any[];
  comments?: any[];
}

export interface Article {
  id: number;
  title: string;
  enTitle: string;
  content: string;
  description: string;
  hero: string;
  createdAt: string;
  comments?: any[];
}

export interface Comment {
  id: number;
  content: string;
  approved: boolean;
  createdAt: string;
  user?: {
    id: number;
    name: string;
    phone?: string;
    email?: string;
  };
  course?: {
    id: number;
    title: string;
  };
  article?: {
    id: number;
    title: string;
  };
}

export interface Ticket {
  id: number;
  title: string;
  open: boolean;
  createdAt: string;
  user: {
    id: number;
    name: string;
    phone?: string;
    email?: string;
  };
  messages: {
    id: number;
    content: string;
    isAdmin: boolean;
    createdAt: string;
  }[];
}

export interface Payment {
  id: number;
  amount: number;
  authority: string;
  refId?: number;
  status: 'PENDING' | 'SUCCESS' | 'FAILED';
  createdAt: string;
  user: {
    id: number;
    name: string;
  };
  course: {
    id: number;
    title: string;
  };
}

export interface UploadResponse {
  success: boolean;
  message: string;
  filename: string;
  url: string;
  size: number;
}

// Auth API
export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    apiClient.post('/admin/login', credentials),
};

// Users API
export const usersAPI = {
  getAll: () => apiClient.get('/admin/users'),
  create: (userData: Partial<User>) => apiClient.post('/admin/users', userData),
  update: (id: number, userData: Partial<User>) => apiClient.put(`/admin/users/${id}`, userData),
  delete: (id: number) => apiClient.delete(`/admin/users/${id}`),
  addCourses: (id: number, courseIds: number[]) => 
    apiClient.patch(`/admin/users/${id}/addCourses`, { courseIds }),
};

// Courses API
export const coursesAPI = {
  getAll: () => apiClient.get('/admin/course'),
  getById: (id: number) => apiClient.get(`/admin/course/${id}`),
  create: (courseData: Partial<Course>) => apiClient.post('/admin/course', courseData),
  update: (id: number, courseData: Partial<Course>) => apiClient.put(`/admin/course/${id}`, courseData),
  delete: (id: number) => apiClient.delete(`/admin/course/${id}`),
  addUsers: (id: number, userIds: number[]) => 
    apiClient.patch(`/admin/course/${id}/addUsers`, { userIds }),
};

// Articles API
export const articlesAPI = {
  getAll: () => apiClient.get('/admin/article'),
  getById: (id: number) => apiClient.get(`/admin/article/${id}`),
  create: (articleData: Partial<Article>) => apiClient.post('/admin/article', articleData),
  update: (id: number, articleData: Partial<Article>) => apiClient.put(`/admin/article/${id}`, articleData),
  delete: (id: number) => apiClient.delete(`/admin/article/${id}`),
};

// Episodes API
export const episodesAPI = {
  getAll: () => apiClient.get('/admin/episode'),
  getById: (id: number) => apiClient.get(`/admin/episode/${id}`),
  create: (episodeData: any) => apiClient.post('/admin/episode', episodeData),
  update: (id: number, episodeData: any) => apiClient.put(`/admin/episode/${id}`, episodeData),
  delete: (id: number) => apiClient.delete(`/admin/episode/${id}`),
};

// Comments API
export const commentsAPI = {
  getAll: () => apiClient.get('/admin/comment'),
  approve: (id: number) => apiClient.patch(`/admin/comment/${id}/approve`),
  delete: (id: number) => apiClient.delete(`/admin/comment/${id}`),
};

// Tickets API
export const ticketsAPI = {
  getAll: () => apiClient.get('/admin/tickets'),
  answer: (id: number, message: string) => apiClient.patch(`/admin/ticket/${id}/answer`, { message }),
  close: (id: number) => apiClient.patch(`/admin/ticket/${id}/close`),
};

// Payments API
export const paymentsAPI = {
  getAll: () => apiClient.get('/admin/payments'),
  getById: (id: number) => apiClient.get(`/admin/payments/${id}`),
};

// General API
export const generalAPI = {
  getStats: () => apiClient.get('/general/stats'),
};

// Surveys API
export const surveysAPI = {
  getAll: () => apiClient.get('/admin/survey'),
};

// Upload API
export const uploadAPI = {
  uploadCourseImage: (file: File): Promise<{ data: UploadResponse }> => {
    const formData = new FormData();
    formData.append('courseImage', file);
    return apiClient.post('/admin/upload/course-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  
  uploadEpisodeVideo: (file: File): Promise<{ data: UploadResponse }> => {
    const formData = new FormData();
    formData.append('episodeVideo', file);
    return apiClient.post('/admin/upload/episode-video', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export default {
  auth: authAPI,
  users: usersAPI,
  courses: coursesAPI,
  articles: articlesAPI,
  episodes: episodesAPI,
  comments: commentsAPI,
  tickets: ticketsAPI,
  payments: paymentsAPI,
  general: generalAPI,
  surveys: surveysAPI,
  upload: uploadAPI,
};
