import { Address } from './Address';
export type Rol = "customer" | "seller";
export interface User {
    id: number;
    fullName: string;
    email: string;
    isActive: boolean;
    role: Rol;
    address: Address;
    createdAt: Date;
}
//# sourceMappingURL=User.d.ts.map