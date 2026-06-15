export type ApartmentCategory = "Studio" | "2 Rooms" | "Family" | "Penthouse";

export type Apartment = {
  id: number;
  category: ApartmentCategory;
  type: string;
  area: string;
  price: string;
  description: string;
  image: string;
};

export const apartments: Apartment[] = [
  {
    id: 1,
    category: "Studio",
    type: "Studio Suite",
    area: "42 m²",
    price: "from €185,000",
    description:
      "A refined private suite with floor-to-ceiling glazing, warm material finishes and integrated storage.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    category: "2 Rooms",
    type: "City Apartment",
    area: "68 m²",
    price: "from €295,000",
    description:
      "Balanced living and dining zones designed for quiet evenings above the city lights.",
    image:
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    category: "Family",
    type: "Family Residence",
    area: "104 m²",
    price: "from €470,000",
    description:
      "Generous family planning with a calm master suite, flexible rooms and courtyard-facing views.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    category: "Penthouse",
    type: "Penthouse",
    area: "186 m²",
    price: "price on request",
    description:
      "A private sky residence with panoramic terraces, gallery-scale interiors and bespoke detailing.",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
];
