export function ValueCell({ value, className = '', rounded = '' }) {
  return (
    <div className={['flex h-[4.75rem] shrink-0 items-center border-b border-l border-border bg-surface px-4', rounded, className].join(' ')}>
      <span className="text-body-l text-text-primary">{value}</span>
    </div>
  );
}
