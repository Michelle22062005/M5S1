// src/components/ProductCard.tsx
import { Product } from "../interfaces/Product";

interface ProductCardProps{
    product: Product;
}

export default function ProductCard({product}: ProductCardProps){
    return(
        <div style={{ border: "none", boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)" ,padding: "10px", margin: "10px", width: "300px"}}>
        <img src={product.imageUrl} alt={product.name} width="160" />
        <h3>{product.name}</h3>
        <p>Precio: ${product.price}</p>
        <p>Categoría: {product.category}</p>
        </div>
    );
}