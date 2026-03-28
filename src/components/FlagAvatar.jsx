export function FlagAvatar({ src, alt }) {
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-flag bg-surface">
      <img className="h-full w-full object-cover" src={src} alt={alt} loading="lazy" />
    </span>
  );
}
