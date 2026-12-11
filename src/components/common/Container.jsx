import { cn } from '../../utils/cn';

/**
 * Responsive max-width layout container with consistent horizontal padding.
 */
export function Container({ children, className, as = 'div' }) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        'mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8',
        className
      )}
    >
      {children}
    </Tag>
  );
}
