"use client";

import * as React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
} from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export interface CAvatar10Props {
  size?: "default" | "sm" | "lg";
  className?: string;
}

/**
 * ReUI `@reui/c-avatar-10` — Overlapping 3-avatar social proof group.
 */
export function CAvatar10({ size = "sm", className }: CAvatar10Props) {
  return (
    <AvatarGroup
      className={cn(
        "*:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-white/85",
        className
      )}
    >
      <Avatar size={size}>
        <AvatarImage
          src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=32&h=32&fit=crop&auto=format&q=75"
          alt="SASH Broadband customer 1"
          width={24}
          height={24}
        />
        <AvatarFallback>CN</AvatarFallback>
      </Avatar>
      <Avatar size={size}>
        <AvatarImage
          src="https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=32&h=32&fit=crop&auto=format&q=75"
          alt="SASH Broadband customer 2"
          width={24}
          height={24}
        />
        <AvatarFallback>ML</AvatarFallback>
      </Avatar>
      <Avatar size={size}>
        <AvatarImage
          src="https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=32&h=32&fit=crop&auto=format&q=75"
          alt="SASH Broadband customer 3"
          width={24}
          height={24}
        />
        <AvatarFallback>ER</AvatarFallback>
      </Avatar>
    </AvatarGroup>
  );
}
