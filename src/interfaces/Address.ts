export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  zipCode: string;

  // opcionales
  reference?: string;  
  phone?: string;      
}