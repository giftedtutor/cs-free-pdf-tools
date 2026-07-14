import Link from 'next/link';
import { ToolIcon } from '@/components/icons/ToolIcon';
import { relatedTools } from '@/lib/seo';
import type { ToolId } from '@/lib/tools';

type Props = {
  toolId: ToolId;
};

export function RelatedTools({ toolId }: Props) {
  const tools = relatedTools(toolId);

  return (
    <section
      className="border-t border-[var(--border)] bg-[var(--surface-alt)] px-4 py-12 sm:px-6 lg:py-16"
      aria-labelledby="related-tools-heading"
    >
      <div className="mx-auto max-w-5xl">
        <h2 id="related-tools-heading" className="text-center text-2xl font-bold tracking-tight">
          Related PDF tools
        </h2>
        <p className="mx-auto mt-2 max-w-2xl text-center text-sm text-[var(--text-secondary)]">
          Free online PDF utilities — merge, split, compress, convert, and more. All private and browser-based.
        </p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(tool => {
            const href = tool.id === 'scanToPdf' ? '/scanner' : tool.href;
            return (
              <li key={tool.id}>
                <Link
                  href={href}
                  className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-white px-4 py-3 transition hover:border-[var(--primary)] hover:bg-[var(--primary-tint)]"
                >
                  <span className="tool-card__icon h-9 w-9 shrink-0">
                    <ToolIcon toolId={tool.id} size={18} />
                  </span>
                  <span className="font-semibold text-[var(--text)]">{tool.title}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
