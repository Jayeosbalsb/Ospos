export function Logo({ part }: { part: 'main' | 'sub' | 'full' }) {
  if (part === 'main') {
    return <span className="text-2xl font-bold text-white">CORONADO GROCERY</span>;
  }
  if (part === 'sub') {
    return <span className="text-xl font-bold text-primary-foreground">POS</span>;
  }
  return (
    <span className="text-xl font-bold text-white">CORONADO GROCERY POS</span>
  );
}
