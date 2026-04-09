"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductCard;
var jsx_runtime_1 = require("react/jsx-runtime");
// src/components/ProductCard.tsx
var Product_1 = require("../interfaces/Product");
function ProductCard(_a) {
    var product = _a.product;
    return ((0, jsx_runtime_1.jsxs)("div", { style: { border: "none", boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)", padding: "10px", margin: "10px", width: "300px" }, children: [(0, jsx_runtime_1.jsx)("img", { src: product.imageUrl, alt: product.name, width: "160" }), (0, jsx_runtime_1.jsx)("h3", { children: product.name }), (0, jsx_runtime_1.jsxs)("p", { children: ["Precio: $", product.price] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Categor\u00EDa: ", product.category] })] }));
}
//# sourceMappingURL=ProductCard.js.map