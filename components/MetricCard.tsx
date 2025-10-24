type MetricCardProps = {
  label: string;
  value: string;
  descriptor: string;
};

export function MetricCard({ label, value, descriptor }: MetricCardProps) {
  return (
    <div className="metric-card">
      <span className="metric-card__label">{label}</span>
      <span className="metric-card__value">{value}</span>
      <span className="metric-card__descriptor">{descriptor}</span>
    </div>
  );
}
