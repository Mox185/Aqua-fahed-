/**
 * src/features/tracking/domain/usecases/watch_driver_location_usecase.ts
 */

import { DriverLocationEntity } from '../entities/driver_location_entity';
import { TrackingRepository } from '../repositories/tracking_repository';

export class WatchDriverLocationUseCase {
  constructor(private repository: TrackingRepository) {}

  call(orderId: string, onUpdate: (location: DriverLocationEntity) => void): void {
    this.repository.watchDriverLocation(orderId, onUpdate);
  }
}
