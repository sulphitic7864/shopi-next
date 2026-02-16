// src/components/ui/card.tsx
import * as React from 'react';
import { cn } from '@/utils/utils';

// --- Card Component ---
const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn(
      'rounded bg-card text-card-foreground shadow', // Basic card styling
      className
    )}
    {...props}
  />
));
Card.displayName = 'Card';

// --- CardHeader Component ---
const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn('flex flex-col space-y-1.5 p-6', className)} // Padding and spacing for header
    {...props}
  />
));
CardHeader.displayName = 'CardHeader';

// --- CardTitle Component ---
const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <h3
    ref={ref}
    className={cn(
      'font-semibold leading-none tracking-tight', // Standard heading styling
      className
    )}
    {...props}
  />
));
CardTitle.displayName = 'CardTitle';

// --- CardContent Component ---
const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('p-6 pt-0', className)} {...props} /> // Padding, pt-0 for spacing after header
));
CardContent.displayName = 'CardContent';
// --- CardDescription Component ---
const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn('text-sm text-muted-foreground', className)} // Muted text for description
    {...props}
  />
));
CardDescription.displayName = 'CardDescription';

// Export all components
export { Card, CardHeader, CardTitle, CardContent, CardDescription };