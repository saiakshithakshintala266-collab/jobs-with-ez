export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  age: number;
}

export interface AuthResponse {
  token: string;
  user: User;
}