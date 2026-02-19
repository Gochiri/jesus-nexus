import { MousePointerClick, LayoutTemplate, Bot, GitMerge, Handshake } from 'lucide-react';

export function SystemFlow() {
  return (
    <section className="py-16 bg-slate-50 border-y border-slate-200 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Tu Sistema en Síntesis</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">El flujo completo de adquisición y cierre, destacando nuestra área de intervención.</p>
        </div>
        
        <div className="relative flex flex-col md:flex-row justify-between items-center w-full gap-8 md:gap-4">
          {/* Connector Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-200 -translate-y-1/2 z-0"></div>
          
          {/* Step 1 */}
          <div className="relative z-10 flex flex-col items-center w-full md:w-1/5">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center border-t-4 border-slate-300 mb-4">
              <MousePointerClick className="text-slate-400" size={28} />
            </div>
            <div className="text-center">
              <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Fase 1 (Tu Equipo)</span>
              <span className="text-sm font-bold text-slate-700">Meta Ads</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="relative z-10 flex flex-col items-center w-full md:w-1/5">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center border-t-4 border-slate-300 mb-4">
              <LayoutTemplate className="text-slate-400" size={28} />
            </div>
            <div className="text-center">
              <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Fase 2 (Tu Equipo)</span>
              <span className="text-sm font-bold text-slate-700">Landing Elementor</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="relative z-10 flex flex-col items-center w-full md:w-1/5">
            <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center border-2 border-slate-200 mb-4 relative">
              <Bot className="text-slate-600" size={32} />
              <div className="absolute -top-2 -right-2 bg-slate-800 text-white text-[8px] font-bold px-2 py-1 rounded-full">IA</div>
            </div>
            <div className="text-center">
              <span className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Fase 3 (Tu Equipo)</span>
              <span className="text-sm font-bold text-slate-800">n8n + WhatsApp</span>
            </div>
          </div>

          {/* Step 4 - OUR SCOPE */}
          <div className="relative z-10 flex flex-col items-center w-full md:w-1/5 transform md:scale-110">
            <div className="absolute -inset-4 bg-primary/10 rounded-full blur-xl -z-10"></div>
            <div className="w-20 h-20 rounded-2xl bg-primary shadow-xl shadow-primary/30 flex items-center justify-center border-t-4 border-gold mb-4 relative">
              <GitMerge className="text-white" size={32} />
              <div className="absolute -bottom-3 bg-gold text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider whitespace-nowrap">Aquí Entramos</div>
            </div>
            <div className="text-center">
              <span className="block text-[10px] font-bold text-primary uppercase mb-1">Fase 4 (Nosotros)</span>
              <span className="text-base font-extrabold text-primary">GHL Pipeline</span>
            </div>
          </div>

          {/* Step 5 */}
          <div className="relative z-10 flex flex-col items-center w-full md:w-1/5">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center border-t-4 border-gold mb-4">
              <Handshake className="text-gold" size={28} />
            </div>
            <div className="text-center">
              <span className="block text-[10px] font-bold text-gold uppercase mb-1">Fase 5 (Tus Agentes)</span>
              <span className="text-sm font-bold text-slate-800">Closers</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
