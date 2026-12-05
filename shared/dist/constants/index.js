/**
 * Shared constants for Video Editor Platform
 */
// Default Service Packages
export const DEFAULT_PACKAGES = [
    {
        name: 'Starter Reel',
        shortDescription: 'Perfect for single Instagram Reel/TikTok',
        description: 'Ideal for creators who need one high-quality short-form video. Includes basic cuts, music sync, text overlays, and color correction.',
        price: 150000,
        currency: 'INR',
        features: [
            'Up to 60 seconds final video',
            'Basic cuts & transitions',
            'Music synchronization',
            'Text overlays & captions',
            'Basic color correction',
            '1 revision included',
            'Delivery in 3 business days',
        ],
        deliveryTimeDays: 3,
        revisionsIncluded: 1,
        videoLengthLimitSeconds: 60,
        maxSourceFiles: 10,
        maxSourceFileSizeMB: 500,
        includesColorGrading: false,
        includesSoundDesign: false,
        includesMotionGraphics: false,
        includesSubtitles: true,
        isActive: true,
        isPopular: false,
        order: 1,
    },
    {
        name: 'Pro YouTube Video',
        shortDescription: 'Full YouTube video editing package',
        description: 'Complete editing for YouTube content. Includes intro/outro, b-roll integration, sound design, color grading, and thumbnail design.',
        price: 500000,
        currency: 'INR',
        features: [
            'Up to 10 minutes final video',
            'Professional cuts & pacing',
            'Custom intro/outro animation',
            'B-roll integration',
            'Advanced color grading',
            'Sound design & mixing',
            'Background music licensing',
            'Custom thumbnail design',
            'Subtitles/captions (SRT)',
            '2 revisions included',
            'Delivery in 5 business days',
        ],
        deliveryTimeDays: 5,
        revisionsIncluded: 2,
        videoLengthLimitSeconds: 600,
        maxSourceFiles: 30,
        maxSourceFileSizeMB: 1000,
        includesColorGrading: true,
        includesSoundDesign: true,
        includesMotionGraphics: true,
        includesSubtitles: true,
        isActive: true,
        isPopular: true,
        order: 2,
    },
    {
        name: 'Wedding Highlight Film',
        shortDescription: 'Cinematic wedding highlight video',
        description: 'Emotional cinematic wedding film with storytelling, color grading, licensed music, and multiple format delivery.',
        price: 1500000,
        currency: 'INR',
        features: [
            '3-5 minute highlight film',
            'Cinematic storytelling edit',
            'Professional color grading',
            'Licensed music selection',
            'Audio cleanup & vows enhancement',
            'Drone footage integration (if provided)',
            'Teaser trailer (30-60s)',
            'Full ceremony edit (optional addon)',
            'Both 16:9 & 9:16 versions',
            '2 revisions included',
            'Delivery in 10 business days',
        ],
        deliveryTimeDays: 10,
        revisionsIncluded: 2,
        videoLengthLimitSeconds: 300,
        maxSourceFiles: 100,
        maxSourceFileSizeMB: 2000,
        includesColorGrading: true,
        includesSoundDesign: true,
        includesMotionGraphics: false,
        includesSubtitles: false,
        isActive: true,
        isPopular: false,
        order: 3,
    },
];
// Category Configuration
export const CATEGORY_CONFIG = {
    reels: { label: 'Reels / TikTok', icon: '📱', color: '#ff006e', description: 'Vertical short-form content' },
    youtube: { label: 'YouTube Videos', icon: '▶️', color: '#ff0000', description: 'Horizontal long-form content' },
    wedding: { label: 'Wedding / Events', icon: '💍', color: '#8338ec', description: 'Cinematic wedding films' },
    corporate: { label: 'Corporate / Business', icon: '🏢', color: '#00a6fb', description: 'Professional business videos' },
    'music-video': { label: 'Music Videos', icon: '🎵', color: '#ff9f1c', description: 'Artistic music videos' },
    documentary: { label: 'Documentary', icon: '📽️', color: '#06d6a0', description: 'Story-driven documentary editing' },
    'social-media': { label: 'Social Media Content', icon: '📲', color: '#ffeb00', description: 'Multi-platform social content' },
    commercial: { label: 'Commercial / Ads', icon: '📺', color: '#fb5607', description: 'High-production commercials' },
    other: { label: 'Other', icon: '🎬', color: '#6c757d', description: 'Any other video editing' },
};
// Order Status Flow
export const ORDER_STATUS_FLOW = [
    'pending', 'payment_pending', 'paid', 'in_review', 'in_progress',
    'review_ready', 'revision_requested', 'revision_in_progress',
    'completed', 'delivered',
];
export const ADMIN_ACTIONABLE_STATUSES = [
    'paid', 'in_review', 'in_progress', 'review_ready',
    'revision_requested', 'revision_in_progress', 'completed',
];
export const CLIENT_VISIBLE_STATUSES = [
    'pending', 'payment_pending', 'paid', 'in_review', 'in_progress',
    'review_ready', 'revision_requested', 'revision_in_progress',
    'completed', 'delivered', 'cancelled',
];
// Formatters
export function formatFileSize(bytes) {
    if (bytes === 0)
        return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}
export function formatPrice(paise, currency = 'INR') {
    const rupees = paise / 100;
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(rupees);
}
export function formatDate(date, options) {
    const d = new Date(date);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', ...options });
}
export function generateOrderNumber() {
    const date = new Date();
    const year = date.getFullYear();
    const random = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
    return `VE-${year}-${random}`;
}
