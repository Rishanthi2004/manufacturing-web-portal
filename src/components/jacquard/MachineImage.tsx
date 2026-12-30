"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Cog } from "lucide-react";

interface MachineImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  priority?: boolean;
  fit?: "contain" | "cover";
  className?: string;
}

export const MachineImage: React.FC<MachineImageProps> = ({
  src,
  alt,
  fallbackTitle,
  priority = false,
  fit = "contain",
  className = "",
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-neutral-900 border border-neutral-800 rounded-xl p-6 text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-full bg-amber-400/10 border border-amber-400/30 flex items-center justify-center mb-3">
          <Cog
            className="w-7 h-7 text-amber-400 animate-spin"
            style={{ animationDuration: "10s" }}
          />
        </div>
        <p className="font-display text-sm font-semibold text-white">
          {fallbackTitle}
        </p>
        <p className="text-xs text-neutral-400 mt-1">
          Electronic Jacquard Drive Assembly
        </p>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 50vw"
      onError={() => setHasError(true)}
      className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`}
    />
  );
};
