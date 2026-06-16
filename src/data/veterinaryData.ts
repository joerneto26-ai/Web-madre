// Data file for Camila Silva - Técnica Veterinaria landing page

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Lucide icon reference
  category: string;
  popular?: boolean;
}

export interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  avatarUrl: string;
  rating: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  iconName: string;
}

export interface MascotCategory {
  id: string;
  title: string;
  description: string;
  iconName: string;
  imageUrl: string;
  specs: string[];
}

export const VET_DATA = {
  name: "Camila Silva",
  profession: "Técnica Veterinaria Independiente",
  tagline: "Cuidado preventivo y atención cercana para perros y gatos.",
  phone: "525512345678", // Example Mexican phone number (formatted with country code)
  location: "CDMX / Zona Poniente & Sur",
  schedule: "Lunes a Sábado, 9:00 AM - 7:00 PM",
  instagram: "@camilasocialvet",
  facebook: "CamilaSilvaVet",
  email: "hola@camilavet.com",
  address: "CDMX, Polanco",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15051.215334354066!2d-99.1969076!3d19.4326077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d2021ff79c9e57%3A0x9b5c7e3a99e9d2d4!2sPolanco%2C%20Ciudad%20de%20M%C3%A9xico!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "consulta-general",
    title: "Consulta General & Valoración",
    description: "Evaluación integral de constantes fisiológicas, peso, hidratación y estado general para mantener a tu mascota sana.",
    iconName: "Stethoscope",
    category: "Básico",
    popular: true
  },
  {
    id: "vacunas-prev",
    title: "Esquema de Vacunación",
    description: "Aplicación de vacunas esenciales y refuerzos según la edad y estilo de vida de tu perro o gato.",
    iconName: "Syringe",
    category: "Prevención"
  },
  {
    id: "desparasitacion",
    title: "Desparasitación Interna y Externa",
    description: "Tratamientos seguros y personalizados contra parásitos intestinales, pulgas y garrapatas.",
    iconName: "HeartPulse",
    category: "Prevención"
  },
  {
    id: "curaciones",
    title: "Curaciones Básicas & Vendajes",
    description: "Limpieza y desinfección de heridas superficiales, retiro de puntos, raspaduras y vendajes protectores.",
    iconName: "ShieldCheck",
    category: "Cuidados"
  },
  {
    id: "revision-piel",
    title: "Monitoreo de Piel & Pelaje",
    description: "Detección temprana de dermatitis, resequedad o problemas cutáneos, y recomendación de baños medicados.",
    iconName: "Sparkles",
    category: "Cuidados"
  },
  {
    id: "corte-unas",
    title: "Corte de Uñas Seguro",
    description: "Cuidado higiénico de las garras para evitar torceduras, dolor o entierro de uñas, especial para mascotas nerviosas.",
    iconName: "PawPrint",
    category: "Higiene"
  },
  {
    id: "limpieza-oidos",
    title: "Limpieza Higiénica de Oídos",
    description: "Remoción suave de cerumen y suciedad externa para prevenir otitis molestas o infecciones.",
    iconName: "CheckCircle2",
    category: "Higiene"
  },
  {
    id: "orientacion-nutricional",
    title: "Orientación Nutricional",
    description: "Consejos para elegir el alimento ideal según su etapa de vida, control de sobrepeso o alergias leves.",
    iconName: "CalendarCheck",
    category: "Bienestar"
  },
  {
    id: "post-tratamiento",
    title: "Seguimiento Post-Tratamiento",
    description: "Acompañamiento, administración de medicamentos recetados por su veterinario y reporte de evolución.",
    iconName: "Clock",
    category: "Bienestar",
    popular: true
  }
];

