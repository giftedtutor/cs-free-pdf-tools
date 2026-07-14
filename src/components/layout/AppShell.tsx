import { MobileTabBar } from './MobileTabBar';
import { WebFooter } from './WebFooter';
import { WebHeader } from './WebHeader';

type AppShellProps = {
  children: React.ReactNode;
};

/** Server shell — client islands are header, footer, and mobile tab bar. */
export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <WebHeader />

      <main className="flex-1 pb-24 lg:pb-0">{children}</main>

      <div className="hidden lg:block">
        <WebFooter />
      </div>

      <MobileTabBar />
    </div>
  );
}
