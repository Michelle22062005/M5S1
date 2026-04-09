"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.products = exports.users = void 0;
var User_1 = require("../interfaces/User");
var Product_1 = require("../interfaces/Product");
// Users the customers and sellers
exports.users = [
    {
        id: 1,
        fullName: "Maria Perez",
        email: "maria@gmail.com",
        isActive: true,
        role: "customer",
        address: {
            street: "Calle 22 #10-15",
            city: "Medellín",
            state: "Antioquia",
            country: "Colombia",
            zipCode: "050001",
            reference: "Casa azul",
            phone: "3001234567"
        },
        createdAt: new Date("27-03-2026"),
    },
    {
        id: 2,
        fullName: "Jose Gutierrez",
        email: "jose@gmail.com",
        isActive: true,
        role: "seller",
        address: {
            street: "Calle 52 #52-15",
            city: "Ibague",
            state: "Tolima",
            country: "Colombia",
            zipCode: "050002",
            reference: "Casa roja",
            phone: "3101234567"
        },
        createdAt: new Date("27-03-2026")
    },
    {
        id: 3,
        fullName: "Marizol Guarnizo",
        email: "marizol@gmail.com",
        isActive: true,
        role: "customer",
        address: {
            street: "Calle 22 #10-15",
            city: "Medellín",
            state: "Antioquia",
            country: "Colombia",
            zipCode: "050001",
            reference: "Casa azul",
            phone: "3001234567"
        },
        createdAt: new Date("27-03-2026")
    },
    {
        id: 4,
        fullName: "Andres Bentancur",
        email: "andres@gmail.com",
        isActive: true,
        role: "customer",
        address: {
            street: "Calle 22 #10-15",
            city: "Medellín",
            state: "Antioquia",
            country: "Colombia",
            zipCode: "050001",
            reference: "Casa azul",
            phone: "3001234567"
        },
        createdAt: new Date("27-03-2026")
    },
    {
        id: 5,
        fullName: "MariaJose Perez",
        email: "mariaJose@gmail.com",
        isActive: true,
        role: "seller",
        address: {
            street: "Calle 29 #10-15",
            city: "Medellín",
            state: "Antioquia",
            country: "Colombia",
            zipCode: "050001",
            reference: "Casa azul",
            phone: "3001234567"
        },
        createdAt: new Date("27-03-2026")
    }
];
// Products
exports.products = [
    {
        sku: 1,
        name: "Base Fit Me Matte",
        brand: "Maybelline",
        quantity: 20,
        price: 45000,
        isActive: true,
        category: "Makeup",
        imageUrl: "https://tse1.mm.bing.net/th/id/OIP.1eGPoQ-XJh43K64xiiE_7AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date(),
        dimensions: {
            width: 30,
            height: 2,
            depth: 20
        }
    },
    {
        sku: 2,
        name: "Corrector Instant Age Rewind",
        brand: "Maybelline",
        quantity: 15,
        price: 38000,
        isActive: true,
        category: "Makeup",
        imageUrl: "https://tse4.mm.bing.net/th/id/OIP.NBdNpnGHAistQsy9T7dQzQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 3,
        name: "Máscara de pestañas Lash Sensational",
        brand: "Maybelline",
        quantity: 25,
        price: 42000,
        isActive: true,
        category: "Makeup",
        imageUrl: "https://tse4.mm.bing.net/th/id/OIP.4OtO4NoarPme5LkRN6avSAHaJM?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 4,
        name: "Labial Color Sensational",
        brand: "Maybelline",
        quantity: 30,
        price: 30000,
        isActive: true,
        category: "Makeup",
        imageUrl: "https://detqhtv6m6lzl.cloudfront.net/HCLContenido/producto/FullImage/41554566772_1.jpg",
        createdAt: new Date()
    },
    {
        sku: 5,
        name: "Agua micelar",
        brand: "Nivea",
        quantity: 18,
        price: 25000,
        isActive: true,
        category: "Skincare",
        imageUrl: "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1665659040-agua-micelar-effaclar.jpg?crop=1xw:1xh;center",
        createdAt: new Date()
    },
    {
        sku: 6,
        name: "Crema hidratante Soft",
        brand: "Nivea",
        quantity: 22,
        price: 20000,
        isActive: true,
        category: "Skincare",
        imageUrl: "https://tse2.mm.bing.net/th/id/OIP.j9_JXbbFbVm00jQYYEbjswHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 7,
        name: "Protector solar SPF 50",
        brand: "Nivea",
        quantity: 12,
        price: 55000,
        isActive: true,
        category: "Skincare",
        imageUrl: "https://tse4.mm.bing.net/th/id/OIP.SjinrLUYzJuxnL2Le5DHogHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 8,
        name: "Crema antiarrugas Q10",
        brand: "Nivea",
        quantity: 10,
        price: 60000,
        isActive: true,
        category: "Skincare",
        imageUrl: "https://www.maicao.cl/dw/image/v2/BDPM_PRD/on/demandware.static/-/Sites-masterCatalog_Chile/default/dw1f36bd2f/images/large/546668-5-serum-q10-antiarrugas-expert.jpg?sw=1000&sh=1000",
        createdAt: new Date()
    },
    {
        sku: 9,
        name: "Shampoo Elvive Reparación Total",
        brand: "L'Oréal",
        quantity: 20,
        price: 28000,
        isActive: true,
        category: "Haircare",
        imageUrl: "https://tse3.mm.bing.net/th/id/OIP.h5io2Bb2brrfVtOLBbvL_gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 10,
        name: "Acondicionador Elvive",
        brand: "L'Oréal",
        quantity: 18,
        price: 27000,
        isActive: true,
        category: "Haircare",
        imageUrl: "https://mercaldas.vtexassets.com/arquivos/ids/224885/Acondicionador-ELVIVE-hidra-hialuronico-x370-ml_121360.jpg?v=637717155291870000",
        createdAt: new Date()
    },
    {
        sku: 11,
        name: "Mascarilla capilar Dream Long",
        brand: "L'Oréal",
        quantity: 14,
        price: 35000,
        isActive: true,
        category: "Haircare",
        imageUrl: "https://tse2.mm.bing.net/th/id/OIP.jS-kZmDVOQN8ZfmEU_ah_QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 12,
        name: "Aceite extraordinario cabello",
        brand: "L'Oréal",
        quantity: 10,
        price: 48000,
        isActive: true,
        category: "Haircare",
        imageUrl: "https://m.media-amazon.com/images/I/61ROH5hxacL._SL1500_.jpg",
        createdAt: new Date()
    },
    {
        sku: 13,
        name: "Polvo compacto Fit Me",
        brand: "Maybelline",
        quantity: 16,
        price: 32000,
        isActive: true,
        category: "Makeup",
        imageUrl: "https://realplaza.vtexassets.com/arquivos/ids/35683041/image-4e5f877b98044488a0438cec0cd1f879.jpg?v=638568410307170000",
        createdAt: new Date()
    },
    {
        sku: 14,
        name: "Gel limpiador facial",
        brand: "Nivea",
        quantity: 19,
        price: 26000,
        isActive: true,
        category: "Skincare",
        imageUrl: "https://tse3.mm.bing.net/th/id/OIP.JA5LeeYoi_X61F7bBAfwGwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
        createdAt: new Date()
    },
    {
        sku: 15,
        name: "Spray protector térmico",
        brand: "L'Oréal",
        quantity: 13,
        price: 40000,
        isActive: true,
        category: "Haircare",
        imageUrl: "https://farmacityar.vtexassets.com/arquivos/ids/260255/230631_protector-termico-tresemme-spray-x-120-ml_imagen--1.jpg?v=638618280724670000",
        createdAt: new Date()
    }
];
//# sourceMappingURL=data.js.map