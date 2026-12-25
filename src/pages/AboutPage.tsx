export function AboutPage() {
  return (
    <main className="container">
      <section className="page-header">
        <h1>About &amp; Technical Specifications</h1>
        <p>5COSC026W coursework architecture overview and engineering notes.</p>
      </section>

      <section className="card">
        <h2>Architecture &amp; Stack</h2>
        <ul className="spec-list">
          <li>
            <strong>Frontend:</strong> React, TypeScript, and Vite with{' '}
            <code>HashRouter</code> for static GitHub Pages routing.
          </li>
          <li>
            <strong>State Management:</strong> Zustand stores (<code>useBookStore</code>{' '}
            and <code>useAuthStore</code>) with a dedicated <code>bookService</code>{' '}
            fetch/mutation layer.
          </li>
          <li>
            <strong>Data Source:</strong> Static JSON catalog (<code>public/data/books.json</code>)
            loaded asynchronously with loading, error, and empty states.
          </li>
          <li>
            <strong>Security &amp; Auth Note:</strong> Client-side demo tokens in{' '}
            <code>sessionStorage</code> are for coursework simulation only; production
            systems require HttpOnly cookies, server-side RBAC, and TLS.
          </li>
        </ul>
      </section>
    </main>
  );
}