/**
 * Shared TypeScript types for Video Editor Platform
 */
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
export type VideoCategory = 'reels' | 'youtube' | 'wedding' | 'corporate' | 'music-video' | 'documentary' | 'social-media' | 'commercial' | 'other';
export declare const VIDEO_CATEGORIES: {
    value: VideoCategory;
    label: string;
}[];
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
export type OrderStatus = 'pending' | 'payment_pending' | 'paid' | 'in_review' | 'in_progress' | 'review_ready' | 'revision_requested' | 'revision_in_progress' | 'completed' | 'delivered' | 'cancelled' | 'refunded';
export type OrderStatusDisplay = 'Pending Payment' | 'Payment Processing' | 'Confirmed & Queued' | 'Under Review' | 'Editing in Progress' | 'Ready for Review' | 'Revision Requested' | 'Revision in Progress' | 'Completed' | 'Delivered' | 'Cancelled' | 'Refunded';
export declare const ORDER_STATUS_DISPLAY: Record<OrderStatus, OrderStatusDisplay>;
export declare const ORDER_STATUS_COLORS: Record<OrderStatus, 'default' | 'warning' | 'success' | 'error' | 'info'>;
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
//# sourceMappingURL=index.d.ts.map