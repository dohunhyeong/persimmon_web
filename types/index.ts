export interface ProductPackage {
  id: string;
  name: string;
  weight: string;
  price: number;
  originalPrice?: number;
  description: string;
  highlights: string[];
  imagePath: string;
  isPopular?: boolean;
  shippingNote: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "persimmon" | "farm" | "harvest" | "packaging";
}

export interface ContactInfo {
  phone: string;
  address: string;
  businessHours: string;
  accountBank: string;
  accountNumber: string;
  accountHolder: string;
}
