import type { Tool } from '@/lib/tools';
import { TOOL_SEO, toolFaq } from '@/lib/seo';

type Props = {
  tool: Tool;
};

export function ToolSeoFaq({ tool }: Props) {
  const faqs = toolFaq(tool);
  const steps = TOOL_SEO[tool.id].howToSteps;

  return (
    <>
      <section
        className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-14"
        aria-labelledby="tool-howto-heading"
      >
        <h2 id="tool-howto-heading" className="text-center text-2xl font-bold tracking-tight">
          How to {tool.title} online
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-sm text-[var(--text-secondary)]">
          Follow these quick steps. Your files are processed locally and never uploaded.
        </p>
        <ol className="mt-8 space-y-3">
          {steps.map((step, index) => (
            <li
              key={step}
              id={`step-${index + 1}`}
              className="flex gap-4 rounded-2xl border border-[var(--border)] bg-white px-5 py-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary-tint)] text-sm font-bold text-[var(--primary)]">
                {index + 1}
              </span>
              <span className="pt-1 text-sm leading-relaxed text-[var(--text)] sm:text-base">
                {step}
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="mx-auto max-w-3xl px-4 pb-12 sm:px-6 lg:pb-16"
        aria-labelledby="tool-faq-heading"
      >
        <h2 id="tool-faq-heading" className="text-center text-2xl font-bold tracking-tight">
          Frequently asked questions about {tool.title}
        </h2>
        <dl className="mt-8 space-y-4">
          {faqs.map(faq => (
            <div
              key={faq.question}
              className="rounded-2xl border border-[var(--border)] bg-white px-5 py-4"
            >
              <dt className="font-semibold text-[var(--text)]">{faq.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {faq.answer}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
