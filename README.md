# 🛒 E-commerce Lite

Proyecto React con TypeScript que implementa la estructura base de un e-commerce con tipado estricto, interfaces reutilizables y renderizado de productos y usuarios.

---

## 📋 Descripción

**E-commerce Lite** es una aplicación frontend desarrollada como parte de una historia de usuario orientada a estructurar los datos de un e-commerce con TypeScript. El proyecto define interfaces para productos, usuarios y entidades relacionadas, e implementa un listado visual de productos y usuarios con datos simulados (mock data).

---

## 🚀 Tecnologías utilizadas

- [React 19](https://react.dev/)
- [TypeScript 4.9](https://www.typescriptlang.org/)
- [Create React App](https://create-react-app.dev/)
- CSS vanilla (estilos en línea y archivos `.css`)

---

## 📁 Estructura del proyecto

```
ecommerce-lite/
├── public/
│   ├── index.html
│   ├── favicon.ico
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── ProductCard.tsx       # Tarjeta individual de producto
│   │   ├── ProductList.tsx       # Listado de productos en grid
│   │   ├── UserCard.tsx          # Tarjeta individual de usuario
│   │   └── UserList.tsx          # Listado de usuarios
│   ├── interfaces/
│   │   ├── Product.ts            # Interface Product + tipos Brand y Category
│   │   ├── User.ts               # Interface User + tipo Rol
│   │   ├── Address.ts            # Interface Address (usada en User)
│   │   └── Dimensions.ts         # Interface Dimensions (opcional en Product)
│   ├── data/
│   │   └── data.ts               # Mock data: 15 productos y 5 usuarios
│   ├── App.tsx                   # Componente raíz
│   ├── App.css                   # Estilos globales
│   ├── index.tsx                 # Punto de entrada
│   └── index.css                 # Estilos base del body
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🧩 Interfaces definidas

### `Product`
```typescript
interface Product {
  sku: number;
  name: string;
  brand: "L'Oréal" | "Maybelline" | "Nivea";
  quantity: number;
  price: number;
  isActive: boolean;
  category: "Makeup" | "Skincare" | "Haircare";
  imageUrl: string;
  createdAt: Date;
  dimensions?: Dimensions; // opcional
}
```

### `User`
```typescript
interface User {
  id: number;
  fullName: string;
  email: string;
  isActive: boolean;
  role: "customer" | "seller";
  address: Address;
  createdAt: Date;
}
```

### `Address`
```typescript
interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;
  reference?: string; // opcional
  phone?: string;     // opcional
}
```

### `Dimensions`
```typescript
interface Dimensions {
  width: number;
  height: number;
  depth: number;
  weight?: number; // opcional
}
```

---

## 📦 Mock Data

El archivo `src/data/data.ts` contiene:

- **15 productos** de las marcas Maybelline, Nivea y L'Oréal en categorías Makeup, Skincare y Haircare.
- **5 usuarios** con roles `customer` y `seller`, con dirección completa y datos de contacto.

---

## ⚙️ Instalación y ejecución

### 1. Clona el repositorio

```bash
git clone https://github.com/tu-usuario/ecommerce-lite.git
cd ecommerce-lite
```

### 2. Instala las dependencias

```bash
npm install
```

### 3. Inicia la aplicación en modo desarrollo

```bash
npm start
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 🧪 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run build` | Genera el build de producción en `/build` |
| `npm test` | Ejecuta las pruebas con Jest |
| `npm run eject` | Expone la configuración de webpack (irreversible) |

---

## 👩‍💻 Autora

Proyecto desarrollado como actividad académica de desarrollo frontend con React y TypeScript.