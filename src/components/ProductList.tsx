// src/components/ProductList.tsx
import { products } from "../data/data";
import ProductCard from "./ProductCard";

export default function ProductList(){
    return(
        <div style={{
            display:"grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            padding:"20px",
        }}>
            <h2 style={{ gridColumn: "1 / -1"}}>Lista de Productos</h2>

            {products.map((products) =>(
                <ProductCard key={products.sku} product={products} />
            ))}
        </div>
    );
}