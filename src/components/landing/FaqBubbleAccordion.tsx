import { ChevronDown } from 'lucide-react'

export interface FaqAccordionItem {
  question: string
  answer: string
}

export default function FaqBubbleAccordion({
  faqs,
}: {
  faqs: FaqAccordionItem[]
}) {
  return (
    <div className="space-y-3.5">
      {faqs.map((faq, index) => (
        <details
          key={faq.question}
          open={index === 0}
          className="group"
        >
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 rounded-2xl rounded-bl-sm border-2 border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 py-4 text-left transition-all hover:border-[var(--stage-ring)] group-open:border-[#0B0C10] group-open:shadow-[0_3px_0_#0B0C10]">
            <span className="inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-[#0B0C10] bg-[var(--cta-lime)] font-display text-xs font-extrabold text-[#0B0C10] -rotate-3"
              >
                Q
              </span>
              <h3 className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
                {faq.question}
              </h3>
            </span>
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-tray)] text-[var(--text-primary)] transition-transform duration-200 group-open:rotate-180 group-open:border-[#0B0C10] group-open:bg-[var(--cta-lime)] group-open:text-[#0B0C10]">
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </span>
          </summary>
          <div className="mt-2.5 ml-4 sm:ml-7 rounded-2xl rounded-tr-sm border-2 border-[var(--border-subtle)] bg-[var(--bg-tray)] px-5 py-3.5 text-sm sm:text-[15px] leading-relaxed text-[var(--text-secondary)]">
            {faq.answer}
          </div>
        </details>
      ))}
    </div>
  )
}
