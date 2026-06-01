export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  enComment?: string;
  date: string;
  foodId: string;
}

export interface CulinaryItem {
  id: string;
  name: string;
  localName: string;
  category: 'Makanan Berat' | 'Makanan Ringan' | 'Minuman' | 'Oleh-oleh';
  description: string;
  flavorProfile: string[]; // e.g. ["Pedas", "Asam", "Gurih", "Manis"]
  ingredients: string[];
  history: string;
  image: string;
  halal: boolean | 'Non-Halal';
  priceRange: 'Murah' | 'Sedang' | 'Premium';
  estimatedPrice: string; // e.g. "Rp 15.000 - Rp 25.000"
  rating: number; // Average computed dynamically or starting point
  locations: CulinaryLocation[];
  en?: {
    name: string;
    localName: string;
    category: 'Makanan Berat' | 'Makanan Ringan' | 'Minuman' | 'Oleh-oleh' | string;
    description: string;
    flavorProfile: string[];
    ingredients: string[];
    history: string;
    priceRange: string;
    estimatedPrice: string;
  };
}

export interface CulinaryLocation {
  name: string;
  address: string;
  district: 'Taman Sari' | 'Bukit Intan' | 'Girimaya' | 'Pangkal Balam' | 'Rangkui' | 'Gabek' | 'Gerunggang';
  mapX: number; // percentage X on custom map SVG (0-100)
  mapY: number; // percentage Y on custom map SVG (0-100)
  gmapsUrl?: string;
  phone?: string;
  hours: string;
}

export interface FilterState {
  search: string;
  category: string;
  flavor: string;
  price: string;
  district: string;
  halalOnly: boolean;
}
