const SkeletonBlock = ({ className = '' }) => (
  <div className={`skeleton ${className}`} />
);

const LoadingSkeleton = () => {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Profile */}
      <div className="card p-6 flex gap-5">
        <SkeletonBlock className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <SkeletonBlock className="h-6 w-40" />
          <SkeletonBlock className="h-4 w-56" />
          <div className="flex gap-3">
            <SkeletonBlock className="h-4 w-20" />
            <SkeletonBlock className="h-4 w-20" />
          </div>
        </div>
        <SkeletonBlock className="w-24 h-16 rounded-xl hidden sm:block" />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="card p-5 space-y-3">
            <SkeletonBlock className="w-9 h-9 rounded-lg" />
            <SkeletonBlock className="h-7 w-16" />
            <SkeletonBlock className="h-3 w-24" />
          </div>
        ))}
      </div>

      {/* Difficulty */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="card p-4 flex items-center justify-center">
          <SkeletonBlock className="w-28 h-28 rounded-full" />
        </div>
        {[...Array(3)].map((_, i) => (
          <div key={i} className="card p-4 space-y-2">
            <div className="flex justify-between">
              <SkeletonBlock className="h-3 w-12" />
              <SkeletonBlock className="h-5 w-8" />
            </div>
            <SkeletonBlock className="h-2 w-full rounded-full" />
            <div className="flex justify-between">
              <SkeletonBlock className="h-3 w-10" />
              <SkeletonBlock className="h-3 w-10" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="card p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="w-8 h-8 rounded-lg" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-4 w-32" />
              <SkeletonBlock className="h-3 w-24" />
            </div>
          </div>
          <SkeletonBlock className="h-48 w-full rounded-lg" />
        </div>
        <div className="card p-5 space-y-3">
          <div className="flex items-center gap-2.5">
            <SkeletonBlock className="w-8 h-8 rounded-lg" />
            <div className="space-y-1.5">
              <SkeletonBlock className="h-4 w-32" />
              <SkeletonBlock className="h-3 w-24" />
            </div>
          </div>
          <SkeletonBlock className="h-24 w-full rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;
