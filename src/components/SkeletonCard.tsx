export default function SkeletonCard() {
  return (
    <div className="bg-dark-card border border-dark-border rounded-card overflow-hidden animate-pulse">
      <div className="aspect-video bg-dark-subtle" />
      <div className="p-4 space-y-3">
        <div className="h-2 w-16 bg-dark-subtle rounded" />
        <div className="h-4 w-full bg-dark-subtle rounded" />
        <div className="h-3 w-24 bg-dark-subtle rounded" />
        <div className="flex justify-between items-center mt-4">
          <div className="h-3 w-16 bg-dark-subtle rounded" />
          <div className="h-7 w-16 bg-dark-subtle rounded-full" />
        </div>
      </div>
    </div>
  );
}
