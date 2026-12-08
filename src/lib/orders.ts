export type Fulfillment = "pickup" | "ship";
export type OrderStatus = "requested" | "confirmed" | "fulfilled" | "cancelled";

export const SHIPPING_FLAT_RATE = 8;
export const MIN_LEAD_DAYS = 3;

export interface OrderItemInput {
  menuItemId: string;
  quantity: number;
}

export interface ShippingAddress {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  zip: string;
}

export interface OrderContact {
  name: string;
  email: string;
  phone?: string;
}

export interface OrderRequestPayload {
  items: OrderItemInput[];
  fulfillment: Fulfillment;
  requestedDate: string;
  contact: OrderContact;
  shippingAddress?: ShippingAddress;
  notes?: string;
}

export interface Order extends OrderRequestPayload {
  id: string;
  status: OrderStatus;
  createdAt: string;
}
