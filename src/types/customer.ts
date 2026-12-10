export type CustomerStatus = "active" | "inactive";

export interface Customer {
  id: number;
  customerCode: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  avatarUrl?: string;
  status: CustomerStatus;
  createdAt: string;
  updatedAt: string;
}
