import {Dimensions} from './Dimensions'
type Category= "Makeup" | "Skincare" | "Haircare";
type Brand = "L'Oréal" | "Maybelline" | "Nivea"

// src/interfaces/Product.ts
export interface Product{
    sku:number;
    name:string;
    brand:Brand;
    quantity:number;
    price:number;
    isActive:boolean;
    category:Category;
    imageUrl:string;
    createdAt:Date
    dimensions?:Dimensions
}

