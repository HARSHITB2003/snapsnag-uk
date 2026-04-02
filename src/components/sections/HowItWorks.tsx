import { motion } from 'framer-motion';
import { Camera, Upload, ScanSearch, FileText } from 'lucide-react';

const steps = [
  {
    title: "Capture",
    icon: Camera,
    desc: "Photograph each room with your phone. Walk the space, capture walls, floors, ceilings, fixtures. No special equipment needed."
  },
  {
    title: "Upload",
    icon: Upload,
    desc: "Drop your photos into SnapSnag. Our system accepts standard JPEG and PNG. Upload as many rooms as you need."
  },
  {
    title: "Detect",
    icon: ScanSearch,
    desc: "AI analyses every pixel against 150+ known defect patterns based on NHBC and Building Regulations standards."
  },
  {
    title: "Report",
    icon: FileText,
    desc: "Receive a professional snagging report with annotated photos, severity ratings, NHBC references, and recommended actions."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 max-w-7xl mx-auto px-6 relative">
      <div className="mb-16">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-[1px] w-12 bg-scanner" />
          <span className="font-mono text-[12px] uppercase tracking-widest text-scanner font-medium">PROCESS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-clash font-semibold text-snow">Four Frames. Full Diagnosis.</h2>
      </div>

      <div className="relative mt-20">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-steel z-0" />
        
        {/* Animated Dashes (Desktop) */}
        <svg className="hidden md:block absolute top-8 left-[10%] w-[80%] h-2 z-0 overflow-visible" style={{ marginTop: '-4px' }}>
          <motion.line 
            x1="0" y1="4" x2="100%" y2="4" 
            stroke="var(--color-electric)" 
            strokeWidth="2" 
            strokeDasharray="4 8"
            initial={{ strokeDashoffset: 0 }}
            animate={{ strokeDashoffset: -100 }}
            transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
            className="drop-shadow-[0_0_5px_var(--color-electric-glow)]"
          />
        </svg>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6 relative z-10">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center md:items-start text-center md:text-left relative"
              >
                <div className="w-16 h-16 rounded-full bg-void border border-electric flex items-center justify-center mb-6 shadow-[0_0_15px_var(--color-electric-glow)] relative z-10">
                  <Icon size={24} className="text-electric" />
                </div>
                
                <h3 className="text-xl font-clash font-medium text-snow mb-3">
                  <span className="text-zinc font-mono text-sm mr-2">0{idx + 1}</span>
                  {step.title}
                </h3>
                
                <p className="text-zinc text-sm leading-relaxed font-general">
                  {step.desc}
                </p>
                
                {/* Abstract mockup below */}
                <div className="w-full mt-8 p-1 border border-steel rounded-lg bg-graphite/50 aspect-video relative overflow-hidden group">
                   <div className="absolute inset-0 bg-void/50 flex items-center justify-center">
                     <span className="font-mono text-xs text-zinc/50">UI MOCKUP</span>
                   </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
