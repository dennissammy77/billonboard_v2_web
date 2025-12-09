export interface Agency {
  _id: string;
  company_name: string;
  profile_photo_url: string;
  verification_status: boolean;
  account_suspension_status: boolean;
  // Add other fields as needed based on usage
  company_email?: string;
  company_mobile?: string;
  company_address?: string;
  company_website?: string;
  description?: string;
}
