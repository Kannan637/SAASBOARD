"use client";

import * as React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

export interface CAvatar1Props {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "default" | "sm" | "lg";
  className?: string;
  fallbackClassName?: string;
  fallbackStyle?: React.CSSProperties;
}

/**
 * ReUI `@reui/c-avatar-1` — Single user avatar with image + initials fallback.
 */
export function CAvatar1({
  src = "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=96&h=96&dpr=2&q=80",
  alt = "Customer avatar",
  fallback = "SB",
  size = "default",
  className,
  fallbackClassName,
  fallbackStyle,
}: CAvatar1Props) {
  return (
    <Avatar size={size} className={className}>
      {src ? <AvatarImage src={src} alt={alt} /> : null}
      <AvatarFallback className={fallbackClassName} style={fallbackStyle}>
        {fallback}
      </AvatarFallback>
    </Avatar>
  );
}
