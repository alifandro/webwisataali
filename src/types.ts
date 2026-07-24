export type TabType = 'home' | 'destinations' | 'gallery' | 'blog' | 'about';

export type Language = 'id' | 'en';

export type Category = 'pantai' | 'gunung' | 'budaya' | 'kuliner' | 'semua';

export interface Destination {
  id: string;
  title: string;
  titleEn: string;
  region: string;
  province: string;
  category: Category;
  rating: number;
  reviewsCount: number;
  pricePerPerson: number; // in IDR
  durationDays: number;
  heroImage: string;
  galleryImages: string[];
  shortDesc: string;
  shortDescEn: string;
  fullDesc: string;
  fullDescEn: string;
  highlights: string[];
  highlightsEn: string[];
  bestMonths: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  isPopular?: boolean;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  titleEn: string;
  location: string;
  province: string;
  category: Category;
  imageUrl: string;
  photographer: string;
  likes: number;
  views: number;
  dateTaken: string;
  cameraInfo: string;
  tags: string[];
}

export interface GuideTeam {
  id: string;
  name: string;
  role: string;
  roleEn: string;
  experienceYears: number;
  specialty: string;
  specialtyEn: string;
  avatar: string;
  rating: number;
}

export interface Review {
  id: string;
  destinationId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
  commentEn: string;
}

export interface WishlistItem {
  destination: Destination;
  addedAt: string;
}

export interface Article {
  id: string;
  title: string;
  titleEn: string;
  slug: string;
  excerpt: string;
  excerptEn: string;
  content: string;
  contentEn: string;
  category: 'tips' | 'panduan' | 'kuliner' | 'budaya' | 'rekomendasi';
  categoryLabel: string;
  categoryLabelEn: string;
  coverImage: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  publishedDate: string;
  readTimeMinutes: number;
  featured?: boolean;
  tags: string[];
}

