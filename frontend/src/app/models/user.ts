export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  age: number;
  role: 'job_seeker' | 'employer' | 'admin';
  company?: string;
  isVerified?: boolean; 
}

export interface AuthResponse {
  token: string;
  user: User;
}