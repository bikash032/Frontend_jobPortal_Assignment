import { Job, Application } from '@/types';

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Software Engineer',
    company: 'TechVision Nepal',
    location: 'Kathmandu',
    type: 'Full-time',
    category: 'Technology',
    salary: 'NPR 80,000 - 120,000',
    description: 'We are seeking an experienced Senior Software Engineer to join our dynamic team. You will be working on cutting-edge technologies and leading projects that impact thousands of users.',
    requirements: [
      'Bachelor\'s degree in Computer Science or related field',
      '5+ years of experience in software development',
      'Strong proficiency in React, Node.js, and TypeScript',
      'Experience with cloud platforms (AWS/Azure)',
      'Excellent problem-solving skills'
    ],
    responsibilities: [
      'Design and implement scalable web applications',
      'Lead technical discussions and code reviews',
      'Mentor junior developers',
      'Collaborate with cross-functional teams',
      'Ensure code quality and best practices'
    ],
    postedDate: '2025-01-05',
    applicationDeadline: '2025-02-15',
    featured: true
  },
  {
    id: '2',
    title: 'Marketing Manager',
    company: 'GrowthHub Pvt. Ltd.',
    location: 'Pokhara',
    type: 'Full-time',
    category: 'Marketing',
    salary: 'NPR 60,000 - 90,000',
    description: 'Join our marketing team to drive brand awareness and lead generation campaigns. This role offers an exciting opportunity to shape our marketing strategy.',
    requirements: [
      '3+ years of marketing experience',
      'Strong understanding of digital marketing',
      'Experience with SEO, SEM, and social media marketing',
      'Excellent communication skills',
      'Data-driven mindset'
    ],
    responsibilities: [
      'Develop and execute marketing strategies',
      'Manage social media campaigns',
      'Analyze marketing metrics and ROI',
      'Coordinate with design and content teams',
      'Build partnerships and collaborations'
    ],
    postedDate: '2025-01-08',
    applicationDeadline: '2025-02-20',
    featured: true
  },
  {
    id: '3',
    title: 'Data Analyst',
    company: 'DataInsights Nepal',
    location: 'Lalitpur',
    type: 'Full-time',
    category: 'Data Science',
    salary: 'NPR 50,000 - 75,000',
    description: 'Looking for a detail-oriented Data Analyst to help us make data-driven decisions. You will work with large datasets and provide actionable insights.',
    requirements: [
      'Bachelor\'s degree in Statistics, Mathematics, or related field',
      '2+ years of data analysis experience',
      'Proficiency in SQL, Python, and data visualization tools',
      'Strong analytical and problem-solving skills',
      'Experience with business intelligence tools'
    ],
    responsibilities: [
      'Analyze complex datasets and identify trends',
      'Create dashboards and reports',
      'Collaborate with business stakeholders',
      'Develop predictive models',
      'Present findings to management'
    ],
    postedDate: '2025-01-10',
    applicationDeadline: '2025-02-25',
    featured: false
  },
  {
    id: '4',
    title: 'UI/UX Designer',
    company: 'CreativeMinds Studio',
    location: 'Kathmandu',
    type: 'Full-time',
    category: 'Design',
    salary: 'NPR 45,000 - 70,000',
    description: 'We are looking for a talented UI/UX Designer who is passionate about creating beautiful and intuitive user experiences.',
    requirements: [
      'Portfolio demonstrating UI/UX design skills',
      '2+ years of professional design experience',
      'Proficiency in Figma, Adobe XD, or Sketch',
      'Understanding of user-centered design principles',
      'Strong visual design skills'
    ],
    responsibilities: [
      'Design user interfaces for web and mobile applications',
      'Conduct user research and usability testing',
      'Create wireframes, prototypes, and mockups',
      'Collaborate with developers and product managers',
      'Maintain design systems and guidelines'
    ],
    postedDate: '2025-01-12',
    applicationDeadline: '2025-03-01',
    featured: true
  },
  {
    id: '5',
    title: 'Project Manager',
    company: 'BuildRight Construction',
    location: 'Biratnagar',
    type: 'Full-time',
    category: 'Construction',
    salary: 'NPR 70,000 - 100,000',
    description: 'Seeking an experienced Project Manager to oversee construction projects from planning to completion.',
    requirements: [
      'Bachelor\'s degree in Civil Engineering or related field',
      '5+ years of project management experience',
      'PMP certification preferred',
      'Strong leadership and communication skills',
      'Knowledge of construction methods and materials'
    ],
    responsibilities: [
      'Plan and schedule project timelines',
      'Manage project budgets and resources',
      'Coordinate with contractors and suppliers',
      'Ensure quality and safety standards',
      'Report project progress to stakeholders'
    ],
    postedDate: '2025-01-07',
    applicationDeadline: '2025-02-18',
    featured: false
  },
  {
    id: '6',
    title: 'Content Writer',
    company: 'WordCraft Media',
    location: 'Remote',
    type: 'Part-time',
    category: 'Content',
    salary: 'NPR 25,000 - 40,000',
    description: 'Join our content team to create engaging articles, blogs, and marketing copy for various clients.',
    requirements: [
      'Excellent writing and editing skills',
      '1+ years of content writing experience',
      'Understanding of SEO best practices',
      'Ability to adapt to different writing styles',
      'Strong research skills'
    ],
    responsibilities: [
      'Write high-quality content for websites and blogs',
      'Research industry trends and topics',
      'Optimize content for search engines',
      'Collaborate with marketing team',
      'Meet deadlines and content goals'
    ],
    postedDate: '2025-01-15',
    applicationDeadline: '2025-03-05',
    featured: false
  }
];

export const mockApplications: Application[] = [
  {
    id: 'app-1',
    jobId: '1',
    jobTitle: 'Senior Software Engineer',
    applicantName: 'Rajesh Sharma',
    applicantEmail: 'rajesh.sharma@email.com',
    appliedDate: '2025-01-10',
    status: 'pending',
    resume: 'rajesh-sharma-resume.pdf'
  },
  {
    id: 'app-2',
    jobId: '1',
    jobTitle: 'Senior Software Engineer',
    applicantName: 'Sita Poudel',
    applicantEmail: 'sita.poudel@email.com',
    appliedDate: '2025-01-12',
    status: 'reviewed',
    resume: 'sita-poudel-resume.pdf'
  },
  {
    id: 'app-3',
    jobId: '2',
    jobTitle: 'Marketing Manager',
    applicantName: 'Krishna Thapa',
    applicantEmail: 'krishna.thapa@email.com',
    appliedDate: '2025-01-14',
    status: 'accepted',
    resume: 'krishna-thapa-resume.pdf'
  }
];
