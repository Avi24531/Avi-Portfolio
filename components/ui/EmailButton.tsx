import React from 'react';
import { cn } from '@/lib/utils';

interface EmailButtonProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  className?: string;
  children?: React.ReactNode;
}

export function EmailButton({ className, children = 'Email Me', ...props }: EmailButtonProps) {
  return (
    <a
      href="https://mail.google.com/mail/?view=cm&fs=1&to=avi.wrkflow2@gmail.com"
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center bg-gray-900 hover:bg-black text-white text-sm font-medium rounded-full transition-colors",
        className
      )}
      {...props}
    >
      {children}
    </a>
  );
}
