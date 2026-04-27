/**
 * src/features/orders/domain/entities/order_entity.ts
 */

export type OrderStatus = 'pending' | 'confirmed' | 'out_for_delivery' | 'delivered';

export interface OrderItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderEntity {
  orderId: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  deliveryAddress: {
    lat: number;
    lng: number;
    addressLine: string;
  };
  createdAt: string;
  driverId?: string;
}
