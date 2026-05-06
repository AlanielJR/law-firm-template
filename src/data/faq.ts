export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 1,
    question: "¿Cuánto cuesta la primera consulta?",
    answer:
      "La primera consulta es completamente gratuita y sin compromiso. Queremos conocer su situación, evaluar su caso y explicarle las opciones disponibles antes de tomar cualquier decisión en conjunto.",
  },
  {
    id: 2,
    question: "¿Cuánto tiempo puede tomar mi caso?",
    answer:
      "El tiempo varía según la complejidad y el área del derecho. Un caso laboral sencillo puede resolverse en meses, mientras que litigios civiles o penales complejos pueden extenderse a uno o más años. En su consulta le daremos una estimación realista basada en su situación específica.",
  },
  {
    id: 3,
    question: "¿Ofrecen representación en todo el país?",
    answer:
      "Sí. Aunque nuestra oficina principal está en Ciudad de Panamá, contamos con una red de abogados asociados en las principales provincias de la República de Panamá. Para casos fuera de nuestra área de cobertura directa, evaluamos cada situación individualmente.",
  },
  {
    id: 4,
    question: "¿Cómo funcionan los honorarios?",
    answer:
      "Manejamos diferentes esquemas de honorarios según el tipo de caso: honorarios fijos, por hora, o en casos específicos, honorarios de contingencia (un porcentaje del monto recuperado). Todo se discute y acuerda de forma transparente antes de comenzar.",
  },
  {
    id: 5,
    question: "¿Puedo agendar una consulta en línea?",
    answer:
      "Sí. Ofrecemos consultas presenciales en nuestra oficina y también consultas por videollamada. Puede agendar su cita directamente en nuestro sistema de reservas en línea, eligiendo el horario que mejor le convenga.",
  },
  {
    id: 6,
    question: "¿Qué documentos debo llevar a mi primera consulta?",
    answer:
      "Dependiendo del tipo de caso, los documentos varían. En general, es útil traer identificación oficial, contratos o acuerdos relevantes, correspondencia relacionada con el problema y cualquier documento que haya recibido de autoridades o de la contraparte. Si no está seguro, escríbanos y le indicamos exactamente qué necesita.",
  },
  {
    id: 7,
    question: "¿Mis datos y caso son confidenciales?",
    answer:
      "Absolutamente. El secreto profesional es uno de los pilares de nuestra práctica. Toda la información que usted nos comparte está protegida por el deber de confidencialidad del abogado y nunca será compartida con terceros sin su consentimiento.",
  },
];
