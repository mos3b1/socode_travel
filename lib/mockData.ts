export interface MockPlace {
  id: number;
  name: string;
  city: string;
  state: string;
  category: string;
  rating: number;
  description: string;
  latitude: number;
  longitude: number;
  image: string;
}

export interface MockTrip {
  id: number;
  title: string;
  placeId: number;
  placeName: string;
  placeImage: string;
  departureCity: string;
  date: string;
  price: number;
  maxParticipants: number;
  currentParticipants: number;
  organizerName: string;
  description: string;
}

export interface MockState {
  id: number;
  name: string;
}

export interface MockUser {
  id: number;
  name: string;
  email: string;
  password?: string;
  stateId?: number;
}

export const mockPlaces: MockPlace[] = [
  {
    id: 1,
    name: "Cascade de Kefrida",
    city: "Bejaia",
    state: "Bejaia",
    category: "Waterfall",
    rating: 4.8,
    description:
      "Une magnifique cascade cachee dans les montagnes de Bejaia, entouree de forets de cedres.",
    latitude: 36.75,
    longitude: 5.05,
    image:
      "https://images.unsplash.com/photo-1564419320461-6870880221ad?w=800&q=80",
  },
  {
    id: 2,
    name: "Gorges de Kherrata",
    city: "Bejaia",
    state: "Bejaia",
    category: "Nature",
    rating: 4.7,
    description:
      "Des gorges spectaculaires creusees par l'oued Agrioun, un site naturel exceptionnel.",
    latitude: 36.52,
    longitude: 5.32,
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
  },
  {
    id: 3,
    name: "Timgad",
    city: "Batna",
    state: "Batna",
    category: "Ruins",
    rating: 4.9,
    description:
      "Ancienne ville romaine classee au patrimoine mondial de l'UNESCO, fondee en 100 apres J.C.",
    latitude: 35.48,
    longitude: 6.46,
    image:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
  },
  {
    id: 4,
    name: "Plage de Tigzirt",
    city: "Tizi Ouzou",
    state: "Tizi Ouzou",
    category: "Beach",
    rating: 4.6,
    description:
      "Une plage magnifique avec des eaux cristallines et un village cotier authentique.",
    latitude: 36.89,
    longitude: 4.12,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
  },
  {
    id: 5,
    name: "Tassili n'Ajjer",
    city: "Illizi",
    state: "Illizi",
    category: "Desert",
    rating: 5.0,
    description:
      "Parc national classe UNESCO, connu pour ses formations rocheuses et peintures rupestres.",
    latitude: 25.5,
    longitude: 9.0,
    image:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b09?w=800&q=80",
  },
  {
    id: 6,
    name: "Chrea Forest",
    city: "Blida",
    state: "Blida",
    category: "Nature",
    rating: 4.5,
    description:
      "Foret de cedres dans le parc national de Chrea, ideale pour la randonnee en hiver.",
    latitude: 36.43,
    longitude: 2.87,
    image:
      "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80",
  },
];

export const mockTrips: MockTrip[] = [
  {
    id: 1,
    title: "Weekend a Bejaia",
    placeId: 1,
    placeName: "Cascade de Kefrida",
    placeImage:
      "https://images.unsplash.com/photo-1564419320461-6870880221ad?w=800&q=80",
    departureCity: "Constantine",
    date: "2026-04-19",
    price: 1500,
    maxParticipants: 8,
    currentParticipants: 5,
    organizerName: "Hamza B.",
    description:
      "Road trip depuis Constantine jusqu'a la cascade de Kefrida. Transport inclus.",
  },
  {
    id: 2,
    title: "Decouverte de Timgad",
    placeId: 3,
    placeName: "Timgad",
    placeImage:
      "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80",
    departureCity: "Batna",
    date: "2026-04-26",
    price: 800,
    maxParticipants: 12,
    currentParticipants: 7,
    organizerName: "Sara M.",
    description:
      "Visite guidee des ruines romaines de Timgad avec guide local certifie.",
  },
  {
    id: 3,
    title: "Plage de Tigzirt",
    placeId: 4,
    placeName: "Plage de Tigzirt",
    placeImage:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
    departureCity: "Tizi Ouzou",
    date: "2026-05-03",
    price: 600,
    maxParticipants: 10,
    currentParticipants: 3,
    organizerName: "Youcef K.",
    description:
      "Journee plage a Tigzirt, depart tot le matin, retour le soir.",
  },
  {
    id: 4,
    title: "Aventure Tassili",
    placeId: 5,
    placeName: "Tassili n'Ajjer",
    placeImage:
      "https://images.unsplash.com/photo-1509316785289-025f5b846b09?w=800&q=80",
    departureCity: "Alger",
    date: "2026-05-15",
    price: 8500,
    maxParticipants: 6,
    currentParticipants: 2,
    organizerName: "Karim D.",
    description:
      "Expedition de 5 jours dans le Tassili n'Ajjer, camping sous les etoiles.",
  },
];

export const mockStates: MockState[] = [
  { id: 1, name: "Alger" },
  { id: 2, name: "Bejaia" },
  { id: 3, name: "Constantine" },
  { id: 4, name: "Batna" },
  { id: 5, name: "Tizi Ouzou" },
  { id: 6, name: "Annaba" },
  { id: 7, name: "Setif" },
  { id: 8, name: "Jijel" },
  { id: 9, name: "Illizi" },
  { id: 10, name: "Blida" },
];

export const mockUsers: MockUser[] = [
  { id: 1, name: "Rihla Demo", email: "demo@rihla.app", password: "123456", stateId: 1 },
];