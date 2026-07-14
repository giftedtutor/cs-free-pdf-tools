import type { Metadata } from 'next';
import { PageHero } from '@/components/layout/PageHero';
import { ProfileView } from '@/components/profile/ProfileView';
import { buildPageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildPageMetadata({
  title: `Profile — Your ${site.name} Settings`,
  description:
    `View storage usage, manage your local PDF data, access legal pages, and contact support from your ${site.name} profile.`,
  path: '/profile',
  keywords: ['cs pdf editor profile', 'cs pdf editor settings'],
  noIndex: true,
});

export default function ProfilePage() {
  return (
    <>
      <PageHero title="Profile" subtitle="Your settings, storage, and account preferences." compact />
      <ProfileView />
    </>
  );
}
