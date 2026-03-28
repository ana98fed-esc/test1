export function TableHeaderCell({ children, className = '', align = 'left', compact = false, rounded = '' }) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';
  const height = compact ? 'h-11' : 'h-20';

  return (
    <div
      className={[
        'flex shrink-0 border-border bg-surface',
        height,
        'border-b border-l',
        rounded,
        alignment,
        compact ? 'px-4 py-[0.8125rem]' : 'px-4 pt-[1.3125rem] pb-[1.0625rem]',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}
