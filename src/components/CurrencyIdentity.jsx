import { FlagAvatar } from './FlagAvatar';

export function CurrencyIdentity({ code, name, flag }) {
  return (
    <div className="flex items-center gap-3">
      <FlagAvatar src={flag} alt={name} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="text-subtitle-l text-text-primary">{code}</span>
        <span className="text-body-m text-text-secondary">{name}</span>
      </div>
    </div>
  );
}
