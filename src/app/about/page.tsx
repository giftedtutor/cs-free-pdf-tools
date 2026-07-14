import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { AboutUsView } from '@/components/about/AboutUsView';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd, buildPageMetadata, organizationJsonLd } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: `About ${site.name} — Free Private PDF Tools`,
  description: `Learn about ${site.name}: 21 free online PDF tools, privacy-first browser processing, and how to contact support at ${site.supportEmail}.`,
  path: '/about',
  keywords: [
    'about cs pdf editor',
    'contact cs pdf editor',
    'private pdf tools company',
    'cs pdf editor support',
  ],
});

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <PageHero
        title={`About ${site.name}`}
        subtitle="Our mission, tools, and how to get in touch."
        badge="Contact & support"
        compact
      />
      <AboutUsView />
    </>
  );
}
