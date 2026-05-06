export interface Attorney {
  id: number;
  initials: string;
  name: string;
  title: string;
  specialty: string;
  bio: string;
}

export const attorneys: Attorney[] = [
  {
    id: 1,
    initials: "KN",
    name: "Licda. Kimberly Nieto",
    title: "Socia Fundadora",
    specialty: "Derecho Civil y Corporativo",
    bio: "Con más de 20 años de experiencia en Panamá, la Licda. Nieto ha liderado casos complejos de derecho civil y corporativo, representando a personas naturales, empresas nacionales e internacionales con excelencia y compromiso.",
  },
  {
    id: 2,
    initials: "EM",
    name: "Licda. Elkis Martínez",
    title: "Socia Fundadora",
    specialty: "Derecho Penal y Familiar",
    bio: "Especialista en defensa penal y derecho de familia con una trayectoria sólida en tribunales panameños. La Licda. Martínez es reconocida por su rigor estratégico, su dedicación al cliente y sus resultados favorables en casos de alta complejidad.",
  },
  {
    id: 3,
    initials: "RM",
    name: "Lic. Ricardo Méndez",
    title: "Asociado Senior",
    specialty: "Derecho Laboral e Inmobiliario",
    bio: "Con amplia experiencia en materia laboral e inmobiliaria en Panamá, el Lic. Méndez se distingue por su trato cercano con los clientes y su compromiso en encontrar soluciones prácticas y duraderas.",
  },
];
