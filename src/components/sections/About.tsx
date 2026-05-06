import { attorneys } from "@/data/attorneys";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CheckCircle } from "lucide-react";

const values = [
  "Confidencialidad absoluta en todos los casos",
  "Comunicación clara y transparente",
  "Defensa estratégica orientada a resultados",
  "Honorarios justos y sin sorpresas",
];

export function About() {
  return (
    <section id="nosotros" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top section: firm description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-20">
          <div>
            <SectionHeader
              title="Nuestra Firma"
              subtitle=""
              centered={false}
            />
            <p className="mt-6 text-chocolate-mid leading-relaxed">
              Nieto &amp; Asociados fue fundada en 2004 con un propósito claro:
              brindar acceso a una representación legal de primer nivel en
              Ciudad de Panamá, con la atención personalizada que cada caso
              merece. A lo largo de más de dos décadas, hemos construido una
              reputación basada en la excelencia, la ética y los resultados.
            </p>
            <p className="mt-4 text-chocolate-mid leading-relaxed">
              Nuestro equipo multidisciplinario trabaja de forma coordinada para
              ofrecer soluciones integrales, ya sea en un proceso judicial
              complejo o en la estructuración de un contrato empresarial.
            </p>

            <ul className="mt-8 space-y-3">
              {values.map((v) => (
                <li key={v} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" />
                  <span className="text-chocolate-dark text-sm">{v}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats box */}
          <div className="bg-chocolate p-10 relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
            <h3 className="font-heading text-2xl font-bold text-white mb-8">
              Por qué elegirnos
            </h3>
            <div className="grid grid-cols-2 gap-8">
              {[
                { value: "2004", label: "Año de fundación" },
                { value: "+20", label: "Años en el mercado" },
                { value: "+1,500", label: "Casos resueltos" },
                { value: "6", label: "Áreas de práctica" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-heading text-4xl font-bold text-gold">
                    {s.value}
                  </div>
                  <div className="text-white/60 text-sm mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-white/10">
              <p className="text-white/70 text-sm italic leading-relaxed">
                &ldquo;Nuestra misión es que cada cliente se sienta respaldado,
                informado y representado con la excelencia que su caso merece.&rdquo;
              </p>
              <p className="mt-3 text-gold text-sm font-semibold">
                — Licda. Kimberly Nieto, Socia Fundadora
              </p>
            </div>
          </div>
        </div>

        {/* Attorneys */}
        <SectionHeader
          title="Nuestro Equipo"
          subtitle="Profesionales especializados con años de experiencia en sus respectivas áreas del derecho."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {attorneys.map((attorney) => (
            <div
              key={attorney.id}
              className="bg-white border border-chocolate/10 p-8 hover:shadow-lg hover:shadow-gold/5 transition-all duration-300 group"
            >
              {/* Avatar */}
              <div className="w-16 h-16 bg-chocolate flex items-center justify-center mb-5 group-hover:bg-gold transition-colors duration-300">
                <span className="font-heading text-xl font-bold text-gold group-hover:text-chocolate-dark transition-colors duration-300">
                  {attorney.initials}
                </span>
              </div>

              <div className="h-0.5 w-8 bg-gold mb-4" />

              <h3 className="font-heading text-xl font-bold text-chocolate-dark">
                {attorney.name}
              </h3>
              <p className="text-gold text-sm font-semibold mt-1">
                {attorney.title}
              </p>
              <p className="text-chocolate-mid text-xs uppercase tracking-wider mt-1 mb-4">
                {attorney.specialty}
              </p>
              <p className="text-chocolate-mid text-sm leading-relaxed">
                {attorney.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
