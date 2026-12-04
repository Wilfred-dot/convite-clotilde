export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://convite-clotilde-75.vercel.app";

export const EVENT = {
  fullName: "Clotilde Fortunato de Noronha Pereira",
  age: 75,
  startISO: "2026-12-27T12:30:00+02:00",
  place: "Casa da Celia",
  address: "Entrada do Machute, Bairro do Aeroporto, Beira",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=-19.788026117269208,34.893501576364365",
  rsvpPhone: "258875112320",
  contacts: [
    { name: "Celia", tel: "+258860466777", display: "86 046 6777" },
    { name: "Ita", tel: "+258875112320", display: "87 511 2320" },
  ],
};

export const wa = (phone: string, text: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
