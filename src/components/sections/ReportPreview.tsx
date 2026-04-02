import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export function ReportPreview() {
  const features = ["Annotated Photos", "NHBC References", "Severity Ratings", "Action Steps", "Shareable PDF"];

  return (
    <section id="reports" className="py-24 max-w-7xl mx-auto px-6 overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Text */}
        <div className="w-full lg:w-1/2">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-[12px] uppercase tracking-widest text-zinc font-medium bg-graphite border border-steel px-3 py-1 rounded-full">SAMPLE REPORT</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-clash font-semibold text-snow mb-6">Professional Grade.<br/>Zero Professional Fees.</h2>
          <p className="text-zinc font-general mb-8 leading-relaxed">
            Every scan generates a comprehensive snagging document ready to hand to your site manager. Designed to match industry standards, our reports speak the language developers understand.
          </p>

          <div className="flex flex-col gap-3 mb-8">
            <div className="text-xs font-mono text-zinc uppercase tracking-wider mb-2">Every report includes:</div>
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center">
                  <Check size={12} className="text-green-500" />
                </div>
                <span className="text-snow font-general font-medium">{feature}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Visual */}
        <div className="w-full lg:w-1/2 relative h-[500px] md:h-[600px] flex items-center justify-center perspective-[1000px]">
          
          {/* Back Page */}
          <motion.div 
            initial={{ opacity: 0, rotateZ: 0, x: 0 }}
            whileInView={{ opacity: 0.5, rotateZ: -3, x: -20, y: 10 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute w-[300px] md:w-[400px] aspect-[1/1.4] bg-snow rounded-sm shadow-2xl origin-bottom-left"
          >
            <div className="w-full h-full border border-steel/20 opacity-20" />
          </motion.div>

          {/* Front Page */}
          <motion.div 
            initial={{ opacity: 0, rotateZ: 0, y: 50 }}
            whileInView={{ opacity: 1, rotateZ: 2, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="absolute w-[300px] md:w-[400px] aspect-[1/1.4] bg-snow rounded-sm shadow-[rgba(0,0,0,0.5)_0px_25px_50px_-12px] p-6 flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex justify-between items-end border-b-2 border-graphite pb-4 mb-4">
              <div>
                <div className="font-clash font-semibold text-void text-xl">SnapSnag</div>
                <div className="font-mono text-[8px] text-zinc-500">INSPECTION REPORT</div>
              </div>
              <div className="text-right">
                <div className="font-general text-[10px] text-void font-bold">14 Oakwood Drive</div>
                <div className="font-general text-[8px] text-zinc-500">24 Oct 2026</div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-graphite/5 p-3 rounded mb-4">
              <div className="font-clash text-scanner font-semibold text-sm mb-1">12 Defects Found</div>
              <div className="font-mono text-[8px] text-zinc-600">3 CRITICAL • 5 MODERATE • 4 MINOR</div>
            </div>

            {/* Photo Mockup */}
            <div className="w-full h-32 bg-steel/20 rounded relative mb-4 overflow-hidden border border-steel/10">
              <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=200&fit=crop" alt="Room" className="w-full h-full object-cover opacity-80 mix-blend-multiply" />
              {/* Fake markers */}
              <div className="absolute top-[20%] left-[30%] w-2 h-2 rounded-full bg-scanner ring-2 ring-scanner/30" />
              <div className="absolute top-[60%] left-[70%] w-2 h-2 rounded-full bg-amber-500 ring-2 ring-amber-500/30" />
            </div>

            {/* Table Mockup */}
            <div className="flex-grow flex flex-col gap-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex gap-2 border-b border-steel/10 pb-2">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1 flex-shrink-0 ${i === 1 ? 'bg-scanner' : 'bg-amber-500'}`} />
                  <div>
                    <div className="font-general font-semibold text-[10px] text-void flex justify-between">
                      {i === 1 ? 'Ceiling Crack' : i === 2 ? 'Paint Scuff' : 'Sealant Gap'}
                      <span className="font-mono text-[8px] text-zinc-500">NHBC 8.1.S{i}</span>
                    </div>
                    <div className="font-general text-[8px] text-zinc-600 leading-tight line-clamp-2 mt-0.5">
                      Description of the issue found during the scan process requiring attention.
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-auto pt-2 text-center font-mono text-[6px] text-zinc-400">
              Page 1 of 4 • Generated by SnapSnag AI
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
