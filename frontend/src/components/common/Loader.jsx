import { AiOutlineLoading3Quarters } from 'react-icons/ai';

/**
 * Full-page loading overlay
 */
export const PageLoader = () => (
  <div className="fixed inset-0 bg-background flex items-center justify-center z-50">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
      <p className="text-textSecondary text-sm font-medium">Loading...</p>
    </div>
  </div>
);

/**
 * Inline spinner
 */
export const Spinner = ({ size = 24, className = '' }) => (
  <AiOutlineLoading3Quarters size={size} className={`animate-spin text-primary ${className}`} />
);

/**
 * Skeleton card placeholder
 */
export const SkeletonCard = () => (
  <div className="card p-4 animate-pulse">
    <div className="skeleton h-48 w-full mb-4" />
    <div className="skeleton h-4 w-3/4 mb-2" />
    <div className="skeleton h-4 w-1/2 mb-4" />
    <div className="skeleton h-8 w-1/3" />
  </div>
);

/**
 * Section-level skeleton (grid of cards)
 */
export const SkeletonGrid = ({ count = 4 }) => (
  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {Array.from({ length: count }).map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default PageLoader;
