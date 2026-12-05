/**
 * Shared TypeScript types for Video Editor Platform
 */

// User & Authentication Types
export type UserRole = 'client' | 'admin';

export interface User {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  role: UserRole;
  createdAt: Date;
  updatedAt: Date;
  phoneNumber?: string;
  instagramHandle?: string;
  businessName?: string;
  businessDescription?: string;
  website?: string;
}

// Portfolio Types
export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  videoUrl: string;
  category: VideoCategory;
  tags: string[];
  duration: string;
  clientName?: string;
  projectDate: Date;
  isFeatured: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export type VideoCategory =
  | 'reels'
  | 'youtube'
  | 'wedding'
  | 'corporate'
  | 'music-video'
  | 'documentary'
  | 'social-media'
  | 'commercial'
  | 'other';

export const VIDEO_CATEGORIES: { value: VideoCategory; label: string }[] = [
  { value: 'reels', label: 'Instagram Reels / TikTok' },
  { value: 'youtube', label: 'YouTube Videos' },
  { value: 'wedding', label: 'Wedding / Events' },
  { value: 'corporate', label: 'Corporate / Business' },
  { value: 'music-video', label: 'Music Videos' },
  { value: 'documentary', label: 'Documentary' },
  { value: 'social-media', label: 'Social Media Content' },
  { value: 'commercial', label: 'Commercial / Ads' },
  { value: 'other', label: 'Other' },
];

// Service & Pricing Types
export interface ServicePackage {
  id: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  currency: 'INR';
  features: string[];
  deliveryTimeDays: number;
  revisionsIncluded: number;
  videoLengthLimitSeconds: number;
  maxSourceFiles: number;
  maxSourceFileSizeMB: number;
  includesColorGrading: boolean;
  includesSoundDesign: boolean;
  includesMotionGraphics: boolean;
  includesSubtitles: boolean;
  isActive: boolean;
  isPopular: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface AddonService {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: 'INR';
  deliveryTimeDaysAdditional: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export type OrderStatus =
  | 'pending'
  | 'payment_pending'
  | 'paid'
  | 'in_review'
  | 'in_progress'
  | 'review_ready'
  | 'revision_requested'
  | 'revision_in_progress'
  | 'completed'
  | 'delivered'
  | 'cancelled'
  | 'refunded';

export type OrderStatusDisplay =
  | 'Pending Payment'
  | 'Payment Processing'
  | 'Confirmed & Queued'
  | 'Under Review'
  | 'Editing in Progress'
  | 'Ready for Review'
  | 'Revision Requested'
  | 'Revision in Progress'
  | 'Completed'
  | 'Delivered'
  | 'Cancelled'
  | 'Refunded';

export const ORDER_STATUS_DISPLAY: Record<OrderStatus, OrderStatusDisplay> = {
  pending: 'Pending Payment',
  payment_pending: 'Payment Processing',
  paid: 'Confirmed & Queued',
  in_review: 'Under Review',
  in_progress: 'Editing in Progress',
  review_ready: 'Ready for Review',
  revision_requested: 'Revision Requested',
  revision_in_progress: 'Revision in Progress',
  completed: 'Completed',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, 'default' | 'warning' | 'success' | 'error' | 'info'> = {
  pending: 'warning',
  payment_pending: 'info',
  paid: 'success',
  in_review: 'info',
  in_progress: 'info',
  review_ready: 'warning',
  revision_requested: 'warning',
  revision_in_progress: 'info',
  completed: 'success',
  delivered: 'success',
  cancelled: 'error',
  refunded: 'error',
};

export interface Order {
  id: string;
  orderNumber: string;
  clientId: string;
  clientEmail: string;
  clientName: string;
  packageId: string;
  packageName: string;
  packagePrice: number;
  addonIds: string[];
  addonNames: string[];
  addonPrices: number[];
  subtotal: number;
  total: number;
  currency: 'INR';
  status: OrderStatus;
  requirements: string;
  referenceLinks: string[];
  uploadedFiles: UploadedFile[];
  deliveryFiles: DeliveryFile[];
  deliveryLinks: DeliveryLink[];
  messages: OrderMessage[];
  createdAt: Date;
  updatedAt: Date;
  paidAt?: Date;
  startedAt?: Date;
  firstDraftAt?: Date;
  completedAt?: Date;
  deliveredAt?: Date;
  adminNotes?: string;
  revisionCount: number;
  maxRevisions: number;
}

export interface UploadedFile {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  url: string;
  thumbnailUrl?: string;
  type: 'image' | 'video' | 'audio' | 'document';
  uploadedAt: Date;
  uploadedBy: 'client' | 'admin';
}

export interface DeliveryFile {
  id: string;
  fileName: string;
  mimeType: string;
  size: number;
  url: string;
  thumbnailUrl?: string;
  version: number;
  uploadedAt: Date;
  uploadedBy: string;
}

export interface DeliveryLink {
  id: string;
  label: string;
  url: string;
  expiresAt?: Date;
  addedAt: Date;
  addedBy: string;
}

export interface OrderMessage {
  id: string;
  orderId: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  content: string;
  type: 'text' | 'file' | 'system';
  fileUrl?: string;
  fileName?: string;
  isRead: boolean;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}