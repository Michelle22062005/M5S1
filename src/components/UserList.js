"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = UserList;
var jsx_runtime_1 = require("react/jsx-runtime");
var data_1 = require("../data/data");
var UserCard_1 = __importDefault(require("./UserCard"));
function UserList() {
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h2", { children: "Usuarios" }), data_1.users.map(function (user) { return ((0, jsx_runtime_1.jsx)(UserCard_1.default, { user: user }, user.id)); })] }));
}
//# sourceMappingURL=UserList.js.map