'use client';

import { useState } from 'react';
import { useDashboardTheme } from '@/context/DashboardThemeContext';

function getInitials(name) {
  if (!name || !name.trim()) return 'U';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
}

const SIZE_MAP = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-9 h-9 text-sm',
  lg: 'w-16 h-16 text-xl',
};

export default function UserAvatar({ user, size = 'md', className = '' }) {
  const { isLight } = useDashboardTheme();
  const [imgFailed, setImgFailed] = useState(false);

  const initials = getInitials(user?.name);
  const hasCustomPhoto =
    Boolean(user?.avatar) &&
    !user.avatar.includes('ui-avatars.com') &&
    !imgFailed;

  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;

  if (hasCustomPhoto) {
    return (
      <img
        src={user.avatar}
        alt={user?.name || 'User avatar'}
        onError={() => setImgFailed(true)}
        className={`${sizeClass} rounded-full object-cover shrink-0 border ${
          isLight ? 'border-neutral-200' : 'border-white/15'
        } ${className}`}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-white bg-orange-500 shrink-0 select-none ${className}`}
    >
      {initials}
    </div>
  );
}
