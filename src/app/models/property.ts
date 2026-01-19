export interface Property {
  id: number;
  title: string;
  price: number;
  location: string;
  imageUrl: string;
  beds: number;
  baths: number;
  sqft: number;
  description?: string;
}