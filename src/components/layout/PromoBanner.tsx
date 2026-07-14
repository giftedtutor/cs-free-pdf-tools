import { GoogleAdBanner } from '@/components/ads/GoogleAdBanner';

type Props = {
  className?: string;
};

export function PromoBanner({ className }: Props) {
  return <GoogleAdBanner className={className} />;
}
