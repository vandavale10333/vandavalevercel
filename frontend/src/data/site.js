export const SITE = {
  name: "Vanda Vale | Solicitadora",
  shortName: "Vanda Vale",
  role: "Solicitadora",
  cedula: "10333",
  phone: "939088952",
  phoneDisplay: "939 088 952",
  whatsappUrl:
    "https://wa.me/351939088952?text=Ol%C3%A1%2C%20gostaria%20de%20obter%20mais%20informa%C3%A7%C3%B5es%20sobre%20os%20seus%20servi%C3%A7os.",
  email: "Vandavale10333@osae.pt",
  address: "Rua Doutor Agostinho Tinoco, Lote 7, 1.º Esq.",
  postalCode: "2400-084 Leiria",
  city: "Leiria",
  schedule: "09h00 às 19h00",
  scheduleDays: "Segunda a Sexta",
  linkedin:
    "https://pt.linkedin.com/in/vanda-vale-8ba810208?trk=people-guest_people_search-card",
  livroReclamacoes: "https://www.livroreclamacoes.pt/Inicio/",
  mapsEmbed:
    "https://www.google.com/maps?q=Rua+Doutor+Agostinho+Tinoco,+Lote+7,+2400-084+Leiria,+Portugal&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Rua+Doutor+Agostinho+Tinoco+Lote+7+2400-084+Leiria",
  baseUrl: process.env.REACT_APP_BACKEND_URL || "",
  languages: ["Português", "Inglês", "Espanhol"],
};

export const TIME_SLOTS = [
  "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00",
];

export const CONSULTATION_TYPES = [
  { value: "presencial", label: "Consulta Presencial", description: "No escritório, em Leiria" },
  { value: "online", label: "Consulta Online", description: "Por videochamada, em todo o país" },
  { value: "telefonica", label: "Consulta Telefónica", description: "Por chamada telefónica" },
];
