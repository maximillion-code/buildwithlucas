import * as React from 'react';
import { cn } from '@/lib/utils';

const Progress = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { value?: number }
>(({ className, value = 0, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'relative w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden',
      className
    )}
    {...props}
  >
    <div
      className="h-full w-full bg-gold transition-all duration-300 ease-out rounded-full shine"
      style={{ transform: `scaleX(${value / 100})`, transformOrigin: 'left' }}
    />
  </div>
));
Progress.displayName = 'Progress';

export { Progress };