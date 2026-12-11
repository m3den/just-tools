import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Label } from './label';

export function ToolPanel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('space-y-5 rounded-xl border border-border bg-card p-4 sm:p-5', className)}>
      {children}
    </div>
  );
}

interface ToolFieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}

export function ToolField({ label, htmlFor, hint, children, className }: ToolFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <div className="flex items-baseline justify-between gap-2">
        <Label htmlFor={htmlFor}>{label}</Label>
        {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function ToolActions({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex flex-wrap items-center gap-2', className)}>{children}</div>;
}

export function ToolError({ children }: { children: ReactNode }) {
  return (
    <p
      role="alert"
      className="rounded-md border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger"
    >
      {children}
    </p>
  );
}
