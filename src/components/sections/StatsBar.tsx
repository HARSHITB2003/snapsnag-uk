import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Eye, Home, PoundSterling, Clock } from 'lucide-react';

function Counter({ end, duration = 2, prefix = "", suffix = "" }: { end: number, duration?: number, prefix?: string, suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        // easeOut cubic
        const easeOut = 1 - Math.pow(1 - progress, 3);
        setCount(Math.floor(easeOut * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

export function StatsBar() {
  return (
    <section className="bg-graphite border-y border-steel py-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-x-0 md:divide-x divide-steel">
        
        <div className="flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-2 mb-2">
            <Eye size={16} className="text-zinc" />
            <span className="font-mono text-2xl md:text-3xl text-snow font-bold">
              <Counter end={12847} />
            </span>
          </div>
          <span className="font-general text-sm text-zinc">Defects Detected</span>
        </div>

        <div className="flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-2 mb-2">
            <Home size={16} className="text-zinc" />
            <span className="font-mono text-2xl md:text-3xl text-snow font-bold">
              <Counter end={3200} suffix="+" />
            </span>
          </div>
          <span className="font-general text-sm text-zinc">Homes Scanned</span>
        </div>

        <div className="flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-2 mb-2">
            <PoundSterling size={16} className="text-zinc" />
            <span className="font-mono text-2xl md:text-3xl text-snow font-bold">
              <Counter prefix="£" end={1.9} suffix="M+" />
            </span>
          </div>
          <span className="font-general text-sm text-zinc">Saved in Repair Costs</span>
        </div>

        <div className="flex flex-col items-center justify-center text-center px-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock size={16} className="text-zinc" />
            <span className="font-mono text-2xl md:text-3xl text-snow font-bold">
              &lt; 60s
            </span>
          </div>
          <span className="font-general text-sm text-zinc">Average Scan Time</span>
        </div>

      </div>
    </section>
  );
}
