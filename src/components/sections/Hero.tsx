import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '../ui/Button';

export function Hero() {
  const [headline, setHeadline] = useState('');
  const fullHeadline = "See What Your Builder Didn't Want You to Find.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setHeadline(fullHeadline.slice(0, i));
      i++;
      if (i > fullHeadline.length) clearInterval(interval);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        {/* Left Side (55%) */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-scanner animate-pulse" style={{ boxShadow: '0 0 8px var(--color-scanner-glow)' }} />
            <span className="font-mono text-[12px] uppercase tracking-[3px] text-scanner font-medium">AI-POWERED INSPECTION</span>
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-[clamp(2.8rem,5.5vw,5rem)] leading-[1.05] text-snow font-clash font-bold tracking-tight min-h-[3em] lg:min-h-[2.1em]">
            <span className={headline.length < fullHeadline.length ? 'font-mono' : 'font-clash transition-all duration-500'}>
              {headline}
              {headline.length < fullHeadline.length && <span className="animate-pulse border-r-2 border-scanner ml-1 inline-block h-[0.8em]" />}
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 1 }}
            className="text-zinc font-general text-base md:text-lg max-w-[520px] leading-[1.7]"
          >
            91% of UK new builds have defects. Professional snagging costs £300-600. SnapSnag's AI detects cracks, gaps, misalignments, and finish defects from your phone photos in under 60 seconds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 1.2 }}
            className="flex items-center divide-x divide-steel py-2"
          >
            <div className="pr-6">
              <div className="font-clash text-xl text-snow font-semibold">200K+</div>
              <div className="font-general text-xs text-zinc">New homes/year</div>
            </div>
            <div className="px-6">
              <div className="font-clash text-xl text-snow font-semibold">91%</div>
              <div className="font-general text-xs text-zinc">Have defects</div>
            </div>
            <div className="pl-6">
              <div className="font-clash text-xl text-snow font-semibold">£300-600</div>
              <div className="font-general text-xs text-zinc">Saved per inspection</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 1.4 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <Button size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>
              Start Free Scan <ArrowRight size={18} />
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto" onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
              <Play size={18} className="fill-current" /> Watch Demo
            </Button>
          </motion.div>
        </div>

        {/* Right Side (45%) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="col-span-1 lg:col-span-5 relative"
        >
          <div className="relative rounded-xl border border-snow/20 overflow-hidden bg-graphite shadow-[0_0_30px_rgba(255,255,255,0.05)]">
            <div className="aspect-[4/3] relative">
              <img
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&h=600&fit=crop"
                alt="Living room inspection"
                className="w-full h-full object-cover"
              />
              
              {/* Scan Animation overlay */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <motion.div
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 w-full h-[2px] bg-electric shadow-[0_0_15px_var(--color-electric)] z-20"
                >
                  <div className="absolute inset-0 bg-electric w-full h-[40px] -top-[40px] opacity-20 bg-gradient-to-b from-transparent to-electric" />
                </motion.div>

                {/* Defect Markers that pop in - timed with the beam (approx) */}
                <DefectMarker top="12%" left="35%" label="Ceiling Crack" severity="critical" delay={0.6} />
                <DefectMarker top="55%" left="82%" label="Sealant Gap" severity="moderate" delay={1.2} />
                <DefectMarker top="45%" left="12%" label="Paint Scuff" severity="moderate" delay={1.6} />
                <DefectMarker top="88%" left="45%" label="Uneven Flooring" severity="minor" delay={3.2} />
              </div>
            </div>
          </div>
          
          <div className="flex items-center justify-center gap-2 mt-4 text-xs font-mono text-zinc">
            <div className="w-1.5 h-1.5 rounded-full bg-scanner animate-pulse" />
            Live AI Detection Preview
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-50 animate-pulse">
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-snow to-transparent" />
      </div>
    </section>
  );
}

function DefectMarker({ top, left, label, severity, delay }: { top: string, left: string, label: string, severity: 'critical' | 'moderate' | 'minor', delay: number }) {
  const isCritical = severity === 'critical';
  const color = isCritical ? 'var(--color-scanner)' : severity === 'moderate' ? 'var(--color-amber)' : '#EAB308';
  
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: [0, 1.2, 1], opacity: [0, 1, 1, 0] }}
      transition={{ 
        times: [0, 0.1, 0.9, 1], 
        duration: 8, 
        repeat: Infinity, 
        delay: delay,
        repeatDelay: 0
      }}
      className="absolute z-10 flex items-center"
      style={{ top, left }}
    >
      <div className="relative flex items-center justify-center">
        {/* Pulsing ring */}
        <div 
          className="absolute inset-0 rounded-full"
          style={{ 
            boxShadow: `0 0 0 4px ${color}40`,
            animation: 'pulse-ring 2s infinite cubic-bezier(0.4, 0, 0.6, 1)'
          }} 
        />
        {/* Core circle */}
        <div className="w-4 h-4 rounded-full relative z-10" style={{ backgroundColor: color }} />
        
        {/* Connector line */}
        <div className="w-12 h-[1px] origin-left" style={{ backgroundColor: color }} />
        
        {/* Label */}
        <div className="bg-graphite border border-steel px-2 py-1 text-[10px] font-general rounded flex items-center gap-1.5 whitespace-nowrap shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: color }} />
          <span className="text-snow">{label}</span>
        </div>
      </div>
    </motion.div>
  );
}
