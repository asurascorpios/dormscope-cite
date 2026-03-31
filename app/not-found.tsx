import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container page-stack narrow">
      <section className="panel centered-panel">
        <h1>Page not found</h1>
        <p className="section-copy">That school or residence hall does not exist right now.</p>
        <Link href="/" className="button primary">Go home</Link>
      </section>
    </div>
  );
}
