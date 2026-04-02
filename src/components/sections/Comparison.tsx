import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

export function Comparison() {
  return (
    <section className="py-24 max-w-5xl mx-auto px-6 relative">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-clash font-semibold text-snow">SnapSnag vs Professional Snagging</h2>
      </div>

      <div className="bg-graphite border border-steel rounded-xl overflow-hidden shadow-2xl">
        <div className="grid grid-cols-3 bg-void border-b border-steel font-clash text-snow font-medium text-sm md:text-lg">
          <div className="p-4 md:p-6 flex items-center">Feature</div>
          <div className="p-4 md:p-6 border-l border-electric/30 bg-electric/5 flex flex-col justify-center text-center relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-[2px] bg-electric shadow-[0_0_10px_var(--color-electric)]" />
             <span className="text-electric font-semibold">SnapSnag AI</span>
          </div>
          <div className="p-4 md:p-6 border-l border-steel flex flex-col justify-center text-center">
             <span className="text-zinc">Traditional Inspector</span>
          </div>
        </div>

        <div className="divide-y divide-steel/50 font-general text-sm md:text-base">
          <ComparisonRow label="Cost" snap="FREE" trad="£300 - £600" snapGood={true} />
          <ComparisonRow label="Time" snap="Under 60 seconds" trad="2-4 hours on-site" snapGood={true} />
          <ComparisonRow label="Availability" snap="Instant, 24/7" trad="Book weeks ahead" snapGood={true} />
          <ComparisonRow label="Defect Patterns" snap="150+" trad="Varies by inspector" snapGood={true} tradGood={true} />
          <ComparisonRow label="Report" snap="Instant PDF" trad="3-5 working days" snapGood={true} />
          <ComparisonRow label="Re-inspection" snap="Unlimited rescans" trad="Additional fee" snapGood={true} />
        </div>
      </div>

      <div className="mt-8 text-center text-xs text-zinc font-mono bg-void/50 border border-steel inline-block mx-auto px-4 py-2 rounded-full w-full max-w-fit">
        Note: SnapSnag complements but does not replace structural surveys for legal purposes.
      </div>
    </section>
  );
}

function ComparisonRow({ label, snap, trad, snapGood = false, tradGood = false }: { label: string, snap: string, trad: string, snapGood?: boolean, tradGood?: boolean }) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="grid grid-cols-3 hover:bg-void/50 transition-colors"
    >
      <div className="p-4 md:p-6 text-zinc font-medium flex items-center">{label}</div>
      <div className="p-4 md:p-6 border-l border-electric/30 bg-electric/5 flex items-center justify-center gap-2 text-snow font-semibold text-center">
        {snapGood ? <Check size={16} className="text-green-500 hidden md:block" /> : null}
        {snap}
      </div>
      <div className="p-4 md:p-6 border-l border-steel flex items-center justify-center gap-2 text-zinc text-center">
        {tradGood ? null : <X size={16} className="text-scanner hidden md:block opacity-50" />}
        {trad}
      </div>
    </motion.div>
  );
}
