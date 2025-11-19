export enum ViewState {
  HOME = 'HOME',
  ABOUT = 'ABOUT',
  CUISINE = 'CUISINE',
  MAP = 'MAP',
  PRICE_CHECK = 'PRICE_CHECK',
  COMMUNITY = 'COMMUNITY',
  BUSINESS = 'BUSINESS',
  CONTACT = 'CONTACT'
}

export interface WeatherInfo {
  day: string;
  temp: number;
  condition: string;
  icon: string;
}

export interface Itinerary {
  title: string;
  description: string;
  timeOfDay: string;
  activity: string;
}

export interface PriceCheckResult {
  productName: string;
  averagePrice: string;
  priceRange: string;
  trustedSellers: string[];
  advice: string;
}

export interface PlaceInfo {
  name: string;
  address: string;
  rating?: string;
  description?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  googleMapsUri?: string;
}

export interface Review {
  id: number;
  author: string;
  rating: number;
  content: string;
  shopName: string;
  date: string;
}
