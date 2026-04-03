export interface Tour {
  id: string;
  title: string;
  slug: string;
  image: string;
  gallery: string[];
  price: number;
  duration: string;
  rating: number;
  reviewsCount: number;
  destination: 'Hurghada' | 'Sharm El-Sheikh' | 'Cairo' | 'Luxor';
  category: 'Sea' | 'Desert' | 'Culture' | 'Luxury' | 'Transfer';
  shortDescription: string;
  description: string;
  highlights: string[];
  itinerary: { time: string; activity: string }[];
  included: string[];
  notIncluded: string[];
  languages: string[];
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  image: string;
  description: string;
  tourCount: number;
}

export interface Review {
  id: string;
  userName: string;
  userCountry: string;
  rating: number;
  comment: string;
  date: string;
  avatar: string;
}
