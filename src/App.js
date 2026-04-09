"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var jsx_runtime_1 = require("react/jsx-runtime");
var react_1 = __importDefault(require("react"));
var logo_svg_1 = __importDefault(require("./logo.svg"));
require("./App.css");
var ProductList_1 = __importDefault(require("./components/ProductList"));
var UserList_1 = __importDefault(require("./components/UserList"));
function App() {
    return ((0, jsx_runtime_1.jsxs)("div", { className: "App", children: [(0, jsx_runtime_1.jsx)("h1", { style: { marginBottom: "30px" }, children: "E-commerce Lite" }), (0, jsx_runtime_1.jsx)("section", { style: { marginBottom: "50px" }, children: (0, jsx_runtime_1.jsx)(ProductList_1.default, {}) }), (0, jsx_runtime_1.jsx)("section", { children: (0, jsx_runtime_1.jsx)(UserList_1.default, {}) })] }));
}
exports.default = App;
//# sourceMappingURL=App.js.map