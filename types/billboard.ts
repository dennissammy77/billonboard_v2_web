export interface Advertisement {
  _id: string;
  image_url: string;
  message: string;
  brand: string;
  season: string;
  category: string;
  billboard_id: Billboard;
  from_date: string;
  to_date: string;
}

export interface BillboardOwner {
  owner_id: string[];
  // Add other fields if necessary
}

export interface Billboard {
  _id: string;
  name_of_billboard: string;
  ad_agency_name: string;
  location: string;
  location_cord: {
    Latitude: string;
    Longitude: string;
  };
  bob_rating: number;
  img_placeholder?: string;
  advertisement_data: Advertisement[];
  currently_owned_by?: BillboardOwner;
  publish_status: boolean | string; // Adjust based on actual API response
  verification_status: boolean | string;
  suspension_status: boolean | string;
  // Add other fields as needed
}

export interface BillboardResponse {
  data: Billboard[];
  // Add pagination info if the API returns it in the root
}
