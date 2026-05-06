export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Roberto Sánchez",
    role: "Empresario",
    text: "Gracias al equipo de Nieto & Asociados, logramos resolver una disputa contractual que parecía imposible. Su profesionalismo y conocimiento del derecho corporativo fueron clave para proteger los intereses de mi empresa.",
    rating: 5,
  },
  {
    id: 2,
    name: "Laura Méndez",
    role: "Particular",
    text: "La Dra. Rodríguez me acompañó en un proceso penal muy difícil. Siempre estuvo disponible para responder mis dudas y me explicó cada paso con claridad. Al final obtuvimos el resultado que esperábamos.",
    rating: 5,
  },
  {
    id: 3,
    name: "Familia Torres",
    role: "Clientes de Derecho Familiar",
    text: "El Lic. Morales manejó nuestro proceso de custodia con una sensibilidad y precisión excepcionales. Gracias a su asesoría, pudimos llegar a un acuerdo que pone siempre el bienestar de nuestros hijos primero.",
    rating: 5,
  },
];
