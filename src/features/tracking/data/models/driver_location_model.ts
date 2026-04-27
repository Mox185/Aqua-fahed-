/**
 * src/features/tracking/data/models/driver_location_model.ts
 */

import { DriverLocationEntity } from '../../domain/entities/driver_location_entity';

export class DriverLocationModel implements DriverLocationEntity {
  constructor(
    public orderId: string,
    public driverLat: number,
    public driverLng: number,
    public driverName: string,
    public estimatedMinutes: number,
    public lastUpdated: number
  ) {}

  static fromSnapshot(orderId: string, data: any): DriverLocationModel {
    return new DriverLocationModel(
      orderId,
      data.driver_lat ?? 0,
      data.driver_lng ?? 0,
      data.driver_name ?? 'Unknown Driver',
      data.estimated_minutes ?? 0,
      data.last_updated ?? Date.now()
    );
  }
}
