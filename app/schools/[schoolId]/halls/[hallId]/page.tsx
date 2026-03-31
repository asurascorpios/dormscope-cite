import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Bar } from '@/components/Bar';
import { CompareBlock } from '@/components/CompareBlock';
import { ReviewStars } from '@/components/ReviewStars';
import { getHallById, getSchoolById } from '@/lib/db';

export default async function HallPage({
  params,
  searchParams,
}: {
  params: Promise<{ schoolId: string; hallId: string }>;
  searchParams: Promise<{ compare?: string; saved?: string }>;
}) {
  const { schoolId, hallId } = await params;
  const { compare, saved } = await searchParams;
  const school = await getSchoolById(schoolId);
  const hall = await getHallById(schoolId, hallId);

  if (!school || !hall) notFound();

  const compareHall = school.halls.find((item) => item.id === compare) ?? school.halls.find((item) => item.id !== hall.id) ?? hall;
  const floor = hall.floorPlans[0];

  return (
    <div className="container page-stack">
      <div className="action-row wrap-start">
        <Link href={`/schools/${school.id}`} className="button secondary inline-button"><ArrowLeft size={16} /> Back to {school.name}</Link>
      </div>

      {saved === 'review' && (
        <section className="notice-card success-card">
          <strong>Review saved.</strong>
          <p>Refresh once more if you do not see it yet. Supabase usually updates fast.</p>
        </section>
      )}

      <section className="hero-panel">
        <div className="media-placeholder hero-media">{hall.imageLabel}</div>
        <div className="hero-body split-header">
          <div>
            <p className="section-label">Residence hall page</p>
            <h1 className="page-title">{hall.name}</h1>
            <div className="chip-row small-gap">
              <span className="pill solid">{hall.category}</span>
              <span className="pill">{hall.priceBand}</span>
              {hall.roomTypes.map((type) => (
                <span key={type} className="pill">{type}</span>
              ))}
            </div>
          </div>
          <div className="score-block">
            <div>
              <span className="muted">Rating</span>
              <strong>{hall.rating.toFixed(1)}</strong>
            </div>
            <div>
              <span className="muted">Reviews</span>
              <strong>{hall.reviewCount}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="grid-split">
        <section className="panel">
          <div className="section-header"><h2>Infrastructure</h2></div>
          <div className="chip-row">
            {hall.infrastructure.map((item) => (
              <span key={item.label} className="pill">{item.label}</span>
            ))}
          </div>
        </section>

        <section className="panel">
          <div className="section-header"><h2>Distance from key places</h2></div>
          <div className="stack-md">
            {Object.entries(hall.distance).map(([label, value]) => (
              <Bar key={label} label={label} value={100 - Math.min(value * 4, 95)} suffix="%" />
            ))}
          </div>
        </section>
      </section>

      <section className="grid-split">
        <section className="panel">
          <div className="section-header"><h2>2D plans</h2></div>
          <div className="stack-md">
            {floor?.plans2D.map((plan) => <div key={plan} className="subpanel">{plan}</div>)}
          </div>
        </section>
        <section className="panel">
          <div className="section-header"><h2>3D views</h2></div>
          <div className="stack-md">
            {floor?.plans3D.map((plan) => <div key={plan} className="subpanel">{plan}</div>)}
          </div>
        </section>
      </section>

      <section className="panel">
        <div className="section-header"><h2>What fits here</h2></div>
        <div className="stack-md">
          {hall.fits.map((item) => (
            <Bar key={item.item} label={item.item} value={item.score} suffix="%" />
          ))}
        </div>
      </section>

      <section className="section-stack">
        <div className="section-header"><h2>Compare halls</h2></div>
        <div className="filter-row wrap-start">
          {school.halls.filter((item) => item.id !== hall.id).map((item) => (
            <Link key={item.id} href={`/schools/${school.id}/halls/${hall.id}?compare=${item.id}`} className={`pill-button ${compareHall.id === item.id ? 'active' : ''}`}>
              {item.name}
            </Link>
          ))}
        </div>
        <div className="grid-split">
          <CompareBlock title="Current hall" hall={hall} />
          <CompareBlock title="Comparison hall" hall={compareHall} />
        </div>
      </section>

      <section className="grid-split review-grid">
        <section className="panel">
          <div className="section-header"><h2>Review breakdown</h2></div>
          <div className="stack-md">
            <Bar label="Location" value={hall.reviewBreakdown.location} />
            <Bar label="Quietness" value={hall.reviewBreakdown.quietness} />
            <Bar label="Social" value={hall.reviewBreakdown.social} />
            <Bar label="Storage" value={hall.reviewBreakdown.storage} />
            <Bar label="Cleanliness" value={hall.reviewBreakdown.cleanliness} />
          </div>
        </section>

        <section className="panel">
          <div className="section-header"><h2>Add a review</h2></div>
          <form action="/api/reviews" method="post" className="form-stack">
            <input type="hidden" name="schoolId" value={school.id} />
            <input type="hidden" name="hallId" value={hall.id} />
            <label>
              <span>Review title</span>
              <input name="title" required placeholder="Quiet and modern" />
            </label>
            <label>
              <span>Meta line</span>
              <input name="meta" required placeholder="Double room · 2025–26" />
            </label>
            <label>
              <span>Score (1 to 5)</span>
              <input name="score" type="number" min="1" max="5" required />
            </label>
            <label>
              <span>Your review</span>
              <textarea name="text" rows={5} required placeholder="What was good? What was bad?" />
            </label>
            <button className="button primary" type="submit">Submit review</button>
          </form>
        </section>
      </section>

      <section className="section-stack">
        <div className="section-header"><h2>Student reviews</h2></div>
        <div className="grid-cards two">
          {hall.reviews.map((review, index) => (
            <article key={review.id ?? `${review.title}-${index}`} className="panel">
              <div className="card-row top-align">
                <div>
                  <h3>{review.title}</h3>
                  <p className="muted">{review.meta}</p>
                </div>
                <ReviewStars score={review.score} />
              </div>
              <p className="section-copy small-gap">{review.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
