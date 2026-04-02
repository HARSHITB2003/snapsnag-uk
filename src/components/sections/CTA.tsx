import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden flex flex-col items-center justify-center text-center px-6">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3B82F610_1px,transparent_1px),linear-gradient(to_bottom,#3B82F610_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_70%,transparent_100%)] opacity-50 pointer-events-none" />
      
      <div className="relative z-10 max-w-3xl flex flex-col items-center">
        <h2 className="text-4xl md:text-6xl font-clash font-bold text-snow mb-6 tracking-tight">
          Your Builder Had Their Chance.<br/>Now It's Your Turn.
        </h2>
        <p className="text-lg text-zinc font-general mb-10 max-w-xl">
          Scan your new build for free. Find every defect. Protect your investment.
        </p>
        
        <Button size="lg" className="w-full sm:w-auto min-w-[240px]" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
          Scan Your Home Now <ArrowRight size={20} className="animate-pulse" />
        </Button>
        
        <p className="mt-6 text-sm font-mono text-zinc/60">
          No signup. No payment. No catch.
        </p>
      </div>
    </section>
  );
}