export const TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "t1",
    name: "María G.",
    role: "Familia de Mila · Pug",
    text: "“Trató a mi perrita Mila con mucha paciencia. Mila suele ponerse muy nerviosa con las agujas, pero Camila supo cómo tranquilizarla con premios y mimos. Me explicó todo muy claro.”",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    id: "t2",
    name: "Carlos R.",
    role: "Familia de Simba · Gato Mestizo",
    text: "“Me ayudó muchísimo con el seguimiento del esquema de vacunas y desparasitación de mi gato Simba. Es súper puntual y responsable, además de que te da consejos geniales para cuidar su alimentación.”",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    rating: 4.5
  },
  {
    id: "t3",
    name: "Fernanda L.",
    role: "Familia de Toby · Golden Retriever",
    text: "“Muy amable, súper puntual y profesional en cada visita. Me dio una confianza increíble desde el primer momento. El seguimiento de curación que le dio a la patita de Toby fue excelente.”",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    rating: 5
  },
  {
    id: "t4",
    name: "Andrea V.",
    role: "Familia de Luna · Beagle",
    text: "“Llegué muy nerviosa porque Luna se pone agresiva con desconocidos, pero Camila tuvo una paciencia increíble. Mi perrita se dejó revisar sin problema gracias a su trato suave y respetuoso. Ahora es nuestra veterinaria de cabecera.”",
    avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    rating: 4
  },
  {
    id: "t5",
    name: "Roberto M.",
    role: "Familia de Max · Husky",
    text: "“Camila nos salvó un domingo con un tema urgente de parásitos en Max. Llegó súper rápido, nos explicó todo con mucha calma y el seguimiento por WhatsApp fue de 10. Recomendadísima.”",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    rating: 5
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Escríbeme por WhatsApp",
    description: "Cuéntame qué le ocurre a tu consentido, su edad y tus necesidades específicas de atención o prevención.",
    iconName: "MessageCircle"
  },
  {
    number: "02",
    title: "Revisamos el caso",
    description: "Te indico brevemente si puedo ayudarte o si el cuadro requiere ir de inmediato a una clínica para estudios.",
    iconName: "BadgeCheck"
  },
  {
    number: "03",
    title: "Agendamos la atención",
    description: "Definimos juntos el horario, el servicio adecuado y la ubicación para visitarlos en la comodidad de su hogar.",
    iconName: "CalendarCheck"
  },
  {
    number: "04",
    title: "Doy seguimiento amable",
    description: "Te oriento detalladamente sobre los cuidados posteriores y quedo al pendiente de cómo evoluciona en los siguientes días.",
    iconName: "HeartPulse"
  }
];

export const MASCOTS_SERVED: MascotCategory[] = [
  {
    id: "m-perros",
    title: "Perros",
    description: "Atención preventiva y cuidados básicos adaptados a todas las razas y tamaños. Desde cachorros inquietos hasta perritos de la tercera edad que requieren paciencia extra.",
    iconName: "Dog",
    imageUrl: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600",
    specs: ["Vacunación y Refuerzos", "Control de Parásitos", "Corte de uñas & Higiene", "Manejo libre de estrés"]
  },
  {
    id: "m-gatos",
    title: "Gatos",
    description: "Revisión especializada de felinos respetando sus tiempos y espacios. Utilizo técnicas de manejo amigables para minimizar el estrés natural que les causa la manipulación.",
    iconName: "Cat",
    imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600",
    specs: ["Triple Felina & Rabia", "Desparasitaciones suaves", "Corte higiénico de garras", "Manejo Felino Amigable (Feline Friendly)"]
  },
  {
    id: "m-pequenas",
    title: "Mascotas pequeñas bajo valoración",
    description: "Orientación general y asistencia básica para conejos, hamsters u otros pequeños mamíferos del hogar. Previa plática para evaluar el caso puntual.",
    iconName: "Sparkles",
    imageUrl: "https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&q=80&w=600",
    specs: ["Asesoría de hábitat/nutrición", "Medición de peso y dentición", "Canalización con especialistas", "Cuidados básicos en casa"]
  }
];

export const TRUST_CARDS = [
  {
    title: "Atención cercana",
    description: "Trato paciente y empático para que tú y tu mascota se sientan en un ambiente familiar y completamente libres de miedos.",
    icon: "HeartPulse",
    bgColor: "bg-white",
    iconColor: "text-[#16A34A]"
  },
  {
    title: "Orientación clara",
    description: "Explicaciones sencillas y transparentes sobre cada cuidado, prevención y tratamiento para que tomes las mejores decisiones.",
    icon: "Stethoscope",
    bgColor: "bg-white",
    iconColor: "text-[#16A34A]"
  },
  {
    title: "Seguimiento responsable",
    description: "No te dejo solo. Hago un acompañamiento cercano después de la consulta para revisar de la mano su evolución exitosa.",
    icon: "Clock",
    bgColor: "bg-[#18312B]",
    iconColor: "text-[#22C55E]"
  }
];

export const getWhatsAppUrl = (customMsg?: string) => {
  const defaultMsg = "Hola Camila, me gustaría agendar una consulta o recibir orientación para mi mascota.";
  const text = encodeURIComponent(customMsg || defaultMsg);
  return `https://wa.me/${VET_DATA.phone}?text=${text}`;
};
