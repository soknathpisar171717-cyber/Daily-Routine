import { useState } from "react";
import { BookOpen } from "lucide-react";
import { ILLUSTRATION_MAP } from "../data/storyData";
import type { IllustrationKey } from "../types/story";

interface IllustratedImageProps {
  illustrationKey: IllustrationKey;
  titleFallback?: string;
  className?: string;
}

export function IllustratedImage({
  illustrationKey,
  titleFallback,
  className = "w-full h-full object-cover",
}: IllustratedImageProps) {
  const [hasError, setHasError] = useState(false);
  const asset = ILLUSTRATION_MAP[illustrationKey] ?? ILLUSTRATION_MAP.scene_6;

  if (hasError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-teal-50/40 to-slate-200 text-slate-600 p-6 text-center">
        <BookOpen className="w-8 h-8 text-teal-700 mb-2" strokeWidth={1.5} />
        <p className="text-sm font-medium text-slate-800">{titleFallback || asset.alt}</p>
      </div>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
