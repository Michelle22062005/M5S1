"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = UserCard;
var jsx_runtime_1 = require("react/jsx-runtime");
// src/components/UserCard.tsx
var User_1 = require("../interfaces/User");
function UserCard(_a) {
    var user = _a.user;
    return ((0, jsx_runtime_1.jsxs)("div", { style: {
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "15px",
            backgroundColor: "#fff",
            boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
            margin: "10px"
        }, children: [(0, jsx_runtime_1.jsx)("h3", { children: user.fullName }), (0, jsx_runtime_1.jsxs)("p", { children: ["Email: ", user.email] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Rol: ", user.role] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Estado: ", user.isActive ? "Activo" : "Inactivo"] }), (0, jsx_runtime_1.jsxs)("p", { children: ["Direcci\u00F3n: ", user.address.street, ", ", user.address.city] })] }));
}
//# sourceMappingURL=UserCard.js.map