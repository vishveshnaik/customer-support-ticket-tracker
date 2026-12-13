export function StatusBadge({ value }) { return <span className={`badge status status-${value.toLowerCase().replaceAll(' ', '-')}`}>{value}</span>; }
export function PriorityBadge({ value }) { return <span className={`priority priority-${value.toLowerCase()}`}><i/> {value}</span>; }
