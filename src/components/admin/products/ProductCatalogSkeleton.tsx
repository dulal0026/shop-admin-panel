export default function ProductCatalogSkeleton() {
  return (
    <div role="status">
      <span className="sr-only">Loading product catalog…</span>
      <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
        <div className="space-y-2">
          <div className="h-8 w-36 rounded-md bg-muted" />
          <div className="h-4 w-64 max-w-full rounded-md bg-muted" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="space-y-3 rounded-card border border-border bg-card p-4 shadow-card">
              <div className="h-4 w-28 rounded-md bg-muted" />
              <div className="h-7 w-16 rounded-md bg-muted" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-3 rounded-card border border-border bg-card p-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="h-control rounded-md bg-muted" />
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="h-5 w-40 rounded-md bg-muted" />
          <div className="h-control w-60 max-w-full rounded-md bg-muted" />
        </div>
        <div className="space-y-3 rounded-card border border-border bg-card p-4">
          <div className="h-10 rounded-md bg-muted" />
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="h-12 rounded-md bg-muted" />
          ))}
        </div>
      </div>
    </div>
  );
}
