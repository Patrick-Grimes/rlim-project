/** Constrained content frame for dedicated tab routes. */
export default function PageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {children}
    </div>
  );
}
