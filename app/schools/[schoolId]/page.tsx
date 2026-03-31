import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin } from 'lucide-react';
import { HallCard } from '@/components/HallCard';
import { getSchoolById } from '@/lib/db';

export default async function SchoolPage({
  params,
  searchParams,
}: {
  params: Promise<{ schoolId: string }>;
  searchParams: Promise<{ filter?: string }>;
}) {
  const { schoolId } = await params;
  const { filter } = await searchParams;
  const school = await getSchoolById(schoolId);

  if (!school) notFound();

  const activeFilter = filter === 'On-campus' || filter === 'Near campus' ? filter : 'All';
  const halls = activeFilter === 'All' ? school.halls : school.halls.filter((hall) => hall.category === activeFilter);

  return (
    <div className="container page-stack">
      <div className="action-row">
        <Link href="/search" className="button secondary inline-button"><ArrowLeft size={16} /> Back to search</Link>
      </div>

      <section className="hero-panel">
        <div className="media-placeholder hero-media">{school.heroLabel}</div>
        <div className="hero-body">
          <p className="section-label">School page</p>
          <h1 className="page-title">{school.name}</h1>
          <p className="muted inline-icon"><MapPin size={15} /> {school.city}</p>
        </div>
      </section>

      <section className="section-stack">
        <div className="filter-row wrap-start">
          {['All', 'On-campus', 'Near campus'].map((value) => (
            <Link
              key={value}
              href={`/schools/${school.id}${value === 'All' ? '' : `?filter=${encodeURIComponent(value)}`}`}
              className={`pill-button ${activeFilter === value ? 'active' : ''}`}
            >
              {value}
            </Link>
          ))}
        </div>

        <div className="grid-cards three">
          {halls.map((hall) => (
            <HallCard key={hall.id} schoolId={school.id} hall={hall} />
          ))}
        </div>
      </section>
    </div>
  );
}
