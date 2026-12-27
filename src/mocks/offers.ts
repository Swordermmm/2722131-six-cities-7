export type OfferType = 'apartment' | 'room' | 'house' | 'hotel';

export type Host = {
    name: string;
    avatarUrl: string;
    isPro: boolean;
};

export type Location = {
  latitude: number;
  longitude: number;
  zoom: number;
};

export type City = {
  name: string;
  location: Location;
};

export type Offer = {
    id: string;
    title: string;
    type: OfferType;
    price: number;
    rating: number;
    city: City;
    location: Location;
    description: string;
    bedrooms: number;
    goods: string[];
    host: Host;
    images: string[];
    maxAdults: number;
    isFavorite: boolean;
    isPremium: boolean;
    previewImage: string;
};

const PARIS_CITY: City = {
  name: 'Paris',
  location: { latitude: 48.85661, longitude: 2.351499, zoom: 12 },
};

const COLOGNE_CITY: City = {
  name: 'Cologne',
  location: { latitude: 50.938361, longitude: 6.959974, zoom: 12 },
};

const BRUSSELS_CITY: City = {
  name: 'Brussels',
  location: { latitude: 50.846557, longitude: 4.351697, zoom: 12 },
};

const AMSTERDAM_CITY: City = {
  name: 'Amsterdam',
  location: { latitude: 52.37454, longitude: 4.897976, zoom: 12 },
};

const HAMBURG_CITY: City = {
  name: 'Hamburg',
  location: { latitude: 53.57532, longitude: 10.01534, zoom: 12 },
};

const DUSSELDORF_CITY: City = {
  name: 'Dusseldorf',
  location: { latitude: 51.225402, longitude: 6.776314, zoom: 12 },
};

export const CITIES: City[] = [
  BRUSSELS_CITY,
  PARIS_CITY,
  COLOGNE_CITY,
  AMSTERDAM_CITY,
  HAMBURG_CITY,
  DUSSELDORF_CITY,
]

export const offers: Offer[] = [
  {
    id: '1',
    title: 'Beautiful & luxurious studio at great location',
    type: 'apartment',
    price: 120,
    previewImage: 'img/apartment-01.jpg',
    isFavorite: false,
    isPremium: true,
    rating: 4.8,
    city: AMSTERDAM_CITY,
    location: { latitude: 52.3909553943508, longitude: 4.85309666406198, zoom: 16 },
    description: 'A quiet, cozy, and clean apartment in the very center of Amsterdam. Perfect for couples looking for a comfortable stay with easy access to all major attractions.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Heating', 'Kitchen', 'Cable TV', 'Washer', 'Coffee machine'],
    host: {
      name: 'Oliver Conner',
      avatarUrl: 'img/avatar-angelina.jpg',
      isPro: true,
    },
    images: [
      'img/apartment-01.jpg',
      'img/apartment-02.jpg',
      'img/apartment-03.jpg',
      'img/room.jpg',
      'img/house.jpg',
      'img/apartment-01.jpg',
    ],
    maxAdults: 2,
  },
  {
    id: '2',
    title: 'Canal View Prinsengracht',
    type: 'apartment',
    price: 132,
    previewImage: 'img/apartment-02.jpg',
    isFavorite: false,
    isPremium: false,
    rating: 4.5,
    city: AMSTERDAM_CITY,
    location: { latitude: 52.3909553943508, longitude: 4.929309666406198, zoom: 16 },
    description: 'Stunning views of the canal from this modern and fully equipped apartment. Enjoy your morning coffee by the window.',
    bedrooms: 2,
    goods: ['Heating', 'Wi-Fi', 'Washer', 'Kitchen', 'Coffee machine', 'Dishwasher', 'Towels'],
    host: {
      name: 'Sophie Laurent',
      avatarUrl: 'img/avatar-sophie.jpg',
      isPro: true,
    },
    images: [
      'img/apartment-02.jpg',
      'img/apartment-03.jpg',
      'img/room.jpg',
      'img/house.jpg',
    ],
    maxAdults: 4,
  },
  {
    id: '3',
    title: 'Wood and stone place',
    type: 'room',
    price: 80,
    previewImage: 'img/room.jpg',
    city: COLOGNE_CITY,
    location: { latitude: 50.950361, longitude: 6.961974, zoom: 16 },
    isFavorite: true,
    isPremium: false,
    rating: 4.2,
    description: 'Peaceful room in a shared apartment near the city center.',
    bedrooms: 1,
    goods: ['Wi-Fi', 'Towels'],
    host: { name: 'Max Power', avatarUrl: 'img/avatar-max.jpg', isPro: false },
    images: ['img/room.jpg'],
    maxAdults: 1,
  },
  {
    id: '4',
    title: 'Nice, cozy, warm big bed apartment',
    type: 'house',
    price: 180,
    previewImage: 'img/apartment-03.jpg',
    city: PARIS_CITY,
    location: { latitude: 48.86861, longitude: 2.342499, zoom: 16 },
    isFavorite: false,
    isPremium: true,
    rating: 4.9,
    description: 'A spacious house perfect for a family vacation in Paris.',
    bedrooms: 3,
    goods: ['Heating', 'Wi-Fi', 'Washer', 'Towels', 'Fridge'],
    host: { name: 'Jean Dupont', avatarUrl: 'img/avatar-jean.jpg', isPro: true },
    images: ['img/apartment-03.jpg', 'img/house.jpg'],
    maxAdults: 6,
  },
  {
    id: '5',
    title: 'Loft in Brussels center',
    type: 'apartment',
    price: 150,
    previewImage: 'img/apartment-01.jpg',
    city: BRUSSELS_CITY,
    location: { latitude: 50.846557, longitude: 4.361697, zoom: 16 },
    isFavorite: false,
    isPremium: true,
    rating: 4.6,
    description: 'Modern loft in the heart of Brussels.',
    bedrooms: 2,
    goods: ['Wi-Fi', 'Kitchen', 'Washer'],
    host: { name: 'Pierre Dubois', avatarUrl: 'img/avatar-max.jpg', isPro: false },
    images: ['img/apartment-01.jpg'],
    maxAdults: 3,
  },
  {
    id: '6',
    title: 'Hamburg harbor view',
    type: 'apartment',
    price: 200,
    previewImage: 'img/apartment-02.jpg',
    city: HAMBURG_CITY,
    location: { latitude: 53.55032, longitude: 10.00034, zoom: 16 },
    isFavorite: false,
    isPremium: false,
    rating: 4.3,
    description: 'Beautiful view of the harbor.',
    bedrooms: 2,
    goods: ['Wi-Fi', 'Heating'],
    host: { name: 'Hans Muller', avatarUrl: 'img/avatar-angelina.jpg', isPro: true },
    images: ['img/apartment-02.jpg'],
    maxAdults: 4,
  },
  {
    id: '7',
    title: 'Dusseldorf old town room',
    type: 'room',
    price: 70,
    previewImage: 'img/room.jpg',
    city: DUSSELDORF_CITY,
    location: { latitude: 51.230402, longitude: 6.786314, zoom: 16 },
    isFavorite: false,
    isPremium: false,
    rating: 3.8,
    description: 'Cozy room in the old town.',
    bedrooms: 1,
    goods: ['Wi-Fi'],
    host: { name: 'Klaus Schmidt', avatarUrl: 'img/avatar-max.jpg', isPro: false },
    images: ['img/room.jpg'],
    maxAdults: 1,
  },
];
