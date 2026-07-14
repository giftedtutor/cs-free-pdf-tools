import Link from 'next/link';
import { ToolIcon } from '@/components/icons/ToolIcon';
import { ALL_TOOLS } from '@/lib/tools';

type Props = {
  title?: string;
  showHeader?: boolean;
};

/** Server-friendly tools grid — avoid prefetching heavy tool chunks on first paint. */
export function ToolsGrid({ title = 'Tools', showHeader = true }: Props) {
  return (
    <section>
      {showHeader ? (
        <div className="mb-4 lg:mb-6">
          <h2 className="text-lg font-bold lg:text-2xl">{title}</h2>
          <p className="mt-1 hidden text-sm text-[var(--text-secondary)] lg:block">
            21 tools — everything runs locally in your browser.
          </p>
        </div>
      ) : null}

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
        {ALL_TOOLS.map(tool => {
          const href = tool.id === 'scanToPdf' ? '/scanner' : tool.href;
          return (
            <Link
              key={tool.id}
              href={href}
              prefetch={false}
              className="tool-card flex min-h-[88px] flex-col items-center justify-center px-1.5 py-3 sm:px-2 sm:py-4"
            >
              <span className="tool-card__icon mb-2 h-10 w-10 sm:h-11 sm:w-11">
                <ToolIcon toolId={tool.id} size={22} />
              </span>
              <span className="text-center text-[10px] font-semibold leading-tight text-[var(--text)] sm:text-[11px]">
                {tool.title}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
