import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { PagePath } from '../types';
import { AppLink } from './AppLink';

export interface BreadcrumbItem {
  label: string;
  path?: PagePath;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  onNavigate: (path: PagePath) => void;
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  onNavigate,
  className = '',
}) => {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex flex-wrap items-center gap-1.5 text-xs text-on-surface-variant ${className}`}
    >
      <AppLink
        to="home"
        onNavigate={onNavigate}
        className="inline-flex items-center gap-1 hover:text-primary transition-colors py-1"
      >
        <Home className="w-3.5 h-3.5 text-primary" />
        <span>Home</span>
      </AppLink>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight className="w-3.5 h-3.5 text-outline shrink-0" aria-hidden="true" />
            {item.path && !isLast ? (
              <AppLink
                to={item.path}
                onNavigate={onNavigate}
                className="hover:text-primary transition-colors py-1"
              >
                {item.label}
              </AppLink>
            ) : (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={isLast ? 'text-on-surface font-semibold' : ''}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
