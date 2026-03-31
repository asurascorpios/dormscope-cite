import { Bar } from '@/components/Bar';
import type { Hall } from '@/lib/data';

export function CompareBlock({ title, hall }: { title: string; hall: Hall }) {
  return (
    <section className="panel">
      <p className="section-label">{title}</p>
      <h3>{hall.name}</h3>
      <div className="stack-md small-gap">
        <Bar label="Location" value={hall.reviewBreakdown.location} />
        <Bar label="Quietness" value={hall.reviewBreakdown.quietness} />
        <Bar label="Social" value={hall.reviewBreakdown.social} />
        <Bar label="Storage" value={hall.reviewBreakdown.storage} />
        <Bar label="Cleanliness" value={hall.reviewBreakdown.cleanliness} />
      </div>
    </section>
  );
}
