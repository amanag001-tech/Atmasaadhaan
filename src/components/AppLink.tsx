import React from 'react';
import { PagePath } from '../types';

export function buildHrefForRoute(
  path: PagePath,
  preselectId?: string
): string {
  const normalizedPath: PagePath = path === 'blogs' ? 'blog' : path;
  if (normalizedPath === 'home') {
    return '/';
  }
  if (normalizedPath === 'course-registration' && preselectId) {
    const [courseSlug, tierSlug] = preselectId.split(':');
    return tierSlug
      ? `/course-registration/${encodeURIComponent(
          courseSlug
        )}/${encodeURIComponent(tierSlug)}`
      : `/course-registration/${encodeURIComponent(courseSlug)}`;
  }
  if (normalizedPath === 'blog' && preselectId) {
    return `/blog/${encodeURIComponent(preselectId)}`;
  }
  if (preselectId) {
    return `/${normalizedPath}?item=${encodeURIComponent(preselectId)}`;
  }
  return `/${normalizedPath}`;
}

interface AppLinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: PagePath;
  preselectId?: string;
  onNavigate?: (path: PagePath, preselectId?: string) => void;
}

export const AppLink: React.FC<AppLinkProps> = ({
  to,
  preselectId,
  onNavigate,
  onClick,
  children,
  ...rest
}) => {
  const href = buildHrefForRoute(to, preselectId);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (e.currentTarget.target && e.currentTarget.target !== '_self') return;
    if (e.currentTarget.hasAttribute('download')) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(to, preselectId);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};
