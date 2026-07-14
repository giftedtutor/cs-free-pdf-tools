import { site } from '@/lib/site';
import { ToolsGrid } from '@/components/tools/ToolsGrid';
import { DeferredPromoBanner } from '@/components/ads/DeferredPromoBanner';
import { HomeRecentFiles } from '@/components/home/HomeRecentFiles';

export function HomeView() {
  return (
    <div>
      <section className="page-hero relative overflow-hidden">
        <div className="page-hero__glow page-hero__glow--left" aria-hidden />
        <div className="page-hero__glow page-hero__glow--right" aria-hidden />
        <div className="page-hero__grid" aria-hidden />

        <div className="relative mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 lg:py-14">
          <span className="page-hero__badge">100% private · runs in your browser</span>
          <h1 className="page-hero__title">
            Free Online <span>PDF Tools</span>
          </h1>
          <p className="page-hero__subtitle">
            Merge, split, compress, convert, scan, and edit PDFs with {site.name} — no account, no
            upload, all local.
          </p>

          <div className="page-hero__chips">
            <span className="page-hero__chip">21 PDF tools</span>
            <span className="page-hero__chip">No cloud storage</span>
            <span className="page-hero__chip">Works offline</span>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6 lg:py-10">
        <div className="mb-4 lg:mb-6">
          <h2 className="text-lg font-bold lg:text-2xl">PDF Workspace</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            21 tools — everything runs locally in your browser.
          </p>
        </div>

        <ToolsGrid showHeader={false} />

        <div className="my-6 lg:my-8">
          <DeferredPromoBanner />
        </div>

        <HomeRecentFiles />
      </div>
    </div>
  );
}
