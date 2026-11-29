import type { Metric } from '../data/types';
import { useSnapshot } from '../hooks/useSnapshot';
import { formatMetric } from '../sim/format';
import './Metrics.css';

export function Metrics({ metrics }: { metrics: Metric[] }) {
  const snapshot = useSnapshot();

  return (
    <dl className="metrics">
      {metrics.map((metric) => (
        <div key={metric.key}>
          <dt>{metric.label}</dt>
          <dd>{formatMetric(metric, snapshot)}</dd>
        </div>
      ))}
    </dl>
  );
}
