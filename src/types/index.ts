export interface PropertyType {
  id: string;
  slug: string;
  title: string;
  description: string;
  type: "prodej" | "pronajem";
  price: number;
  area: number;
  disposition: string;
  floor: number | null;
  district: string;
  address: string;
  images: string[];
  videoUrl: string | null;
  isActive: boolean;
  specs: Record<string, string> | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface FilterState {
  type: "prodej" | "pronajem" | null;
  priceMin: number | null;
  priceMax: number | null;
  district: string[];
  areaMin: number | null;
  areaMax: number | null;
  disposition: string[];
}

export interface ReservationForm {
  propertyId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone?: string;
}

export interface InquiryForm {
  propertyId: string;
  category: string;
  name: string;
  email: string;
  message: string;
}
