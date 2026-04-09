import { Dimensions } from './Dimensions';
type Category = "Makeup" | "Skincare" | "Haircare";
type Brand = "L'Oréal" | "Maybelline" | "Nivea";
export interface Product {
    sku: number;
    name: string;
    brand: Brand;
    quantity: number;
    price: number;
    isActive: boolean;
    category: Category;
    imageUrl: string;
    createdAt: Date;
    dimensions?: Dimensions;
}
export {};
//# sourceMappingURL=Product.d.ts.map