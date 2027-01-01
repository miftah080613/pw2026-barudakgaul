
export const STATUS_LABEL = {
  PENDING: 'Menunggu diproses',
  PROCESSING: 'Diproses',
  SHIPPED: 'Dikirim',
  COMPLETED: 'Selesai',
  CANCELLED: 'Dibatalkan',
} as const;

export type OrderStatus = keyof typeof STATUS_LABEL;

export function isOrderStatus(value: unknown): value is OrderStatus {
  return typeof value === 'string' && Object.hasOwn(STATUS_LABEL, value);
}

const ADMIN: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['PROCESSING', 'CANCELLED'],
  PROCESSING: ['SHIPPED', 'CANCELLED'],
  SHIPPED: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: [],
};

// User biasa: batalkan sebelum diproses, atau konfirmasi barang diterima.
const USER: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['CANCELLED'],
  PROCESSING: [],
  SHIPPED: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: [],
};

export function nextStatuses(status: string, isAdmin: boolean): OrderStatus[] {
  if (!isOrderStatus(status)) return [];
  return (isAdmin ? ADMIN : USER)[status];
}
