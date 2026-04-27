/**
 * src/features/tracking/domain/entities/driver_location_entity.ts
 */

export interface DriverLocationEntity {
  orderId: string;
  driverLat: number;
  driverLng: number;
  driverName: string;
  estimatedMinutes: number;
  lastUpdated: number;
}
