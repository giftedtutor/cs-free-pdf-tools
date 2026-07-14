type Props = {
  title: string;
  subtitle?: string;
  badge?: string;
  compact?: boolean;
};

export function PageHero({ title, subtitle, badge, compact }: Props) {
  return (
    <section className={['page-hero relative overflow-hidden', compact ? 'page-hero--compact' : ''].join(' ')}>
      <div className="page-hero__glow page-hero__glow--left" aria-hidden />
      <div className="page-hero__glow page-hero__glow--right" aria-hidden />
      <div className="page-hero__grid" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 lg:py-14">
        {badge ? (
          <span className="page-hero__badge">{badge}</span>
        ) : null}
        <h1 className="page-hero__title">{title}</h1>
        {subtitle ? <p className="page-hero__subtitle">{subtitle}</p> : null}
      </div>
    </section>
  );
}
