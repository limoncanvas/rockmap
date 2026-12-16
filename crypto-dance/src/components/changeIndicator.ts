// Formats a % price change with its direction arrow for the treemap tiles.
// The arrow must agree with the sign of the change.
export function formatChange(change: number): string {
  if (change > 0) return `▲ +${change}%`;
  if (change < 0) return `▼ ${change}%`;
  return `— ${change}%`;
}
