import { CalendarClock, RotateCcw, RefreshCw, Activity } from 'lucide-react';

export function Workflows() {
  return (
    <section className="py-20 bg-white px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:flex md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Workflows Detallados</h2>
            <p className="text-slate-600">
              n8n maneja la creación de contactos vía API. Los workflows de GHL se activan con triggers internos para maximizar la conversión.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WF01 */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 text-primary rounded-lg">
                <CalendarClock size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">WF01</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">12 Nodos</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">Appointment Reminder</h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4">Trigger: oportunidad entra etapa "APPOINTMENT"</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Wait 24h antes de cita</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Send SMS recordatorio</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Wait hasta 2h antes & Send Email/WA</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Track confirmación</li>
            </ul>
          </div>

          {/* WF02 */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-red-100 text-red-600 rounded-lg">
                <RotateCcw size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">WF02</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-600 border border-slate-200">10 Nodos</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">No-Show Recovery</h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4">Trigger: cita marcada como "no-show"</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Wait 2h cooling period</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Send SMS re-engagement</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Wait 24h & Send Email con valor</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500"></div> Move a "NURTURE" si no responde en 48h</li>
            </ul>
          </div>

          {/* WF03 */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary text-white rounded-lg">
                <RefreshCw size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-primary border border-primary/20">WF03</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold/20 text-gold border border-gold/20">Opción 2+</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">Meta Feedback Loop</h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4">Trigger: oportunidad entra "QUALIFIED" o "APPOINTMENT"</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Validar score ≥60</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Call Meta Graph API</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Add to Custom Audience "Qualified Leads"</li>
            </ul>
          </div>

          {/* WF04 */}
          <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary text-white rounded-lg">
                <Activity size={24} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary/20 text-primary border border-primary/20">WF04</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-gold/20 text-gold border border-gold/20">Opción 2+</span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mt-1">Conversion Events</h3>
              </div>
            </div>
            <p className="text-sm text-slate-600 mb-4">Trigger: oportunidad cambia de etapa</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Map etapa → evento Meta</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Send to Meta Conversions API</li>
              <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Track event_id para deduplicación</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
