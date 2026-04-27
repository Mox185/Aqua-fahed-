/**
 * src/features/tracking/data/repositories/tracking_repository_impl.ts
 */

import { TrackingRepository } from '../../domain/repositories/tracking_repository';
import { DriverLocationEntity } from '../../domain/entities/driver_location_entity';
import { TrackingRealtimeDataSource } from '../datasources/tracking_realtime_datasource';

export class TrackingRepositoryImpl implements TrackingRepository {
  constructor(private dataSource: TrackingRealtimeDataSource) {}

  watchDriverLocation(orderId: string, onUpdate: (location: DriverLocationEntity) => void): void {
    this.dataSource.watchDriverLocation(orderId, (model) => {
      onUpdate(model);
    });
  }
}
