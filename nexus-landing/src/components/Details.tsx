import { CreditCard, ShieldCheck, ArrowRight } from 'lucide-react';

export function Details() {
  return (
    <section className="py-20 bg-slate-50 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Left Column */}
        <div>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Fases de Trabajo</h2>
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-primary text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                1
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900">Setup GHL (Sem 1-2)</h4>
                <p className="text-sm text-slate-600 mt-1">Configuración pipeline, workflows, integración webhooks n8n, custom fields.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 text-slate-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                2
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900">Testing (Sem 2-3)</h4>
                <p className="text-sm text-slate-600 mt-1">Validación con leads artificiales, pruebas flujo completo, ajustes workflows.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 text-slate-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                3
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900">Go-Live Piloto (Sem 3-4)</h4>
                <p className="text-sm text-slate-600 mt-1">Deploy 1ra propiedad real, monitoreo 48h, validación KPIs.</p>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-200 text-slate-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                4
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <h4 className="font-bold text-slate-900">Replicación (Sem 4+)</h4>
                <p className="text-sm text-slate-600 mt-1">Template snapshot validado, playbook replicación 15 min, handover.</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <CreditCard className="text-primary" size={24} />
              <h3 className="text-xl font-bold text-slate-900">Modalidades de Pago</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-700 mb-6">
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>100% Upfront</span>
                <span className="font-bold text-emerald-600">Sin recargo</span>
              </li>
              <li className="flex justify-between border-b border-slate-100 pb-2">
                <span>50% Inicio / 50% Pre-launch</span>
                <span className="font-bold text-slate-500">+5% recargo</span>
              </li>
              <li className="flex justify-between pb-2">
                <span>3 Cuotas mensuales (Opc 2 y 3)</span>
                <span className="font-bold text-slate-500">+10% recargo</span>
              </li>
            </ul>
            <p className="text-xs text-slate-500 italic">* 15% descuento en pago anual de la mensualidad.</p>
          </div>

          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="text-gold" size={24} />
              <h3 className="text-xl font-bold">Garantías</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">✓ Pipeline funcional según roadmap</li>
              <li className="flex items-center gap-2">✓ Replicación 15 minutos garantizada</li>
              <li className="flex items-center gap-2">✓ Integración n8n ↔ GHL bulletproof</li>
              <li className="flex items-center gap-2">✓ 30 días soporte intensivo post-launch</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Next Steps CTA */}
      <div className="max-w-4xl mx-auto mt-20 bg-primary rounded-3xl p-10 text-center text-white shadow-2xl shadow-primary/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <h2 className="text-3xl font-bold mb-4 relative z-10">¿Listo para arrancar?</h2>
        <p className="text-primary-100 mb-8 max-w-xl mx-auto relative z-10">
          Confirma la opción deseada y la modalidad de pago en nuestro grupo de WhatsApp para agendar la Kick-off call de 60 minutos.
        </p>
        <button className="bg-white text-primary font-bold py-4 px-8 rounded-xl shadow-lg hover:bg-slate-50 transition-all flex items-center gap-2 mx-auto relative z-10">
          Confirmar en WhatsApp <ArrowRight size={20} />
        </button>
        <p className="text-xs text-primary-200 mt-6 relative z-10">Validez de la cotización: 20 de marzo de 2026</p>
      </div>
    </section>
  );
}
