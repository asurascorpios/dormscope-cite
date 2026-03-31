import Link from 'next/link';
import { MapPin, ChevronRight } from 'lucide-react';
import type { School } from '@/lib/data';

export function SchoolCard({ school }: { school: School }) {
  return (
    <Link href={`/schools/${school.id}`} className="card card-link">
      <div className="media-placeholder">{school.heroLabel}</div>
      <div className="card-body">
        <div className="card-row top-align">
          <div>
            <h3>{school.name}</h3>
            <p className="muted inline-icon"><MapPin size={15} /> {school.city}</p>
          </div>
          <ChevronRight size={18} className="muted" />
        </div>
        <p className="muted small-gap">{school.halls.length} residence halls</p>
      </div>
    </Link>
  );
}
