import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Check, Download, Share2, FileText, X, ScanSearch } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

// --- Data ---
const demoImages = [
  {
    id: 'living',
    name: 'Living Room',
    url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=600&fit=crop', // Modern UK show-home style
    defects: [
      { id: 1, name: 'Ceiling Crack', top: 8, left: 42, severity: 'critical', ref: 'NHBC 8.1.S2', desc: 'Structural crack >0.5mm width at ceiling/wall junction. Requires builder inspection.', loc: 'NW Corner, Ceiling' },
      { id: 2, name: 'Sealant Gap', top: 58, left: 85, severity: 'moderate', ref: 'NHBC 6.2.S5', desc: 'Incomplete sealant bead around window frame. Potential water ingress risk.', loc: 'Window Frame, East Wall' },
      { id: 3, name: 'Paint Scuff', top: 42, left: 15, severity: 'moderate', ref: 'NHBC 8.1.S1', desc: 'Surface damage to emulsion finish. Requires touch-up or repaint.', loc: 'West Wall, Mid Height' },
      { id: 4, name: 'Uneven Flooring', top: 90, left: 52, severity: 'minor', ref: 'NHBC 8.1.S6', desc: 'Minor unevenness detected (est. 3mm over 1m). Within tolerance but notable.', loc: 'Center Room, Floor' },
    ]
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    url: 'https://images.unsplash.com/photo-1556911223-e15349886f6c?w=800&h=600&fit=crop', // Realistic modern kitchen
    defects: [
      { id: 5, name: 'Worktop Chip', top: 65, left: 38, severity: 'critical', ref: 'NHBC 8.1.S3', desc: 'Impact damage to laminate worktop surface. Replacement recommended.', loc: 'Counter, South Side' },
      { id: 6, name: 'Misaligned Door', top: 35, left: 22, severity: 'moderate', ref: 'NHBC 8.1.S4', desc: 'Cabinet door hinge misalignment of approximately 4mm. Adjustment required.', loc: 'Upper Cabinet, West Wall' },
      { id: 7, name: 'Tile Grout Gap', top: 92, left: 50, severity: 'moderate', ref: 'NHBC 8.1.S7', desc: 'Missing grout between floor tiles in high-traffic area. Re-grouting needed.', loc: 'Floor, Near Island' },
    ]
  },
  {
    id: 'bathroom',
    name: 'Bathroom',
    url: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&h=600&fit=crop', 
    defects: [
      { id: 8, name: 'Silicone Seal Incomplete', top: 78, left: 48, severity: 'critical', ref: 'NHBC 8.1.S8', desc: 'Silicone sealant missing in 12cm section at shower tray junction. Water damage risk.', loc: 'Shower Enclosure Base' },
      { id: 9, name: 'Hairline Crack', top: 35, left: 18, severity: 'moderate', ref: 'NHBC 8.1.S2', desc: 'Hairline crack in plaster approximately 15cm length. Monitor for expansion.', loc: 'South Wall, Mid Height' },
    ]
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    url: 'https://images.unsplash.com/photo-1616594831848-ad1524acd97e?w=800&h=600&fit=crop', // Modern UK bedroom
    defects: [
      { id: 10, name: 'Draft Gap Detected', top: 45, left: 82, severity: 'critical', ref: 'NHBC 6.2.S5', desc: 'Visible gap between window frame and wall. Air leakage detected.', loc: 'Window Frame, North Wall' },
      { id: 11, name: 'Skirting Board Gap', top: 94, left: 28, severity: 'moderate', ref: 'NHBC 8.1.S9', desc: '3mm gap between skirting board and floor surface. Filling required.', loc: 'North Wall, Floor Level' },
      { id: 12, name: 'Artex Texture Inconsistency', top: 10, left: 55, severity: 'minor', ref: 'NHBC 8.1.S1', desc: 'Visible texture variation in ceiling finish. Cosmetic issue only.', loc: 'Ceiling, Center' },
    ]
  }
];

