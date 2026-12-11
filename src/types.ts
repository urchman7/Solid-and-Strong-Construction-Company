export type ProjectStatus = 'concluded' | 'ongoing';

export type PostCategory = 'Site Update' | 'Engineering' | 'Company News' | 'Milestone';

export type InquiryStatus = 'new' | 'contacted' | 'archived';

export type PageRoute =
  | 'home'
  | 'about'
  | 'services'
  | 'projects'
  | 'gallery'
  | 'map'
  | 'updates'
  | 'faq'
  | 'contact'
  | 'admin';

export type MediaType = 'photo' | 'video';

export type GalleryCategory = 'Commercial' | 'Residential' | 'Civil & Steel' | 'Site Progress';

export interface GalleryItem {
  id: string;
  title: string;
  mediaType: MediaType;
  category: GalleryCategory;
  location: string;
  captureDate: string;
  durationLabel?: string;
  summary: string;
  thumbnailUrl: string;
  mediaUrl: string;
  storyFrames?: string[];
  featured: boolean;
  displayOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdBy?: string;
}

export interface FaqItem {
  id: string;
  category: 'Cost & BOQ' | 'Engineering & Quality' | 'Timelines & Contracts' | 'Permits & Regions';
  question: string;
  answer: string;
}

export interface SiteConfig {
  companyName: string;
  tagline: string;
  heroKicker: string;
  heroHeadline: string;
  heroAccent: string;
  heroSubheadline: string;
  aboutTitle: string;
  aboutSummary: string;
  mission: string;
  vision: string;
  yearsExperience: number;
  projectsDelivered: number;
  safetyCompliance: string;
  rcNumber: string;
  hqAddress: string;
  hqLat: number;
  hqLng: number;
  phone: string;
  whatsappNumber: string;
  email: string;
  seoTitle: string;
  seoDescription: string;
  socialFacebook?: string;
  socialInstagram?: string;
  socialLinkedin?: string;
  socialX?: string;
  socialYoutube?: string;
  socialTiktok?: string;
  updatedAt?: unknown;
  updatedBy?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  sector: string;
  location: string;
  lat: number;
  lng: number;
  progressPercent: number;
  budgetLabel: string;
  clientName: string;
  timeline: string;
  summary: string;
  scope: string;
  imageUrl: string;
  featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdBy?: string;
}

export interface PostItem {
  id: string;
  title: string;
  category: PostCategory;
  excerpt: string;
  content: string;
  authorName: string;
  publishedDate: string;
  imageUrl: string;
  featured: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdBy?: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrCompany: string;
  projectTitle: string;
  quote: string;
  rating: number;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdBy?: string;
}

export interface InquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  location: string;
  budgetRange: string;
  message: string;
  status: InquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminUserItem {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'editor';
  createdAt?: unknown;
  addedBy?: string;
}

export type TeamTier = 'ceo' | 'management' | 'staff';

export interface TeamMember {
  id: string;
  fullName: string;
  role: string;
  tier: TeamTier;
  department: string;
  qualifications: string;
  yearsExperience: number;
  email: string;
  phone: string;
  bio: string;
  imageUrl: string;
  displayOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdBy?: string;
}
