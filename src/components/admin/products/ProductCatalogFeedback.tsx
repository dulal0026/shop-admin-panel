import Alert from "@/components/ui/Alert";

export function ProductCatalogLoading() {
  return (
    <div role="status" className="space-y-4 rounded-card border border-border bg-card p-5 shadow-card">
      <p className="text-sm text-muted-foreground">Loading product catalog…</p>
      <div aria-hidden="true" className="h-12 rounded-button bg-muted motion-safe:animate-pulse" />
    </div>
  );
}

export function ProductStorageWarning({ error }: { error: string | null }) {
  if (!error) return null;
  return <Alert variant="warning" title="Catalog storage warning" description={error} />;
}
