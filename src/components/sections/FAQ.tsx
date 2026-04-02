import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const faqs = [
  {
    q: "Can AI really detect building defects?",
    a: "SnapSnag's detection system identifies visual defects including surface cracks, paint issues, grouting gaps, alignment problems, and sealant failures. It is trained on patterns from thousands of real UK snagging reports. For structural concerns, we always recommend a professional follow-up survey."
  },
  {
    q: "What types of defects can it find?",
    a: "Over 150 defect patterns across 8 categories: structural, surface finish, joinery, wet areas, flooring, external, electrical/plumbing fixtures, and thermal/acoustic issues. Each mapped to NHBC Standards."
  },
  {
    q: "Is this a substitute for a professional snagging inspection?",
    a: "SnapSnag is designed to be your first line of defence. It catches the defects visible in photographs. Some issues (like internal plumbing, hidden structural problems, or gas safety) require physical inspection. We recommend SnapSnag for initial screening and a professional for completion."
  },
  {
    q: "Do I need special equipment?",
    a: "Just your smartphone camera. Take well-lit, straight-on photos of each wall, the floor, ceiling, and any fixtures. Natural daylight gives best results."
  },
  {
    q: "How do I use the report with my developer?",
    a: "Download the PDF and send it directly to your site manager or developer's customer service team. The NHBC references give your complaint formal backing. Developers are required to fix defects within their warranty period."
  },
  {
    q: "Who built this?",
    a: "SnapSnag was built by Harshit Baldota as Day 7 of a 30-day challenge building AI-powered solutions for real UK problems."
  }
];

export function FAQ() {
  return (
    <section className="py-24 max-w-3xl mx-auto px-6">
      <div className="mb-12 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="font-mono text-[12px] uppercase tracking-widest text-zinc font-medium bg-graphite border border-steel px-3 py-1 rounded-full">FAQ</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-clash font-semibold text-snow">Questions Before You Scan.</h2>
      </div>

      <div className="flex flex-col gap-4">
        {faqs.map((faq, idx) => (
          <AccordionItem key={idx} faq={faq} />
        ))}
      </div>
    </section>
  );
}

function AccordionItem({ faq }: { faq: { q: string, a: string } }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={cn(
      "border rounded-lg overflow-hidden transition-colors duration-300",
      isOpen ? "bg-graphite border-electric" : "bg-void border-steel hover:border-steel/80"
    )}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="font-general font-medium text-snow pr-8">{faq.q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className={cn("flex-shrink-0 text-zinc group-hover:text-snow", isOpen && "text-electric")}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 pt-0 text-zinc font-general text-sm leading-relaxed border-t border-transparent">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
