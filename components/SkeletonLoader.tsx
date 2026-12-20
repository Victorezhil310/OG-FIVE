import React from 'react';

export function MediaCardSkeleton() {
  return (
    <div className="rounded-xl overflow-hidden bg-gray-900 border border-gray-800/50 animate-pulse">
      <div className="aspect-[2/3] w-full bg-gray-800" />
      <div className="p-3 space-y-2">
        <div className="h-4 bg-gray-800 rounded w-3/4" />
        <div className="h-3 bg-gray-800/60 rounded w-1/2" />
      </div>
    </div>
  );
}

export function GridSkeleton({ count = 10 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <MediaCardSkeleton key={i} />
      ))}
    </div>
  );
}
