import { motion } from 'framer-motion';
import { AlertTriangle, Paintbrush, DoorOpen, Droplets, Layers, Building, Plug, Thermometer } from 'lucide-react';

const categories = [
  { name: "Structural", icon: AlertTriangle, count: 42, color: "hover:border-scanner group-hover:text-scanner text-snow", desc: "Cracks, subsidence signs, lintel issues, load-bearing wall concerns" },
  { name: "Surface Finish", icon: Paintbrush, count: 31, color: "hover:border-amber-500 group-hover:text-amber-500 text-snow", desc: "Paint defects, plaster issues, wallpaper problems, texture inconsistencies" },
  { name: "Joinery", icon: DoorOpen, count: 28, color: "hover:border-electric group-hover:text-electric text-snow", desc: "Door alignment, window fit, skirting, architrave, cabinet mounting" },
  { name: "Wet Areas", icon: Droplets, count: 19, color: "hover:border-cyan-500 group-hover:text-cyan-500 text-snow", desc: "Silicone seals, grouting, tiling, waterproofing, drainage" },
  { name: "Flooring", icon: Layers, count: 15, color: "hover:border-green-500 group-hover:text-green-500 text-snow", desc: "Unevenness, tile chips, carpet fitting, threshold strips, underfloor gaps" },
  { name: "External", icon: Building, count: 22, color: "hover:border-purple-500 group-hover:text-purple-500 text-snow", desc: "Brickwork, pointing, guttering, fascias, drainage, paving" },
  { name: "Electrical & Plumbing", icon: Plug, count: 12, color: "hover:border-yellow-500 group-hover:text-yellow-500 text-snow", desc: "Socket alignment, switch plates, pipe boxing, radiator mounting" },
  { name: "Thermal & Acoustic", icon: Thermometer, count: 9, color: "hover:border-orange-500 group-hover:text-orange-500 text-snow", desc: "Draft detection, insulation gaps, thermal bridging, sound leakage" }
];

export function DefectLibrary() {
  return (
    <section id="library" className="py-24 max-w-7xl mx-auto px-6">
      <div className="mb-16 text-center">
        <div className="inline-flex items-center gap-2 mb-4">
          <span className="font-mono text-[12px] uppercase tracking-widest text-zinc font-medium bg-graphite border border-steel px-3 py-1 rounded-full">DEFECT LIBRARY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-clash font-semibold text-snow mb-6">150+ Defect Patterns.<br/>One AI Brain.</h2>
        <p className="text-zinc font-general max-w-2xl mx-auto">
          SnapSnag's detection model is trained on thousands of real snagging reports covering every category defined by NHBC Standards.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className={`bg-graphite border border-steel rounded-xl p-6 transition-all duration-300 group cursor-default relative overflow-hidden ${cat.color.split(' ')[0]}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20 pointer-events-none" />
              
              <Icon size={24} className={`mb-4 transition-colors duration-300 ${cat.color.split(' ')[1]}`} />
              <h3 className="font-clash text-xl font-medium text-snow mb-2">{cat.name}</h3>
              <p className="text-xs text-zinc font-general leading-relaxed mb-8">{cat.desc}</p>
              
              <div className="absolute bottom-4 right-4 font-mono text-[10px] text-zinc/50 group-hover:text-zinc transition-colors">
                {cat.count} PATTERNS
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
