export interface Course {
  id: string;
  title: string;
  shortDescription: string;
  description: string; // Rich text content
  instructor: string;
  instructorAvatar: string;
  rating: number;
  students: number;
  duration: string;
  thumbnail: string;
  category: string;
  tags: string[];
  status: 'Live' | 'New' | 'Upcoming' | 'Created' | 'Assigned' | 'Enrolled';
  isCertified: boolean;
  isPublished: boolean;
  publishedDate?: string;
  createdAt: string;
}

export interface CourseFormData {
  title: string;
  shortDescription: string;
  description: string; // Rich text content
  instructor: string;
  category: string;
  tags: string[];
  duration: string;
  thumbnail: string;
  status: Course['status'];
  isCertified: boolean;
  isPublished: boolean;
  publishedDate?: string;
}

export const categories = [
  'Development',
  'Web Development',
  'API Development',
  'Security',
  'Programming Basics',
  'Version Control',
  'Design',
  'Data Science',
];

export const statuses: Course['status'][] = [
  'Live',
  'New',
  'Upcoming',
  'Created',
  'Assigned',
  'Enrolled',
];
