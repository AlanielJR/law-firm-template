export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 1,
    icon: "Scale",
    title: "Derecho Civil",
    description:
      "Asesoría en contratos, responsabilidad civil, sucesiones, herencias y resolución de disputas entre particulares con enfoque en proteger sus intereses.",
  },
  {
    id: 2,
    icon: "Shield",
    title: "Derecho Penal",
    description:
      "Defensa penal sólida ante cualquier proceso criminal. Representación desde la investigación hasta la sentencia, garantizando sus derechos en todo momento.",
  },
  {
    id: 3,
    icon: "Briefcase",
    title: "Derecho Laboral",
    description:
      "Protección de trabajadores y empresas: despidos injustificados, prestaciones, contratos laborales y representación ante tribunales del trabajo.",
  },
  {
    id: 4,
    icon: "Heart",
    title: "Derecho Familiar",
    description:
      "Acompañamiento en divorcios, custodia de menores, pensión alimenticia, adopciones y todos los asuntos que afectan a su familia.",
  },
  {
    id: 5,
    icon: "Building2",
    title: "Derecho Corporativo",
    description:
      "Constitución de empresas, fusiones y adquisiciones, contratos mercantiles, gobierno corporativo y cumplimiento normativo empresarial.",
  },
  {
    id: 6,
    icon: "Home",
    title: "Derecho Inmobiliario",
    description:
      "Compraventa de inmuebles, arrendamientos, regularización de propiedades, litigios por posesión y asesoría en transacciones inmobiliarias.",
  },
];
