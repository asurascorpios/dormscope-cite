import { Star } from 'lucide-react';

export function ReviewStars({ score }: { score: number }) {
  return (
    <span className="stars" aria-label={`${score} out of 5`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={15} className={index < score ? 'star-on' : 'star-off'} />
      ))}
    </span>
  );
}
