export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  imageUrl: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};
