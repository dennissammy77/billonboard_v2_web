import React from 'react';
import { cn } from '@/lib/utils';

interface FormStatusProps {
  message?: string;
  status?: 'success' | 'error' | 'warning';
}

export function FormStatus({ message, status }: FormStatusProps) {
  if (!message) return null;

  const statusStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
  };

  const iconColor = {
    success: 'text-green-600',
    error: 'text-red-600',
    warning: 'text-yellow-600',
  };

  return (
    <div
      className={cn(
        'flex items-center gap-2 p-3 rounded-md border text-sm mt-2',
        statusStyles[status || 'warning']
      )}
    >
      <span className={cn('text-lg', iconColor[status || 'warning'])}>
        {status === 'success' ? '✓' : '⚠'}
      </span>
      <span>{message}</span>
    </div>
  );
}
