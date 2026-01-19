import { cn } from '@/lib/utils';

interface LoadingSkeletonProps {
  variant?: 'card' | 'text' | 'avatar' | 'thumbnail' | 'list';
  count?: number;
  className?: string;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  variant = 'card',
  count = 1,
  className,
}) => {
  const items = Array.from({ length: count }, (_, i) => i);

  if (variant === 'text') {
    return (
      <div className={cn('space-y-2', className)}>
        {items.map((i) => (
          <div key={i} className="skeleton h-4 w-full" />
        ))}
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        {items.map((i) => (
          <div key={i} className="skeleton h-10 w-10 rounded-full" />
        ))}
      </div>
    );
  }

  if (variant === 'thumbnail') {
    return (
      <div className={cn('grid gap-4', className)}>
        {items.map((i) => (
          <div key={i} className="skeleton aspect-video w-full rounded-lg" />
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className={cn('space-y-3', className)}>
        {items.map((i) => (
          <div key={i} className="flex items-center gap-4">
            <div className="skeleton h-12 w-12 rounded" />
            <div className="flex-1 space-y-2">
              <div className="skeleton h-4 w-3/4" />
              <div className="skeleton h-3 w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Default: card
  return (
    <div className={cn('grid gap-6 sm:grid-cols-2 lg:grid-cols-3', className)}>
      {items.map((i) => (
        <div key={i} className="rounded-lg border bg-card p-4 space-y-4">
          <div className="skeleton aspect-video w-full rounded" />
          <div className="space-y-2">
            <div className="skeleton h-5 w-3/4" />
            <div className="skeleton h-4 w-full" />
            <div className="skeleton h-4 w-2/3" />
          </div>
          <div className="flex justify-between items-center pt-2">
            <div className="skeleton h-6 w-16" />
            <div className="skeleton h-9 w-24 rounded-md" />
          </div>
        </div>
      ))}
    </div>
  );
};
