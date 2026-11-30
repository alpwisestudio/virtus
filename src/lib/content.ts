export const contatti = {
  indirizzo: "Via Magenta 19",
  cap: "21013 Gallarate (VA)",
  telefono: "+39 0331 796508",
  tel: "tel:+390331796508",
  email: "[EMAIL SEGRETERIA]",
  segreteria: "Mar e gio 16:00–20:00 · Mer 16:00–18:30",
  facebook: "https://www.facebook.com/groups/945958308766958/",
  mappa: "https://www.openstreetmap.org/?mlat=45.65322&mlon=8.79314#map=18/45.65322/8.79314",
};

export const nav = [
  { label: "Discipline", href: "#discipline" },
  { label: "Orari", href: "#orari" },
  { label: "Storia", href: "#storia" },
  { label: "Contatti", href: "#contatti" },
];

export const discipline = [
  { nome: ["artistica", "femminile"], img: "/img/femminile.jpg", alt: "Ginnasta alle parallele asimmetriche", pos: "center 30%", bg: "#1E3A9E" },
  { nome: ["artistica", "maschile"], img: "/img/maschile.jpg", alt: "Ginnasta agli anelli", pos: "center 25%", bg: "#2B4BB8" },
  { nome: ["ginnastica", "ritmica"], img: "/img/ritmica.jpg", alt: "Ginnasta della ritmica con il cerchio", pos: "center", bg: "#3A5BCB" },
  { nome: ["corsi", "adulti"], img: "/img/tessuti.jpg", alt: "Acrobata sui tessuti aerei", pos: "center 30%", bg: "#0C2626" },
];

export const check = [
  "Gruppi per età e livello",
  "Dai 3 anni con il Baby gym",
  "Istruttori qualificati",
  "Palestra attrezzata per l’artistica",
  "Accesso all’agonistica su selezione",
];

export const giorni = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"] as const;

/** Corsi bambini 2026–2027, per fascia oraria: una cella per giorno (lun → sab). */
export const orari: { ora: string; celle: string[] }[] = [
  { ora: "9:00", celle: ["", "", "", "", "", "Baby gym 3–5"] },
  { ora: "16:00", celle: ["", "Baby gym 3–5", "Baby gym 3–5 · 16:10", "Baby gym 3–5", "Baby gym 3–5", ""] },
  { ora: "17:00", celle: ["Formativa 6–8", "Formativa", "Formativa 6–8", "Formativa 6–8", "Formativa", ""] },
  { ora: "18:00", celle: ["Formativa 9–12", "Formativa", "Formativa 9–12", "Formativa 9–12", "Formativa", ""] },
];

export const faq = [
  { q: "Da che età si può iniziare?", a: "Dai 3 anni con il Baby gym; dai 6 anni con la ginnastica formativa." },
  { q: "Come si accede all’agonistica?", a: "Pre-agonistica e agonistica Silver e Gold sono riservate ai ginnasti selezionati dallo staff tecnico." },
  { q: "Ci sono corsi per adulti?", a: "Sì: Acro fit, Acro gym, tessuti aerei, soft pilates e allenamento funzionale." },
  { q: "Come ci si iscrive?", a: "In segreteria, in Via Magenta 19: martedì e giovedì 16:00–20:00, mercoledì 16:00–18:30." },
  { q: "Dove si trova la palestra?", a: "In Via Magenta 19, nel centro di Gallarate, tra Via Ercole Ferrario e Via Galilei." },
  { q: "Posso destinare il 5x1000 alla Virtus?", a: "Sì, indicando il codice fiscale della società: [CODICE FISCALE]." },
];

export const sponsor = ["Ingrover", "Happy Dog", "Happy4Pets", "Italian Cereals"];
