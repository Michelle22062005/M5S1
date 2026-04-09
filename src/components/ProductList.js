"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ProductList;
var jsx_runtime_1 = require("react/jsx-runtime");
// src/components/ProductList.tsx
var data_1 = require("../data/data");
var ProductCard_1 = __importDefault(require("./ProductCard"));
function ProductList() {
    return ((0, jsx_runtime_1.jsxs)("div", { style: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            padding: "20px",
        }, children: [(0, jsx_runtime_1.jsx)("h2", { style: { gridColumn: "1 / -1" }, children: "Lista de Productos" }), data_1.products.map(function (products) { return ((0, jsx_runtime_1.jsx)(ProductCard_1.default, { product: products }, products.sku)); })] }));
}
//# sourceMappingURL=ProductList.js.map