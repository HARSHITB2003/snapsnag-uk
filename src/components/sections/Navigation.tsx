import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-void border-b border-steel' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <span className="font-clash font-semibold text-2xl text-snow">SnapSnag</span>
          <span className="text-[10px] font-bold text-scanner align-top mt-[-10px] ml-0.5">UK</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-zinc hover:text-snow font-general font-medium text-sm transition-colors">How It Works</a>
          <a href="#demo" className="text-zinc hover:text-snow font-general font-medium text-sm transition-colors">Live Demo</a>
          <a href="#library" className="text-zinc hover:text-snow font-general font-medium text-sm transition-colors">Defect Library</a>
          <a href="#reports" className="text-zinc hover:text-snow font-general font-medium text-sm transition-colors">Reports</a>
        </div>

        <div className="hidden md:block">
          <Button size="sm" onClick={() => document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })}>Scan Your Home</Button>
        </div>

        <button
          className="md:hidden text-snow"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-void z-40 flex flex-col items-center justify-center gap-8 p-6 border-t border-steel">
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="text-snow font-clash text-2xl">How It Works</a>
          <a href="#demo" onClick={() => setMobileMenuOpen(false)} className="text-snow font-clash text-2xl">Live Demo</a>
          <a href="#library" onClick={() => setMobileMenuOpen(false)} className="text-snow font-clash text-2xl">Defect Library</a>
          <a href="#reports" onClick={() => setMobileMenuOpen(false)} className="text-snow font-clash text-2xl">Reports</a>
          <Button className="mt-4 w-full max-w-xs" onClick={() => {
            setMobileMenuOpen(false);
            document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' });
          }}>Scan Your Home</Button>
        </div>
      )}
    </nav>
  );
}
