export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Men' | 'Women';
  subcategory: string;
  description: string;
  images: string[];
  sizes: string[];
  isNew?: boolean;
  isTrending?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}
