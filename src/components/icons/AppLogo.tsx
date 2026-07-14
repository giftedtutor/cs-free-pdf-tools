import { FilePenLine } from 'lucide-react';
import { site } from '@/lib/site';

type Props = {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'header';
  showTagline?: boolean;
  className?: string;
};

const sizeMap = {
  sm: { icon: 20, title: 'text-sm', tagline: 'text-[10px]' },
  md: { icon: 22, title: 'text-base sm:text-lg', tagline: 'text-xs' },
  lg: { icon: 28, title: 'text-2xl', tagline: 'text-sm' },
};

export function AppLogo({
  size = 'md',
  variant = 'default',
  showTagline = false,
  className = '',
}: Props) {
  const s = sizeMap[size];
  const titleColor = variant === 'header' ? 'text-slate-900' : 'text-[var(--text)]';
  const taglineColor = variant === 'header' ? 'text-slate-500' : 'text-[var(--text-secondary)]';

  return (
    <div className={['flex items-center gap-2.5', className].join(' ')}>
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-teal-500 text-white shadow-sm sm:h-10 sm:w-10">
        <FilePenLine size={s.icon} strokeWidth={2.25} aria-hidden />
      </span>
      <div className="min-w-0 leading-tight">
        <span className={['block truncate font-extrabold tracking-tight', titleColor, s.title].join(' ')}>
          {site.name}
        </span>
        {showTagline ? (
          <span className={['block font-medium', taglineColor, s.tagline].join(' ')}>
            {site.shortName}
          </span>
        ) : null}
      </div>
    </div>
  );
}
