import { Check } from 'lucide-react';

export function Pricing() {
  return (
    <section id="opciones" className="py-20 bg-slate-900 text-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">3 Opciones de Implementación</h2>
          <p className="text-slate-400 max-w-2xl mx-auto">Elige el nivel de automatización que mejor se adapte a la etapa actual de tu negocio.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* MVP */}
          <div className="bg-card-dark rounded-2xl p-8 border border-border-dark flex flex-col">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Validación Rápida</span>
              <h3 className="text-2xl font-bold mb-2">MVP</h3>
              <p className="text-sm text-slate-400 mb-6">Sistema corto con inversión mínima.</p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-black">$2,286</span>
                <span className="text-slate-400 text-sm">pago único</span>
              </div>
              <p className="text-sm text-slate-400">+$250/mes mantenimiento</p>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
              <p className="text-xs font-bold text-slate-300 mb-2">INCLUYE:</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-primary shrink-0 mt-0.5"/> Pipeline 6 etapas</li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-primary shrink-0 mt-0.5"/> <strong>2 Workflows Core</strong></li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-primary shrink-0 mt-0.5"/> n8n usa API GHL directa</li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-primary shrink-0 mt-0.5"/> Snapshot maestro</li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-primary shrink-0 mt-0.5"/> 2 sesiones capacitación</li>
              </ul>
            </div>
            
            <div className="mt-auto">
              <p className="text-xs text-slate-500 mb-4">Timeline: 2-3 semanas</p>
              <button className="w-full py-3 rounded-lg border border-slate-600 text-sm font-bold hover:bg-slate-800 transition-all">
                Seleccionar MVP
              </button>
            </div>
          </div>

          {/* MEDIO (Recomendado) */}
          <div className="bg-card-dark rounded-2xl p-8 border-2 border-primary relative flex flex-col transform md:-translate-y-4 shadow-2xl shadow-primary/20">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase shadow-md">
              RECOMENDADO
            </div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-primary mb-2 block">Balance Perfecto</span>
              <h3 className="text-2xl font-bold mb-2">SISTEMA MEDIO</h3>
              <p className="text-sm text-slate-400 mb-6">Funcionalidad completa e inversión óptima.</p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-black text-white">$3,833</span>
                <span className="text-slate-400 text-sm">pago único</span>
              </div>
              <p className="text-sm text-slate-400">+$360/mes mantenimiento</p>
            </div>
            
            <div className="bg-primary/10 rounded-lg p-4 mb-6 border border-primary/20">
              <p className="text-xs font-bold text-white mb-2">TODO LO DEL MVP, MÁS:</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-slate-200"><Check size={16} className="text-primary shrink-0 mt-0.5"/> <strong>4 Workflows Totales</strong></li>
                <li className="flex items-start gap-2 text-sm text-slate-200"><Check size={16} className="text-primary shrink-0 mt-0.5"/> Meta Feedback Loop</li>
                <li className="flex items-start gap-2 text-sm text-slate-200"><Check size={16} className="text-primary shrink-0 mt-0.5"/> Conversion Events API</li>
                <li className="flex items-start gap-2 text-sm text-slate-200"><Check size={16} className="text-primary shrink-0 mt-0.5"/> <strong>Dashboard KPIs en GHL</strong></li>
                <li className="flex items-start gap-2 text-sm text-slate-200"><Check size={16} className="text-primary shrink-0 mt-0.5"/> 3 sesiones capacitación</li>
              </ul>
            </div>
            
            <div className="mt-auto">
              <p className="text-xs text-slate-400 mb-4">Timeline: 3-4 semanas</p>
              <button className="w-full py-3 rounded-lg bg-primary text-white text-sm font-bold hover:bg-primary-dark transition-all shadow-md">
                Elegir Recomendado
              </button>
            </div>
          </div>

          {/* COMPLETO */}
          <div className="bg-card-dark rounded-2xl p-8 border border-border-dark flex flex-col">
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2 block">Enterprise</span>
              <h3 className="text-2xl font-bold mb-2">COMPLETO</h3>
              <p className="text-sm text-slate-400 mb-6">Automatización total + redundancia.</p>
              <div className="flex items-baseline gap-1 mb-1">
                <span className="text-4xl font-black">$5,028</span>
                <span className="text-slate-400 text-sm">pago único</span>
              </div>
              <p className="text-sm text-slate-400">+$440/mes mantenimiento</p>
            </div>
            
            <div className="bg-slate-800/50 rounded-lg p-4 mb-6">
              <p className="text-xs font-bold text-slate-300 mb-2">TODO LO ANTERIOR, MÁS:</p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-gold shrink-0 mt-0.5"/> <strong>7 Workflows Totales</strong></li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-gold shrink-0 mt-0.5"/> Nurture Sequence (Largo plazo)</li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-gold shrink-0 mt-0.5"/> Re-engagement (Leads fríos)</li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-gold shrink-0 mt-0.5"/> A/B Testing Framework</li>
                <li className="flex items-start gap-2 text-sm text-slate-300"><Check size={16} className="text-gold shrink-0 mt-0.5"/> Chatbot WhatsApp Backup</li>
              </ul>
            </div>
            
            <div className="mt-auto">
              <p className="text-xs text-slate-500 mb-4">Timeline: 5-6 semanas</p>
              <button className="w-full py-3 rounded-lg border border-slate-600 text-sm font-bold hover:bg-slate-800 transition-all">
                Seleccionar Completo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
