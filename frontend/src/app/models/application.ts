import { Job } from './job';

export interface Application {
  _id: string;
  job: Job;
  applicant: string;
  resume: string;
  coverLetter: string;
  status: 'applied' | 'in-progress' | 'approved' | 'rejected';
  additionalInfo: Map<string, string>;
  createdAt: string;
  updatedAt: string;
}