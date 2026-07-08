export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--cream-deep)] bg-[var(--cream)] py-8">
      <div className="mx-auto max-w-6xl px-5 text-sm text-[var(--muted-foreground)]">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p className="font-display text-base text-[var(--forest-deep)]">Gau Amrit &mdash; From our farm, to your family.</p>
          <p>&copy; {new Date().getFullYear()} Gau Amrit Dairy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
