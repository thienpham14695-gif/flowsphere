"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getInitials, getAvatarColor } from "@/utils";

interface UserAvatarProps {
  name: string;
  avatar: string;
  size?: "sm" | "lg";
}

export function UserAvatar({
  name,
  avatar,
  size = "lg",
}: UserAvatarProps) {
  const initials = getInitials(name);
  const bgColor = getAvatarColor(name);
  const sizeClass = size === "sm" ? "h-8 w-8" : "h-8 w-8";

  return (
    <Avatar className={`${sizeClass} rounded-lg`}>
      <AvatarImage src={avatar} alt={name} />
      <AvatarFallback className={`rounded-lg ${bgColor} text-white font-semibold`}>
        {initials}
      </AvatarFallback>
    </Avatar>
  );
}
