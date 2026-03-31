export function Bar({ label, value, suffix = '' }: { label: string; value: number; suffix?: string }) {
  return (
    <div className="bar-block">
      <div className="card-row">
        <span className="muted">{label}</span>
        <strong>{value}{suffix}</strong>
      </div>
      <div className="bar-track">
        <span className="bar-fill" style={{ width: `${suffix === '%' ? value : (value / 5) * 100}%` }} />
      </div>
    </div>
  );
}
