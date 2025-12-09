export interface Billboard {
  _id: string;
  board_name: string;
  board_type: string;
  category: string;
  location: string;
  location_cord: {
    Latitude: number;
    Longitude: number;
  };
  price: number;
  description?: string;
  images?: string[];
  owner_id: string;
  owner_type: 'agency' | 'footsoldier';
  status: 'available' | 'booked' | 'unavailable';
  created_at?: string;
  updated_at?: string;
}

export interface BillboardSide {
  _id: string;
  billboard_id: string;
  side_name: string;
  price: number;
  status: 'available' | 'booked';
  images?: string[];
}

export interface BillboardFilters {
  location?: string;
  category?: string;
  board_type?: string;
  min_price?: number;
  max_price?: number;
}
