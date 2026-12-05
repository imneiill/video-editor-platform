/**
 * Shared TypeScript types for Video Editor Platform
 */
export const VIDEO_CATEGORIES = [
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
export const ORDER_STATUS_DISPLAY = {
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
export const ORDER_STATUS_COLORS = {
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
