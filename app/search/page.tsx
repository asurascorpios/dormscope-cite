import { getSchools } from '@/lib/db';
import { SchoolCard } from '@/components/SchoolCard';

export const dynamic = 'force-dynamic';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q?.trim().toLowerCase() ?? '';
  const schools = await getSchools();
  const filteredSchools = !query
    ? schools
    : schools.filter((school) =>
        school.name.toLowerCase().includes(query) || school.city.toLowerCase().includes(query)
      );

  return (
    <div className="container page-stack">
      <section className="section-stack narrow">
        <div>
          <p className="section-label">Search schools</p>
          <h1 className="page-title">Find a university</h1>
          <p className="section-copy">Start with a school, then move into its housing page and residence hall details.</p>
        </div>

        <form className="search-form" action="/search" method="get">
          <input
            type="text"
            name="q"
            defaultValue={params.q ?? ''}
            placeholder="Search by school or city"
            className="search-input"
          />
          <button className="button primary" type="submit">Search</button>
        </form>
      </section>

      <section className="grid-cards three">
        {filteredSchools.map((school) => (
          <SchoolCard key={school.id} school={school} />
        ))}
      </section>
    </div>
  );
}