export function Demo() {
  const [activeImgId, setActiveImgId] = useState(demoImages[0].id);
  const [scanState, setScanState] = useState<'idle' | 'analyzing' | 'scanning' | 'complete'>('idle');
  const [revealedDefects, setRevealedDefects] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [showReport, setShowReport] = useState(false);
  
  const activeImg = demoImages.find(img => img.id === activeImgId)!;

  const startScan = () => {
    setScanState('analyzing');
    setRevealedDefects([]);
    setProgress(0);
    
    // Progress counter
    let p = 0;
    const pInterval = setInterval(() => {
      p += Math.floor(Math.random() * 5) + 1;
      if (p >= 100) {
        p = 100;
        clearInterval(pInterval);
        setScanState('scanning');
        
        // Emulate defect revealing during scan
        activeImg.defects.forEach((defect) => {
          setTimeout(() => {
            setRevealedDefects(prev => [...prev, defect.id]);
          }, 500 + (defect.top / 100) * 2000); // Trigger based on vertical position
        });
        
        setTimeout(() => {
          setScanState('complete');
        }, 2500); // Scan sweep duration
      }
      setProgress(p);
    }, 100);

    // Status text rotating
    const statuses = ["Checking wall surfaces...", "Inspecting grouting...", "Analyzing paint finish...", "Measuring door alignment...", "Reviewing fixtures..."];
    let sIdx = 0;
    setStatusText(statuses[0]);
    const sInterval = setInterval(() => {
      sIdx = (sIdx + 1) % statuses.length;
      setStatusText(statuses[sIdx]);
    }, 800);
    
    setTimeout(() => clearInterval(sInterval), 3000);
  };

  // Auto start on mount/change
  useEffect(() => {
    const timer = setTimeout(() => {
      startScan();
    }, 50);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeImgId]);

  return (
    <section id="demo" className="py-24 w-full relative bg-void border-y border-steel">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-scanner animate-pulse shadow-[0_0_8px_var(--color-scanner-glow)]" />
            <span className="font-mono text-[12px] uppercase tracking-widest text-scanner font-medium">LIVE DEMO</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-clash font-semibold text-snow">Watch AI Find What Human Eyes Miss.</h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Panel: Image Viewer */}
          <div className="w-full lg:w-[55%] flex flex-col gap-4">
            <div className="relative aspect-[16/10] border border-steel rounded-lg overflow-hidden bg-graphite shadow-2xl">
              
              {/* Top Bar */}
              <div className="absolute top-0 left-0 w-full h-8 bg-graphite/90 backdrop-blur border-b border-steel z-30 flex items-center justify-between px-4 text-xs font-mono text-zinc">
                <span>Room: {activeImg.name}</span>
                <span className={scanState === 'complete' ? 'text-scanner font-bold' : ''}>
                  {scanState === 'complete' ? `${activeImg.defects.length} Defects Found` : 'Scanning...'}
                </span>
              </div>

              {/* Main Image */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeImgId}
                  initial={{ filter: 'contrast(1.5) brightness(1.5) grayscale(1)', opacity: 0 }}
                  animate={{ filter: 'contrast(1) brightness(1) grayscale(0)', opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 w-full h-full"
                >
                  <img src={activeImg.url} alt={activeImg.name} className="w-full h-full object-cover" />
                </motion.div>
              </AnimatePresence>

              {/* Analyzing Grid */}
              {scanState === 'analyzing' && (
                <div className="absolute inset-0 z-20 flex flex-wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gridTemplateRows: 'repeat(8, 1fr)' }}>
                  {Array.from({ length: 64 }).map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, backgroundColor: 'transparent' }}
                      animate={{ opacity: [0, 0.5, 0.1], backgroundColor: ['transparent', 'var(--color-electric)', 'transparent'] }}
                      transition={{ duration: 0.5, delay: i * 0.04 }}
                      className="border-[0.5px] border-electric/10"
                    />
                  ))}
                </div>
              )}

              {/* Analyzing Text Overlay */}
              {scanState === 'analyzing' && (
                <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-void/50 backdrop-blur-[2px]">
                  <div className="text-electric font-mono text-2xl font-bold tracking-widest flex items-center gap-2">
                    ANALYZING... {progress}%
                    <span className="animate-pulse">_</span>
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={statusText}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="text-zinc font-mono text-xs mt-2"
                    >
                      {statusText}
                    </motion.div>
                  </AnimatePresence>
                </div>
              )}

              {/* Scanning Beam */}
              {scanState === 'scanning' && (
                <motion.div
                  initial={{ top: '0%' }}
                  animate={{ top: '100%' }}
                  transition={{ duration: 2, ease: 'linear' }}
                  className="absolute left-0 w-full h-[2px] bg-electric shadow-[0_0_15px_var(--color-electric)] z-20"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-electric/30 w-full h-[60px] -top-[60px]" />
                </motion.div>
              )}

              {/* Defect Markers */}
              {(scanState === 'scanning' || scanState === 'complete') && activeImg.defects.map(defect => {
                const isRevealed = revealedDefects.includes(defect.id);
                if (!isRevealed) return null;
                
                const isCritical = defect.severity === 'critical';
                const color = isCritical ? 'var(--color-scanner)' : defect.severity === 'moderate' ? 'var(--color-amber)' : '#EAB308';
                
                return (
                  <motion.div
                    key={defect.id}
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="absolute z-20"
                    style={{ top: `${defect.top}%`, left: `${defect.left}%` }}
                  >
                    <div className="relative">
                      {/* Pulse ring */}
                      <div className="absolute inset-0 w-6 h-6 -ml-3 -mt-3 rounded-full pointer-events-none" style={{ boxShadow: `0 0 0 4px ${color}40`, animation: 'pulse-ring 2s infinite' }} />
                      {/* Dot */}
                      <div className="absolute w-4 h-4 -ml-2 -mt-2 rounded-full z-10 border-2 border-void" style={{ backgroundColor: color }} />
                      
                      {/* Connector & Label */}
                      <motion.div 
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 60, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.3 }}
                        className="absolute top-0 left-2 h-[1px] origin-left"
                        style={{ backgroundColor: color }}
                      >
                        <motion.div
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.4 }}
                          className="absolute left-full -top-3 whitespace-nowrap bg-graphite border px-2 py-1 rounded shadow-lg flex items-center gap-1.5"
                          style={{ borderColor: color }}
                        >
                          <span className="text-[10px] font-general font-medium text-snow">{defect.name}</span>
                        </motion.div>
                      </motion.div>
                    </div>
                  </motion.div>
                );
              })}

              {/* Complete Overlay */}
              {scanState === 'complete' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-void/80 backdrop-blur border border-steel px-4 py-2 rounded-full flex items-center gap-2 z-30 shadow-lg"
                >
                  <Check size={16} className="text-green-500" />
                  <span className="text-xs font-mono text-snow">SCAN COMPLETE</span>
                </motion.div>
              )}

              {/* Rescan Button */}
              {scanState === 'complete' && (
                <button
                  onClick={startScan}
                  className="absolute top-10 right-2 z-30 bg-graphite/80 backdrop-blur border border-steel text-zinc hover:text-snow text-[10px] font-mono px-3 py-1.5 rounded transition-colors flex items-center gap-1"
                >
                  <Play size={12} /> RESCAN
                </button>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {demoImages.map(img => (
                <button
                  key={img.id}
                  onClick={() => setActiveImgId(img.id)}
                  className={cn(
                    "relative h-20 aspect-video rounded overflow-hidden border transition-all duration-300 group flex-shrink-0",
                    activeImgId === img.id ? "border-electric opacity-100" : "border-steel opacity-50 hover:opacity-100"
                  )}
                >
                  <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-void/20 group-hover:bg-transparent transition-colors" />
                  {/* Hover scanline */}
                  <div className="absolute left-[-100%] top-0 w-full h-full bg-gradient-to-r from-transparent via-snow/30 to-transparent group-hover:animate-[dash-flow_1s_ease-in-out]" />
                  <div className="absolute bottom-1 left-1 text-[10px] font-mono bg-void/80 px-1 rounded text-snow">{img.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Panel: Results Dashboard */}
          <div className="w-full lg:w-[45%] bg-graphite border border-steel rounded-lg p-6 flex flex-col h-full">
            
            {/* Top: Score */}
            <div className="flex items-center justify-between pb-6 border-b border-steel">
              <div>
                <h3 className="text-xl font-clash text-snow mb-1">Scan Results</h3>
                <p className="text-sm font-general text-zinc">AI Inspection Report</p>
              </div>
              
              <div className="relative w-24 h-24 flex items-center justify-center">
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="48" cy="48" r="44" fill="none" stroke="var(--color-steel)" strokeWidth="6" />
                  <motion.circle 
                    cx="48" cy="48" r="44" fill="none" stroke="var(--color-scanner)" strokeWidth="6"
                    strokeDasharray="276"
                    initial={{ strokeDashoffset: 276 }}
                    animate={{ strokeDashoffset: scanState === 'complete' ? 100 : 276 }} // arbitrary segmentation
                    transition={{ duration: 1 }}
                    className="drop-shadow-[0_0_4px_var(--color-scanner-glow)]"
                  />
                </svg>
                <div className="flex flex-col items-center">
                  <span className="text-3xl font-clash font-bold text-snow">
                    {scanState === 'complete' ? activeImg.defects.length : '-'}
                  </span>
                  <span className="text-[8px] font-mono text-zinc uppercase">Defects</span>
                </div>
              </div>
            </div>

            {/* Middle: Defect List */}
            <div className="flex-grow py-6 flex flex-col gap-4 overflow-y-auto min-h-[300px]">
              {scanState === 'idle' || scanState === 'analyzing' ? (
                <div className="h-full flex flex-col items-center justify-center text-zinc gap-3">
                  <ScanSearch size={32} className="opacity-20" />
                  <p className="font-mono text-sm text-center">Awaiting scan completion...</p>
                </div>
              ) : (
                activeImg.defects.map((defect) => {
                  const isRevealed = revealedDefects.includes(defect.id);
                  if (!isRevealed) return null;
                  
                  const color = defect.severity === 'critical' ? 'bg-scanner' : defect.severity === 'moderate' ? 'bg-amber-500' : 'bg-yellow-500';
                  
                  return (
                    <motion.div
                      key={defect.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="bg-void border border-steel p-4 rounded-lg relative overflow-hidden group hover:border-electric transition-colors"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={cn("w-2 h-2 rounded-full shadow-[0_0_5px_currentColor]", color)} />
                          <span className="font-general font-medium text-snow text-sm">{defect.name}</span>
                        </div>
                        <span className="font-mono text-[10px] text-zinc uppercase border border-steel px-1.5 py-0.5 rounded">
                          {defect.severity}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-3 text-[10px] font-mono text-zinc mb-2">
                        <span>{defect.loc}</span>
                        <span className="w-1 h-1 rounded-full bg-steel" />
                        <span className="text-electric">{defect.ref}</span>
                      </div>
                      
                      <p className="font-general text-xs text-zinc/80 leading-relaxed">
                        {defect.desc}
                      </p>
                    </motion.div>
                  );
                })
              )}
            </div>

            {/* Bottom: Actions */}
            <div className="pt-6 border-t border-steel flex flex-col gap-3">
              <Button 
                className="w-full" 
                disabled={scanState !== 'complete'}
                onClick={() => setShowReport(true)}
              >
                <FileText size={18} /> Generate Full Report
              </Button>
              <div className="flex gap-3">
                <Button variant="outline" className="flex-1" disabled={scanState !== 'complete'} size="sm">
                  <Download size={16} /> PDF
                </Button>
                <Button variant="outline" className="flex-1" disabled={scanState !== 'complete'} size="sm">
                  <Share2 size={16} /> Share
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Report Modal */}
      <AnimatePresence>
        {showReport && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-void/90 backdrop-blur-sm"
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="bg-snow w-full max-w-4xl max-h-[90vh] rounded-xl overflow-hidden shadow-2xl flex flex-col"
            >
              {/* Report Header */}
              <div className="bg-graphite text-snow p-6 flex justify-between items-center">
                <div>
                  <div className="font-clash font-semibold text-2xl flex items-center gap-1">
                    SnapSnag <span className="text-scanner text-xs">UK</span>
                  </div>
                  <div className="font-mono text-xs text-zinc mt-1">INSPECTION REPORT // REF: SS-2026-04</div>
                </div>
                <button onClick={() => setShowReport(false)} className="text-zinc hover:text-snow">
                  <X size={24} />
                </button>
              </div>
              
              {/* Report Content */}
              <div className="p-8 overflow-y-auto bg-snow text-void font-general flex-grow">
                <h2 className="text-3xl font-clash font-bold mb-6 text-void border-b-2 border-graphite pb-4">Snagging Inspection Report</h2>
                
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <h3 className="text-xs font-mono text-zinc uppercase mb-1">Property Detail</h3>
                    <p className="font-medium text-void">14 Oakwood Drive<br/>Milton Keynes, MK7 6AA</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-zinc uppercase mb-1">Inspection Summary</h3>
                    <p className="font-medium text-scanner">{activeImg.defects.length} Defects Found in {activeImg.name}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <img src={activeImg.url} alt="Room" className="w-full h-64 object-cover rounded-lg border border-steel" />
                </div>

                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-void">
                      <th className="py-2 text-xs font-mono uppercase">Defect</th>
                      <th className="py-2 text-xs font-mono uppercase">Severity</th>
                      <th className="py-2 text-xs font-mono uppercase">NHBC Ref</th>
                      <th className="py-2 text-xs font-mono uppercase">Action Req.</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeImg.defects.map(d => (
                      <tr key={d.id} className="border-b border-steel/20">
                        <td className="py-3 font-medium text-sm">{d.name}</td>
                        <td className="py-3">
                          <span className={cn(
                            "px-2 py-1 text-[10px] font-mono uppercase rounded text-snow",
                            d.severity === 'critical' ? 'bg-scanner' : d.severity === 'moderate' ? 'bg-amber-500' : 'bg-yellow-500'
                          )}>
                            {d.severity}
                          </span>
                        </td>
                        <td className="py-3 text-xs font-mono text-electric">{d.ref}</td>
                        <td className="py-3 text-sm text-zinc-600">{d.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Report Footer */}
              <div className="bg-graphite/5 border-t border-steel/20 p-4 flex justify-between items-center px-8">
                <span className="text-xs text-zinc font-mono">Generated by SnapSnag AI - Not a substitute for structural survey</span>
                <Button size="sm">Download PDF</Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
