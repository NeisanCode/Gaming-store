import React from 'react';

const classNames = (...classes) => classes.filter(Boolean).join(' ');

export function Button({ variant = 'default', size = 'default', className, ...props }) {
  return (
    <button
      {...props}
      className={classNames(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background disabled:pointer-events-none disabled:opacity-50',
        {
          default: 'bg-primary text-primary-foreground hover:bg-primary/90',
          outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
          secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
          ghost: 'hover:bg-accent hover:text-accent-foreground',
        }[variant],
        {
          default: 'h-10 px-4 py-2',
          sm: 'h-9 px-3',
          lg: 'h-11 px-8',
        }[size],
        className,
      )}
    />
  );
}

export function Card({ className, ...props }) {
  return (
    <div
      {...props}
      className={classNames('rounded-lg border bg-card text-card-foreground shadow-sm', className)}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div {...props} className={classNames('flex flex-col space-y-1.5 p-6', className)} />;
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      {...props}
      className={classNames('text-lg font-semibold leading-none tracking-tight', className)}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return <p {...props} className={classNames('text-sm text-muted-foreground', className)} />;
}

export function CardContent({ className, ...props }) {
  return <div {...props} className={classNames('p-6 pt-0', className)} />;
}

export function CardFooter({ className, ...props }) {
  return <div {...props} className={classNames('flex items-center p-6 pt-0', className)} />;
}

export function Badge({ variant = 'default', className, ...props }) {
  return (
    <span
      {...props}
      className={classNames(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors',
        {
          default: 'border-transparent bg-primary text-primary-foreground',
          secondary: 'border-transparent bg-secondary text-secondary-foreground',
          outline: 'text-foreground',
        }[variant],
        className,
      )}
    />
  );
}

export function Input({ className, ...props }) {
  return (
    <input
      {...props}
      className={classNames(
        'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
        className,
      )}
    />
  );
}

export function Select({ className, ...props }) {
  return (
    <select
      {...props}
      className={classNames(
        'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ring-offset-background',
        className,
      )}
    />
  );
}

export function Label({ className, ...props }) {
  return (
    <label {...props} className={classNames('text-sm font-medium leading-none', className)} />
  );
}

export function Separator({ className }) {
  return <div role="separator" className={classNames('h-px w-full bg-border', className)} />;
}

export function Alert({ className, ...props }) {
  return (
    <div
      role="alert"
      {...props}
      className={classNames('relative w-full rounded-lg border p-4 text-sm', className)}
    />
  );
}
