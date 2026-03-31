import Link from 'next/link';
import { LayoutGrid, Search, School, Building2, Database, Shield } from 'lucide-react';
import { SchoolCard } from '@/components/SchoolCard';
import { getFeaturedSchools, isDatabaseReady } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const featuredSchools = await getFeaturedSchools();
  const reviewTotal = featuredSchools.reduce((sum, school) => sum + school.halls.reduce((hallSum, hall) => hallSum + hall.reviewCount, 0), 0);
  const databaseReady = isDatabaseReady();

  return (
    <div className="container page-stack">
      <section className="hero-grid">
        <div>
          <span className="eyebrow"><LayoutGrid size={15} /> Real app starter</span>
          <h1>Build a real dorm website, not just a mockup.</h1>
          <p className="hero-copy">
            This version is set up for a real database, a real admin page, and real review submissions. Start with the demo data, then connect Supabase and make it live for real.
          </p>
          <div className="action-row wrap-start">
            <Link href="/search" className="button primary">Search schools</Link>
            <Link href="/admin" className="button secondary">Open admin</Link>
          </div>
        </div>

        <section className="panel">
          <div className="section-header">
            <h2>What this version adds</h2>
            <span className={`pill solid ${databaseReady ? '' : 'pill-warn'}`}>{databaseReady ? 'Database connected' : 'Demo mode'}</span>
          </div>
          <div className="stack-md">
            <div className="feature-row"><Search size={18} /> Search schools and halls</div>
            <div className="feature-row"><School size={18} /> Separate school pages and hall pages</div>
            <div className="feature-row"><Database size={18} /> Supabase-ready database layer</div>
            <div className="feature-row"><Shield size={18} /> Admin forms to add schools and halls</div>
            <div className="feature-row"><Building2 size={18} /> Students can submit reviews on hall pages</div>
          </div>
        </section>
      </section>

      {!databaseReady && (
        <section className="notice-card">
          <strong>You are still in demo mode.</strong>
          <p>The site works now, but it is reading the built-in sample data. To make forms actually save data, connect Supabase and add the environment variables in Vercel.</p>
        </section>
      )}

      <section className="stats-grid">
        <div className="stat-card"><span>Featured schools</span><strong>{featuredSchools.length}</strong></div>
        <div className="stat-card"><span>Dorms shown</span><strong>{featuredSchools.reduce((n, s) => n + s.halls.length, 0)}</strong></div>
        <div className="stat-card"><span>Reviews shown</span><strong>{reviewTotal}+</strong></div>
      </section>

      <section className="section-stack">
        <div className="section-header">
          <h2>Featured schools</h2>
          <Link href="/search" className="text-link">See all</Link>
        </div>
        <div className="grid-cards three">
          {featuredSchools.map((school) => (
            <SchoolCard key={school.id} school={school} />
          ))}
        </div>
      </section>
    </div>
  );
}
