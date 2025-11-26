export interface Job {
  _id: string;
  title: string;
  company: string;
  logo: string;
  description: string;
  requirements: string[];
  location: string;
  salary: string;
  type: string;
  category: string;
  postedBy: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}