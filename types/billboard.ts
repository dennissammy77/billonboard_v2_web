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
  bob_remark?: string;
  description?: string;
  img_placeholder?: string;
  advertisement_data: Advertisement[];
  listed_by?: {
    Name: string;
    lister_id: string;
    account_type: string;
  };
  currently_owned_by?: BillboardOwner;
  publish_status: boolean | string;
  verification_status: boolean | string;
  suspension_status: boolean | string;
  number_of_sides?: number;
  billboard_type?: string;
  ad_agency_email?: string;
  ad_agency_mobile?: string;
  ad_agency_address?: string;
  sides?: {
    ref_id: string | number;
    orientation: string;
  }[];
}

export interface BillboardResponse {
  data: Billboard[];
  // Add pagination info if the API returns it in the root
}
