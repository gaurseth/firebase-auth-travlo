import type { ReactNode } from 'react';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <header className="app-nav">
        <div className="app-nav-inner">
          <a className="brand" href="https://travlo.us">
            <span className="brand-mark">✈</span>
            <span className="brand-name">Travlo</span>
          </a>
        </div>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        © {new Date().getFullYear()} Travlo. Made for travelers.
      </footer>
    </div>
  );
}
