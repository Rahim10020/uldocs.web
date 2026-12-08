export function AdminUserDetailSkeleton() {
  return (
    <main
      aria-label="Chargement de la fiche utilisateur"
      className="mx-auto max-w-2xl animate-pulse px-4 pb-28 pt-10"
    >
      <div className="h-6 w-48 rounded bg-black-10" />
      <div className="mt-8 h-3 w-36 rounded bg-black-5" />
      <div className="mt-8 h-16 w-56 rounded bg-black-5" />
      <div className="mt-8 h-20 w-48 rounded bg-black-5" />
      <div className="mt-8 h-24 w-64 rounded bg-black-5" />
      <div className="mt-8 h-20 w-64 rounded bg-black-5" />
      <div className="mt-8 h-16 w-56 rounded bg-black-5" />
    </main>
  );
}
