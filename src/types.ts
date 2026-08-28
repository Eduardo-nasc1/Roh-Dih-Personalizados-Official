export type ProductCategory = 'todos' | 'corporativo' | 'festas' | 'presentes';

export interface ProductItem {
  id: string;
  name: string;
  category: 'corporativo' | 'festas' | 'presentes';
  badge?: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  startingPrice: string;
  idealFor: string;
  iconName: string;
  popular?: boolean;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  roleOrOccasion: string;
  city: string;
  avatarText: string;
  avatarBg: string;
  stars: number;
  productOrdered: string;
  quote: string;
  date: string;
  isExample: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'producao' | 'pagamento' | 'entrega' | 'personalizacao';
}

export interface OfferKit {
  id: string;
  name: string;
  targetAudience: string;
  popular?: boolean;
  tag: string;
  items: string[];
  bonuses: string[];
  priceAnchor: string;
  specialPrice: string;
  priceCondition: string;
  whatsappMessage: string;
}

export interface QuoteCustomization {
  occasion: string;
  category: 'corporativo' | 'festas' | 'presentes';
  selectedProducts: string[];
  estimatedQuantity: number;
  notes: string;
}
