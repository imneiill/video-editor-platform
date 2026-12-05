/**
 * Shared constants for Video Editor Platform
 */
import type { ServicePackage, VideoCategory } from '../types';
export declare const DEFAULT_PACKAGES: Omit<ServicePackage, 'id' | 'createdAt' | 'updatedAt'>[];
export declare const CATEGORY_CONFIG: Record<VideoCategory, {
    label: string;
    icon: string;
    color: string;
    description: string;
}>;
export declare const ORDER_STATUS_FLOW: readonly string[];
export declare const ADMIN_ACTIONABLE_STATUSES: readonly string[];
export declare const CLIENT_VISIBLE_STATUSES: readonly string[];
export declare function formatFileSize(bytes: number): string;
export declare function formatPrice(paise: number, currency?: 'INR'): string;
export declare function formatDate(date: Date | string | number, options?: Intl.DateTimeFormatOptions): string;
export declare function generateOrderNumber(): string;
//# sourceMappingURL=index.d.ts.map