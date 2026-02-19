import { Building2, Calendar, User } from 'lucide-react';

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg text-white">
            <Building2 size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-primary">NEXUS 360</h1>
            <p className="text-[10px] uppercase tracking-[0.2em] font-semibold text-gold">Mega Broker</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <div className="flex flex-col items-end">
            <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1"><User size={12}/> Preparado por</span>
            <span className="text-sm font-bold text-primary">GHL Team Latam</span>
          </div>
          <div className="h-8 w-px bg-slate-200"></div>
          <div className="flex flex-col items-end text-right">
            <span className="text-xs font-bold text-slate-500 uppercase flex items-center gap-1"><Calendar size={12}/> Fecha</span>
            <span className="text-sm font-bold text-primary">18 Feb 2026</span>
          </div>
        </div>
      </div>
    </header>
  );
}
