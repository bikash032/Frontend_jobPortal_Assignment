export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  category: string;
  salary: string;
  description: string;
  requirements: string[];
  responsibilities: string[];
  postedDate: string;
  applicationDeadline: string;
  featured?: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'jobseeker' | 'company';
  company?: string;
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  applicantName: string;
  applicantEmail: string;
  appliedDate: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  resume?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'jobseeker' | 'company') => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}
