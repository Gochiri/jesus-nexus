import { CheckCircle2, XCircle } from 'lucide-react';

export function Scope() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Nuestro Scope (Solo GHL)</h2>
          <p className="text-slate-600">Claridad total sobre nuestras responsabilidades y las de tu equipo.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* SÍ Incluimos */}
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-emerald-100 p-2 rounded-lg text-emerald-600">
                <CheckCircle2 size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Lo que SÍ incluimos</h3>
            </div>
            <ul className="space-y-4">
              {[
                "Pipeline 6 etapas: NEW → QUALIFIED → APPOINTMENT → SHOWED → CLOSED → NURTURE",
                "Workflows automatizados (4, 6 o 9 según opción)",
                "Custom fields: score, presupuesto, timeline, intención",
                "Vistas/filtros para gestión",
                "Integración bidireccional n8n ↔ GHL (webhooks)",
                "Snapshot maestro replicable por propiedad",
                "Capacitación closers uso GHL",
                "Dashboard KPIs (Opción 2+)",
                "Soporte post-implementación"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NO Incluimos */}
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-slate-200 p-2 rounded-lg text-slate-500">
                <XCircle size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Lo que NO incluimos <span className="text-sm font-normal text-slate-500">(Tu equipo)</span></h3>
            </div>
            <ul className="space-y-4">
              {[
                "Meta Ads (tu equipo media buyer)",
                "Landing Elementor (tu equipo diseño)",
                "n8n workflows + Agentes IA (tu equipo técnico)",
                "Creativos/Videos (tu equipo producción)",
                "WhatsApp API (tu infraestructura)",
                "Hosting WordPress/Elementor"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <XCircle size={18} className="text-slate-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
