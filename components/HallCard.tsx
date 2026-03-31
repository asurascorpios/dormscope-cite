import Link from 'next/link';
import type { Hall } from '@/lib/data';

export function HallCard({ schoolId, hall }: { schoolId: string; hall: Hall }) {
  return (
    <Link href={`/schools/${schoolId}/halls/${hall.id}`} className="card card-link">
      <div className="media-placeholder">{hall.imageLabel}</div>
      <div className="card-body">
        <div className="card-row top-align">
          <div>
            <h3>{hall.name}</h3>
            <p className="muted">{hall.category}</p>
          </div>
          <span className="pill solid">{hall.rating.toFixed(1)}</span>
        </div>
        <p className="section-copy small-gap">{hall.summary}</p>
        <div className="chip-row">
          {hall.roomTypes.map((roomType) => (
            <span key={roomType} className="pill">{roomType}</span>
          ))}
        </div>
      </div>
    </Link>
  );
}
