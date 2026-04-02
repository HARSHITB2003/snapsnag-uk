export function Footer() {
  return (
    <footer className="bg-void border-t border-steel relative overflow-hidden">
      {/* Animated top border */}
      <div className="absolute top-0 left-0 w-[200%] h-[1px] bg-gradient-to-r from-transparent via-electric to-scanner animate-[crt-scroll_5s_linear_infinite]" style={{ transform: 'translateX(0)', animation: 'dash-flow 3s linear infinite' }} />
      <div className="absolute top-0 left-0 w-full h-[1px] overflow-hidden">
         <div className="w-[50%] h-full bg-gradient-to-r from-electric to-scanner opacity-50 absolute top-0 left-0 animate-[dash-flow_3s_linear_infinite]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-1 mb-1">
            <span className="font-clash font-semibold text-xl text-snow">SnapSnag</span>
            <span className="text-[8px] font-bold text-scanner align-top mt-[-8px] ml-0.5">UK</span>
          </div>
          <span className="font-mono text-[10px] text-zinc uppercase tracking-wider">AI-Powered Building Inspection</span>
        </div>

        <div className="flex gap-6 font-general text-sm text-zinc">
          <a href="#how-it-works" className="hover:text-snow transition-colors">How It Works</a>
          <a href="#demo" className="hover:text-snow transition-colors">Demo</a>
          <a href="#library" className="hover:text-snow transition-colors">Library</a>
        </div>

        <div className="text-xs font-mono text-zinc/60 text-center md:text-right">
          Built by Harshit Baldota<br/>
          Day 7 of #30DaysChallenge
        </div>
      </div>

      <div className="border-t border-steel/30 py-6 text-center px-6">
        <p className="text-[10px] font-general text-zinc/40 max-w-4xl mx-auto leading-relaxed">
          SnapSnag provides AI-assisted visual defect detection only. Results should be verified by qualified professionals. Not a substitute for structural surveys, gas safety checks, or electrical inspections. Always refer to your NHBC warranty documentation.
        </p>
      </div>
    </footer>
  );
}
