import { ArrowRight, TrendingUp, BrainCircuit } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative pt-20 pb-16 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 mb-6">
            <span className="w-2 h-2 rounded-full bg-gold animate-pulse"></span>
            <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Resumen Ejecutivo Actualizado</span>
          </div>
          <h2 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
            Sistema <span className="text-primary">Minimal Dominance</span>
          </h2>
          <p className="text-slate-600 text-lg font-medium mb-8 max-w-xl leading-relaxed">
            Implementación de la <strong>Fase 4 (Pipeline de Cierre)</strong> en GoHighLevel para Jesús Cadena. Un sistema replicable en 15 minutos por propiedad nueva.
          </p>
          
          <div className="space-y-6 mb-10">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <TrendingUp size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Pipeline Automatizado</h3>
                <p className="text-sm text-slate-600">6 etapas con workflows integrados para maximizar conversión.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <BrainCircuit size={20} />
              </div>
              <div>
                <h3 className="font-bold text-slate-900">Integración n8n + IA</h3>
                <p className="text-sm text-slate-600">Conexión bidireccional directa con la API de GHL sin costos extra.</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <a href="#opciones" className="px-8 py-3 bg-primary text-white font-bold rounded-lg shadow-lg shadow-primary/20 hover:bg-primary-dark transition-all flex items-center gap-2">
              Ver Opciones de Inversión <ArrowRight size={18} />
            </a>
          </div>
        </div>
        
        <div className="relative z-10 lg:h-[500px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-gold/5 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 w-full max-w-md relative">
                <div className="absolute -top-4 -right-4 bg-gold text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">Objetivo</div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">El Reto</h3>
                <p className="text-slate-600 mb-6 text-sm leading-relaxed">
                    Recibir leads cualificados desde n8n, ingresarlos al Pipeline de GHL, ejecutar automatizaciones clave y proveer un Dashboard claro para que los Closers cierren ventas eficientemente.
                </p>
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-xs font-bold text-slate-500 uppercase">Tiempo de replicación</span>
                        <span className="text-sm font-bold text-primary">15 minutos</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full" style={{width: '100%'}}></div>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
